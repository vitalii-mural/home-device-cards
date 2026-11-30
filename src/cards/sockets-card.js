const HOME_SOCKETS_STYLE = `
.single-card .outlets-card{padding:16px 16px 5px;border-radius:20px;background:var(--k-card);color:var(--k-text);font:14px/1.4 system-ui,sans-serif}
.single-card .outlets-card header{display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:0 0 9px}
.single-card .outlets-card svg{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.single-card .outlets-card header span{display:grid;place-items:center;color:var(--k-muted)}
.single-card .outlets-card header svg{width:17px;height:17px}
.single-card .outlets-card h2{margin:0;font-size:14px;font-weight:500}
.single-card .outlets-row{display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:18px;align-items:center;padding:15px 0}
.single-card .outlets-row+.outlets-row{border-top:1px solid var(--k-line)}
.single-card .outlets-content{min-width:0}
.single-card .outlets-main{display:flex;align-items:center;justify-content:space-between;gap:12px}
.single-card .outlets-main h3{margin:0;font-size:14px;font-weight:500;overflow-wrap:anywhere}
.single-card .outlets-reading{display:flex;align-items:center;gap:3px;min-width:0;min-height:30px;padding:0;background:transparent;color:var(--k-muted);font:12px/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;position:relative}
.single-card .outlets-reading small{font-size:11px;color:var(--k-muted)}
.single-card .outlets-reading svg{width:12px;height:12px;flex-shrink:0}
.single-card .outlets-power{font-size:22px;line-height:1;font-weight:500;color:var(--k-text);flex-shrink:0;letter-spacing:-.5px}
.single-card .outlets-power small{font-size:12px;font-weight:400;letter-spacing:0}
.single-card .outlets-row[data-on=false] .outlets-power{color:var(--k-muted)}
.single-card .outlets-metrics{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:center}
.single-card .outlets-metrics button:last-child{justify-content:flex-end}
.single-card .outlets-toggle{display:grid;place-items:center;width:44px;min-width:44px;height:44px;border-radius:50%;border:0;background:var(--k-soft);color:var(--k-muted);padding:0;position:relative}
.single-card .outlets-toggle[aria-pressed=true]{background:var(--k-accent-bg);color:var(--k-accent)}
.single-card .outlets-toggle svg{width:21px;height:21px}
.single-card .outlets-spinner{display:none;width:19px;height:19px;border:2px solid var(--k-line);border-top-color:currentColor;border-radius:50%;position:absolute;animation:home-pending-spin .75s linear infinite}
.single-card .outlets-toggle[aria-busy=true] svg{visibility:hidden}
.single-card .outlets-toggle[aria-busy=true] .outlets-spinner{display:block}
.single-card .outlets-status{font-size:11px;color:var(--k-muted)}
@media(pointer:coarse){.single-card .outlets-reading{min-height:44px}}
@media(prefers-reduced-motion:reduce){.single-card .outlets-spinner{animation:none}}
@container device-card (max-width:365px){.single-card .outlets-card{padding:14px 12px 3px}.single-card .outlets-row{gap:15px}.single-card .outlets-metrics{gap:5px}.single-card .outlets-reading{font-size:11px;gap:2px}.single-card .outlets-reading svg{width:11px;height:11px}.single-card .outlets-power{font-size:22px}}
@container device-card (max-width:290px){.single-card .outlets-metrics{grid-template-columns:1fr 1fr}.single-card .outlets-metrics button:last-child{grid-column:1/-1;justify-content:flex-start}}
`;

class HomeSocketsCard extends HomeNamedSensorListCard {
  constructor() {
    super();
    this._outletPending = new Map();
  }

  static get cardType() { return 'sockets'; }

  static getConfigForm() {
    return homeRepeatableCardForm('sockets', 'Розетки', {
      name: HOME_SENSOR_LIST_NAME_FIELD,
      switch_entity: { label: 'Керування розеткою', required: true, selector: { entity: { domain: 'switch' } } },
      power_entity: { label: 'Потужність', selector: { entity: { domain: 'sensor' } } },
      voltage_entity: { label: 'Напруга', selector: { entity: { domain: 'sensor' } } },
      current_entity: { label: 'Струм', selector: { entity: { domain: 'sensor' } } },
      energy_daily_entity: { label: 'Споживання сьогодні · добовий лічильник', selector: { entity: { domain: 'sensor' } } },
    }, { label_field: 'switch_entity' });
  }

  setConfig(config) {
    const sockets = config?.sockets ?? [];
    if (!Array.isArray(sockets)) throw new Error('Configuration option "sockets" must be a list.');
    super.setConfig({
      ...this._validatedConfig(config, [], ['title']),
      sockets: sockets.map(socket => {
        const row = this._validatedConfig(socket, ['switch_entity', 'power_entity', 'voltage_entity', 'current_entity', 'energy_daily_entity']);
        if (row.switch_entity && !row.switch_entity.startsWith('switch.')) throw new Error('switch_entity must be a switch entity.');
        if (row.name != null && typeof row.name !== 'string' && (typeof row.name !== 'object' || Array.isArray(row.name))) throw new Error('Socket name must be text or an entity name selector.');
        return row;
      }),
    });
  }

  _clearPendingTimers() {
    for (const pending of this._outletPending?.values() || []) clearTimeout(pending.timer);
    this._outletPending?.clear();
    super._clearPendingTimers();
  }

  _entityIds() {
    return (this._config?.sockets || []).flatMap(row =>
      ['switch_entity', 'power_entity', 'voltage_entity', 'current_entity', 'energy_daily_entity'].map(key => row[key])).filter(Boolean);
  }

  getCardSize() { return 1 + (this._config?.sockets.length || 0); }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6 }; }

  _outletReading(row, key, digits, conversion) {
    // Share the single-socket card's unit conversion without its history requests.
    return HomeSocketCard.prototype._socketReading.call({
      _config: row,
      _state: id => this._state(id),
      _available: id => this._available(id),
      _number: value => this._number(value),
      _format: (value, precision) => this._format(value, precision),
    }, key, digits, conversion);
  }

  _outletMetric(row, key, label, icon, unit, digits, conversion, className = '') {
    return `<button type="button" class="outlets-reading ${className}" data-action="outlet-history"
      data-key="${key}" data-digits="${digits}" data-conversion="${conversion}"
      data-entity="${this._escape(row[key] || '')}" data-label="${label}" aria-label="${label}" title="${label}">
      ${icon ? this._lucideIcon(icon) : ''}<span data-value>${this._outletReading(row, key, digits, conversion)}</span><small>${unit}</small></button>`;
  }

  _content() {
    const rows = this._config.sockets.map((row, index) => {
      const name = this._sensorListName(row.switch_entity, row.name, 'Розетка');
      return `<section class="outlets-row" data-outlet-index="${index}" aria-label="${this._escape(name)}">
        <div class="outlets-content"><div class="outlets-main"><h3>${this._escape(name)}</h3>
          ${this._outletMetric(row, 'power_entity', 'Потужність', null, 'Вт', 0, 'power', 'outlets-power')}</div>
          <div class="outlets-metrics">
            ${this._outletMetric(row, 'voltage_entity', 'Напруга', 'zap', 'В', 0, 'voltage')}
            ${this._outletMetric(row, 'current_entity', 'Струм', 'activity', 'А', 2, 'current')}
            ${this._outletMetric(row, 'energy_daily_entity', 'Споживання сьогодні', 'calendar-days', 'кВт·год', 2, 'energy')}
          </div><span class="outlets-status" role="status" hidden></span></div>
        <button type="button" class="outlets-toggle" data-action="outlet-toggle" data-entity="${this._escape(row.switch_entity || '')}">
          ${this._lucideIcon('power')}<span class="outlets-spinner" aria-hidden="true"></span></button>
      </section>`;
    }).join('');
    return `<style>${HOME_SOCKETS_STYLE}</style><article class="outlets-card"><header><span>${this._lucideIcon('plug')}</span><h2>${this._escape(this._config.title?.trim() || 'Розетки')}</h2></header>
      ${rows || '<p class="secondary">Додай розетки в редакторі картки.</p>'}</article>`;
  }

  _updateCardDynamic() {
    for (const node of this.shadowRoot.querySelectorAll('[data-outlet-index]')) {
      const row = this._config.sockets[Number(node.dataset.outletIndex)];
      const entity = row.switch_entity, state = this._state(entity)?.state;
      const available = state === 'on' || state === 'off', on = state === 'on';
      const pending = this._outletPending.get(entity);
      if (pending && available && on === pending.on) {
        clearTimeout(pending.timer);
        this._outletPending.delete(entity);
      }
      const waiting = this._outletPending.has(entity);
      const name = this._sensorListName(entity, row.name, 'Розетка');
      node.querySelector('h3').textContent = name;
      node.dataset.on = String(on);
      node.setAttribute('aria-label', name);
      const toggle = node.querySelector('.outlets-toggle');
      toggle.disabled = !available || waiting;
      toggle.setAttribute('aria-pressed', String(on));
      toggle.setAttribute('aria-busy', String(waiting));
      toggle.setAttribute('aria-label', `${on ? 'Вимкнути' : 'Увімкнути'}: ${name}`);
      const status = node.querySelector('.outlets-status');
      status.hidden = available && !waiting;
      status.textContent = waiting ? 'Очікує підтвердження' : available ? '' : 'Немає зв’язку';
      for (const metric of node.querySelectorAll('[data-key]')) {
        const { key, digits, conversion, label } = metric.dataset;
        const value = this._outletReading(row, key, Number(digits), conversion);
        metric.querySelector('[data-value]').textContent = value;
        metric.querySelector('small').hidden = value === '—';
        metric.disabled = !this._state(row[key]);
        metric.setAttribute('aria-label', `${name}: ${label} ${value}`);
      }
    }
  }

  async _toggleOutlet(entity) {
    if (!this._config.sockets.some(row => row.switch_entity === entity) || this._outletPending.has(entity)) return;
    const state = this._state(entity)?.state;
    if (state !== 'on' && state !== 'off') return;
    const pending = { on: state !== 'on', timer: null };
    this._outletPending.set(entity, pending);
    this._error = '';
    const fail = message => {
      if (this._outletPending.get(entity) !== pending) return;
      clearTimeout(pending.timer);
      this._outletPending.delete(entity);
      this._error = message;
      this._updateDynamic();
    };
    pending.timer = setTimeout(() => fail('Розетка не підтвердила зміну стану за 15 секунд.'), 15000);
    this._updateDynamic();
    try {
      await this._hass.callService('switch', pending.on ? 'turn_on' : 'turn_off', { entity_id: entity });
      if (this._outletPending.get(entity) === pending) this._updateDynamic();
    } catch (error) {
      fail(error?.message || 'Не вдалося змінити стан розетки.');
    }
  }

  _click(event) {
    const button = event.target.closest('button[data-action]');
    if (button?.disabled) return;
    if (button?.dataset.action === 'outlet-toggle') {
      this._toggleOutlet(button.dataset.entity);
      return;
    }
    if (button?.dataset.action === 'outlet-history') {
      this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: button.dataset.entity, view: 'history' }, bubbles: true, composed: true }));
      return;
    }
    super._click(event);
  }
}

if (!customElements.get('home-sockets-card')) customElements.define('home-sockets-card', HomeSocketsCard);
