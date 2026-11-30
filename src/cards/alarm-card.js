const HOME_ALARM_MODES = [
  { action: 'arm_away', feature: 2, label: 'Не вдома', icon: 'log-out' },
  { action: 'arm_night', feature: 4, label: 'Ніч', icon: 'moon' },
];
const HOME_ALARM_STATE_ICONS = {
  disarmed: 'lock-open',
  arming: 'clock-3',
  armed_away: HOME_ALARM_MODES[0].icon,
  armed_night: HOME_ALARM_MODES[1].icon,
  pending: 'clock-3',
  triggered: 'shield-alert',
};
const HOME_ALARM_STATUS = {
  disarmed: 'Знято з охорони',
  arming: 'Постановка на охорону',
  armed_away: 'Під охороною · Не вдома',
  armed_night: 'Під охороною · Ніч',
  armed_home: 'Під охороною · Вдома',
  armed_vacation: 'Під охороною · Відпустка',
  armed_custom_bypass: 'Під охороною · З винятками',
  pending: 'Очікування до тривоги',
  triggered: 'Тривога',
  disarming: 'Зняття з охорони',
};

class HomeAlarmCard extends HomeDeviceStandaloneCard {
  #pin = '';
  #action = null;
  #request = null;
  #dialog = null;
  #countdown = null;
  #countdownTimer = null;

  static get cardType() { return 'alarm'; }
  static get cardTitle() { return ['alarm_entity', 'Охорона']; }
  getCardSize() { return 2; }
  getGridOptions() { return { columns: 6, rows: 'auto', min_columns: 4, min_rows: 2 }; }

  setConfig(config) {
    if (typeof config?.alarm_entity === 'string' && config.alarm_entity &&
        !/^alarm_control_panel\.[a-z0-9_]+$/.test(config.alarm_entity)) {
      throw new Error('Виберіть сутність панелі охорони.');
    }
    super.setConfig(config);
  }

  _clearPendingTimers() {
    super._clearPendingTimers();
    clearTimeout(this.#request?.timer);
    this.#request = null;
    this._stopCountdown();
    this._closePin();
  }

  _content() {
    const digits = '1234567890'.split('').map(digit =>
      `<button type="button" data-action="alarm-digit" data-digit="${digit}">${digit}</button>`);
    return `<style>
      .alarm-card{--alarm-tint:var(--k-soft);--alarm-color:var(--k-muted);box-sizing:border-box;padding:16px;border-radius:24px;background:var(--k-card);color:var(--k-text)}
      .alarm-card[data-state^=armed]{--alarm-tint:var(--k-accent-bg);--alarm-color:var(--k-accent)}
      .alarm-card:is([data-state=arming],[data-state=pending]){--alarm-tint:var(--k-warm-bg);--alarm-color:var(--k-warm)}
      .alarm-card[data-state=triggered]{--alarm-tint:color-mix(in srgb,var(--k-danger) 12%,var(--k-card));--alarm-color:var(--k-danger)}
      .alarm-heading{display:grid;grid-template-columns:40px minmax(0,1fr);align-items:center;gap:10px}
      .alarm-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:14px;background:var(--alarm-tint);color:var(--alarm-color)}
      .alarm-card svg{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
      .alarm-icon svg{width:22px;height:22px}
      .alarm-heading h2{font-size:16px;font-weight:600;line-height:1.3;overflow-wrap:anywhere}
      .alarm-status{display:flex;align-items:baseline;gap:6px;margin-top:3px;color:var(--alarm-color);font-size:13px;font-weight:600;overflow-wrap:anywhere}
      .alarm-status::before{content:'';width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:currentColor}
      .alarm-card[data-state=triggered] .alarm-status{font-size:15px}
      .alarm-detail{display:grid;gap:6px;margin-top:12px;padding:10px 11px;border-inline-start:3px solid var(--alarm-color);border-radius:10px;background:var(--alarm-tint);overflow-wrap:anywhere}
      .alarm-detail-title{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:4px 10px;color:var(--alarm-color);font-size:12px;font-weight:600}
      .alarm-countdown{font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap}
      .alarm-causes{display:grid;gap:3px;margin:0;padding:0;list-style:none;font-size:13px;font-weight:550}
      .alarm-causes li{display:flex;align-items:flex-start;gap:7px}
      .alarm-causes svg{color:var(--alarm-color);margin-top:1px}
      .alarm-card[data-state=triggered] .alarm-icon,.alarm-card[data-state=triggered] .alarm-detail{animation:home-alarm-pulse 1.65s ease-in-out infinite}
      @keyframes home-alarm-pulse{50%{background-color:color-mix(in srgb,var(--k-danger) 28%,var(--k-card))}}
      @media(prefers-reduced-motion:reduce){.alarm-card[data-state=triggered] :is(.alarm-icon,.alarm-detail){animation:none}}
      .alarm-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
      .alarm-actions:not(:has(> :not([hidden]))){display:none}
      .alarm-card button{min-height:44px;padding:0 12px;border-radius:11px;background:var(--k-soft);color:inherit;font:inherit;font-size:13px;touch-action:manipulation}
      .alarm-actions button{display:flex;align-items:center;justify-content:center;gap:7px;flex:1 1 0;min-width:85px}
      .alarm-card button:focus-visible,.alarm-pin h3:focus-visible{outline:2px solid var(--k-accent);outline-offset:2px}
      .alarm-card button:disabled{opacity:.6;cursor:default}
      .alarm-card .alarm-disarm{background:var(--k-accent-bg);color:var(--k-accent);font-weight:650}
      .alarm-card[data-state=triggered] .alarm-disarm{background:var(--k-danger);color:var(--k-card)}
      .alarm-feedback{margin-top:8px;color:var(--k-danger);font-size:12px}
      .alarm-pin{box-sizing:border-box;width:min(326px,calc(100% - 32px));max-height:calc(100% - 24px);padding:18px;border:1px solid var(--divider-color,transparent);border-radius:20px;background:var(--k-card);color:var(--k-text);overscroll-behavior:contain}
      .alarm-pin::backdrop{background:rgb(0 0 0 / .48)}
      .alarm-pin h3{margin:0;font-size:16px;font-weight:650}
      .alarm-pin-indicators{display:flex;justify-content:center;gap:12px;margin:18px 0 14px}
      .alarm-pin-indicators span{width:11px;height:11px;border:1px solid var(--k-muted);border-radius:50%}
      .alarm-pin-indicators [data-filled]{background:var(--k-accent);border-color:var(--k-accent)}
      .alarm-keys{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
      .alarm-keys button{font-size:18px;font-weight:600;font-variant-numeric:tabular-nums}
      .alarm-keys .alarm-cancel{font-size:12px;padding:0 4px}
      .alarm-pin-message{min-height:16px;margin:10px 0 0;text-align:center;font-size:12px;color:var(--k-muted)}
      .alarm-pin-message[data-error]{color:var(--k-danger)}
    </style><article class="alarm-card">
      <div class="alarm-heading"><span class="alarm-icon" aria-hidden="true"></span>
        <div><h2 tabindex="-1"></h2><div class="alarm-status" aria-live="polite"></div></div>
      </div>
      <div class="alarm-detail" hidden>
        <div class="alarm-detail-title"><span></span><span class="alarm-countdown" role="timer" hidden></span></div>
        <ul class="alarm-causes" aria-label="Датчики, що спрацювали" hidden></ul>
      </div>
      <div class="alarm-actions">
        ${HOME_ALARM_MODES.map(({ action, label, icon }) => `<button type="button" data-action="alarm-command" data-command="${action}" hidden>${this._lucideIcon(icon)}<span>${label}</span></button>`).join('')}
        <button type="button" class="alarm-disarm" data-action="alarm-command" data-command="disarm" hidden>${this._lucideIcon('lock-open')}<span>Зняти</span></button>
      </div>
      <div class="alarm-feedback" role="status" hidden></div>
      <dialog class="alarm-pin" aria-labelledby="alarm-pin-title" aria-describedby="alarm-pin-message">
        <h3 id="alarm-pin-title" tabindex="-1" autofocus>Введіть PIN</h3>
        <div class="alarm-pin-indicators" role="img" aria-label="Введено 0 із 4 цифр">${'<span aria-hidden="true"></span>'.repeat(4)}</div>
        <div class="alarm-keys">${digits.slice(0, 9).join('')}
          <button type="button" class="alarm-cancel" data-action="alarm-cancel">Скасувати</button>
          ${digits[9]}
          <button type="button" data-action="alarm-backspace" aria-label="Стерти останню цифру">⌫</button>
        </div>
        <p class="alarm-pin-message" id="alarm-pin-message" role="status"></p>
      </dialog>
    </article>`;
  }

  _render() {
    if (!this._config || !this._hass) return;
    this._closePin();
    super._render();
    const dialog = this.#dialog = this.shadowRoot.querySelector('.alarm-pin');
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      if (!this.#request) this._closePin();
    });
    dialog.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        if (!event.repeat) this._enterDigit(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        this._eraseDigit();
      }
    });
  }

  _updateCardDynamic() {
    const entity = this._config.alarm_entity;
    const panel = this._state(entity);
    const current = panel?.state;
    const action = this.#request?.action ?? this.#action;
    if (action && (!HOME_ALARM_STATUS[current] ||
        (action === 'disarm' && current === 'disarmed') ||
        (action !== 'disarm' && current !== 'disarmed'))) {
      const dialogOpen = this.#dialog?.open;
      this._clearPendingTimers();
      this._showAlarmFeedback('');
      if (dialogOpen) this.shadowRoot.querySelector('h2').focus();
    }
    const card = this.shadowRoot.querySelector('.alarm-card');
    card.dataset.state = HOME_ALARM_STATUS[current] ? current : 'unavailable';
    const icon = card.querySelector('.alarm-icon');
    const iconName = HOME_ALARM_STATE_ICONS[current] ?? 'shield-check';
    if (icon.dataset.icon !== iconName) {
      icon.dataset.icon = iconName;
      icon.innerHTML = this._lucideIcon(iconName);
    }
    this._setText('.alarm-status', HOME_ALARM_STATUS[current] ??
      (entity ? 'Недоступно' : 'Виберіть панель охорони'));
    this._updateAlarmDetail(panel);
    for (const button of card.querySelectorAll('[data-action="alarm-command"]')) {
      const command = button.dataset.command;
      const mode = HOME_ALARM_MODES.find(({ action }) => action === command);
      button.hidden = mode
        ? current !== 'disarmed' || !(panel?.attributes?.supported_features & mode.feature)
        : !HOME_ALARM_STATUS[current] || ['disarmed', 'disarming'].includes(current);
      button.disabled = Boolean(this.#request);
    }
  }

  _updateAlarmDetail(panel) {
    const state = panel?.state;
    const active = ['pending', 'triggered'].includes(state);
    const sensors = panel?.attributes?.open_sensors;
    const causes = active && sensors && typeof sensors === 'object' && !Array.isArray(sensors)
      ? Object.entries(sensors).map(([id, value]) => {
          const { friendly_name: name, device_class: deviceClass } = this._state(id)?.attributes ?? {};
          const door = ['door', 'garage_door', 'opening', 'window'].includes(deviceClass);
          const presence = ['motion', 'occupancy', 'presence'].includes(deviceClass);
          const detail = value === 'unavailable' ? 'немає зв’язку'
            : door ? 'відчинено' : presence ? 'виявлено присутність' : '';
          return {
            icon: door ? 'door-closed' : 'activity',
            text: detail ? `${name || id} · ${detail}` : name || id,
          };
        }) : [];
    const list = this.shadowRoot.querySelector('.alarm-causes');
    if (causes.length !== list.children.length ||
        causes.some(({ icon, text }, index) => {
          const row = list.children[index];
          return icon !== row.dataset.icon || text !== row.textContent;
        })) {
      list.replaceChildren(...causes.map(({ icon, text }) => {
        const row = document.createElement('li');
        row.dataset.icon = icon;
        row.innerHTML = this._lucideIcon(icon);
        const label = document.createElement('span');
        label.textContent = text;
        row.append(label);
        return row;
      }));
    }
    this._setHidden('.alarm-causes', !causes.length);

    const delay = this._number(panel?.attributes?.delay);
    const startedAt = Date.parse(panel?.last_changed);
    const timed = ['arming', 'pending'].includes(state) && delay > 0 && Number.isFinite(startedAt);
    if (timed) {
      const previous = this.#countdown;
      if (previous?.state !== state || previous.startedAt !== startedAt || previous.delay !== delay) {
        const updatedAt = Date.parse(panel.last_updated);
        const restarted = previous?.state === state && previous.startedAt === startedAt && Number.isFinite(updatedAt);
        this.#countdown = { state, startedAt, delay, until: (restarted ? updatedAt : startedAt) + delay * 1000 };
      }
      if (this._tickCountdown() > 0 && this.isConnected && this.#countdownTimer === null) {
        this.#countdownTimer = setInterval(() => this._tickCountdown(), 250);
      }
    } else {
      this._stopCountdown();
    }
    this._setHidden('.alarm-countdown', !timed);
    this._setHidden('.alarm-detail', !active && !timed);
    this._setText('.alarm-detail-title > span:first-child', state === 'arming' ? 'До постановки'
      : state === 'pending' && timed ? 'До тривоги'
      : causes.length ? 'Спрацювали датчики'
      : state === 'triggered' ? 'Панель не вказала причину' : 'Панель очікує зняття з охорони');
  }

  _tickCountdown() {
    if (!this.#countdown) return;
    const seconds = Math.max(0, Math.ceil((this.#countdown.until - Date.now()) / 1000));
    this._setText('.alarm-countdown', seconds >= 60
      ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : `${seconds} с`);
    if (seconds === 0) {
      clearInterval(this.#countdownTimer);
      this.#countdownTimer = null;
    }
    return seconds;
  }

  _stopCountdown() {
    if (this.#countdownTimer !== null) clearInterval(this.#countdownTimer);
    this.#countdownTimer = null;
    this.#countdown = null;
  }

  _click(event) {
    const button = event.target.closest('button[data-action^="alarm-"]');
    if (!button) return super._click(event);
    if (button.disabled || this.#request) return;
    switch (button.dataset.action) {
      case 'alarm-command': this._selectAlarmCommand(button.dataset.command); break;
      case 'alarm-digit': this._enterDigit(button.dataset.digit); break;
      case 'alarm-backspace': this._eraseDigit(); break;
      case 'alarm-cancel': this._closePin(); break;
    }
  }

  _selectAlarmCommand(action) {
    const { code_format: format, code_arm_required: armRequired } =
      this._state(this._config.alarm_entity)?.attributes ?? {};
    this._showAlarmFeedback('');
    if (action === 'disarm' ? !format : !armRequired) {
      void this._sendAlarmCommand(action);
      return;
    }
    if (format !== 'number') {
      this._showAlarmFeedback('Ця картка підтримує лише числовий PIN із 4 цифр.');
      return;
    }
    const dialog = this.#dialog;
    if (dialog.open) return;
    this.#action = action;
    this._updatePin('Введіть 4 цифри');
    dialog.showModal();
    dialog.querySelector('h3').focus();
  }

  _enterDigit(digit) {
    if (!this.#action || this.#request || !this.#dialog.open) return;
    this.#pin += digit;
    if (this.#pin.length === 4) {
      const code = this.#pin;
      this.#pin = '';
      void this._sendAlarmCommand(this.#action, code);
    } else {
      this._updatePin('Введіть 4 цифри');
    }
  }

  _eraseDigit() {
    if (!this.#action || this.#request) return;
    this.#pin = this.#pin.slice(0, -1);
    this._updatePin('Введіть 4 цифри');
  }

  _closePin() {
    this.#pin = '';
    this.#action = null;
    if (this.#dialog?.open) this.#dialog.close();
  }

  _updatePin(message, error = false) {
    const dialog = this.#dialog;
    const indicators = dialog.querySelector('.alarm-pin-indicators');
    indicators.setAttribute('aria-label', `Введено ${this.#pin.length} із 4 цифр`);
    Array.from(indicators.children).forEach((dot, index) => dot.toggleAttribute('data-filled', index < this.#pin.length));
    const activeKey = dialog.querySelector('.alarm-keys button:focus');
    if (this.#request && activeKey) dialog.querySelector('h3').focus();
    for (const button of dialog.querySelectorAll('.alarm-keys button')) button.disabled = Boolean(this.#request);
    const feedback = dialog.querySelector('.alarm-pin-message');
    feedback.textContent = message;
    feedback.toggleAttribute('data-error', error);
  }

  _showAlarmFeedback(message) {
    this._setText('.alarm-feedback', message);
    this._setHidden('.alarm-feedback', !message);
  }

  async _sendAlarmCommand(action, code) {
    const entity = this._config.alarm_entity;
    if (this.#request || !this._available(entity)) return;
    const request = { action, timer: null };
    this.#request = request;
    if (code !== undefined) this._updatePin('Перевіряємо PIN…');
    this._updateCardDynamic();
    const fail = message => {
      if (this.#request !== request) return;
      clearTimeout(request.timer);
      this.#request = null;
      if (this.#dialog.open) this._updatePin(message, true);
      else this._showAlarmFeedback(message);
      this._updateCardDynamic();
    };
    const unconfirmed = action === 'disarm'
      ? 'Охорону не знято. Спробуйте ще раз.'
      : 'Охорону не ввімкнено. Перевірте датчики та PIN.';
    request.timer = setTimeout(() => fail(unconfirmed), 8000);
    try {
      await this._hass.callService('alarm_control_panel', `alarm_${action}`, {
        entity_id: entity,
        ...(code === undefined ? {} : { code }),
      });
      if (this.#request !== request) return;
      // Alarmo can acknowledge a service call even when it rejects the PIN.
      clearTimeout(request.timer);
      request.timer = setTimeout(() => fail(unconfirmed), 2000);
    } catch {
      fail('Не вдалося виконати команду. Спробуйте ще раз.');
    }
  }
}

if (!customElements.get('home-alarm-card')) customElements.define('home-alarm-card', HomeAlarmCard);
