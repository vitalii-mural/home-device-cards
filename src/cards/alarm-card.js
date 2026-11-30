const HOME_ALARM_MODES = [
  { action: 'arm_away', feature: 2, label: 'Не вдома' },
  { action: 'arm_night', feature: 4, label: 'Ніч' },
];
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

  static get cardType() { return 'alarm'; }
  static get cardTitle() { return ['alarm_entity', 'Охорона']; }
  getCardSize() { return 2; }
  getGridOptions() { return { columns: 6, rows: 2, min_columns: 4, min_rows: 2 }; }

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
    this._closePin();
  }

  _content() {
    const digits = '1234567890'.split('').map(digit =>
      `<button type="button" data-action="alarm-digit" data-digit="${digit}">${digit}</button>`);
    return `<style>
      .alarm-card{padding:14px;border-radius:20px;background:var(--k-card);color:var(--k-text)}
      .alarm-heading{display:flex;align-items:center;gap:10px;min-width:0}
      .alarm-icon{display:grid;place-items:center;width:38px;height:38px;flex:none;border-radius:12px;background:var(--k-soft);color:var(--k-muted)}
      .alarm-icon svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
      .alarm-card[data-state^=armed] .alarm-icon{background:var(--k-accent-bg);color:var(--k-accent)}
      .alarm-card:is([data-state=pending],[data-state=triggered]) :is(.alarm-icon,.alarm-status){color:var(--k-danger)}
      .alarm-heading h2{font-size:14px;overflow-wrap:anywhere}.alarm-status{font-size:12px;margin-top:3px;color:var(--k-muted)}
      .alarm-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}
      .alarm-actions:not(:has(> :not([hidden]))){display:none}
      .alarm-card button{min-height:44px;padding:0 12px;border-radius:11px;background:var(--k-soft);color:inherit;font:inherit;font-size:13px;touch-action:manipulation}
      .alarm-card button:focus-visible,.alarm-pin h3:focus-visible{outline:2px solid var(--k-accent);outline-offset:2px}
      .alarm-card button:disabled{opacity:.6;cursor:default}
      .alarm-card .alarm-disarm{background:var(--k-accent-bg);color:var(--k-accent);font-weight:650}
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
      <div class="alarm-heading"><span class="alarm-icon">${this._lucideIcon('shield-check')}</span>
        <div><h2 tabindex="-1"></h2><div class="alarm-status" aria-live="polite"></div></div>
      </div>
      <div class="alarm-actions">
        ${HOME_ALARM_MODES.map(({ action, label }) => `<button type="button" data-action="alarm-command" data-command="${action}" hidden>${label}</button>`).join('')}
        <button type="button" class="alarm-disarm" data-action="alarm-command" data-command="disarm" hidden>Зняти</button>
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
    this._setText('.alarm-status', HOME_ALARM_STATUS[current] ??
      (entity ? 'Недоступно' : 'Виберіть панель охорони'));
    for (const button of card.querySelectorAll('[data-action="alarm-command"]')) {
      const command = button.dataset.command;
      const mode = HOME_ALARM_MODES.find(({ action }) => action === command);
      button.hidden = mode
        ? current !== 'disarmed' || !(panel?.attributes?.supported_features & mode.feature)
        : !HOME_ALARM_STATUS[current] || ['disarmed', 'disarming'].includes(current);
      button.disabled = Boolean(this.#request);
    }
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
