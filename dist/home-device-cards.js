// Home Device Cards v1.1.34 — bundled base and standalone cards.
/* Lucide icon license:
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
const HOME_DASHBOARD_DEFAULTS = {
  boiler_entity: null,
  boiler_hours: null,
  boiler_minutes: null,
  memo_entity: null,
  mega_entity: null,
  sterilization_entity: null,
  air_entity: null,
  room_temperature_entity: null,
  humidity_entity: null,
  energy_daily: null,
  energy_monthly: null,
  energy_total: null,
  power_entity: null,
  voltage_entity: null,
  current_entity: null,
  river_status: null,
  river_battery: null,
  river_input: null,
  river_output: null,
};

const HOME_DASHBOARD_STYLE = `
:host{display:block;color-scheme:light;--k-bg:#f4f3ef;--k-card:#fff;--k-text:#26322e;--k-muted:#64716b;--k-line:#e5e8e1;--k-soft:#edf0eb;--k-warm:#a46135;--k-warm-bg:#fbefe3;--k-cool:#386d7b;--k-cool-bg:#e9f2f3;--k-accent:#55765f;--k-accent-bg:#e8f0e7;--k-danger:#a53333}
:host([dark]){color-scheme:dark;--k-bg:#171a1c;--k-card:#24282b;--k-text:#eef1ed;--k-muted:#abb6af;--k-line:#363d3b;--k-soft:#303735;--k-warm:#efb185;--k-warm-bg:#3b3028;--k-cool:#94cbd3;--k-cool-bg:#26373c;--k-accent:#a5cfaf;--k-accent-bg:#2d3e32;--k-danger:#ffb4ab}
*{box-sizing:border-box}ha-card{display:block;background:transparent;box-shadow:none;border:0;border-radius:0;color:var(--k-text);font-family:var(--primary-font-family,system-ui,sans-serif)}
.screen{max-width:440px;width:100%;margin:0 auto;background:var(--k-bg);border-radius:28px;padding:24px 17px 12px;min-height:360px}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 6px 19px}.eyebrow{font-size:11px;letter-spacing:2px;color:var(--k-muted)}h1{font-size:31px;line-height:1.2;letter-spacing:-1px;font-weight:500;margin:4px 0 0}h2{font-size:15px;line-height:1.4;font-weight:500;letter-spacing:-.2px;margin:0}h3{font-size:14px;font-weight:500;margin:0 0 12px}.header-icon{color:var(--k-accent);--mdc-icon-size:23px}
main{display:grid;gap:13px}.panel{padding:17px;border-radius:23px;background:var(--k-card)}.panel-top{display:flex;align-items:center;justify-content:space-between;gap:9px}.heading{display:flex;align-items:center;gap:10px;min-width:0}.device-icon{height:39px;width:39px;flex-shrink:0;border-radius:14px;display:grid;place-items:center;--mdc-icon-size:21px}.warm{background:var(--k-warm-bg);color:var(--k-warm)}.cool{background:var(--k-cool-bg);color:var(--k-cool)}.neutral{background:var(--k-soft);color:var(--k-muted)}
.secondary{display:block;color:var(--k-muted);font-size:11px;line-height:1.5;margin-top:2px}.heating{color:var(--k-warm)}button,select{font:inherit;font-size:12px;color:inherit}button{border:0;cursor:pointer}button:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid var(--k-accent);outline-offset:3px}button:disabled,select:disabled{cursor:default;opacity:.42}button[disabled] ha-icon{opacity:.7}.icon-button,.round{display:grid;place-items:center;width:44px;height:44px;min-width:44px;border-radius:50%;background:var(--k-soft);--mdc-icon-size:19px}.icon-button.active-warm{background:var(--k-warm-bg);color:var(--k-warm)}.icon-button.active-cool{background:var(--k-cool-bg);color:var(--k-cool)}
.water-large{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:25px 1px 20px}.current{font-size:54px;line-height:1;letter-spacing:-2px;font-weight:400;white-space:nowrap;font-variant-numeric:tabular-nums}.degree{font-size:18px;letter-spacing:0;vertical-align:top;display:inline-block;margin:4px 0 0 3px}.setpoint{text-align:center}.adjust{display:flex;align-items:center;gap:9px;margin-top:8px}.adjust .round{width:40px;height:40px;min-width:40px}.target{font-size:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.progress{height:6px;background:var(--k-soft);border-radius:5px;overflow:hidden}.progress>span{display:block;height:100%;background:var(--k-warm);border-radius:5px}.waiting.progress>span{background:var(--k-muted)}.time{display:flex;align-items:center;gap:6px;color:var(--k-muted);font-size:11px;margin-top:12px;--mdc-icon-size:14px}
.features,.modes{display:grid;grid-template-columns:1fr 1fr 1.15fr;gap:4px;padding:4px;background:var(--k-soft);border-radius:14px;margin-top:14px}.feature,.mode{min-height:42px;border-radius:10px;font-size:11px;background:transparent;padding:6px 3px;white-space:nowrap}.feature[aria-pressed=true]{background:var(--k-card);color:var(--k-warm)}.mode{display:flex;align-items:center;justify-content:center;gap:4px;--mdc-icon-size:15px}.mode[aria-pressed=true]{background:var(--k-card);color:var(--k-cool)}
.air-temperature{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:23px 11px;text-align:center}.air-value{font-size:43px;line-height:1;letter-spacing:-1.8px;font-variant-numeric:tabular-nums}.air-degree{font-size:17px;vertical-align:top}.fan{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;font-size:11px;color:var(--k-muted)}.fan-label{display:flex;align-items:center;gap:7px;--mdc-icon-size:16px}.fan select{max-width:145px;min-height:36px;background:transparent;border:0;border-radius:8px;padding:7px 6px;font-size:11px}.fan option{background:var(--k-card);color:var(--k-text)}
.small-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.metric{position:relative;border-radius:21px;background:var(--k-card);padding:17px;min-width:0}.metric>ha-icon{position:absolute;right:14px;top:17px;color:var(--k-muted);--mdc-icon-size:17px}.metric-value{display:block;margin-top:10px;font-size:27px;font-variant-numeric:tabular-nums;letter-spacing:-.8px}.metric-value small{font-size:13px;letter-spacing:0;color:var(--k-muted)}.metric .secondary{padding-right:15px}.empty-caption{display:block;color:var(--k-muted);font-size:11px;margin-top:4px}
.status-dot{width:7px;height:7px;border-radius:50%;background:var(--k-muted);margin-right:5px}.status-dot.online{background:var(--k-accent)}.river-values{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:18px}.river-value{font-size:29px;line-height:1.2;font-variant-numeric:tabular-nums}.river-value small{font-size:14px}.power-values{font-size:16px;margin-top:5px;font-variant-numeric:tabular-nums}.text-button{display:flex;align-items:center;justify-content:space-between;width:100%;padding:15px 0 0;color:var(--k-muted);background:transparent;font-size:11px;min-height:38px;--mdc-icon-size:16px}
.links{display:grid;gap:8px}.link{display:flex;align-items:center;gap:12px;width:100%;padding:14px 17px;border-radius:18px;background:var(--k-card);text-align:left;color:var(--k-text);text-decoration:none;--mdc-icon-size:20px;min-height:67px}.link>ha-icon{flex-shrink:0;color:var(--k-muted)}.link .chevron{margin-left:auto;--mdc-icon-size:17px}.link strong{font-size:12px;font-weight:500}.link small{display:block;font-size:11px;font-weight:400;color:var(--k-muted);margin-top:3px}
nav{display:flex;justify-content:space-around;gap:5px;border-top:1px solid var(--k-line);margin-top:17px;padding-top:12px}.nav-button{display:flex;flex-direction:column;align-items:center;gap:5px;background:transparent;color:var(--k-muted);border-radius:14px;padding:8px 17px;font-size:11px;min-width:75px;--mdc-icon-size:20px}.nav-button[aria-pressed=true]{background:var(--k-accent-bg);color:var(--k-accent)}
.data-row{display:flex;justify-content:space-between;align-items:center;gap:15px;border-bottom:1px solid var(--k-line);padding:12px 0;font-size:12px;line-height:1.5}.data-row:last-child{border:0}.data-row>span:last-child{text-align:right;font-variant-numeric:tabular-nums}.subheading{font-size:11px;color:var(--k-muted);margin:6px 0 3px}.notice{font-size:12px;line-height:1.6;color:var(--k-muted);margin:0}.error{padding:12px 15px;border-radius:15px;background:var(--k-card);color:var(--k-danger);font-size:12px;line-height:1.5}.graph-slot{min-height:120px}.graph-slot>*{display:block}.button-row{display:flex;gap:8px;flex-wrap:wrap}.flat-button{background:var(--k-soft);border-radius:12px;min-height:44px;padding:10px 14px;font-size:12px}.wide-button{width:100%;text-align:left}.powered-note{font-size:11px;color:var(--k-muted);line-height:1.5}.screen [hidden]{display:none!important}
@media(max-width:380px){.screen{padding:20px 12px 12px;border-radius:23px}.panel{padding:14px}.heading{gap:8px}.device-icon{width:34px;height:34px}.current{font-size:47px}.adjust{gap:6px}.adjust .round{min-width:36px;width:36px;height:42px}.target{font-size:19px}h2{font-size:14px}.air-temperature{padding:22px 3px}.metric{padding:14px}.metric-value{font-size:25px}.feature,.mode{font-size:11px}.water-large{gap:8px}.data-row{gap:8px}}
@media(pointer:coarse){.feature,.mode,.fan select,.round,.adjust .round{min-height:44px}.adjust .round{min-width:40px;width:40px}}
.screen[data-layout=desktop]{max-width:none;min-height:calc(100vh - 56px);padding:28px;display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 1fr;gap:22px;border-radius:0}
.screen[data-layout=desktop] header{padding:0}.screen[data-layout=desktop] .header-icon{display:none}.desktop-caption{font-size:12px;color:var(--k-muted);margin:8px 0 0}
.screen[data-layout=desktop] nav{grid-column:2;grid-row:1;margin:0;padding:0;border:0;align-self:center}.screen[data-layout=desktop] main{grid-column:1/-1;min-width:0;align-content:start}
.desktop-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-areas:'water air overview' 'energy energy energy';gap:16px;align-items:start}
.desktop-water{grid-area:water}.desktop-air{grid-area:air}.desktop-overview{grid-area:overview;display:grid;gap:14px;min-width:0}.desktop-energy{grid-area:energy;min-width:0}.desktop-media{grid-area:media;min-width:0}
.desktop-water>.panel,.desktop-air>.panel{min-height:300px}.desktop-board .panel{padding:20px}.desktop-board .current{font-size:52px}.desktop-board .water-large{margin-top:30px;margin-bottom:25px}.desktop-board .heading{gap:8px}.desktop-board h2{font-size:14px}.desktop-board .target{font-size:19px}.desktop-board .adjust{gap:6px}.desktop-board .adjust .round{width:34px;min-width:34px;height:38px}.desktop-board .metric{padding:15px}.desktop-board .metric .secondary{padding-right:14px}.desktop-board .metric-value{font-size:26px}
.energy-heading{display:flex;justify-content:space-between;align-items:center;gap:12px}.power-now{font-size:20px;white-space:nowrap;font-variant-numeric:tabular-nums}.power-now small{font-size:11px;color:var(--k-muted)}.energy-stats{display:flex;gap:34px;margin:16px 0 10px}.energy-stats strong{display:block;font-size:24px;font-weight:400;margin-top:4px;font-variant-numeric:tabular-nums}.energy-stats strong small{font-size:11px;color:var(--k-muted)}.desktop-energy .graph-slot{min-height:180px}.desktop-energy .text-button{border-top:1px solid var(--k-line)}.desktop-media>.device-icon{margin-bottom:16px}.desktop-media .link{background:var(--k-soft);margin-top:22px;padding:12px}.desktop-media .notice{margin-top:14px}
.screen[data-columns=two] .desktop-board{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:'water air' 'overview overview' 'energy energy'}.screen[data-columns=two] .desktop-overview{grid-template-columns:1fr 1fr;align-items:stretch}.screen[data-columns=two] .desktop-overview>.small-grid{align-content:stretch}.screen[data-columns=two] .energy-heading{align-items:start;flex-direction:column}.screen[data-columns=two] .energy-stats{gap:16px;flex-wrap:wrap}.screen[data-columns=two]{padding:20px}
`;

class HomeDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._view = 'home';
    this._busyEntities = new Set();
    this._error = '';
    this._generation = 0;
    this._layout = 'mobile';
    this._columns = 'one';
    this._graphCards = new Map();
    this._graphSources = new Map();
    this._entitySignatures = new Map();
    this._pendingTargets = new Map();
    this.shadowRoot.addEventListener('click', event => this._click(event));
    this.shadowRoot.addEventListener('change', event => this._change(event));
  }

  connectedCallback() {
    this._resizeObserver = new ResizeObserver(entries => {
      const width = entries[0].contentRect.width;
      const layout = width >= 680 ? 'desktop' : 'mobile';
      const columns = width >= 1000 ? 'three' : width >= 680 ? 'two' : 'one';
      if (layout !== this._layout || columns !== this._columns) {
        this._layout = layout;
        this._columns = columns;
        this._render();
      }
    });
    this._resizeObserver.observe(this);
    if (this._config && this._hass && !this._rendered) this._render();
  }

  disconnectedCallback() {
    this._resizeObserver?.disconnect();
    this._resizeObserver = null;
    this._generation++;
    this._rendered = false;
    this._clearPendingTimers();
  }

  _clearPendingTimers() {
    for (const pending of this._pendingTargets.values()) clearTimeout(pending.timer);
    this._pendingTargets.clear();
    if (this._socketPending) clearTimeout(this._socketPending.timer);
    this._socketPending = null;
    this._busyEntities.clear();
  }

  _validatedConfig(config, entityKeys, stringKeys = []) {
    if (!config || typeof config !== 'object' || Array.isArray(config)) throw new Error('Card configuration must be an object.');
    const normalized = { ...config };
    for (const key of entityKeys) {
      const value = normalized[key];
      if (value === '' || value === null || value === undefined) normalized[key] = null;
      else if (typeof value !== 'string') throw new Error(`Configuration option "${key}" must be an entity ID or empty.`);
    }
    for (const key of stringKeys) {
      const value = normalized[key];
      if (value !== null && value !== undefined && typeof value !== 'string') throw new Error(`Configuration option "${key}" must be text.`);
    }
    return normalized;
  }

  setConfig(config) {
    const entityKeys = Object.keys(HOME_DASHBOARD_DEFAULTS);
    const normalized = this._validatedConfig(config, entityKeys);
    this._clearPendingTimers();
    this._generation++;
    this._entitySignatures.clear();
    this._config = { ...HOME_DASHBOARD_DEFAULTS, ...normalized };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const ids = this._entityIds();
    const changed=[];
    for(const id of new Set(ids)){
      const signature=JSON.stringify(hass.states[id]);
      if(this._entitySignatures.get(id)!==signature)changed.push(id);
      this._entitySignatures.set(id,signature);
    }
    const themeChanged=this._darkMode!==hass.themes?.darkMode;
    this._darkMode=hass.themes?.darkMode;
    for(const [entity,pending] of this._pendingTargets){
      if(changed.includes(entity)&&this._number(hass.states[entity]?.attributes?.temperature)===pending.temperature){clearTimeout(pending.timer);this._pendingTargets.delete(entity);}
    }
    if(!this._rendered)this._render();
    else if(changed.length||themeChanged)this._updateDynamic(changed,themeChanged);
  }

  getCardSize() { return this._view === 'home' ? 15 : 10; }
  static getStubConfig() { return { type: 'custom:home-dashboard' }; }
  _state(id) { return id ? this._hass?.states[id] : undefined; }
  _entityIds() { return Object.keys(HOME_DASHBOARD_DEFAULTS).map(key => this._config?.[key]).filter(Boolean); }
  _available(id) { const s = this._state(id); return !!s && !['unknown', 'unavailable'].includes(s.state); }
  _number(value) { return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value)) ? Number(value) : null; }
  _value(id) { return this._number(this._state(id)?.state); }
  _format(value, digits = 1) { return this._number(value) === null ? '—' : new Intl.NumberFormat('uk-UA', { maximumFractionDigits: digits }).format(Number(value)); }
  _escape(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c])); }
  _icon(name, className = '') { return `<ha-icon icon="mdi:${name}" class="${className}" aria-hidden="true"></ha-icon>`; }
  _busy(entity) { return !!entity&&this._busyEntities.has(entity); }
  _disabled(disabled,entity) { return disabled || this._busy(entity) ? 'disabled' : ''; }
  _airId() { return this._config?.air_entity || null; }
  _row(label, value, key=null) { return `<div class="data-row"><span>${this._escape(label)}</span><span>${key?`<span data-live="${key}">`:''}${this._escape(value)}${key?'</span>':''}</span></div>`; }
  _setText(selector,value,root=this.shadowRoot) { const el=root.querySelector(selector),text=String(value??''); if(el&&el.textContent!==text)el.textContent=text; }
  _setHidden(selector,hidden,root=this.shadowRoot) { const el=root.querySelector(selector),value=!!hidden; if(el&&el.hidden!==value)el.hidden=value; }
  _moreButton(entity, label) { return `<button class="flat-button wide-button" data-action="more" data-entity="${this._escape(entity)}" ${this._disabled(!this._state(entity),entity)}>${this._escape(label)}</button>`; }

  _boiler() {
    const c = this._config, state = this._state(c.boiler_entity), a = state?.attributes || {};
    const available = this._available(c.boiler_entity), on = available && state.state !== 'off', heating = on && (a.hvac_action === 'heating' || a.heating === true);
    const current = this._number(a.current_temperature), pendingTarget=this._pendingTargets.get(c.boiler_entity), target = pendingTarget?.temperature??this._number(a.temperature);
    const min = this._number(a.min_temp) ?? 30;
    const progress = current !== null && target !== null && target > min ? Math.min(100, Math.max(0, (current - min) / (target - min) * 100)) : 0;
    const h = this._value(c.boiler_hours), m = this._value(c.boiler_minutes);
    const remaining = c.boiler_entity?.startsWith('water_heater.') ? this._number(a.heating_time_remaining) : h !== null && m !== null && h >= 0 && m >= 0 ? h * 60 + m : null;
    const time = remaining !== null && remaining > 0 ? `${remaining >= 60 ? Math.floor(remaining / 60) + ' год ' : ''}${remaining % 60} хв` : '';
    const status = !state ? 'Не підключено' : !available ? 'Недоступний' : !on ? 'Вимкнено' : heating ? 'Нагрівання' : (a.hvac_action === 'idle' || a.keep_warm === true) ? 'Підтримання температури' : 'Увімкнено';
    const features = [[c.memo_entity, 'Memo U'], [c.mega_entity, 'Mega Water'], [c.sterilization_entity, 'Стерилізація']].map(([id,label]) =>
      `<button class="feature" data-action="feature" data-entity="${this._escape(id)}" aria-pressed="${this._state(id)?.state === 'on'}" aria-label="${label}${!this._state(id) ? ': не підключено' : ''}" title="${!this._state(id) ? 'Сутність не підключена' : label}" ${this._disabled(!this._available(id),id)}>${label}</button>`).join('');
    return `<article class="panel" aria-label="Бойлер" data-live-panel="boiler"><div class="panel-top"><div class="heading"><span class="device-icon warm">${this._icon('water-boiler')}</span><div><h2>Гаряча вода</h2><span class="secondary ${heating ? 'heating' : ''}" data-live="boiler-status">${status}</span></div></div><button class="icon-button ${on ? 'active-warm' : ''}" data-action="boiler-power" aria-label="${on ? 'Вимкнути' : 'Увімкнути'} бойлер" aria-pressed="${on}" ${this._disabled(!available,c.boiler_entity)}>${this._icon('power')}</button></div>
    <div class="water-large"><span class="current"><span data-live="boiler-current">${available ? this._format(current) : '—'}</span><small class="degree">°C</small></span><div class="setpoint"><span class="secondary">Нагріти до</span><div class="adjust"><button class="round" data-action="boiler-minus" aria-label="Зменшити температуру бойлера" ${this._disabled(!available || target === null || target <= min,c.boiler_entity)}>${this._icon('minus')}</button><span class="target"><span data-live="boiler-target">${this._format(target)}</span>°</span><button class="round" data-action="boiler-plus" aria-label="Збільшити температуру бойлера" ${this._disabled(!available || target === null || target >= (this._number(a.max_temp) ?? 80),c.boiler_entity)}>${this._icon('plus')}</button></div><span class="secondary pending-hint" data-live="boiler-pending" data-pending="${!!pendingTarget}" aria-hidden="${!pendingTarget}" role="status">Очікує підтвердження</span></div></div>
    <div class="progress ${heating ? '' : 'waiting'}" data-live="boiler-progress" role="progressbar" aria-label="Температура води до заданої" aria-valuenow="${Math.round(progress)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${progress}%"></span></div>
    <div class="time" data-live="boiler-time" ${heating&&time?'':'hidden'}>${this._icon('clock-outline')}<span>До нагрівання · ${time}</span></div><div class="features" role="group" aria-label="Режими бойлера">${features}</div></article>`;
  }

  _air() {
    const id = this._airId(), state = this._state(id), a = state?.attributes || {}, available = this._available(id), on = available && state.state !== 'off';
    const modes = a.hvac_modes || [], target = this._pendingTargets.get(id)?.temperature??this._number(a.temperature), room = this._number(a.current_temperature);
    const names = { cool:'Охолодження', heat:'Обігрів', dry:'Осушення', fan_only:'Вентиляція', auto:'Авто', heat_cool:'Авто' };
    const status = !state ? 'Не підключений до HA' : !available ? 'Недоступний' : on ? (names[state.state] || 'Увімкнений') : 'Вимкнений';
    const fanModes = a.fan_modes || [], fanNames = { auto:'Авто', low:'Тихо', medium:'Середня', high:'Висока', quiet:'Тихо' };
    const modesHtml = [['cool','snowflake','Холод'], ['heat','white-balance-sunny','Тепло'], ['dry','water-outline','Осушення']].map(([mode,icon,label]) => `<button class="mode" data-action="air-mode" data-mode="${mode}" aria-pressed="${state?.state === mode}" ${this._disabled(!available || !modes.includes(mode),id)}>${this._icon(icon)}${label}</button>`).join('');
    const fanOptions = fanModes.length ? fanModes.map(mode => `<option value="${this._escape(mode)}" ${a.fan_mode === mode ? 'selected' : ''}>${this._escape(fanNames[mode] || mode)}</option>`).join('') : '<option>Недоступно</option>';
    return `<article class="panel" aria-label="Кондиціонер" data-live-panel="air"><div class="panel-top"><div class="heading"><span class="device-icon cool">${this._icon('air-conditioner')}</span><div><h2>Кондиціонер</h2><span class="secondary"><span data-live="air-status">${status}</span><span data-live="air-room">${room !== null && available ? ' · у кімнаті ' + this._format(room) + ' °C' : ''}</span></span></div></div><button class="icon-button ${on ? 'active-cool' : ''}" data-action="air-power" aria-label="${on ? 'Вимкнути' : 'Увімкнути'} кондиціонер" aria-pressed="${on}" ${this._disabled(!available,id)}>${this._icon('power')}</button></div>
    <div class="air-temperature"><button class="round" data-action="air-minus" aria-label="Зменшити температуру кондиціонера" ${this._disabled(!available || target === null || target <= (this._number(a.min_temp) ?? 16),id)}>${this._icon('minus')}</button><div><span class="air-value" data-live="air-target">${available ? this._format(target) : '—'}</span><span class="air-degree">°C</span><span class="secondary">Задана температура</span><span class="secondary pending-hint" data-live="air-pending" data-pending="${this._pendingTargets.has(id)}" aria-hidden="${!this._pendingTargets.has(id)}" role="status">Очікує підтвердження</span></div><button class="round" data-action="air-plus" aria-label="Збільшити температуру кондиціонера" ${this._disabled(!available || target === null || target >= (this._number(a.max_temp) ?? 30),id)}>${this._icon('plus')}</button></div>
    <div class="modes" role="group" aria-label="Режим кондиціонера">${modesHtml}</div><div class="fan"><span class="fan-label">${this._icon('fan')}Вентилятор</span><select data-action="air-fan" aria-label="Швидкість вентилятора кондиціонера" ${this._disabled(!available || !fanModes.length,id)}>${fanOptions}</select></div></article>`;
  }

  _climateMetrics() {
    const roomId = this._config.room_temperature_entity, humidityId = this._config.humidity_entity;
    const air = this._state(this._airId()), fallback = this._available(this._airId()) ? this._number(air?.attributes.current_temperature) : null;
    const temperature = this._available(roomId) ? this._value(roomId) : fallback;
    const humidity = this._available(humidityId) ? this._value(humidityId) : null;
    return `<div class="small-grid" data-live-panel="metrics"><div class="metric">${this._icon('thermometer')}<span class="secondary">${this._escape(this._config.room_temperature_label || 'Кімната')}</span><span class="metric-value"><span data-live="room-temperature">${this._format(temperature)}</span> <small>°C</small></span><span class="empty-caption" data-live="room-temperature-empty" ${temperature===null?'':'hidden'}>Датчик не підключено</span></div><div class="metric">${this._icon('water-percent')}<span class="secondary">${this._escape(this._config.humidity_label || 'Вологість')}</span><span class="metric-value"><span data-live="humidity">${this._format(humidity)}</span> <small>%</small></span><span class="empty-caption" data-live="humidity-empty" ${humidity===null?'':'hidden'}>Датчик не підключено</span></div></div>`;
  }

  _river() {
    const c = this._config, online = this._state(c.river_status)?.state === 'online';
    return `<article class="panel" aria-label="EcoFlow" data-live-panel="river"><div class="panel-top"><div class="heading"><span class="device-icon neutral">${this._icon('battery-charging-outline')}</span><div><h2>EcoFlow RIVER Max</h2><span class="secondary" data-live="river-status">${online ? 'Онлайн' : 'Станція офлайн'}</span></div></div><span class="status-dot ${online ? 'online' : ''}" data-live="river-dot" aria-label="${online ? 'Онлайн' : 'Офлайн'}"></span></div>
    <div class="river-values" data-live="river-values" ${online?'':'hidden'}><div><span class="river-value"><span data-live="river-battery">${this._format(this._value(c.river_battery))}</span><small>%</small></span><span class="secondary">Заряд станції</span></div><div><span class="secondary">Вхід / вихід</span><div class="power-values"><span data-live="river-input">${this._format(this._value(c.river_input),0)}</span> / <span data-live="river-output">${this._format(this._value(c.river_output),0)}</span> Вт</div></div></div>
    <button class="text-button" data-action="view-battery">Батареї та історія${this._icon('arrow-top-right')}</button></article>`;
  }

  _home() {
    if (this._layout === 'desktop') return this._desktopHome();
    return this._boiler() + this._air() + this._climateMetrics() + this._river() + `<div class="links"><button class="link" data-action="view-energy">${this._icon('chart-line')}<span><strong>Енергія</strong><small>Бойлер · <span data-live="energy-daily">${this._format(this._value(this._config.energy_daily),2)}</span> кВт·год сьогодні</small></span>${this._icon('chevron-right','chevron')}</button></div>`;
  }

  _desktopHome() {
    const c = this._config;
    return `<div class="desktop-board"><div class="desktop-water">${this._boiler()}</div><div class="desktop-air">${this._air()}</div><aside class="desktop-overview" aria-label="Стан дому">${this._river()}${this._climateMetrics()}</aside>
    <article class="panel desktop-energy" aria-label="Енергія бойлера"><div class="energy-heading"><div><h2>Споживання бойлера</h2><span class="secondary">Потужність та історія</span></div><span class="power-now"><span data-live="power">${this._format(this._value(c.power_entity),0)}</span> <small>Вт зараз</small></span></div><div class="energy-stats"><div><span class="secondary">Сьогодні</span><strong><span data-live="energy-daily">${this._format(this._value(c.energy_daily),2)}</span> <small>кВт·год</small></strong></div><div><span class="secondary">Цього місяця</span><strong><span data-live="energy-monthly">${this._format(this._value(c.energy_monthly),2)}</span> <small>кВт·год</small></strong></div></div><div class="graph-slot" data-graph="boiler"><span class="secondary">Завантаження історії…</span></div><button class="text-button" data-action="view-energy">Детальні показники${this._icon('arrow-top-right')}</button></article>
</div>`;
  }

  _energy() {
    const c=this._config;
    return `<div class="small-grid"><div class="metric"><span class="secondary">Сьогодні</span><span class="metric-value"><span data-live="energy-daily">${this._format(this._value(c.energy_daily),2)}</span> <small>кВт·год</small></span></div><div class="metric"><span class="secondary">Цього місяця</span><span class="metric-value"><span data-live="energy-monthly">${this._format(this._value(c.energy_monthly),2)}</span> <small>кВт·год</small></span></div></div><article class="panel"><h2>Розетка бойлера</h2><div class="data-row"><span>Потужність зараз</span><span><span data-live="power">${this._format(this._value(c.power_entity),0)}</span> Вт</span></div><div class="data-row"><span>Напруга</span><span><span data-live="voltage">${this._format(this._value(c.voltage_entity),1)}</span> В</span></div><div class="data-row"><span>Струм</span><span><span data-live="current">${this._format(this._value(c.current_entity),2)}</span> А</span></div><div class="data-row"><span>Від початку обліку</span><span><span data-live="energy-total">${this._format(this._value(c.energy_total),2)}</span> кВт·год</span></div></article><div class="graph-slot" data-graph="boiler"><span class="secondary">Завантаження історії…</span></div><div class="button-row">${this._moreButton(c.energy_daily,'Історія за день')}${this._moreButton(c.energy_monthly,'Історія за місяць')}</div>`;
  }

  _batteryDetails() {
    const online=this._state(this._config.river_status)?.state==='online';
    const reading=(suffix,unit,digits=1,positive=false)=>{
      const n=this._value(null+suffix);
      return online && n!==null && (!positive || n>0) ? this._format(n,digits)+(unit?' '+unit:'') : '—';
    };
    const battery=(slave)=>{
      const p=slave?'slave_':'', id=slave?'slave':'main';
      return `<article class="panel"><h2>${slave?'Додаткова батарея':'Основна батарея'}</h2>${this._row('Заряд',reading(slave?'slave_battery_level':'main_battery_level','%'),`battery-${id}-level`)}${this._row('Повна ємність',reading(slave?'slave_full_capacity':'main_full_capacity','мА·год',0,true),`battery-${id}-full`)}${this._row('Залишкова ємність',reading(slave?'slave_remain_capacity':'main_remain_capacity','мА·год',0),`battery-${id}-remain`)}${this._row('Напруга батареї',reading(p+'battery_volts','В',3,true),`battery-${id}-volts`)}${this._row('Струм батареї',reading(p+'battery_current','мА',0),`battery-${id}-current`)}${this._row('Комірки · мін. / макс.',reading(p+'min_cell_volts','В',3,true)+' / '+reading(p+'max_cell_volts','В',3,true),`battery-${id}-cells`)}${this._row('Температури · мін. / макс.',reading(p+'min_cell_temperature','°C')+' / '+reading(p+'max_cell_temperature','°C'),`battery-${id}-temps`)}${this._row('Цикли',reading(p+'cycles','',0),`battery-${id}-cycles`)}</article>`;
    };
    return `<article class="panel" data-live="river-offline-note" ${online?'hidden':''}><p class="notice">Станція офлайн. Поточні вимірювання приховані; попередні записи доступні на графіках.</p></article>${battery(false)}${battery(true)}<div class="graph-slot" data-graph="river-current"></div><div class="graph-slot" data-graph="river-cells"></div>`;
  }

  _devices() {
    const c=this._config;
    return `<article class="panel"><h2>Керування та подробиці</h2><div class="links" style="margin-top:15px">${this._moreButton(c.boiler_entity,'Бойлер Midea')}${this._moreButton(this._airId(),'Кондиціонер Cooper&Hunter')}${this._moreButton(c.memo_entity,'Memo U')}${this._moreButton(c.sterilization_entity,'Стерилізація')}${this._moreButton(c.river_status,'EcoFlow RIVER Max')}</div></article><article class="panel"><h2>Підключення</h2>${this._row('Кондиціонер',this._state(this._airId())?'Додано':'Ще не додано в HA','device-air')}${this._row('Кімнатні датчики',this._state(c.room_temperature_entity)?'Додано':'Ще не підключено','device-room')}${this._row('Mega Water',this._state(c.mega_entity)?'Додано':'Окремої сутності немає','device-mega')}</article>`;
  }

  _updateDynamic(changedIds=null,themeChanged=false,serviceEntity=null) {
    const all=changedIds===null,changed=new Set(changedIds||[]),has=id=>!!id&&(all||changed.has(id)),boiler=this._config.boiler_entity,air=this._airId();
    if(all||themeChanged)this.toggleAttribute('dark',!!this._hass?.themes?.darkMode);
    this._setText('[data-live="error"]',this._error);
    this._setHidden('[data-live="error"]',!this._error);
    if(this._view==='home'){
      const features=[this._config.memo_entity,this._config.mega_entity,this._config.sterilization_entity];
      if(all||has(boiler)||has(this._config.boiler_hours)||has(this._config.boiler_minutes)||serviceEntity===boiler||features.some(id=>has(id)||serviceEntity===id))this._updateBoiler();
      if(all||has(air)||serviceEntity===air)this._updateAir();
      if(all||has(air)||has(this._config.room_temperature_entity)||has(this._config.humidity_entity))this._updateMetrics();
      if(all||[this._config.river_status,this._config.river_battery,this._config.river_input,this._config.river_output].some(has))this._updateRiver();
      if(all||[this._config.power_entity,this._config.energy_daily,this._config.energy_monthly].some(has))this._updateEnergy();
    } else if(this._view==='energy'){
      if(all||[this._config.power_entity,this._config.voltage_entity,this._config.current_entity,this._config.energy_total,this._config.energy_daily,this._config.energy_monthly].some(has))this._updateEnergy();
    } else if(this._view==='battery'){
      const riverChanged=all||[this._config.river_status,this._config.river_battery,this._config.river_input,this._config.river_output].some(has);
      if(riverChanged){this._updateRiver();this._updateBattery();}
    } else if(this._view==='devices'){
      if(all||has(air)||has(this._config.room_temperature_entity)||has(this._config.mega_entity))this._updateDevices();
    }
    for(const button of this.shadowRoot.querySelectorAll('[data-action="more"]')){
      if(all||has(button.dataset.entity)||serviceEntity===button.dataset.entity)button.disabled=!this._state(button.dataset.entity)||this._busy(button.dataset.entity);
    }
    for(const [key,card] of this._graphCards){
      if(card.isConnected&&(all||themeChanged||(this._graphSources.get(key)||[]).some(has)))card.hass=this._hass;
    }
  }

  _updateBoiler() {
    const panel=this.shadowRoot.querySelector('[data-live-panel="boiler"]');
    if(!panel)return;
    const id=this._config.boiler_entity,state=this._state(id),a=state?.attributes||{},available=this._available(id),on=available&&state.state!=='off';
    const pending=this._pendingTargets.get(id),target=pending?.temperature??this._number(a.temperature),current=this._number(a.current_temperature);
    const min=this._number(a.min_temp)??30,max=this._number(a.max_temp)??80,heating=on&&(a.hvac_action==='heating'||a.heating===true);
    const progress=current!==null&&target!==null&&target>min?Math.min(100,Math.max(0,(current-min)/(target-min)*100)):0;
    const h=this._value(this._config.boiler_hours),m=this._value(this._config.boiler_minutes);
    const remaining=id?.startsWith('water_heater.')?this._number(a.heating_time_remaining):h!==null&&m!==null&&h>=0&&m>=0?h*60+m:null;
    const time=remaining!==null&&remaining>0?`${remaining>=60?Math.floor(remaining/60)+' год ':''}${remaining%60} хв`:'';
    const status=!state?'Не підключено':!available?'Недоступний':!on?'Вимкнено':heating?'Нагрівання':(a.hvac_action==='idle'||a.keep_warm===true)?'Підтримання температури':'Увімкнено';
    this._setText('[data-live="boiler-status"]',status,panel);
    panel.querySelector('[data-live="boiler-status"]')?.classList.toggle('heating',heating);
    this._setText('[data-live="boiler-current"]',available?this._format(current):'—',panel);
    this._setText('[data-live="boiler-target"]',this._format(target),panel);
    const pendingHint=panel.querySelector('[data-live="boiler-pending"]');if(pendingHint){pendingHint.dataset.pending=String(!!pending);pendingHint.setAttribute('aria-hidden',String(!pending));}
    const bar=panel.querySelector('[data-live="boiler-progress"] span');if(bar)bar.style.width=`${progress}%`;
    const progressEl=panel.querySelector('[data-live="boiler-progress"]');if(progressEl){progressEl.setAttribute('aria-valuenow',String(Math.round(progress)));progressEl.classList.toggle('waiting',!heating);}
    const timeEl=panel.querySelector('[data-live="boiler-time"]');if(timeEl){this._setHidden('[data-live="boiler-time"]',!heating||!time,panel);this._setText('[data-live="boiler-time"] span',time?`До нагрівання · ${time}`:'',panel);}
    const power=panel.querySelector('[data-action="boiler-power"]');if(power){power.disabled=!available||this._busy(id);power.setAttribute('aria-pressed',String(on));power.setAttribute('aria-label',`${on?'Вимкнути':'Увімкнути'} бойлер`);power.classList.toggle('active-warm',on);}
    const minus=panel.querySelector('[data-action="boiler-minus"]'),plus=panel.querySelector('[data-action="boiler-plus"]');
    if(minus)minus.disabled=!available||target===null||target<=min||this._busy(id);
    if(plus)plus.disabled=!available||target===null||target>=max||this._busy(id);
    for(const button of panel.querySelectorAll('[data-action="feature"]')){const feature=this._state(button.dataset.entity);button.disabled=!this._available(button.dataset.entity)||this._busy(button.dataset.entity);button.setAttribute('aria-pressed',String(feature?.state==='on'));button.setAttribute('aria-label',`${button.textContent.trim()}${!feature?': не підключено':''}`);}
  }

  _updateAir() {
    const panel=this.shadowRoot.querySelector('[data-live-panel="air"]');if(!panel)return;
    const id=this._airId(),state=this._state(id),a=state?.attributes||{},available=this._available(id),on=available&&state.state!=='off';
    const modes=a.hvac_modes||[],target=this._pendingTargets.get(id)?.temperature??this._number(a.temperature),room=this._number(a.current_temperature);
    const names={cool:'Охолодження',heat:'Обігрів',dry:'Осушення',fan_only:'Вентиляція',auto:'Авто',heat_cool:'Авто'};
    this._setText('[data-live="air-status"]',!state?'Не підключений до HA':!available?'Недоступний':on?(names[state.state]||'Увімкнений'):'Вимкнений',panel);
    this._setText('[data-live="air-room"]',room!==null&&available?` · у кімнаті ${this._format(room)} °C`:'',panel);
    this._setText('[data-live="air-target"]',available?this._format(target):'—',panel);
    const pendingHint=panel.querySelector('[data-live="air-pending"]'),pending=!!this._pendingTargets.get(id);if(pendingHint){pendingHint.dataset.pending=String(pending);pendingHint.setAttribute('aria-hidden',String(!pending));}
    const power=panel.querySelector('[data-action="air-power"]');if(power){power.disabled=!available||this._busy(id);power.setAttribute('aria-pressed',String(on));power.setAttribute('aria-label',`${on?'Вимкнути':'Увімкнути'} кондиціонер`);power.classList.toggle('active-cool',on);}
    const min=this._number(a.min_temp)??16,max=this._number(a.max_temp)??30;
    const minus=panel.querySelector('[data-action="air-minus"]'),plus=panel.querySelector('[data-action="air-plus"]');
    if(minus)minus.disabled=!available||target===null||target<=min||this._busy(id);
    if(plus)plus.disabled=!available||target===null||target>=max||this._busy(id);
    for(const button of panel.querySelectorAll('[data-action="air-mode"]')){const mode=button.dataset.mode;button.disabled=!available||!modes.includes(mode)||this._busy(id);button.setAttribute('aria-pressed',String(state?.state===mode));}
    const fan=panel.querySelector('[data-action="air-fan"]');if(fan){
      const fanModes=a.fan_modes||[],currentModes=Array.from(fan.options).map(option=>option.value).filter(Boolean);
      if(fanModes.join('|')!==currentModes.join('|')){
        fan.replaceChildren();
        if(fanModes.length){const names={auto:'Авто',low:'Тихо',medium:'Середня',high:'Висока',quiet:'Тихо'};for(const mode of fanModes){const option=fan.ownerDocument.createElement('option');option.value=mode;option.textContent=names[mode]||mode;fan.append(option);}}
        else{const option=fan.ownerDocument.createElement('option');option.textContent='Недоступно';fan.append(option);}
      }
      fan.disabled=!available||!fanModes.length||this._busy(id);if(fanModes.includes(a.fan_mode))fan.value=a.fan_mode;
    }
  }

  _updateMetrics() {
    const roomId=this._config.room_temperature_entity,humidityId=this._config.humidity_entity;
    const air=this._state(this._airId()),fallback=this._available(this._airId())?this._number(air?.attributes.current_temperature):null;
    const temperature=this._available(roomId)?this._value(roomId):fallback,humidity=this._available(humidityId)?this._value(humidityId):null;
    this._setText('[data-live="room-temperature"]',this._format(temperature));this._setHidden('[data-live="room-temperature-empty"]',temperature!==null);
    this._setText('[data-live="humidity"]',this._format(humidity));this._setHidden('[data-live="humidity-empty"]',humidity!==null);
  }

  _updateRiver() {
    const c=this._config,online=this._state(c.river_status)?.state==='online';
    this._setText('[data-live="river-status"]',online?'Онлайн':'Станція офлайн');
    const dot=this.shadowRoot.querySelector('[data-live="river-dot"]');if(dot){dot.classList.toggle('online',online);dot.setAttribute('aria-label',online?'Онлайн':'Офлайн');}
    this._setHidden('[data-live="river-values"]',!online);this._setHidden('[data-live="river-offline-note"]',online);
    this._setText('[data-live="river-battery"]',this._format(this._value(c.river_battery)));
    this._setText('[data-live="river-input"]',this._format(this._value(c.river_input),0));this._setText('[data-live="river-output"]',this._format(this._value(c.river_output),0));
  }

  _updateEnergy() {
    const c=this._config;
    this._setText('[data-live="power"]',this._format(this._value(c.power_entity),0));
    this._setText('[data-live="voltage"]',this._format(this._value(c.voltage_entity),1));this._setText('[data-live="current"]',this._format(this._value(c.current_entity),2));
    this._setText('[data-live="energy-total"]',this._format(this._value(c.energy_total),2));
    this._setText('[data-live="energy-daily"]',this._format(this._value(c.energy_daily),2));this._setText('[data-live="energy-monthly"]',this._format(this._value(c.energy_monthly),2));
  }

  _updateBattery() {
    const online=this._state(this._config.river_status)?.state==='online';
    const reading=(suffix,unit,digits=1,positive=false)=>{const n=this._value(`sensor.river_${suffix}`);return online&&n!==null&&(!positive||n>0)?this._format(n,digits)+(unit?' '+unit:''):'—';};
    const values={
      'battery-main-level':reading('main_battery_level','%'),'battery-main-full':reading('main_full_capacity','мА·год',0,true),'battery-main-remain':reading('main_remain_capacity','мА·год',0),'battery-main-volts':reading('battery_volts','В',3,true),'battery-main-current':reading('battery_current','мА',0),'battery-main-cells':reading('min_cell_volts','В',3,true)+' / '+reading('max_cell_volts','В',3,true),'battery-main-temps':reading('min_cell_temperature','°C')+' / '+reading('max_cell_temperature','°C'),'battery-main-cycles':reading('cycles','',0),
      'battery-slave-level':reading('slave_battery_level','%'),'battery-slave-full':reading('slave_full_capacity','мА·год',0,true),'battery-slave-remain':reading('slave_remain_capacity','мА·год',0),'battery-slave-volts':reading('slave_battery_volts','В',3,true),'battery-slave-current':reading('slave_battery_current','мА',0),'battery-slave-cells':reading('slave_min_cell_volts','В',3,true)+' / '+reading('slave_max_cell_volts','В',3,true),'battery-slave-temps':reading('slave_min_cell_temperature','°C')+' / '+reading('slave_max_cell_temperature','°C'),'battery-slave-cycles':reading('slave_cycles','',0)
    };
    for(const [key,value] of Object.entries(values))this._setText(`[data-live="${key}"]`,value);
  }

  _updateDevices() {
    const id=this._airId(),room=this._config.room_temperature_entity,humidity=this._config.humidity_entity,mega=this._config.mega_entity;
    this._setText('[data-live="device-air"]',this._state(id)?'Додано':'Ще не додано в HA');
    this._setText('[data-live="device-room"]',this._state(room)?'Додано':'Ще не підключено');
    this._setText('[data-live="device-mega"]',this._state(mega)?'Додано':'Окремої сутності немає');
  }

  _render() {
    if (!this._config || !this._hass) return;
    const focused=this.shadowRoot.activeElement;
    const focusAction=focused?.dataset.action, focusEntity=focused?.dataset.entity;
    this.toggleAttribute('dark',!!this._hass.themes?.darkMode);
    const names={home:'Дім',energy:'Енергія',battery:'EcoFlow',devices:'Пристрої'};
    const content=this._view==='energy'?this._energy():this._view==='battery'?this._batteryDetails():this._view==='devices'?this._devices():this._home();
    const nav=[['home','home-outline','Дім'],['energy','lightning-bolt-outline','Енергія'],['devices','tune','Пристрої']].map(([view,icon,label])=>`<button class="nav-button" data-action="view-${view}" aria-pressed="${this._view===view}">${this._icon(icon)}${label}</button>`).join('');
    this.shadowRoot.innerHTML=`<style>${HOME_DASHBOARD_STYLE}.pending-hint{min-height:17px;visibility:hidden}.pending-hint[data-pending="true"]{visibility:visible}.live-error{position:fixed;z-index:20;left:50%;bottom:18px;transform:translateX(-50%);width:min(440px,calc(100vw - 32px));box-shadow:0 8px 24px rgba(0,0,0,.18)}</style><ha-card><div class="screen" data-layout="${this._layout}" data-columns="${this._columns}"><header><div><h1>${names[this._view]}</h1></div>${this._view==='home'?this._icon('home-heart','header-icon'):'<button class="icon-button" data-action="view-home" aria-label="Повернутися на головну">'+this._icon('arrow-left')+'</button>'}</header><main><div class="error live-error" role="alert" data-live="error" ${this._error?'':'hidden'}>${this._escape(this._error)}</div>${content}</main><nav aria-label="Розділи панелі">${nav}</nav></div></ha-card>`;
    this._rendered=true;
    this._updateDynamic();
    if(focusAction){const button=Array.from(this.shadowRoot.querySelectorAll('[data-action]')).find(el=>el.dataset.action===focusAction&&el.dataset.entity===focusEntity);if(button&&!button.disabled)button.focus({preventScroll:true});}
    const generation=++this._generation;
    this._mountGraphs(generation);
  }

  async _mountGraphs(generation) {
    const slots=Array.from(this.shadowRoot.querySelectorAll('[data-graph]'));
    if(!slots.length)return;
    try {
      if(!window.loadCardHelpers)throw new Error('History cards unavailable');
      const helpers=await window.loadCardHelpers();
      if(generation!==this._generation)return;
      const definitions={
        boiler:{title:'Потужність бойлера · 24 години',entities:[this._config.power_entity]},
        'river-current':{title:'Струм батарей · 24 години',entities:[{entity:null,name:'Основна'},{entity:null,name:'Додаткова'}]},
        'river-cells':{title:'Напруги комірок · 24 години',entities:[{entity:null,name:'Осн. мін.'},{entity:null,name:'Осн. макс.'},{entity:null,name:'Дод. мін.'},{entity:null,name:'Дод. макс.'}]},
      };
      if(this._layout==='desktop'&&this._view==='home')definitions.boiler={entities:[this._config.power_entity],show_names:false,grid_options:{rows:4}};
      for(const slot of slots){
        const key=JSON.stringify(definitions[slot.dataset.graph]);
        let card=this._graphCards.get(key);
        if(!card){card=helpers.createCardElement({type:'history-graph',hours_to_show:24,...definitions[slot.dataset.graph]});this._graphCards.set(key,card);}
        this._graphSources.set(key,definitions[slot.dataset.graph].entities.map(entity=>typeof entity==='string'?entity:entity.entity));
        card.style.height=this._layout==='desktop'&&this._view==='home'?'200px':'';
        card.hass=this._hass;
        slot.replaceChildren(card);
      }
    } catch {
      if(generation!==this._generation)return;
      for(const slot of slots)slot.innerHTML='<span class="secondary">Історію можна відкрити через подробиці відповідної сутності.</span>';
    }
  }

  async _service(domain,service,data,pendingTarget=null) {
    const entity=pendingTarget?.entity||data.entity_id;
    if(this._busy(entity))return;
    const generation=this._generation;
    this._busyEntities.add(entity);this._error='';this._updateDynamic([],false,entity);
    try { await this._hass.callService(domain,service,data); }
    catch(error){
      if(generation!==this._generation)return;
      if(pendingTarget&&this._pendingTargets.get(pendingTarget.entity)===pendingTarget){clearTimeout(pendingTarget.timer);this._pendingTargets.delete(pendingTarget.entity);}
      this._error=error?.message||'Команду не виконано. Перевірте з’єднання з пристроєм.';
    }
    finally{if(generation===this._generation){this._busyEntities.delete(entity);this._updateDynamic([],false,entity);}}
  }

  _temperature(entity,delta) {
    if(this._busy(entity)||!this._available(entity))return;
    const a=this._state(entity).attributes, value=this._pendingTargets.get(entity)?.temperature??this._number(a.temperature);
    if(value===null)return;
    const step=this._number(a.target_temp_step)??1,min=this._number(a.min_temp),max=this._number(a.max_temp);
    const temperature=Number(Math.min(max??Infinity,Math.max(min??-Infinity,value+delta*step)).toFixed(2));
    if(temperature!==value){
      const previous=this._pendingTargets.get(entity);if(previous)clearTimeout(previous.timer);
      const pending={temperature,timer:null};
      pending.timer=setTimeout(()=>{
        if(this._pendingTargets.get(entity)!==pending)return;
        this._pendingTargets.delete(entity);
        const name=this._state(entity)?.attributes?.friendly_name||entity;
        this._error=`${name} не підтвердив нову температуру за 15 секунд. Показано останнє значення від пристрою.`;
        this._updateDynamic([],false,entity);
      },15000);
      this._pendingTargets.set(entity,pending);
      this._updateDynamic([],false,entity);
      this._service(entity.split('.')[0],'set_temperature',{entity_id:entity,temperature},Object.assign(pending,{entity}));
    }
  }

  _click(event) {
    const button=event.target.closest('button[data-action]');
    if(!button||button.disabled)return;
    const action=button.dataset.action,c=this._config;
    if(action.startsWith('view-')){this._view=action.slice(5);this._error='';this._render();this.shadowRoot.querySelector('h1')?.scrollIntoView({block:'nearest'});return;}
    if(action==='more'){
      this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:button.dataset.entity},bubbles:true,composed:true}));return;
    }
    if(action==='boiler-plus'||action==='boiler-minus'){this._temperature(c.boiler_entity,action.endsWith('plus')?1:-1);return;}
    if(action==='air-plus'||action==='air-minus'){this._temperature(this._airId(),action.endsWith('plus')?1:-1);return;}
    if(action==='feature'&&this._available(button.dataset.entity)){this._service('switch','toggle',{entity_id:button.dataset.entity});return;}
    if(action==='boiler-power'&&this._available(c.boiler_entity)){
      if(c.boiler_entity?.startsWith('water_heater.'))this._service('water_heater',this._state(c.boiler_entity).state==='off'?'turn_on':'turn_off',{entity_id:c.boiler_entity});
      else this._service('climate','set_hvac_mode',{entity_id:c.boiler_entity,hvac_mode:this._state(c.boiler_entity).state==='off'?'heat':'off'});return;
    }
    const air=this._airId();
    if(action==='air-mode'&&this._available(air)&&(this._state(air).attributes.hvac_modes||[]).includes(button.dataset.mode)){
      this._service('climate','set_hvac_mode',{entity_id:air,hvac_mode:button.dataset.mode});return;
    }
    if(action==='air-power'&&this._available(air)){
      this._service('climate',this._state(air).state==='off'?'turn_on':'turn_off',{entity_id:air});
    }
  }

  _change(event) {
    if(event.target.dataset.action!=='air-fan')return;
    const id=this._airId(),value=event.target.value;
    if(this._available(id)&&(this._state(id).attributes.fan_modes||[]).includes(value))this._service('climate','set_fan_mode',{entity_id:id,fan_mode:value});
  }
}

if(!customElements.get('home-dashboard'))customElements.define('home-dashboard',HomeDashboard);

;
customElements.whenDefined('home-dashboard').then(() => {
const HOME_DEVICE_CARD_STYLE = ":host{display:block;color-scheme:light;--k-bg:#f4f3ef;--k-card:#fff;--k-text:#26322e;--k-muted:#64716b;--k-line:#e5e8e1;--k-soft:#edf0eb;--k-warm:#a46135;--k-warm-bg:#fbefe3;--k-cool:#386d7b;--k-cool-bg:#e9f2f3;--k-accent:#55765f;--k-accent-bg:#e8f0e7;--k-danger:#a53333}\n:host([dark]){color-scheme:dark;--k-bg:#171a1c;--k-card:#24282b;--k-text:#eef1ed;--k-muted:#abb6af;--k-line:#363d3b;--k-soft:#303735;--k-warm:#efb185;--k-warm-bg:#3b3028;--k-cool:#94cbd3;--k-cool-bg:#26373c;--k-accent:#a5cfaf;--k-accent-bg:#2d3e32;--k-danger:#ffb4ab}\n*{box-sizing:border-box}ha-card{display:block;background:transparent;box-shadow:none;border:0;border-radius:0;color:var(--k-text);font-family:var(--primary-font-family,system-ui,sans-serif)}\n.screen{max-width:440px;width:100%;margin:0 auto;background:var(--k-bg);border-radius:28px;padding:24px 17px 12px;min-height:360px}\nheader{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 6px 19px}.eyebrow{font-size:11px;letter-spacing:2px;color:var(--k-muted)}h1{font-size:31px;line-height:1.2;letter-spacing:-1px;font-weight:500;margin:4px 0 0}h2{font-size:15px;line-height:1.4;font-weight:500;letter-spacing:-.2px;margin:0}h3{font-size:14px;font-weight:500;margin:0 0 12px}.header-icon{color:var(--k-accent);--mdc-icon-size:23px}\nmain{display:grid;gap:13px}.panel{padding:17px;border-radius:23px;background:var(--k-card)}.panel-top{display:flex;align-items:center;justify-content:space-between;gap:9px}.heading{display:flex;align-items:center;gap:10px;min-width:0}.device-icon{height:39px;width:39px;flex-shrink:0;border-radius:14px;display:grid;place-items:center;--mdc-icon-size:21px}.warm{background:var(--k-warm-bg);color:var(--k-warm)}.cool{background:var(--k-cool-bg);color:var(--k-cool)}.neutral{background:var(--k-soft);color:var(--k-muted)}\n.secondary{display:block;color:var(--k-muted);font-size:11px;line-height:1.5;margin-top:2px}.heating{color:var(--k-warm)}button,select{font:inherit;font-size:12px;color:inherit}button{border:0;cursor:pointer}button:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid var(--k-accent);outline-offset:3px}button:disabled,select:disabled{cursor:default;opacity:.42}button[disabled] ha-icon{opacity:.7}.icon-button,.round{display:grid;place-items:center;width:44px;height:44px;min-width:44px;border-radius:50%;background:var(--k-soft);--mdc-icon-size:19px}.icon-button.active-warm{background:var(--k-warm-bg);color:var(--k-warm)}.icon-button.active-cool{background:var(--k-cool-bg);color:var(--k-cool)}\n.water-large{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:25px 1px 20px}.current{font-size:54px;line-height:1;letter-spacing:-2px;font-weight:400;white-space:nowrap;font-variant-numeric:tabular-nums}.degree{font-size:18px;letter-spacing:0;vertical-align:top;display:inline-block;margin:4px 0 0 3px}.setpoint{text-align:center}.adjust{display:flex;align-items:center;gap:9px;margin-top:8px}.adjust .round{width:40px;height:40px;min-width:40px}.target{font-size:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.progress{height:6px;background:var(--k-soft);border-radius:5px;overflow:hidden}.progress>span{display:block;height:100%;background:var(--k-warm);border-radius:5px}.waiting.progress>span{background:var(--k-muted)}.time{display:flex;align-items:center;gap:6px;color:var(--k-muted);font-size:11px;margin-top:12px;--mdc-icon-size:14px}\n.features,.modes{display:grid;grid-template-columns:1fr 1fr 1.15fr;gap:4px;padding:4px;background:var(--k-soft);border-radius:14px;margin-top:14px}.feature,.mode{min-height:42px;border-radius:10px;font-size:11px;background:transparent;padding:6px 3px;white-space:nowrap}.feature[aria-pressed=true]{background:var(--k-card);color:var(--k-warm)}.mode{display:flex;align-items:center;justify-content:center;gap:4px;--mdc-icon-size:15px}.mode[aria-pressed=true]{background:var(--k-card);color:var(--k-cool)}\n.air-temperature{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:23px 11px;text-align:center}.air-value{font-size:43px;line-height:1;letter-spacing:-1.8px;font-variant-numeric:tabular-nums}.air-degree{font-size:17px;vertical-align:top}.fan{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;font-size:11px;color:var(--k-muted)}.fan-label{display:flex;align-items:center;gap:7px;--mdc-icon-size:16px}.fan select{max-width:145px;min-height:36px;background:transparent;border:0;border-radius:8px;padding:7px 6px;font-size:11px}.fan option{background:var(--k-card);color:var(--k-text)}\n.small-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.metric{position:relative;border-radius:21px;background:var(--k-card);padding:17px;min-width:0}.metric>ha-icon{position:absolute;right:14px;top:17px;color:var(--k-muted);--mdc-icon-size:17px}.metric-value{display:block;margin-top:10px;font-size:27px;font-variant-numeric:tabular-nums;letter-spacing:-.8px}.metric-value small{font-size:13px;letter-spacing:0;color:var(--k-muted)}.metric .secondary{padding-right:15px}.empty-caption{display:block;color:var(--k-muted);font-size:11px;margin-top:4px}\n.status-dot{width:7px;height:7px;border-radius:50%;background:var(--k-muted);margin-right:5px}.status-dot.online{background:var(--k-accent)}.river-values{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:18px}.river-value{font-size:29px;line-height:1.2;font-variant-numeric:tabular-nums}.river-value small{font-size:14px}.power-values{font-size:16px;margin-top:5px;font-variant-numeric:tabular-nums}.text-button{display:flex;align-items:center;justify-content:space-between;width:100%;padding:15px 0 0;color:var(--k-muted);background:transparent;font-size:11px;min-height:38px;--mdc-icon-size:16px}\n.links{display:grid;gap:8px}.link{display:flex;align-items:center;gap:12px;width:100%;padding:14px 17px;border-radius:18px;background:var(--k-card);text-align:left;color:var(--k-text);text-decoration:none;--mdc-icon-size:20px;min-height:67px}.link>ha-icon{flex-shrink:0;color:var(--k-muted)}.link .chevron{margin-left:auto;--mdc-icon-size:17px}.link strong{font-size:12px;font-weight:500}.link small{display:block;font-size:11px;font-weight:400;color:var(--k-muted);margin-top:3px}\nnav{display:flex;justify-content:space-around;gap:5px;border-top:1px solid var(--k-line);margin-top:17px;padding-top:12px}.nav-button{display:flex;flex-direction:column;align-items:center;gap:5px;background:transparent;color:var(--k-muted);border-radius:14px;padding:8px 17px;font-size:11px;min-width:75px;--mdc-icon-size:20px}.nav-button[aria-pressed=true]{background:var(--k-accent-bg);color:var(--k-accent)}\n.data-row{display:flex;justify-content:space-between;align-items:center;gap:15px;border-bottom:1px solid var(--k-line);padding:12px 0;font-size:12px;line-height:1.5}.data-row:last-child{border:0}.data-row>span:last-child{text-align:right;font-variant-numeric:tabular-nums}.subheading{font-size:11px;color:var(--k-muted);margin:6px 0 3px}.notice{font-size:12px;line-height:1.6;color:var(--k-muted);margin:0}.error{padding:12px 15px;border-radius:15px;background:var(--k-card);color:var(--k-danger);font-size:12px;line-height:1.5}.graph-slot{min-height:120px}.graph-slot>*{display:block}.button-row{display:flex;gap:8px;flex-wrap:wrap}.flat-button{background:var(--k-soft);border-radius:12px;min-height:44px;padding:10px 14px;font-size:12px}.wide-button{width:100%;text-align:left}.powered-note{font-size:11px;color:var(--k-muted);line-height:1.5}.screen [hidden]{display:none!important}\n\n@media(pointer:coarse){.feature,.mode,.fan select,.round,.adjust .round{min-height:44px}.adjust .round{min-width:40px;width:40px}}\n.screen[data-layout=desktop]{max-width:none;min-height:calc(100vh - 56px);padding:28px;display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 1fr;gap:22px;border-radius:0}\n.screen[data-layout=desktop] header{padding:0}.screen[data-layout=desktop] .header-icon{display:none}.desktop-caption{font-size:12px;color:var(--k-muted);margin:8px 0 0}\n.screen[data-layout=desktop] nav{grid-column:2;grid-row:1;margin:0;padding:0;border:0;align-self:center}.screen[data-layout=desktop] main{grid-column:1/-1;min-width:0;align-content:start}\n.desktop-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-areas:'water air overview' 'energy energy energy';gap:16px;align-items:start}\n.desktop-water{grid-area:water}.desktop-air{grid-area:air}.desktop-overview{grid-area:overview;display:grid;gap:14px;min-width:0}.desktop-energy{grid-area:energy;min-width:0}.desktop-media{grid-area:media;min-width:0}\n.desktop-water>.panel,.desktop-air>.panel{min-height:300px}.desktop-board .panel{padding:20px}.desktop-board .current{font-size:52px}.desktop-board .water-large{margin-top:30px;margin-bottom:25px}.desktop-board .heading{gap:8px}.desktop-board h2{font-size:14px}.desktop-board .target{font-size:19px}.desktop-board .adjust{gap:6px}.desktop-board .adjust .round{width:34px;min-width:34px;height:38px}.desktop-board .metric{padding:15px}.desktop-board .metric .secondary{padding-right:14px}.desktop-board .metric-value{font-size:26px}\n.energy-heading{display:flex;justify-content:space-between;align-items:center;gap:12px}.power-now{font-size:20px;white-space:nowrap;font-variant-numeric:tabular-nums}.power-now small{font-size:11px;color:var(--k-muted)}.energy-stats{display:flex;gap:34px;margin:16px 0 10px}.energy-stats strong{display:block;font-size:24px;font-weight:400;margin-top:4px;font-variant-numeric:tabular-nums}.energy-stats strong small{font-size:11px;color:var(--k-muted)}.desktop-energy .graph-slot{min-height:180px}.desktop-energy .text-button{border-top:1px solid var(--k-line)}.desktop-media>.device-icon{margin-bottom:16px}.desktop-media .link{background:var(--k-soft);margin-top:22px;padding:12px}.desktop-media .notice{margin-top:14px}\n.screen[data-columns=two] .desktop-board{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:'water air' 'overview overview' 'energy energy'}.screen[data-columns=two] .desktop-overview{grid-template-columns:1fr 1fr;align-items:stretch}.screen[data-columns=two] .desktop-overview>.small-grid{align-content:stretch}.screen[data-columns=two] .energy-heading{align-items:start;flex-direction:column}.screen[data-columns=two] .energy-stats{gap:16px;flex-wrap:wrap}.screen[data-columns=two]{padding:20px}";

const HOME_DEVICE_FEEDBACK_STYLE = `
.socket-power-button,.outlets-toggle{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}
.home-power[data-holding]::after{content:"";position:absolute;inset:2px;border:2px solid currentColor;border-radius:50%;pointer-events:none;animation:socket-hold-sweep 500ms linear both}
@keyframes socket-hold-sweep{
  0%{clip-path:polygon(50% 50%,50% 0,50% 0,50% 0,50% 0,50% 0,50% 0)}
  12.5%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 0,100% 0,100% 0,100% 0)}
  37.5%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 100%,100% 100%,100% 100%,100% 100%)}
  62.5%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 100%,0 100%,0 100%,0 100%)}
  87.5%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 100%,0 100%,0 0,0 0)}
  100%{clip-path:polygon(50% 50%,50% 0,100% 0,100% 100%,0 100%,0 0,50% 0)}
}
.single-card .outage-card{padding:18px;border-radius:23px}
.single-card .outage-header{display:grid;align-items:start;justify-content:space-between;gap:10px;padding:0 0 13px;grid-template-columns:minmax(0,1fr) auto}
.single-card .outage-header h2{font-size:16px;font-weight:600}
.single-card .outage-group{padding:0;border-radius:12px;background:none;font-size:11px;font-variant-numeric:tabular-nums;display:block;margin-top:4px;color:var(--k-muted)}
.single-card .outage-status{padding:13px;border-radius:15px;background:var(--k-accent-bg);color:var(--k-accent);font-size:13px;font-weight:500;display:flex;align-items:center;gap:12px}
.single-card .outage-status[data-status=outage]{background:var(--k-warm-bg);color:var(--k-warm)}
.single-card .outage-status[data-status=unknown]{background:var(--k-soft);color:var(--k-muted)}
.single-card .outage-countdown{font-variant-numeric:tabular-nums;margin:3px 0 0;font-size:11px;line-height:1.5}
.single-card .outage-change{display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:11px;padding:12px 13px;border-left:0;border-radius:13px;background:var(--k-warm-bg);color:var(--k-warm);font-size:13px}
.single-card .outage-comparison{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px 24px;border-top:1px solid color-mix(in srgb,var(--k-warm) 24%,transparent);padding-top:8px;font-size:12px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums;grid-column:1/-1;position:relative}
.single-card .outage-change-label{color:var(--k-muted)}
.single-card .outage-change-values{font-weight:600;margin-top:4px;font-size:13px}
.single-card .outage-source-warning{margin-top:10px;padding:10px 12px;border-radius:13px;background:var(--k-soft);color:var(--k-muted);font-size:11px;line-height:1.45}
.single-card .outage-tabs{display:flex;gap:12px;margin:0;padding:0;border-radius:0;background:none}
.single-card .outage-tabs button{flex:1;min-height:44px;border-radius:0;background:transparent;color:var(--k-muted);font-size:12px;padding:0;border-bottom:2px solid transparent}
.single-card .outage-tabs button[aria-selected=true]{background:none;color:var(--k-accent);border-bottom-color:var(--k-accent)}
.single-card .outage-ticks{display:flex;justify-content:space-between;margin-bottom:4px;color:var(--k-muted);font-size:11px;font-variant-numeric:tabular-nums}
.single-card .outage-track{display:grid;grid-template-columns:repeat(48,minmax(0,1fr));gap:2px;height:24px}
.single-card .outage-cell{min-width:0;border-radius:3px;background:var(--k-accent-bg)}
.single-card .outage-cell.is-off{background:var(--k-muted)}
.single-card .outage-cell.is-possible{background:repeating-linear-gradient(135deg,var(--k-warm-bg) 0 3px,var(--k-warm) 3px 4px)}
.single-card .outage-cell.is-changed{background:var(--k-warm)}
.single-card .outage-cell.is-possible.is-changed{background:repeating-linear-gradient(135deg,var(--k-warm) 0 3px,var(--k-warm-bg) 3px 5px)}
.single-card .outage-cell.is-unknown{background:var(--k-soft)}
.single-card .outage-legend{display:flex;flex-wrap:wrap;gap:6px 10px;margin-top:9px;color:var(--k-muted);font-size:10px}
.single-card .outage-key{display:inline-block;width:8px;height:8px;margin-right:4px;border-radius:2px;background:var(--k-muted)}
.single-card .outage-key-possible{background:var(--k-warm-bg);box-shadow:inset 0 0 0 1px var(--k-warm)}
.single-card .outage-key-changed{background:var(--k-warm)}
.single-card .outage-intervals{display:flex;flex-wrap:wrap;gap:5px;margin-top:9px}
.single-card .outage-interval{padding:5px 8px;border-radius:8px;background:var(--k-soft);font-size:11px;font-variant-numeric:tabular-nums}
.single-card .outage-interval.is-possible{background:var(--k-warm-bg);color:var(--k-warm)}
.single-card .outage-interval.is-changed{box-shadow:inset 0 0 0 1px var(--k-warm)}
.single-card .outage-header-tools{display:grid;justify-items:end;gap:5px;max-width:130px;text-align:right;font-size:10px;color:var(--k-muted)}
.single-card .outage-header-tools a{color:var(--k-accent);text-decoration:none;padding:3px 0}
.single-card .outage-status svg{width:30px;height:30px;flex-shrink:0}
.single-card .outage-status strong{display:block;font-size:17px;font-weight:600}
.single-card .outage-comparison:after{content:'→';position:absolute;left:50%;top:24px;transform:translateX(-50%)}
.single-card .outage-comparison>div:nth-child(even){text-align:right}
.single-card .outage-change-label,.single-card .outage-change-values{display:block}
.single-card .outage-day-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}
.single-card .outage-duration{font-size:11px;text-align:right;font-variant-numeric:tabular-nums}
.single-card .outage-card [hidden]{display:none!important}
@media(max-width:360px){.single-card .outage-card{padding:15px}.single-card .outage-track{display:grid;grid-template-columns:repeat(48,minmax(0,1fr));gap:2px;height:24px}}
.single-card .socket-card,.single-card .room-sensor-card{width:100%;margin:0;padding:20px;border-radius:24px;background:var(--k-card);color:var(--k-text);font:14px/1.4 system-ui,sans-serif}
.single-card .socket-card *,.single-card .room-sensor-card *{box-sizing:border-box}
.single-card .socket-card svg,.single-card .room-sensor-card svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}
.single-card .socket-header,.single-card .room-header{display:flex;align-items:center;gap:10px;padding:0}
.single-card .socket-icon,.single-card .room-icon{width:40px;height:40px;display:grid;place-items:center;flex:0 0 40px;border-radius:14px;background:var(--k-soft);color:var(--k-accent)}
.single-card .socket-heading,.single-card .room-heading{flex:1;min-width:0}
.single-card .socket-card h2,.single-card .room-sensor-card h2{font-size:14px;font-weight:500;line-height:1.4;margin:0}
.single-card .socket-card .secondary,.single-card .room-sensor-card .secondary{display:flex;align-items:center;gap:5px;color:var(--k-muted);font-size:12px;line-height:1.4}
.single-card .socket-energy{display:grid;width:100%;grid-template-columns:1fr 1fr;align-items:end;gap:22px;margin-top:22px;padding:0;background:transparent;text-align:left;color:inherit}
.single-card .socket-energy-copy{display:flex;min-width:0;flex-direction:column}
.single-card .socket-energy-value{display:block;margin-top:6px;font-size:38px;font-weight:400;line-height:1.2;letter-spacing:-1px;white-space:nowrap;font-variant-numeric:tabular-nums}
.single-card .socket-energy-value small{font-size:14px;color:var(--k-muted);margin-left:5px;letter-spacing:0}
.single-card .socket-card svg.socket-energy-chart{display:block;width:100%;height:38px;margin-bottom:5px;color:var(--k-cool)}
.single-card .socket-energy-chart path{fill:currentColor;stroke:none}
.single-card .socket-metrics{display:grid;grid-template-columns:1.12fr 1fr 1fr;margin:21px 0 0;padding:13px 0;border-radius:14px;background:var(--k-soft)}
.single-card .socket-reading{display:block;width:100%;min-width:0;padding:0 14px;background:transparent;text-align:left;color:inherit}
.single-card .socket-reading+.socket-reading{border-left:1px solid var(--k-line)}
.single-card .socket-reading-label{display:flex;align-items:center;gap:5px;white-space:nowrap}
.single-card .socket-reading-label svg{width:15px;height:15px}
.single-card .socket-reading-value{display:block;margin-top:8px;font-size:21px;font-weight:400;line-height:1.2;letter-spacing:-.4px;white-space:nowrap;font-variant-numeric:tabular-nums}
.single-card .socket-reading-value small{font-size:13px;color:var(--k-muted);margin-left:4px;letter-spacing:0}
.single-card .room-reading .metric-value{font-size:36px;line-height:1.2;font-weight:400;letter-spacing:-1.5px;font-variant-numeric:tabular-nums}
.single-card .room-reading .metric-value small{font-size:17px;margin-left:5px;letter-spacing:0;color:var(--k-muted)}
.single-card .socket-card .socket-missing{color:var(--k-muted);font-size:17px!important;letter-spacing:0!important;font-weight:400!important}
.single-card .socket-reading .socket-missing{font-size:23px!important;letter-spacing:0!important}
.single-card .room-battery{display:flex;align-items:center;gap:5px;color:var(--k-muted);font-size:12px;white-space:nowrap}
.single-card .room-battery svg{width:16px;height:16px}
.single-card .room-readings{display:grid;grid-template-columns:1fr 1fr;margin:16px 0 0}
.single-card .room-reading{min-width:0}
.single-card .room-reading:first-child{padding-right:22px}
.single-card .room-reading+.room-reading{border-left:1px solid var(--k-line);padding-left:22px}
.single-card .room-reading .secondary{white-space:nowrap}
.single-card .room-reading .metric-value{margin-top:8px}
.single-card .room-more-info{display:block;padding:0;background:transparent;text-align:left;color:inherit;width:100%;min-width:0}
.single-card .room-history{display:block;width:100%;padding:0;margin-top:8px;background:transparent;color:var(--k-muted);text-align:left}
.single-card .room-sensor-card svg.room-history-chart{display:block;width:100%;height:21px;fill:none}
.single-card .room-history-chart path{fill:none;stroke:var(--k-cool);stroke-width:1.35;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:.78}
.single-card .river-card .river-missing{color:var(--k-muted);font-size:17px!important;letter-spacing:0!important;font-weight:400!important}
.single-card .river-card .river-large.river-missing{font-size:23px!important;margin-bottom:10px}
.single-card .river-card .river-percent.river-missing{font-size:17px!important;margin-top:13px;margin-bottom:14px}
.single-card .river-card .river-power strong.river-missing{font-size:15px!important;margin-top:9px}

.single-card .socket-card .socket-missing,.single-card .room-sensor-card .room-missing,.single-card .river-card .river-missing{font-size:16px!important;color:var(--k-muted);font-weight:400!important;letter-spacing:0!important}
.single-card .socket-missing small,.single-card .room-missing small,.single-card .river-missing small{display:none}
.single-card .room-reading .metric-value{min-height:43px;display:flex;align-items:baseline}

.single-card [data-live-panel="boiler"] .adjust .round{width:40px;height:40px;min-width:40px;min-height:40px;flex:0 0 40px;padding:0;aspect-ratio:1;border-radius:50%}
.single-card [data-live-panel="air"] .air-more{border-top:1px solid var(--k-line);margin-top:12px;padding-top:7px}
.single-card [data-live-panel="air"] .air-more summary{display:flex;align-items:center;min-height:44px;color:var(--k-muted);font-size:12px;cursor:pointer}
.single-card [data-live-panel="air"] .air-more summary::after{content:'⌄';margin-left:auto;font-size:18px}
.single-card [data-live-panel="air"] .air-more[open] summary::after{transform:rotate(180deg)}
.single-card [data-live-panel="air"] .modes{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;padding:4px}
.single-card [data-live-panel="air"] .air-temperature{padding:14px 0;min-height:0}
.single-card [data-live-panel="air"] .modes{margin-top:0;margin-bottom:12px}
.single-card [data-live-panel="air"] .mode{width:100%;height:44px;min-height:44px;padding:0;border-radius:12px;background:transparent;--mdc-icon-size:20px}
.single-card [data-live-panel="air"] .mode[aria-pressed="true"]{background:var(--k-cool-bg);color:var(--k-cool)}
.single-card [data-live-panel="air"] .mode svg{width:23px;height:23px}
.single-card [data-live-panel="air"] .air-fan{border-top:1px solid var(--k-line);padding:10px 0 12px}
.single-card [data-live-panel="air"] .air-fan-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px;font-size:12px}
.single-card [data-live-panel="air"] .air-fan-speed{color:var(--k-muted);font-size:12px}
.single-card [data-live-panel="air"] .air-fan-speeds{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:2px}
.single-card [data-live-panel="air"] .air-fan-speeds button{display:grid;place-items:center;min-width:0;min-height:44px;padding:4px 0;border-radius:10px;background:transparent;color:var(--k-muted)}
.single-card [data-live-panel="air"] .air-fan-speeds button[aria-pressed="true"]{background:var(--k-cool-bg);color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-fan-speeds svg{width:24px;height:24px;flex-shrink:0}
.single-card [data-live-panel="air"] .air-inline-icon{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="air"] .air-inline-icon text{fill:currentColor;stroke:none;font:10px system-ui,sans-serif}
.single-card [data-live-panel="air"] .air-fan-blades{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="air"] .air-swing-main{display:grid;grid-template-columns:1fr 1fr;gap:15px;border-top:1px solid var(--k-line);margin-top:2px;padding:10px 0 12px}
.single-card [data-live-panel="air"] .air-swing-main-button{display:flex;flex-direction:row;align-items:center;justify-content:center;gap:7px;min-width:0;min-height:44px;padding:2px;background:transparent;color:var(--k-text);font-size:11px}
.single-card [data-live-panel="air"] .air-swing-main-icon{display:grid;place-items:center;width:44px;height:44px;flex:0 0 44px;border:1px solid var(--k-line);border-radius:50%;color:var(--k-muted)}
.single-card [data-live-panel="air"] .air-swing-main-button[aria-pressed="true"] .air-swing-main-icon{border-color:var(--k-cool);background:var(--k-cool-bg);color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-swing-main-icon svg{width:28px;height:28px}
.single-card [data-live-panel="air"] .air-fixed-palette{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;padding:4px 0 10px}
.single-card [data-live-panel="air"] .air-fixed-position{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;min-height:64px;padding:7px 2px;background:var(--k-soft);color:var(--k-muted);border-radius:14px;font-size:11px}
.single-card [data-live-panel="air"] .air-fixed-position[aria-pressed="true"]{background:var(--k-cool-bg);color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-fixed-position-icon{display:grid;place-items:center;width:36px;height:36px;color:inherit}
.single-card [data-live-panel="air"] .air-fixed-position-icon svg{width:36px;height:36px}
.single-card [data-live-panel="air"] .air-control-label{font-size:11px;color:var(--k-muted);margin:8px 0 5px}
.single-card [data-live-panel="air"] .air-switches{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
.single-card [data-live-panel="air"] .air-switch{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:70px;padding:4px 2px;background:transparent;color:var(--k-muted);font-size:10px;text-align:center;white-space:normal}
.single-card [data-live-panel="air"] .air-control-icon{display:grid;place-items:center;width:48px;height:48px;border:1px solid var(--k-line);border-radius:50%;color:var(--k-muted)}
.single-card [data-live-panel="air"] .air-control-icon svg{width:28px;height:28px}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"]{color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"] .air-control-icon{border-color:var(--k-cool);background:transparent;color:var(--k-cool);border-width:1.6px}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"]{font-weight:500}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"] .air-control-icon svg{stroke-width:1.9}
.single-card [data-live-panel="air"] .air-line-icon{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="air"] .air-icon-text{fill:currentColor;stroke:none;font:700 10px system-ui,sans-serif}
.single-card [data-live-panel="air"] .air-rays path{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.single-card [data-live-panel="air"] .air-rays .ray{stroke-dasharray:1.5 2.5}
.single-card [data-live-panel="air"] .air-rays .ray.selected{stroke-dasharray:none}
.single-card [data-live-panel="air"] .round[data-pending="true"] .air-inline-icon{display:none}
.pending-spinner{box-sizing:border-box;width:16px;height:16px;border:2px solid var(--k-line);border-top-color:currentColor;border-radius:50%;color:var(--k-warm)}
.round .pending-spinner{display:none}

.single-card .device-icon>.air-inline-icon{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="air"] .air-unified{background:var(--k-soft);border-radius:12px;padding:4px;margin-top:12px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px}
.single-card [data-live-panel="air"] .air-unified-first,.single-card [data-live-panel="air"] .air-unified-second,.single-card [data-live-panel="air"] .air-unified .air-fixed-palette{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;height:54px;padding:0;margin:0}
.single-card [data-live-panel="air"] .air-unified button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;width:100%;height:54px;min-height:54px;padding:7px 2px;border:0;border-radius:8px;background:transparent;color:var(--k-muted);font-size:11px;white-space:nowrap}
.single-card [data-live-panel="air"] .air-unified button[aria-pressed="true"]{background:transparent;color:var(--k-cool);font-weight:500}
.single-card [data-live-panel="air"] .air-unified .air-control-icon,.single-card [data-live-panel="air"] .air-unified .air-swing-main-icon,.single-card [data-live-panel="air"] .air-unified .air-fixed-position-icon{width:18px;height:18px;flex:0 0 18px;border:0;background:transparent;color:inherit;border-radius:0}
.single-card [data-live-panel="air"] .air-unified svg{width:18px;height:18px}
.single-card [data-live-panel="air"] .air-fan-speeds{background:var(--k-soft);border-radius:12px;padding:3px}
.single-card [data-live-panel="air"] .air-fan-speeds button[aria-pressed="true"]{background:var(--k-card)}

.single-card [data-live-panel="boiler"] .features{grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:3px}
.single-card [data-live-panel="boiler"] .feature{display:flex;align-items:center;justify-content:center;gap:4px;min-width:0;padding:6px 3px;font-size:11px;white-space:normal}
.single-card [data-live-panel="boiler"] .boiler-feature-icon{display:inline-grid;place-items:center;flex:0 0 16px;width:16px;height:16px;color:inherit}
.single-card [data-live-panel="boiler"] .boiler-feature-icon svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.single-card .secondary{font-size:12px}
.single-card [data-live-panel="boiler"] .feature{font-size:12px}
.single-card [data-live-panel="boiler"] .feature[aria-pressed="true"]{font-weight:600}
.single-card .features:not(:has(>button:not([hidden]))),.single-card .air-unified:not(:has(button:not([hidden]))),.single-card .air-fan:has(.air-fan-speeds[hidden]){display:none}
.single-card .socket-missing small,.single-card .room-missing small,.single-card .river-missing small,.temperature-missing small{display:none}
.single-card .temperature-missing{font-size:16px!important;color:var(--k-muted)!important;letter-spacing:0!important;font-weight:400!important}
.single-card [data-live-panel="air"] .mode[aria-pressed="true"],.single-card [data-live-panel="air"] .air-fan-speeds button[aria-pressed="true"],.single-card [data-live-panel="air"] .air-fixed-position[aria-pressed="true"],.single-card [data-live-panel="air"] .air-unified button[aria-pressed="true"]{background:var(--k-card);color:var(--k-cool);font-weight:600}
.single-card [data-live-panel="air"] .air-swing-main-button[aria-pressed="true"]{background:var(--k-card);color:var(--k-cool);font-weight:600}
.single-card [data-live-panel="air"] .air-swing-main-button[aria-pressed="true"] .air-swing-main-icon{border-color:transparent;background:transparent;color:var(--k-cool)}
.single-card [data-live-panel="air"] .air-unified-first,.single-card [data-live-panel="air"] .air-unified-second{display:contents}
.single-card [data-live-panel="air"] .air-unified-first[hidden],.single-card [data-live-panel="air"] .air-unified-second[hidden]{display:none}.single-card [data-live-panel="air"] .air-unified .air-fixed-palette{grid-column:1/-1}
.single-card [data-live-panel="air"] .air-unified button{font-size:12px;line-height:1.1;white-space:normal;text-align:center;border-radius:10px}
.single-card [data-live-panel="air"] .air-switch[aria-pressed="true"]{font-weight:600}
.single-card .river-card[data-offline="true"]>:not(.river-header):not(.river-offline-note){display:none!important}
.single-card .river-card .river-offline-note{margin:12px 0 0;color:var(--k-muted);font-size:12px}
.round[data-pending="true"] ha-icon,.round[data-pending="true"] .air-inline-icon{display:none}
.single-card .round>.air-inline-icon,.single-card .icon-button>.air-inline-icon{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
[data-live-panel="air"] .pending-spinner{color:var(--k-cool)}
.round[data-pending="true"] .pending-spinner{display:block;animation:home-pending-spin .75s linear infinite}
/* Shared typography for every standalone device card, including mobile >= 360px. */
:host{--card-value-size:40px;--card-secondary-size:20px;--card-title-size:14px;--card-caption-size:12px}
.single-card{font-family:var(--primary-font-family,system-ui,sans-serif)}
.single-card .socket-card,.single-card .room-sensor-card,.single-card .river-card{font-family:inherit}
.single-card h2,.single-card .desktop-board h2,.single-card .socket-card h2,.single-card .room-sensor-card h2,.single-card .river-heading h2{font-size:var(--card-title-size);font-weight:500;line-height:1.4;letter-spacing:0}
.single-card .desktop-board .current,.single-card .air-value,.single-card .room-reading .metric-value,.single-card .river-large{font-size:var(--card-value-size);font-weight:400;line-height:1.2;letter-spacing:-1px;font-variant-numeric:tabular-nums}
.single-card .desktop-board .target,.single-card .river-power strong,.single-card .river-percent,.single-card .river-runtime strong{font-size:var(--card-secondary-size);font-weight:400;line-height:1.3;letter-spacing:-.3px;font-variant-numeric:tabular-nums}
.single-card .secondary,.single-card .socket-card .secondary,.single-card .room-sensor-card .secondary,.single-card .river-card .secondary,.single-card .river-reading,.single-card .river-detail-row{font-size:var(--card-caption-size);line-height:1.4}
.single-card .degree,.single-card .air-degree,.single-card .metric-value small,.single-card .target small,.single-card .river-large small,.single-card .river-percent small,.single-card .river-power strong small{font-size:var(--card-caption-size);font-weight:400;line-height:1.4;letter-spacing:0;vertical-align:baseline;margin:0 0 0 4px;color:var(--k-muted)}
.single-card .desktop-board .water-large{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 48px;align-items:center;column-gap:12px;row-gap:7px;margin:24px 0 20px}
.single-card .water-large .setpoint{display:contents}
.single-card .water-large .setpoint>.secondary{grid-column:2;grid-row:1;text-align:center;margin:0}
.single-card .water-large>.current{grid-column:1;grid-row:2}
.single-card .desktop-board .water-large .adjust{grid-column:2;grid-row:2;margin:0;align-self:center}
.single-card .water-large>.boiler-current-label{grid-column:1;grid-row:1;margin:0}
.single-card .desktop-board .water-large .adjust{height:48px;gap:8px}
.single-card .water-large .target{min-width:45px;text-align:center}

.single-card .desktop-water>.panel{min-height:0}
@keyframes home-pending-spin{to{transform:rotate(360deg)}}
@media(pointer:coarse){.single-card [data-live-panel="boiler"] .adjust .round{width:44px;height:44px;min-width:44px;min-height:44px;flex-basis:44px}}
@media(prefers-reduced-motion:reduce){.round[data-pending="true"] .pending-spinner{animation:none}}
.single-card .sensor-status-card{display:flex;flex-direction:column;width:100%;height:100%;margin:0;padding:16px;border-radius:24px;background:var(--k-card);color:var(--k-text);font:14px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
.single-card .sensor-status-card[data-kind=door]{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-content:start}
.single-card .sensor-status-card[data-kind=door] .sensor-header{grid-column:1/-1}
.single-card .sensor-status-card[data-kind=door] .sensor-heading{margin:6px 0 0;align-self:center}
.single-card .sensor-status-card[data-kind=door] .sensor-main{margin:6px 0 0;justify-content:flex-end;align-self:center;text-align:right}
.single-card .sensor-status-card[data-kind=door] .sensor-extra{grid-column:1/-1}
.single-card .door-history{position:absolute;inset:0;width:100%;height:100%;padding:0;border-radius:inherit;background:transparent}
.single-card .door-history:disabled{opacity:1}
.single-card .sensor-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0}
.single-card .sensor-icon{display:grid;place-items:center;flex:0 0 40px;width:40px;height:40px;border-radius:14px;background:var(--k-accent-bg);color:var(--k-accent)}
.single-card .sensor-icon svg,.single-card .sensor-caption svg,.single-card .sensor-inline-icon svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card .sensor-heading{min-width:0;margin:6px 0 8px}
.single-card .sensor-status-card h2{margin:0;color:var(--k-text);font-size:16px;font-weight:600;line-height:1.3}
.single-card .sensor-heading p{margin:2px 0 0;color:var(--k-muted);font-size:12px}
.single-card .sensor-meta{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:3px 8px;min-width:0}
.single-card .sensor-reading{display:inline-flex;align-items:center;gap:3px;color:var(--k-muted);font-size:12px;white-space:nowrap}
.single-card .sensor-reading[hidden]{display:none}
.single-card .sensor-reading-label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.single-card .sensor-inline-icon{display:flex}
.single-card .sensor-inline-icon svg{width:13px;height:13px}
.single-card .sensor-main{display:flex;align-items:center;gap:6px;min-height:24px;margin-top:auto}
.single-card .sensor-status{color:var(--k-accent);font-size:15px;font-weight:500;line-height:1.3}
.single-card .sensor-dot{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:var(--k-accent)}
.single-card .sensor-status-card[data-kind=leak][data-state=active] .sensor-icon{background:color-mix(in srgb,var(--k-danger) 12%,var(--k-card));color:var(--k-danger)}
.single-card .sensor-status-card[data-kind=leak][data-state=active] .sensor-dot{background:var(--k-danger)}
.single-card .sensor-status-card[data-kind=leak][data-state=active] .sensor-status{color:var(--k-danger)}
.single-card .sensor-status-card[data-kind=door][data-state=active] .sensor-icon{background:var(--k-warm-bg);color:var(--k-warm)}
.single-card .sensor-status-card[data-kind=door][data-state=active] .sensor-dot{background:var(--k-warm)}
.single-card .sensor-status-card[data-kind=door][data-state=active] .sensor-status{color:var(--k-warm)}
.single-card .sensor-status-card[data-state=offline] .sensor-icon{background:var(--k-soft);color:var(--k-muted)}
.single-card .sensor-status-card[data-state=offline] .sensor-dot{background:var(--k-muted)}
.single-card .sensor-status-card[data-state=offline] .sensor-status{color:var(--k-muted)}
.single-card .sensor-extra{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--k-line);font-size:12px}
.single-card .sensor-caption{display:flex;align-items:center;gap:5px;color:var(--k-muted)}
.single-card .sensor-caption svg{width:15px;height:15px}
.single-card .sensor-extra-value{color:var(--k-text)}
.single-card .sensor-extra-missing{color:var(--k-muted)}
@container device-card (max-width:380px){.single-card .sensor-status-card{padding:14px}.single-card .sensor-icon{width:36px;height:36px;flex-basis:36px}}
@container device-card (max-width:220px){
  .single-card .sensor-status-card{padding:12px;border-radius:18px}
  .single-card .sensor-icon{width:26px;height:26px;flex-basis:26px;border-radius:9px}
  .single-card .sensor-icon svg{width:15px;height:15px}
  .single-card .sensor-status{font-size:13px}
  .single-card .sensor-extra{flex-wrap:wrap;gap:4px}
}
.single-card .sensor-list {
  --sensor-list-columns: minmax(0, 1fr) minmax(73px, 19%) minmax(61px, 16%);
  padding:12px;
  border-radius:17px;
  background:var(--k-card);
  color:var(--k-text);
}
.single-card .sensor-list-title {display:flex;align-items:center;gap:7px;min-width:0}
.single-card .sensor-list-title h2 {min-width:0;margin:0;font-size:16px;overflow-wrap:anywhere}
.single-card .sensor-list-icon {
  display:grid;
  place-items:center;
  flex:0 0 30px;
  height:30px;
  border-radius:10px;
  background:var(--k-accent-bg);
  color:var(--k-accent);
}
.single-card .sensor-list-icon ha-icon {--mdc-icon-size:16px}
.single-card .sensor-list-icon svg {width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card .sensor-list-row {
  display:grid;
  grid-template-columns:var(--sensor-list-columns);
  align-items:center;
  gap:4px;
  min-height:47px;
  border-bottom:1px solid var(--k-line);
}
.single-card .sensor-list [role=list] .sensor-list-row:last-child {border-bottom:0}
.single-card .sensor-list-heading {min-height:47px;padding-bottom:6px}
.single-card .sensor-list-heading .sensor-list-title {grid-column:1 / -1}
@container device-card (max-width:340px){
  .single-card .sensor-list-title h2 {font-size:14px}
  .single-card .sensor-list-icon {flex-basis:25px;height:25px;border-radius:8px}
}
.single-card .sensor-list-name {display:flex;align-items:center;gap:7px;min-width:0;overflow-wrap:anywhere}
.single-card .sensor-list-name :is(ha-icon,ha-state-icon) {
  display:grid;
  place-items:center;
  flex:0 0 25px;
  height:25px;
  border-radius:8px;
  background:var(--k-accent-bg);
  color:var(--k-accent);
  --mdc-icon-size:14px;
}
.single-card .sensor-list-reading {
  min-width:0;
  min-height:44px;
  padding:0 2px;
  background:transparent;
  text-align:end;
  color:inherit;
  font-size:14px;
  font-variant-numeric:tabular-nums;
  overflow-wrap:anywhere;
}
.single-card .rooms-temperature {font-weight:600}
.single-card .rooms-humidity {color:var(--k-cool)}
.single-card .sensor-list-reading:focus-visible {outline-offset:-2px;border-radius:5px}
.single-card .leak-list {
  --sensor-list-columns: minmax(0, 1fr) minmax(106px, 34%);
}
.single-card .leak-list-status[data-state=active] {color:var(--k-danger);font-weight:600}
.single-card .leak-list-status[data-state=offline] {color:var(--k-muted)}
@container device-card (max-width:230px){
  .single-card .room-sensor-card{--room-side-width:43px;padding:9px 10px;border-radius:16px}
  .single-card .room-header{gap:5px}
  .single-card .room-icon{width:24px;height:24px;flex-basis:24px;border-radius:9px;background:var(--k-accent-bg)}
  .single-card .room-icon svg{width:15px;height:15px}
  .single-card .room-sensor-card h2{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .single-card .room-heading .secondary,.single-card .room-reading .secondary,.single-card .room-history{display:none}
  .single-card .room-battery{flex:0 0 var(--room-side-width);justify-content:space-between;gap:3px;font-size:11px;font-variant-numeric:tabular-nums}
  .single-card .room-battery svg,.single-card .room-reading+.room-reading .secondary svg{width:12px;height:12px}
  .single-card .room-readings{grid-template-columns:minmax(0,1fr) var(--room-side-width);gap:4px;margin-top:2px}
  .single-card .room-reading:first-child,.single-card .room-reading+.room-reading{border:0;padding:0}
  .single-card .room-reading+.room-reading{position:relative}
  .single-card .room-reading+.room-reading .secondary{position:absolute;top:50%;left:0;display:block;width:12px;height:12px;margin:0;transform:translateY(-50%);font-size:0;pointer-events:none}
  .single-card .room-reading .metric-value{align-items:center;min-height:44px;margin:0;font-size:clamp(17px,12cqi,23px);font-weight:500;letter-spacing:-.5px;white-space:nowrap}
  .single-card .room-reading .metric-value small{font-size:11px;margin-left:2px}
  .single-card .room-reading+.room-reading .metric-value{justify-content:flex-end;padding-left:12px;color:var(--k-muted);font-size:12px;letter-spacing:0}
  .single-card .room-reading+.room-reading .metric-value small{font-size:inherit;margin:0}
}
@container device-card (max-width:148px){
  .single-card .room-sensor-card{padding-inline:7px}
  .single-card .room-header{gap:4px}
  .single-card .room-icon{width:22px;height:22px;flex-basis:22px}
}
`;

const HOME_DEVICE_CONTAINER_STYLE = `
:host{container-type:inline-size;container-name:device-card}
@container device-card (max-width:380px){.single-card .panel{padding:14px}.single-card .desktop-water>.panel,.single-card .desktop-air>.panel{min-height:0}.single-card .heading{gap:8px}.single-card .device-icon{width:34px;height:34px}.single-card .current{font-size:47px}.single-card .adjust{gap:6px}.single-card .adjust .round{min-width:36px;width:36px;height:42px}.single-card .target{font-size:19px}.single-card .desktop-board h2{font-size:14px}.single-card .air-temperature{padding:22px 3px;gap:8px}.single-card .metric{padding:14px}.single-card .metric-value{font-size:25px}.single-card .feature,.single-card .mode{font-size:11px}.single-card .desktop-board .water-large{gap:8px}.single-card .data-row{gap:8px}.single-card .socket-card,.single-card .room-sensor-card{padding:16px}.single-card .socket-energy{gap:14px}.single-card .socket-energy-value{font-size:34px}.single-card .socket-energy-value small{font-size:12px}.single-card .socket-reading{padding:0 9px}.single-card .socket-reading-label{font-size:11px;gap:3px}.single-card .socket-reading-label svg{width:13px;height:13px}.single-card .socket-reading-value{font-size:19px}.single-card .socket-reading-value small{font-size:11px;margin-left:3px}.single-card .room-reading .metric-value{font-size:34px}.single-card .room-reading+.room-reading{padding-left:16px}}
@container device-card (min-width:680px){.single-card .desktop-board .panel{padding:20px}.single-card .desktop-air>.panel{min-height:300px}.single-card .desktop-board .current{font-size:52px}.single-card .desktop-board .water-large{margin-top:30px;margin-bottom:25px}.single-card .desktop-board .heading{gap:8px}.single-card .desktop-board h2{font-size:14px}.single-card .desktop-board .target{font-size:19px}.single-card .desktop-board .adjust{gap:6px}.single-card .desktop-board .adjust .round{width:34px;min-width:34px;height:38px}.single-card .desktop-board .metric{padding:15px}.single-card .desktop-board .metric .secondary{padding-right:14px}.single-card .desktop-board .metric-value{font-size:26px}}
@container device-card (max-width:400px){.single-card .desktop-board .water-large{column-gap:8px}.single-card .desktop-board .water-large .adjust{gap:5px}}
`;

const HOME_TV_CARD_STYLE = `
.single-card [data-live-panel="tv"]{--tv-bg:var(--k-card);--tv-soft:var(--k-soft);--tv-active:var(--k-accent-bg);--tv-text:var(--k-text);--tv-muted:var(--k-muted);width:100%;margin:0;padding:18px;background:var(--tv-bg);color:var(--tv-text);border-radius:24px}
.single-card [data-live-panel="tv"] .tv-header{display:flex;align-items:center;gap:10px;margin:0 0 14px;padding:0}
.single-card [data-live-panel="tv"] .tv-symbol{display:grid;place-items:center;flex:0 0 36px;width:36px;height:36px;border-radius:12px;background:var(--tv-soft);color:var(--tv-muted)}
.single-card [data-live-panel="tv"] .tv-symbol svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="tv"] .tv-heading{display:flex;flex:1;min-width:0;flex-direction:column;gap:2px}
.single-card [data-live-panel="tv"] .tv-heading h2{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:500}
.single-card [data-live-panel="tv"] .tv-status{overflow:hidden;color:var(--tv-muted);font-size:12px;line-height:1.4;text-overflow:ellipsis;white-space:nowrap}
.single-card [data-live-panel="tv"] button{display:grid;place-items:center;position:relative;flex:0 0 44px;width:44px;min-width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;font:500 13px/1 system-ui,sans-serif;touch-action:manipulation}
.single-card [data-live-panel="tv"] button:hover:not(:disabled){background:var(--tv-active)}
.single-card [data-live-panel="tv"] button:active:not(:disabled){transform:scale(.95)}
.single-card [data-live-panel="tv"] button:focus-visible{outline:2px solid var(--k-accent);outline-offset:2px}
.single-card [data-live-panel="tv"] button:disabled{cursor:default;opacity:.36}
.single-card [data-live-panel="tv"] button[aria-pressed="true"]{background:var(--tv-active)}
.single-card [data-live-panel="tv"] button svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.single-card [data-live-panel="tv"] .tv-power{margin-left:auto}
.single-card [data-live-panel="tv"] .tv-main{display:grid;grid-template-columns:44px 140px 44px;align-items:center;justify-content:space-evenly;gap:8px;margin-bottom:24px}
.single-card [data-live-panel="tv"] .tv-assist{color:var(--tv-muted)}
.single-card [data-live-panel="tv"] .tv-dpad{display:grid;grid-template:repeat(3,44px)/repeat(3,44px);padding:4px;border-radius:50%;background:var(--tv-soft)}
.single-card [data-live-panel="tv"] .tv-up{grid-area:1/2}.single-card [data-live-panel="tv"] .tv-left{grid-area:2/1}.single-card [data-live-panel="tv"] .tv-ok{grid-area:2/2;background:var(--tv-bg);box-shadow:0 1px 4px color-mix(in srgb,var(--tv-text) 8%,transparent)}.single-card [data-live-panel="tv"] .tv-right{grid-area:2/3}.single-card [data-live-panel="tv"] .tv-down{grid-area:3/2}
.single-card [data-live-panel="tv"] .tv-volume{display:flex;flex-direction:column;border-radius:22px;background:var(--tv-soft)}
.single-card [data-live-panel="tv"] .tv-system{display:grid;grid-template-columns:repeat(2,1fr);width:min(100%,232px);margin-inline:auto;padding:2px;border-radius:14px;background:var(--tv-soft)}
.single-card [data-live-panel="tv"] .tv-system button{border-radius:12px}
.single-card [data-live-panel="tv"] .tv-media{display:grid;grid-template-columns:repeat(3,1fr);width:min(100%,232px);margin:6px auto 0}
.single-card [data-live-panel="tv"] .tv-system button,.single-card [data-live-panel="tv"] .tv-media button{display:flex;justify-content:center;gap:2px;width:100%}
.single-card [data-live-panel="tv"] .tv-media button:nth-child(2) svg{width:16px;height:16px}
.single-card [data-live-panel="tv"] .tv-pending{display:none;position:absolute;width:18px;height:18px;border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:home-pending-spin .75s linear infinite}
.single-card [data-live-panel="tv"] button[data-pending="true"] svg{visibility:hidden}
.single-card [data-live-panel="tv"] button[data-pending="true"] .tv-pending{display:block}
@media(prefers-reduced-motion:reduce){.single-card [data-live-panel="tv"] button[data-pending="true"] .tv-pending{animation:none}}
@container device-card (max-width:380px){.single-card [data-live-panel="tv"]{padding:16px}.single-card [data-live-panel="tv"] .tv-main{grid-template-columns:44px 140px 44px;gap:2px}}
`;

// One power-control skin for every standalone device card. Card-specific rules
// must not change its geometry, icon placement, or state colors.
const HOME_POWER_BUTTON_STYLE = `
:host{--power-on:#e4eee1;--power-on-ink:#3d704a;--power-on-border:#a2b99b;--power-border:#c7cec7;--power-unavailable-bg:#f3f4f1;--power-unavailable-border:#e6e9e3;--power-unavailable-ink:#b6bdb5}
:host([dark]){--power-on:#304438;--power-on-ink:#aed3b4;--power-on-border:#647f69;--power-border:#65716a;--power-unavailable-bg:#2b302e;--power-unavailable-border:#39423c;--power-unavailable-ink:#626f66}
.single-card button.home-power.home-power{box-sizing:border-box;appearance:none;display:grid;place-items:center;position:relative;flex:0 0 var(--power-size,44px);width:var(--power-size,44px);min-width:var(--power-size,44px);height:var(--power-size,44px);min-height:var(--power-size,44px);padding:0;margin:0;border:1px solid var(--power-border);border-radius:50%;background:var(--k-card);color:var(--k-muted);line-height:0;box-shadow:none;opacity:1;touch-action:manipulation}
.single-card button.home-power.home-power[data-power-size=sm]{--power-size:36px;--power-icon-size:18px}
.single-card button.home-power.home-power[data-power-size=lg]{--power-size:52px;--power-icon-size:24px}
@media(pointer:coarse){.single-card button.home-power.home-power[data-power-size=sm]{--power-size:44px}}
.single-card button.home-power.home-power[data-power-state=on]{background:var(--power-on);border-color:var(--power-on-border);color:var(--power-on-ink)}
.single-card button.home-power.home-power[data-power-state=unavailable]{background:var(--power-unavailable-bg);border:1px solid var(--power-unavailable-border);color:var(--power-unavailable-ink);cursor:not-allowed}
.single-card button.home-power.home-power>svg{display:block;grid-area:1/1;width:var(--power-icon-size,20px);height:var(--power-icon-size,20px);margin:0;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.single-card button.home-power.home-power .home-power-spinner{display:none;position:absolute;inset:0;margin:auto;width:var(--power-icon-size,20px);height:var(--power-icon-size,20px);border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:home-pending-spin .75s linear infinite}
.single-card button.home-power.home-power[data-power-busy=true]>svg{visibility:hidden}
.single-card button.home-power.home-power[data-power-busy=true] .home-power-spinner{display:block}
.single-card button.home-power.home-power:focus-visible{outline:2px solid var(--k-accent);outline-offset:3px}
@media(prefers-reduced-motion:reduce){.single-card button.home-power.home-power .home-power-spinner{animation:none}}
`;

// Swing icons from https://github.com/lageorgem/ha-material-thermostat-card
/* MIT License

Copyright (c) 2026 George Mihai

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
const HOME_AIR_SWING_ASSETS=["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.8 2.4L2.8 20.9A0.9 0.9 0 0 0 4.6 20.9L4.6 2.4L2.8 2.4ZM2.8 4.2L20.2 4.2A0.9 0.9 0 0 0 20.2 2.4L2.8 2.4L2.8 4.2ZM20.444 6.827A16 16 0 0 1 19.746 9.756L9.144 6.147A4.8 4.8 0 0 0 9.353 5.268Z\" fill=\"currentColor\"/><path d=\"M19.295 10.929A16 16 0 0 1 17.849 13.57L8.575 7.291A4.8 4.8 0 0 0 9.009 6.499ZM17.104 14.582A16 16 0 0 1 15.012 16.748L7.724 8.245A4.8 4.8 0 0 0 8.351 7.595ZM14.027 17.528A16 16 0 0 1 11.438 19.065L6.651 8.94A4.8 4.8 0 0 0 7.428 8.478ZM10.282 19.557A16 16 0 0 1 7.378 20.357L5.434 9.327A4.8 4.8 0 0 0 6.305 9.087Z\" fill=\"currentColor\" opacity=\"0.5\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.8 2.4L2.8 20.9A0.9 0.9 0 0 0 4.6 20.9L4.6 2.4L2.8 2.4ZM2.8 4.2L20.2 4.2A0.9 0.9 0 0 0 20.2 2.4L2.8 2.4L2.8 4.2ZM19.295 10.929A16 16 0 0 1 17.849 13.57L8.575 7.291A4.8 4.8 0 0 0 9.009 6.499Z\" fill=\"currentColor\"/><path d=\"M20.444 6.827A16 16 0 0 1 19.746 9.756L9.144 6.147A4.8 4.8 0 0 0 9.353 5.268ZM17.104 14.582A16 16 0 0 1 15.012 16.748L7.724 8.245A4.8 4.8 0 0 0 8.351 7.595ZM14.027 17.528A16 16 0 0 1 11.438 19.065L6.651 8.94A4.8 4.8 0 0 0 7.428 8.478ZM10.282 19.557A16 16 0 0 1 7.378 20.357L5.434 9.327A4.8 4.8 0 0 0 6.305 9.087Z\" fill=\"currentColor\" opacity=\"0.5\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.8 2.4L2.8 20.9A0.9 0.9 0 0 0 4.6 20.9L4.6 2.4L2.8 2.4ZM2.8 4.2L20.2 4.2A0.9 0.9 0 0 0 20.2 2.4L2.8 2.4L2.8 4.2ZM17.104 14.582A16 16 0 0 1 15.012 16.748L7.724 8.245A4.8 4.8 0 0 0 8.351 7.595Z\" fill=\"currentColor\"/><path d=\"M20.444 6.827A16 16 0 0 1 19.746 9.756L9.144 6.147A4.8 4.8 0 0 0 9.353 5.268ZM19.295 10.929A16 16 0 0 1 17.849 13.57L8.575 7.291A4.8 4.8 0 0 0 9.009 6.499ZM14.027 17.528A16 16 0 0 1 11.438 19.065L6.651 8.94A4.8 4.8 0 0 0 7.428 8.478ZM10.282 19.557A16 16 0 0 1 7.378 20.357L5.434 9.327A4.8 4.8 0 0 0 6.305 9.087Z\" fill=\"currentColor\" opacity=\"0.5\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.8 2.4L2.8 20.9A0.9 0.9 0 0 0 4.6 20.9L4.6 2.4L2.8 2.4ZM2.8 4.2L20.2 4.2A0.9 0.9 0 0 0 20.2 2.4L2.8 2.4L2.8 4.2ZM14.027 17.528A16 16 0 0 1 11.438 19.065L6.651 8.94A4.8 4.8 0 0 0 7.428 8.478Z\" fill=\"currentColor\"/><path d=\"M20.444 6.827A16 16 0 0 1 19.746 9.756L9.144 6.147A4.8 4.8 0 0 0 9.353 5.268ZM19.295 10.929A16 16 0 0 1 17.849 13.57L8.575 7.291A4.8 4.8 0 0 0 9.009 6.499ZM17.104 14.582A16 16 0 0 1 15.012 16.748L7.724 8.245A4.8 4.8 0 0 0 8.351 7.595ZM10.282 19.557A16 16 0 0 1 7.378 20.357L5.434 9.327A4.8 4.8 0 0 0 6.305 9.087Z\" fill=\"currentColor\" opacity=\"0.5\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.8 2.4L2.8 20.9A0.9 0.9 0 0 0 4.6 20.9L4.6 2.4L2.8 2.4ZM2.8 4.2L20.2 4.2A0.9 0.9 0 0 0 20.2 2.4L2.8 2.4L2.8 4.2ZM10.282 19.557A16 16 0 0 1 7.378 20.357L5.434 9.327A4.8 4.8 0 0 0 6.305 9.087Z\" fill=\"currentColor\"/><path d=\"M20.444 6.827A16 16 0 0 1 19.746 9.756L9.144 6.147A4.8 4.8 0 0 0 9.353 5.268ZM19.295 10.929A16 16 0 0 1 17.849 13.57L8.575 7.291A4.8 4.8 0 0 0 9.009 6.499ZM17.104 14.582A16 16 0 0 1 15.012 16.748L7.724 8.245A4.8 4.8 0 0 0 8.351 7.595ZM14.027 17.528A16 16 0 0 1 11.438 19.065L6.651 8.94A4.8 4.8 0 0 0 7.428 8.478Z\" fill=\"currentColor\" opacity=\"0.5\"/></svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.8 2.4L2.8 20.9A0.9 0.9 0 0 0 4.6 20.9L4.6 2.4L2.8 2.4ZM2.8 4.2L20.2 4.2A0.9 0.9 0 0 0 20.2 2.4L2.8 2.4L2.8 4.2ZM17.077 6.354A12.6 12.6 0 0 1 16.528 8.661L9.144 6.147A4.8 4.8 0 0 0 9.353 5.268ZM16.172 9.584A12.6 12.6 0 0 1 15.034 11.664L8.575 7.291A4.8 4.8 0 0 0 9.009 6.499ZM14.447 12.461A12.6 12.6 0 0 1 12.8 14.167L7.724 8.245A4.8 4.8 0 0 0 8.351 7.595ZM12.024 14.781A12.6 12.6 0 0 1 9.985 15.991L6.651 8.94A4.8 4.8 0 0 0 7.428 8.478ZM9.074 16.379A12.6 12.6 0 0 1 6.788 17.009L5.434 9.327A4.8 4.8 0 0 0 6.305 9.087ZM19.935 9.505A16.1 16.1 0 0 1 10.037 19.754L9.497 18.248A14.5 14.5 0 0 0 18.411 9.017ZM19.965 6.785L21.268 9.931L17.077 8.591ZM7.319 19.879L9.024 16.93L10.51 21.072Z\" fill=\"currentColor\"/></svg>"];

const HOME_DEVICE_CARD_DEFAULTS = {
  boiler: {
    boiler_entity: null,
    boiler_hours: null,
    boiler_minutes: null,
    memo_entity: null,
    mega_entity: null,
    sterilization_entity: null,
  },
  air: {
    air_entity: null,
    air_x_fan_entity: null,
    air_lights_entity: null,
    air_health_entity: null,
    air_power_save_entity: null,
    air_8deg_heat_entity: null,
    air_sleep_entity: null,
    air_valve_entity: null,
    air_anti_direct_blow_entity: null,
    air_light_sensor_entity: null,
    air_auto_x_fan_entity: null,
    air_auto_light_entity: null,
    air_beeper_entity: null,
  },
  leak: {
    leak_entity: null,
    battery_entity: null,
    linkquality_entity: null,
  },
  door: {
    door_entity: null,
    vibration_entity: null,
    battery_entity: null,
    linkquality_entity: null,
  },
  leak_list: { sensors: [] },
  rooms: { rooms: [] },
  sockets: { sockets: [] },
  room: {
    room_temperature_entity: null,
    humidity_entity: null,
    battery_entity: null,
    room_temperature_label: 'Температура',
    humidity_label: 'Вологість',
  },
  light: { switch_entity: null },
  weather: { weather_entity: null },
  motion: { motion_entity: null, battery_entity: null, last_motion_entity: null, illuminance_entity: null },
  alarm: { alarm_entity: null },
  socket: {
    switch_entity: null,
    power_entity: null,
    voltage_entity: null,
    current_entity: null,
    energy_daily_entity: null,
    energy_label: 'Енергія',
  },
  tv: {
    remote_entity: null,
    media_player_entity: null,
  },
  river: {
    river_status: null,
    river_battery: null,
    river_input: null,
    river_output: null,
    river_runtime: null,
    river_ac_output: null,
    river_dc_output: null,
    river_usb_c_output: null,
    river_usb_1_output: null,
    river_usb_2_output: null,
    river_usb_3_output: null,
    main_level_entity: null,
    main_full_entity: null,
    main_remain_entity: null,
    main_volts_entity: null,
    main_temperature_entity: null,
    main_current_entity: null,
    main_min_cells_entity: null,
    main_max_cells_entity: null,
    main_cycles_entity: null,
    slave_level_entity: null,
    slave_full_entity: null,
    slave_remain_entity: null,
    slave_volts_entity: null,
    slave_temperature_entity: null,
    slave_current_entity: null,
    slave_min_cells_entity: null,
    slave_max_cells_entity: null,
    slave_cycles_entity: null,
  },
  outage: {
    outage_entity: null,
    schedule_event: null,
    source_entity: null,
    next_outage_entity: null,
    power_back_entity: null,
    updated_entity: null,
  },
  battery: {
    river_status: null,
    battery_path: '/home-cards/battery',
    main_level_entity: null,
    main_full_entity: null,
    main_remain_entity: null,
    main_volts_entity: null,
    main_current_entity: null,
    main_min_cells_entity: null,
    main_max_cells_entity: null,
    main_min_temperature_entity: null,
    main_max_temperature_entity: null,
    main_cycles_entity: null,
    slave_level_entity: null,
    slave_full_entity: null,
    slave_remain_entity: null,
    slave_volts_entity: null,
    slave_current_entity: null,
    slave_min_cells_entity: null,
    slave_max_cells_entity: null,
    slave_min_temperature_entity: null,
    slave_max_temperature_entity: null,
    slave_cycles_entity: null,
  },
};

const HOME_DEVICE_CARD_FIELDS = {
  boiler: [
    ['boiler_entity', 'Бойлер', 'water_heater,climate'],
    ['memo_entity', 'Memo U', 'switch'],
    ['mega_entity', 'Mega Water', 'switch'],
    ['sterilization_entity', 'Стерилізація', 'switch'],
    ['boiler_hours', 'Години до завершення', 'sensor'],
    ['boiler_minutes', 'Хвилини до завершення', 'sensor'],
  ],
  air: [
    ['air_entity', 'Кондиціонер', 'climate'],
    ['air_x_fan_entity', 'X-Fan · просушування', 'switch'],
    ['air_lights_entity', 'Підсвічування', 'switch'],
    ['air_health_entity', 'Іонізація · Health', 'switch'],
    ['air_power_save_entity', 'Енергоощадження', 'switch'],
    ['air_8deg_heat_entity', 'Підтримання +8 °C', 'switch'],
    ['air_sleep_entity', 'Сон', 'switch'],
    ['air_valve_entity', 'Клапан повітря', 'switch'],
    ['air_anti_direct_blow_entity', 'Захист від прямого потоку', 'switch'],
    ['air_light_sensor_entity', 'Датчик освітлення', 'switch'],
    ['air_auto_x_fan_entity', 'Автоматичний X-Fan', 'switch'],
    ['air_auto_light_entity', 'Автоматичне підсвічування', 'switch'],
    ['air_beeper_entity', 'Звуковий сигнал', 'switch'],
  ],
  leak: [
    ['leak_entity', 'Датчик протікання', 'binary_sensor'],
    ['battery_entity', 'Заряд батареї', 'sensor'],
    ['linkquality_entity', 'Якість зв’язку Zigbee (LQI)', 'sensor'],
  ],
  door: [
    ['door_entity', 'Датчик дверей', 'binary_sensor'],
    ['vibration_entity', 'Датчик вібрації', 'binary_sensor'],
    ['battery_entity', 'Заряд батареї', 'sensor'],
    ['linkquality_entity', 'Якість зв’язку Zigbee (LQI)', 'sensor'],
  ],
  leak_list: [],
  rooms: [],
  sockets: [],
  room: [
    ['room_temperature_entity', 'Температура кімнати', 'sensor'],
    ['humidity_entity', 'Вологість кімнати', 'sensor'],
    ['room_temperature_label', 'Назва температури', 'text'],
    ['humidity_label', 'Назва вологості', 'text'],
    ['battery_entity', 'Заряд батареї датчика', 'sensor'],
  ],
  light: [['switch_entity', 'Реле світла', 'switch']],
  motion: [['motion_entity', 'Датчик руху / присутності', 'binary_sensor'], ['illuminance_entity', 'Освітленість · необов’язково', 'sensor'], ['battery_entity', 'Заряд батареї · необов’язково', 'sensor'], ['last_motion_entity', 'Час останнього руху · необов’язково', 'sensor,input_datetime']],
  alarm: [['alarm_entity', 'Панель охорони', 'alarm_control_panel']],
  weather: [['weather_entity', 'Погода', 'weather']],
  socket: [
    ['switch_entity', 'Керування розеткою', 'switch'],
    ['power_entity', 'Поточна потужність', 'sensor'],
    ['voltage_entity', 'Напруга', 'sensor'],
    ['current_entity', 'Струм', 'sensor'],
    ['energy_daily_entity', 'Споживання', 'sensor'],
    ['energy_label', 'Підпис енергії', 'text'],
  ],
  tv: [
    ['remote_entity', 'Пульт Android TV', 'remote'],
    ['media_player_entity', 'Медіаплеєр · необов’язково', 'media_player'],
  ],
  river: [
    ['river_status', 'Статус станції', 'sensor,binary_sensor'],
    ['river_battery', 'Заряд станції', 'sensor'],
    ['river_input', 'Вхідна потужність', 'sensor'],
    ['river_output', 'Вихідна потужність', 'sensor'],
    ['river_runtime', 'Залишок часу', 'sensor'],
    ['river_ac_output', 'Вихід AC', 'sensor'],
    ['river_dc_output', 'Вихід DC', 'sensor'],
    ['river_usb_c_output', 'Вихід USB-C', 'sensor'],
    ['river_usb_1_output', 'Вихід USB 1', 'sensor'],
    ['river_usb_2_output', 'Вихід USB 2', 'sensor'],
    ['river_usb_3_output', 'Вихід USB 3', 'sensor'],
    ...[
      ['main_level_entity', 'Заряд основної батареї'], ['main_full_entity', 'Повна ємність основної'],
      ['main_remain_entity', 'Залишкова ємність основної'], ['main_volts_entity', 'Напруга основної батареї'],
      ['main_current_entity', 'Струм основної батареї'], ['main_min_cells_entity', 'Мінімальна напруга комірки основної'],
      ['main_max_cells_entity', 'Максимальна напруга комірки основної'], ['main_cycles_entity', 'Цикли основної батареї'],
      ['slave_level_entity', 'Заряд додаткової батареї'], ['slave_full_entity', 'Повна ємність додаткової'],
      ['slave_remain_entity', 'Залишкова ємність додаткової'], ['slave_volts_entity', 'Напруга додаткової батареї'],
      ['slave_current_entity', 'Струм додаткової батареї'], ['slave_min_cells_entity', 'Мінімальна напруга комірки додаткової'],
      ['slave_max_cells_entity', 'Максимальна напруга комірки додаткової'], ['slave_cycles_entity', 'Цикли додаткової батареї'],
    ].map(([name, label]) => [name, label, 'sensor']),
    ['main_temperature_entity', 'Температура основної батареї', 'sensor'],
    ['slave_temperature_entity', 'Температура додаткової батареї', 'sensor'],
  ],
  outage: [
    ['outage_entity', 'Графік відключення', 'binary_sensor'],
    ['schedule_event', 'Подія зміни графіка · необов’язково', 'event'],
    ['source_entity', 'Доступність джерела · необов’язково', 'binary_sensor'],
    ['next_outage_entity', 'Початок наступного відключення · необов’язково', 'sensor'],
    ['power_back_entity', 'Повернення світла · необов’язково', 'sensor'],
    ['updated_entity', 'Оновлення графіка · необов’язково', 'sensor'],
  ],
  battery: [
    ['river_status', 'Статус станції', 'sensor,binary_sensor'],
    ...[
      ['main_level_entity', 'Заряд основної батареї'], ['main_full_entity', 'Повна ємність основної'],
      ['main_remain_entity', 'Залишкова ємність основної'], ['main_volts_entity', 'Напруга основної батареї'],
      ['main_current_entity', 'Струм основної батареї'], ['main_min_cells_entity', 'Мінімальна напруга комірки основної'],
      ['main_max_cells_entity', 'Максимальна напруга комірки основної'], ['main_min_temperature_entity', 'Мінімальна температура основної'],
      ['main_max_temperature_entity', 'Максимальна температура основної'], ['main_cycles_entity', 'Цикли основної батареї'],
      ['slave_level_entity', 'Заряд додаткової батареї'], ['slave_full_entity', 'Повна ємність додаткової'],
      ['slave_remain_entity', 'Залишкова ємність додаткової'], ['slave_volts_entity', 'Напруга додаткової батареї'],
      ['slave_current_entity', 'Струм додаткової батареї'], ['slave_min_cells_entity', 'Мінімальна напруга комірки додаткової'],
      ['slave_max_cells_entity', 'Максимальна напруга комірки додаткової'], ['slave_min_temperature_entity', 'Мінімальна температура додаткової'],
      ['slave_max_temperature_entity', 'Максимальна температура додаткової'], ['slave_cycles_entity', 'Цикли додаткової батареї'],
    ].map(([name, label]) => [name, label, 'sensor']),
    ['battery_path', 'Шлях до подробиць батарей', 'text'],
  ],
};

function homeRepeatableCardForm(name, label, fields, summary) {
  return {
    schema: [
      { name: "title", selector: { text: {} } },
      { name, selector: { object: { multiple: true, ...summary, fields } } },
    ],
    computeLabel: field => field.name === "title" ? "Назва картки" : label,
  };
}

const HOME_DEVICE_CARD_META = {
  boiler: ['home-boiler-card', 'Керування нагрівом води', 'Керує водонагрівачем і показує температуру води та стан нагріву.'],
  air: ['home-air-card', 'Кондиціонер', 'Картка керування кондиціонером.'],
  leak: ['home-leak-card', 'Датчик протікання', 'Стан датчика води й заряд батареї.'],
  door: ['home-door-card', 'Датчик дверей', 'Стан дверей, вібрація та заряд батареї.'],
  leak_list: ['home-leak-list-card', 'Протікання води', 'Список станів датчиків протікання.'],
  rooms: ['home-rooms-card', 'Мікроклімат', 'Список температури та вологості по кімнатах.'],
  sockets: ['home-sockets-card', 'Розетки', 'Компактний список розеток: потужність, напруга, струм і споживання сьогодні.'],
  room: ['home-room-card', 'Температура й вологість', 'Показує температуру, вологість і заряд батареї датчика.'],
  light: ['home-light-card', 'Підсвітка', 'Показує стан підсвітки та керує реле.'],
  motion: ['home-motion-card', 'Рух і присутність', 'Компактний стан датчика руху, час активності й історія.'],
  alarm: ['home-alarm-card', 'Охорона', 'Постановка й зняття з охорони з автоматичним введенням PIN.'],
  weather: ['home-weather-card', 'Погода', 'Поточна погода та компактний погодинний і денний прогноз.'],
  socket: ['home-socket-card', 'Розетка й енергоспоживання', 'Керує живленням і показує потужність та енергоспоживання.'],
  tv: ['home-tv-card', 'Пульт Android TV', 'Компактне керування Android TV через сутність remote.'],
  river: ['home-river-card', 'EcoFlow RIVER Max', 'Заряд, батареї та потужність кожного виходу.'],
  outage: ['home-outage-card', 'Графік відключень', 'Показує графік відключень і зміни для групи.'],
  battery: ['home-battery-card', 'Батареї EcoFlow', 'Ємності, струми, комірки й температури.'],
};

const HOME_DEVICE_BASE = customElements.get("home-dashboard");

class HomeDeviceStandaloneCard extends HOME_DEVICE_BASE {
  constructor() {
    super();
    this._cardType = this.constructor.cardType;
    this._layout = "mobile";
    this._view = this._cardType === "battery" ? "battery" : "home";
  }

  static getStubConfig() {
    const kind = this.cardType;
    const [tag] = HOME_DEVICE_CARD_META[kind];
    return { type: `custom:${tag}`, ...HOME_DEVICE_CARD_DEFAULTS[kind] };
  }

  static getConfigForm() {
    const kind = this.cardType;
    const field = HOME_DEVICE_CARD_FIELDS[kind];
    const context = {
      boiler: "boiler_entity",
      air: "air_entity",
      room: "room_temperature_entity",
      leak: "leak_entity",
      door: "door_entity",
      socket: "switch_entity",
      light: "switch_entity",
      tv: "remote_entity",
      river: "river_status",
      outage: "outage_entity",
      weather: "weather_entity",
      motion: "motion_entity",
      alarm: "alarm_entity",
    }[kind];
    const fieldSchema = ([name, , type]) => ({
      name,
      required:
        (kind === "boiler" && name === "boiler_entity") ||
        (kind === "air" && name === "air_entity") ||
        ((kind === "socket" || kind === "light") && name === "switch_entity") ||
        (kind === "tv" && name === "remote_entity") ||
        (kind === "outage" && name === "outage_entity") ||
        (kind === "weather" && name === "weather_entity") ||
        (kind === "motion" && name === "motion_entity") ||
        (kind === "alarm" && name === "alarm_entity"),
      default: HOME_DEVICE_CARD_DEFAULTS[kind][name],
      selector:
        type === "text"
          ? { text: {} }
          : { entity: { domain: type.split(",") } },
    });
    const primaryFields = kind === "boiler" ? field.slice(0, 1) : field;
    const advancedFields = kind === "boiler" ? field.slice(1) : [];
    return {
      schema: [
        ...(["battery", "weather"].includes(kind)
          ? []
          : [
              {
                name: "title",
                selector: { entity_name: {} },
                context: { entity: context },
              },
            ]),
        ...primaryFields.map(fieldSchema),
        ...(advancedFields.length
          ? [
              {
                type: "expandable",
                name: "advanced",
                title: "Додаткові налаштування",
                expanded: false,
                flatten: true,
                schema: advancedFields.map(fieldSchema),
              },
            ]
          : []),
      ],
      computeLabel: (schema) =>
        schema.name === "title"
          ? "Назва картки"
          : field.find((item) => item[0] === schema.name)?.[1] || schema.name,
    };
  }

  setConfig(config) {
    const kind = this._cardType;
    const fields = HOME_DEVICE_CARD_FIELDS[kind];
    const entityKeys = fields
      .filter(([, , type]) => type !== "text")
      .map(([name]) => name);
    const stringKeys = [
      "energy_path",
      "battery_path",
      ...(kind === "leak" || kind === "door" ? ["location"] : []),
      ...fields.filter(([, , type]) => type === "text").map(([name]) => name),
    ];
    const normalized = this._validatedConfig(config, entityKeys, stringKeys);
    if (
      normalized.title !== null &&
      normalized.title !== undefined &&
      typeof normalized.title !== "string" &&
      (typeof normalized.title !== "object" || Array.isArray(normalized.title))
    ) {
      throw new Error(
        'Configuration option "title" must be text or an entity name selector.',
      );
    }
    this._clearPendingTimers();
    this._generation++;
    this._config = { ...HOME_DEVICE_CARD_DEFAULTS[kind], ...normalized };
    this._rendered = false;
    this._entitySignatures.clear();
    this._render();
  }

  connectedCallback() {
    if (this._config && this._hass && !this._rendered) this._render();
  }

  _entityIds() {
    return HOME_DEVICE_CARD_FIELDS[this._cardType]
      .filter(([, , type]) => type !== "text")
      .map(([name]) => this._config?.[name])
      .filter(Boolean);
  }

  getCardSize() {
    return {
      room: 3,
      leak: 3,
      door: 3,
      light: 2,
      socket: 4,
      tv: 8,
      air: 8,
      river: 8,
      battery: 8,
    }[this._cardType] || 5;
  }
  getGridOptions() {
    const kind = this._cardType;
    const rows = {
      boiler: 5,
      air: 8,
      river: 8,
      battery: 5,
      light: 2,
      socket: 4,
      tv: 8,
      room: 3,
      leak: 3,
      door: 3,
    }[kind] || 5;
    return kind === "river"
      ? {
          columns: 12,
          rows,
          min_columns: 6,
          min_rows: 5,
        }
      : {
          columns: 6,
          rows,
          min_columns: 3,
          min_rows: 2,
        };
  }

  _riverOnline() {
    const entity = this._config?.river_status,
      state = this._state(entity)?.state;
    return entity?.startsWith("binary_sensor.")
      ? state === "on"
      : state === "online";
  }

  _displayName(entityKey, name, fallback) {
    if (name == null) return fallback;
    if (typeof name === "string") return name || fallback;
    const state = this._hass?.states?.[this._config[entityKey]];
    return state && this._hass.formatEntityName
      ? this._hass.formatEntityName(state, name) || fallback
      : fallback;
  }

  _lucideIcon(name) {
    const icons = {
      snowflake:
        '<path d="m10 20-1.25-2.5L6 18M10 4 8.75 6.5 6 6m8 14 1.25-2.5L18 18m-4-14 1.25 2.5L18 6m-1 15-3-6h-4m7-12-3 6 1.5 3M2 12h6.5L10 9m10 1-1.5 2 1.5 2m2-2h-6.5L14 15m-10-5 1.5 2L4 14m3 7 3-6-1.5-3m-2-9 3 6h4"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2m8-10h2M2 12h2m14.07-7.07 1.41-1.41M4.93 19.07l1.41-1.41m12.73 1.41-1.41-1.41M4.93 4.93l1.41 1.41"/>',
      fan: '<path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"/><path d="M12 12v.01"/>',
      'door-closed':
        '<path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16m-8-9h.01"/>',
      droplet:
        '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
      "circle-a":
        '<circle cx="12" cy="12" r="10"/><text x="12" y="16" text-anchor="middle" font-size="11" stroke="none" fill="currentColor">A</text>',
      gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
      headphones:
        '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
      zap: '<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
      wind: '<path d="M12.8 19.6A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2M9.8 4.4A2 2 0 1 1 11 8H2"/>',
      lightbulb:
        '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
      trees:
        '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0ZM7 16v6M13 19v3M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
      house:
        '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
      leaf: '<path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20ZM2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/>',
      moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
      "volume-2":
        '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298zM16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728"/>',
      "volume-x":
        '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/>',
      mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
      "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
      circle: '<circle cx="12" cy="12" r="10"/>',
      "chevron-up": '<path d="m18 15-6-6-6 6"/>',
      "chevron-left": '<path d="m15 18-6-6 6-6"/>',
      "chevron-right": '<path d="m9 18 6-6-6-6"/>',
      "skip-back": '<path d="M19 20 9 12l10-8zM5 19V5"/>',
      "skip-forward": '<path d="m5 4 10 8-10 8zM19 5v14"/>',
      play: '<path d="m7 4 13 8-13 8z"/>',
      pause: '<path d="M10 4H6v16h4zM18 4h-4v16h4z"/>',
      "air-vent":
        '<path d="M18 17.5a2.5 2.5 0 1 1-4 2.03V12M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 8h12M6.6 15.572A2 2 0 1 0 10 17v-5"/>',
      heater:
        '<path d="M11 8c2-3-2-3 0-6M15.5 8c2-3-2-3 0-6M6 10h.01M6 14h.01M10 16v-4M14 16v-4M18 16v-4M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3M5 20v2M19 20v2"/>',
      minus: '<path d="M5 12h14"/>',
      plus: '<path d="M5 12h14M12 5v14"/>',
      power: '<path d="M12 2v10M18.4 6.6a9 9 0 1 1-12.77.04"/>',
      tv: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="m17 2-5 5-5-5"/>',
      "battery-charging":
        '<path d="m11 7-3 5h4l-3 5"/><path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935"/><path d="M22 14v-4"/><path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936"/>',
      battery:
        '<path d="M22 14V10"/><rect x="2" y="6" width="16" height="12" rx="2"/>',
      "battery-plus":
        '<path d="M10 9v6"/><path d="M12.543 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605"/><path d="M22 14v-4"/><path d="M7 12h6"/><path d="M7.606 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606"/>',
      wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
      "clock-3": '<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',
      "arrow-down-left": '<path d="M17 7 7 17M17 17H7V7"/>',
      "arrow-up-right": '<path d="M7 7h10v10M7 17 17 7"/>',
      plug: '<path d="M12 22v-5"/><path d="M15 8V2"/><path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"/><path d="M9 8V2"/>',
      cable:
        '<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/>',
      usb: '<circle cx="10" cy="7" r="1"/><circle cx="4" cy="20" r="1"/><path d="M4.7 19.3 19 5"/><path d="m21 3-3 1 2 2Z"/><path d="M9.26 7.68 5 12l2 5"/><path d="m10 14 5 2 3.5-3.5"/><path d="m18 12 1-1 1 1-1 1Z"/>',
      thermometer: '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
      activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
      "calendar-days": '<path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
      droplets:
        '<path d="M7 16.3A4 4 0 0 1 11 12.3"/><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5"/><path d="M5.5 17.5a3.5 3.5 0 0 1 0-7c.5 0 .9.1 1.3.3"/>',
      "battery-medium":
        '<rect x="2" y="6" width="18" height="12" rx="2"/><path d="M22 10v4"/><path d="M10 10v4"/>',
      "chart-no-axes-column":
        '<path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/>',
      "shield-check":
        '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
      "chevron-down": '<path d="m6 9 6 6 6-6"/>',
      "shield-alert": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v4m0 4h.01"/>',
      "log-out": '<path d="M10 17l5-5-5-5m5 5H3m9-9h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6"/>',
      "lock-open": '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.6-2M12 16v1"/>',
    };
    return `<svg class="air-inline-icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.fan}</svg>`;
  }

  _updateCardName() {
    const [entityKey, fallback] = this.constructor.cardTitle || [];
    if (!entityKey) return;
    this._setText(
      "h2",
      this._displayName(entityKey, this._config.title, fallback),
    );
  }

  _updateDynamic(
    changedIds = null,
    themeChanged = false,
    serviceEntity = null,
  ) {
    if (!this._hass || !this._config) return;
    this._updateCardName();
    const all = changedIds === null,
      changed = new Set(changedIds || []),
      has = (id) => !!id && (all || changed.has(id));
    if (all || themeChanged)
      this.toggleAttribute("dark", !!this._hass.themes?.darkMode);
    this._setText('[data-live="error"]', this._error);
    this._setHidden('[data-live="error"]', !this._error);
    const result = this._updateCardDynamic({ all, has, serviceEntity });
    if (result?.temperatureFeedback) this._updateTemperatureFeedback();
    this._updatePowerButtons();
    for (const [key, card] of this._graphCards) {
      if (
        card.isConnected &&
        (all || themeChanged || (this._graphSources.get(key) || []).some(has))
      )
        card.hass = this._hass;
    }
  }

  _updateCardDynamic() {}

  _powerButton({ action, entity, label, on = false, available = true, busy = false, className = '', command = '', size = 'md' }) {
    const state = available ? (on ? 'on' : 'off') : 'unavailable';
    return `<button type="button" class="home-power ${this._escape(className)}" data-action="${this._escape(action)}"
      data-entity="${this._escape(entity || '')}" data-power-entity="${this._escape(entity || '')}" data-power-state="${state}"
      ${size === 'sm' || size === 'lg' ? `data-power-size="${size}" ` : ''}${command ? `data-command="${this._escape(command)}"` : ''}
      aria-label="${this._escape(label)}" aria-pressed="${on}" aria-busy="${busy}" data-pending="${busy}"
      ${!available || busy ? 'disabled' : ''}>${this._lucideIcon('power')}<span class="home-power-spinner" aria-hidden="true"></span></button>`;
  }

  _updatePowerButtons() {
    for (const button of this.shadowRoot.querySelectorAll('.home-power')) {
      const available = this._available(button.dataset.powerEntity);
      const on = button.getAttribute('aria-pressed') === 'true';
      const servicePower = ['boiler-power', 'air-power'].includes(button.dataset.action);
      const busy = available && (servicePower ? this._busy(button.dataset.powerEntity) : button.getAttribute('aria-busy') === 'true');
      if (servicePower) button.setAttribute('aria-busy', String(!!busy));
      button.dataset.powerState = available ? (on ? 'on' : 'off') : 'unavailable';
      button.dataset.powerBusy = String(!!busy);
      button.title = !available ? 'Недоступно' : busy ? 'Очікує підтвердження' : on ? 'Увімкнено · вимкнути' : 'Вимкнено · увімкнути';
    }
  }
  _click(event) {
    const button = event.target.closest("button[data-action]");
    if (
      button?.dataset.action === "view-energy" ||
      button?.dataset.action === "view-battery"
    ) {
      const path =
        button.dataset.action === "view-energy"
          ? this._config.energy_path
          : this._config.battery_path;
      if (path) {
        if (typeof this._hass?.navigate === "function") this._hass.navigate(path);
        else {
          window.history.pushState(null, "", path);
          window.dispatchEvent(new Event("location-changed"));
        }
      }
      return;
    }
    super._click(event);
  }
  _graphDefinitions() {
    return {};
  }
  _graphCardHeight() {
    return "";
  }

  async _mountGraphs(generation) {
    const slots = Array.from(this.shadowRoot.querySelectorAll("[data-graph]"));
    if (!slots.length) return;
    try {
      if (!window.loadCardHelpers) throw new Error("History cards unavailable");
      const helpers = await window.loadCardHelpers();
      if (generation !== this._generation) return;
      const definitions = this._graphDefinitions();
      for (const slot of slots) {
        const definition = definitions[slot.dataset.graph];
        if (!definition) continue;
        definition.entities = definition.entities.filter((item) =>
          typeof item === "string" ? !!item : !!item.entity,
        );
        if (!definition.entities.length) {
          slot.innerHTML =
            '<span class="secondary">Виберіть сутність для графіка в налаштуваннях картки.</span>';
          continue;
        }
        const key = JSON.stringify(definition);
        let card = this._graphCards.get(key);
        if (!card) {
          card = helpers.createCardElement({
            type: "history-graph",
            hours_to_show: 24,
            ...definition,
          });
          this._graphCards.set(key, card);
        }
        this._graphSources.set(
          key,
          definition.entities.map((item) =>
            typeof item === "string" ? item : item.entity,
          ),
        );
        card.style.height = this._graphCardHeight();
        card.hass = this._hass;
        slot.replaceChildren(card);
      }
    } catch {
      if (generation !== this._generation) return;
      for (const slot of slots)
        slot.innerHTML =
          '<span class="secondary">Історію можна відкрити через подробиці відповідної сутності.</span>';
    }
  }

  _render() {
    if (!this._config || !this._hass) return;
    this.toggleAttribute("dark", !!this._hass.themes?.darkMode);
    const content = this._content();
    this.shadowRoot.innerHTML = `<style>${HOME_DEVICE_CARD_STYLE}${HOME_DEVICE_CONTAINER_STYLE}.pending-hint{min-height:17px;visibility:hidden}.pending-hint[data-pending="true"]{visibility:visible}.live-error{position:fixed;z-index:20;left:50%;bottom:18px;transform:translateX(-50%);width:min(440px,calc(100vw - 32px));box-shadow:0 8px 24px rgba(0,0,0,.18)}.single-card{width:100%}.single-card .desktop-board{display:block}[hidden]{display:none!important}</style><ha-card><div class="single-card"><div class="error live-error" role="alert" data-live="error" ${this._error ? "" : "hidden"}>${this._escape(this._error)}</div>${content}</div></ha-card>`;
    const feedbackStyle = document.createElement("style");
    feedbackStyle.textContent = HOME_DEVICE_FEEDBACK_STYLE + HOME_POWER_BUTTON_STYLE;
    this.shadowRoot.append(feedbackStyle);
    for (const hint of this.shadowRoot.querySelectorAll(".pending-hint"))
      hint.remove();
    for (const button of this.shadowRoot.querySelectorAll(
      ".round[data-action]",
    )) {
      const spinner = document.createElement("span");
      spinner.className = "pending-spinner";
      spinner.setAttribute("aria-hidden", "true");
      button.append(spinner);
    }
    this._updateCardName();
    this._rendered = true;
    this._updateDynamic();
    const generation = ++this._generation;
    this._mountGraphs(generation);
  }
}

const HOME_SENSOR_LIST_NAME_FIELD = {
  label: "Назва рядка",
  selector: { entity_name: { allow_custom: true, default_name: { type: "area" } } },
};

class HomeNamedSensorListCard extends HomeDeviceStandaloneCard {
  static async getConfigElement() {
    if (!customElements.get("ha-form")) {
      try {
        const helpers = await window.loadCardHelpers?.();
        const card = await helpers?.createCardElement({ type: "entities", entities: [] });
        await card?.constructor.getConfigElement?.();
      } catch {
        // Home Assistant can still build a visual editor from getConfigForm().
      }
    }
    if (!customElements.get("ha-form")) return undefined;

    const { schema: [title, list], computeLabel } = this.getConfigForm();
    const { label_field: entityField, description_field: alternateEntityField, ...object } = list.selector.object;
    const summary = "_home_device_cards_summary";
    const form = document.createElement("ha-form");
    form.schema = [
      title,
      {
        ...list,
        selector: {
          object: {
            ...object,
            label_field: summary,
            fields: { ...object.fields, [summary]: { selector: { constant: { value: "" } } } },
          },
        },
      },
    ];
    form.computeLabel = computeLabel;

    form.setConfig = config => {
      const rows = config[list.name];
      form.data = Array.isArray(rows) ? {
        ...config,
        [list.name]: rows.map(row => {
          const entity = row[entityField] || (alternateEntityField && row[alternateEntityField]);
          const fallback = entity || (list.name === "rooms" ? "Кімната" : "Датчик протікання");
          return { ...row, [summary]: this._resolveSensorListName(form.hass, entity, row.name, fallback) };
        }),
      } : config;
    };

    form.addEventListener("value-changed", event => {
      event.stopPropagation();
      const config = { ...event.detail.value };
      if (Array.isArray(config[list.name])) {
        config[list.name] = config[list.name].map(row => {
          const value = { ...row };
          delete value[summary];
          return value;
        });
      }
      form.setConfig(config);
      form.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
    });
    return form;
  }


  set hass(hass) {
    const previous = this._hass;
    if (this._rendered && previous && (
      previous.areas !== hass.areas ||
      previous.devices !== hass.devices ||
      previous.entities !== hass.entities ||
      this._entityIds().some(id => Boolean(previous.states[id]) !== Boolean(hass.states[id]))
    )) {
      this._rendered = false;
    }
    super.hass = hass;
  }

  static _resolveSensorListName(hass, entity, value, fallback) {
    if (typeof value === "string" && value.trim()) return value.trim();

    const state = hass?.states?.[entity];
    if (!state) return fallback;
    const name = value && typeof value === "object" ? value : { type: "area" };
    return hass.formatEntityName?.(state, name) || state.attributes?.friendly_name || fallback;
  }

  _sensorListName(entity, value, fallback) {
    return this.constructor._resolveSensorListName(this._hass, entity, value, fallback);
  }

  _sensorListIcon(entity, fallback, configuredIcon) {
    const entry = this._hass.entities?.[entity];
    const areaId = entry?.area_id ?? this._hass.devices?.[entry?.device_id]?.area_id;
    const icon = configuredIcon || this._hass.areas?.[areaId]?.icon;
    if (icon) return `<ha-icon icon="${this._escape(icon)}" aria-hidden="true"></ha-icon>`;
    return `<ha-state-icon data-list-entity="${this._escape(entity)}"
      data-list-fallback="${fallback}" aria-hidden="true"></ha-state-icon>`;
  }

  _updateSensorListIcons({ all, has }) {
    for (const icon of this.shadowRoot.querySelectorAll("[data-list-entity]")) {
      const { listEntity, listFallback } = icon.dataset;
      if (!all && !has(listEntity)) continue;
      const state = this._state(listEntity);
      icon.stateObj = state;
      icon.icon = state ? undefined : listFallback;
    }
  }
}
const HOME_MIDEA_ENTITY_REGISTRIES = new WeakMap();
const HOME_MIDEA_FEATURES = {
  memo_entity: ["switch", "_memory"],
  sterilization_entity: ["switch", "_sterilization"],
};

class HomeBoilerCard extends HomeDeviceStandaloneCard {
  constructor() {
    super();
    this._isConnected = false;
    this._autoEntities = {};
    this._autoHeatingTimeSensor = null;
    this._registryConnection = null;
    this._registryUnsubscribe = null;
    this._connectionEventCleanup = null;
    this._registrySubscriptionToken = 0;
    this._discoveryToken = 0;
    this._discoveryEntity = null;
  }

  setConfig(config) {
    this._discoveryToken++;
    this._discoveryEntity = null;
    this._autoEntities = {};
    this._autoHeatingTimeSensor = null;
    super.setConfig(config);
    if (this._isConnected) {
      this._observeRegistry(this._hass);
      this._resolveDeviceEntities();
    }
  }

  set hass(hass) {
    super.hass = hass;
    if (this._isConnected) {
      this._observeRegistry(hass);
      this._resolveDeviceEntities();
    }
  }

  connectedCallback() {
    this._isConnected = true;
    super.connectedCallback();
    this._observeRegistry(this._hass);
    this._resolveDeviceEntities();
  }

  disconnectedCallback() {
    this._isConnected = false;
    super.disconnectedCallback();
    this._discoveryToken++;
    this._registrySubscriptionToken++;
    this._registryUnsubscribe?.();
    this._registryUnsubscribe = null;
    this._connectionEventCleanup?.();
    this._connectionEventCleanup = null;
    this._registryConnection = null;
    this._discoveryEntity = null;
    this._autoEntities = {};
    this._autoHeatingTimeSensor = null;
  }

  _observeRegistry(hass) {
    const connection = hass?.connection;
    if (!connection || connection === this._registryConnection) return;
    this._registryUnsubscribe?.();
    this._registryUnsubscribe = null;
    this._connectionEventCleanup?.();
    this._connectionEventCleanup = null;
    this._registryConnection = connection;
    this._discoveryToken++;
    this._discoveryEntity = null;
    const hadResolvedEntities =
      Object.keys(this._autoEntities).length > 0 ||
      this._autoHeatingTimeSensor !== null;
    this._autoEntities = {};
    this._autoHeatingTimeSensor = null;
    if (hadResolvedEntities && this._rendered) this._render();
    const token = ++this._registrySubscriptionToken;
    if (!this._isConnected || typeof connection.subscribeEvents !== "function") return;
    const invalidateRegistry = () => {
      HOME_MIDEA_ENTITY_REGISTRIES.delete(connection);
      this._discoveryEntity = null;
      this._discoveryToken++;
    };
    const handleReady = () => {
      invalidateRegistry();
      if (this._isConnected) this._resolveDeviceEntities();
    };
    if (
      typeof connection.addEventListener === "function" &&
      typeof connection.removeEventListener === "function"
    ) {
      connection.addEventListener("disconnected", invalidateRegistry);
      connection.addEventListener("ready", handleReady);
      this._connectionEventCleanup = () => {
        connection.removeEventListener("disconnected", invalidateRegistry);
        connection.removeEventListener("ready", handleReady);
      };
    }
    Promise.resolve(
      connection.subscribeEvents(() => {
        HOME_MIDEA_ENTITY_REGISTRIES.delete(connection);
        this._discoveryEntity = null;
        this._discoveryToken++;
        this._resolveDeviceEntities();
      }, "entity_registry_updated"),
    )
      .then((unsubscribe) => {
        if (token !== this._registrySubscriptionToken || !this._isConnected)
          unsubscribe?.();
        else this._registryUnsubscribe = unsubscribe;
      })
      .catch(() => {});
  }

  async _resolveDeviceEntities() {
    const hass = this._hass;
    const primaryId = this._config?.boiler_entity;
    const connection = hass?.connection;
    if (
      !this._isConnected ||
      !primaryId?.startsWith("water_heater.") ||
      typeof hass?.callWS !== "function" ||
      !connection
    )
      return;
    if (this._discoveryEntity === primaryId) return;
    this._discoveryEntity = primaryId;
    const token = ++this._discoveryToken;
    let registryPromise = HOME_MIDEA_ENTITY_REGISTRIES.get(connection);
    if (!registryPromise) {
      registryPromise = Promise.resolve()
        .then(() => hass.callWS({ type: "config/entity_registry/list" }))
        .then((registry) => (Array.isArray(registry) ? registry : null))
        .catch(() => {
          HOME_MIDEA_ENTITY_REGISTRIES.delete(connection);
          return null;
        });
      HOME_MIDEA_ENTITY_REGISTRIES.set(connection, registryPromise);
    }
    const registry = await registryPromise;
    if (
      token !== this._discoveryToken ||
      !this._isConnected ||
      this._hass?.connection !== connection ||
      this._config?.boiler_entity !== primaryId ||
      !Array.isArray(registry)
    )
      return;
    const primary = registry.find((entry) => entry.entity_id === primaryId);
    const suffix = "_water_heater";
    if (
      primary?.platform !== "midea_ac_lan" ||
      primary.disabled_by != null ||
      !primary.device_id ||
      !primary.config_entry_id ||
      typeof primary.unique_id !== "string" ||
      !primary.unique_id.endsWith(suffix)
    ) {
      this._applyAutoEntities({}, null, token);
      return;
    }
    const baseUniqueId = primary.unique_id.slice(0, -suffix.length);
    const matches = (domain, entitySuffix) => {
      const candidates = registry.filter(
        (entry) =>
          entry.entity_id?.startsWith(`${domain}.`) &&
          entry.platform === "midea_ac_lan" &&
          entry.device_id === primary.device_id &&
          entry.config_entry_id === primary.config_entry_id &&
          entry.disabled_by == null &&
          entry.unique_id === `${baseUniqueId}${entitySuffix}`,
      );
      return candidates.length === 1 ? candidates[0].entity_id : null;
    };
    const resolved = {};
    for (const [key, [domain, entitySuffix]] of Object.entries(HOME_MIDEA_FEATURES)) {
      if (!this._config[key]) {
        const entityId = matches(domain, entitySuffix);
        if (entityId) resolved[key] = entityId;
      }
    }
    const timeSensor =
      this._config.boiler_hours || this._config.boiler_minutes
        ? null
        : matches("sensor", "_heating_time_remaining");
    this._applyAutoEntities(resolved, timeSensor, token);
  }

  _applyAutoEntities(entities, timeSensor, token) {
    if (token !== this._discoveryToken) return;
    const changed =
      JSON.stringify(this._autoEntities) !== JSON.stringify(entities) ||
      this._autoHeatingTimeSensor !== timeSensor;
    this._autoEntities = entities;
    this._autoHeatingTimeSensor = timeSensor;
    if (changed && this._rendered) this._render();
  }

  _featureEntity(key) {
    return this._config?.[key] || this._autoEntities[key] || null;
  }

  _entityIds() {
    return [
      ...super._entityIds(),
      ...Object.values(this._autoEntities),
      this._autoHeatingTimeSensor,
    ].filter(Boolean);
  }

  _heatingMinutes(attributes) {
    const attributeMinutes = this._number(attributes.heating_time_remaining);
    if (attributeMinutes !== null) return attributeMinutes;
    const hours = this._value(this._config.boiler_hours);
    const minutes = this._value(this._config.boiler_minutes);
    if (hours !== null && minutes !== null && hours >= 0 && minutes >= 0)
      return hours * 60 + minutes;
    const sensor = this._state(this._autoHeatingTimeSensor);
    const value = this._number(sensor?.state);
    if (value === null) return null;
    const unit = String(sensor.attributes?.unit_of_measurement || "").toLowerCase();
    if (["s", "sec", "second", "seconds"].includes(unit)) return value / 60;
    if (["h", "hr", "hour", "hours"].includes(unit)) return value * 60;
    return value;
  }

  _formatHeatingTime(remaining) {
    if (remaining === null || remaining <= 0) return "";
    const totalMinutes = Math.ceil(remaining);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours ? hours + " год " : ""}${minutes} хв`;
  }
  static get cardType() {
    return "boiler";
  }
  static get cardTitle() {
    return ["boiler_entity", "Гаряча вода"];
  }
  _content() {
    return `<div class="desktop-board"><div class="desktop-water">${this._boiler()}</div></div>`;
  }
  _temperature(entity, delta) {
    if (this._busy(entity) || !this._available(entity)) return;
    this._temperatureAction = `boiler-${delta > 0 ? "plus" : "minus"}`;
    super._temperature(entity, delta);
  }

  _boiler() {
    const c = this._config,
      state = this._state(c.boiler_entity),
      a = state?.attributes || {};
    const available = this._available(c.boiler_entity),
      on = available && state.state !== "off",
      heating =
        on && (a.hvac_action === "heating" || a.heating === true);
    const current = this._number(a.current_temperature),
      pendingTarget = this._pendingTargets.get(c.boiler_entity),
      target = pendingTarget?.temperature ?? this._number(a.temperature),
      min = this._number(a.min_temp) ?? 30;
    const progress =
      current !== null && target !== null && target > min
        ? Math.min(100, Math.max(0, ((current - min) / (target - min)) * 100))
        : 0;
    const remaining = this._heatingMinutes(a),
      time = this._formatHeatingTime(remaining);
    const status = !state
      ? "Не підключено"
      : !available
        ? "Недоступний"
        : !on
          ? "Вимкнено"
          : heating
            ? "Нагрівання"
            : a.hvac_action === "idle" || a.keep_warm === true
              ? "Підтримання температури"
              : "Увімкнено";

    return `<article class="panel" aria-label="Бойлер" data-live-panel="boiler"><div class="panel-top"><div class="heading"><span class="device-icon warm">${this._lucideIcon("heater")}</span><div><h2>Гаряча вода</h2><span class="secondary ${heating ? "heating" : ""}" data-live="boiler-status">${status}</span></div></div>${this._powerButton({ action: "boiler-power", entity: c.boiler_entity, label: `${on ? "Вимкнути" : "Увімкнути"} бойлер`, on, available, busy: this._busy(c.boiler_entity), className: "icon-button" })}</div>
    <div class="water-large"><span class="secondary boiler-current-label">Температура води</span><span class="current"><span data-live="boiler-current">${available ? this._format(current) : "—"}</span><small class="degree" data-live="boiler-current-unit">°C</small></span><div class="setpoint"><span class="secondary">Нагріти до</span><div class="adjust"><button class="round" data-action="boiler-minus" aria-label="Зменшити температуру бойлера" ${this._disabled(!available || target === null || target <= min, c.boiler_entity)}>${this._lucideIcon("minus")}</button><span class="target"><span data-live="boiler-target">${this._format(target)}</span><small data-live="boiler-target-unit">°C</small></span><button class="round" data-action="boiler-plus" aria-label="Збільшити температуру бойлера" ${this._disabled(!available || target === null || target >= (this._number(a.max_temp) ?? 80), c.boiler_entity)}>${this._lucideIcon("plus")}</button></div><span class="secondary pending-hint" data-live="boiler-pending" data-pending="${!!pendingTarget}" aria-hidden="${!pendingTarget}" role="status">Очікує підтвердження</span></div></div>
    <div class="progress ${heating ? "" : "waiting"}" data-live="boiler-progress" role="progressbar" aria-label="Температура води до заданої" aria-valuenow="${Math.round(progress)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${progress}%"></span></div>
    <div class="time" data-live="boiler-time" ${heating && time ? "" : "hidden"}>${this._icon("clock-outline")}<span>До нагрівання · ${time}</span></div>${this._boilerFeatures()}</article>`;
  }

  _boilerFeatures() {
    const definitions = [
      ["memo_entity", "Memo U", "house"],
      ["mega_entity", "Mega Water", "droplets"],
      ["sterilization_entity", "Стерилізація", "shield-check"],
    ];
    const buttons = definitions
      .map(([key, label, icon]) => {
        const entity = this._featureEntity(key),
          feature = this._state(entity);
        if (!entity) return "";
        const unavailable = feature && !this._available(entity);
        const title = unavailable ? `${label}: тимчасово недоступно` : label;
        return `<button class="feature" data-action="feature" data-entity="${this._escape(entity)}" title="${this._escape(title)}" aria-label="${this._escape(title)}" aria-pressed="${feature?.state === "on"}" ${feature ? this._disabled(!this._available(entity), entity) : "hidden disabled"}><span class="boiler-feature-icon">${this._lucideIcon(icon)}</span><span>${label}</span></button>`;
      })
      .join("");
    if (!buttons) return "";
    const hasVisibleFeature = definitions.some(([key]) =>
      this._state(this._featureEntity(key)),
    );
    return `<div class="features" role="group" aria-label="Режими бойлера" ${hasVisibleFeature ? "" : "hidden"}>${buttons}</div>`;
  }

  _updateBoiler() {
    super._updateBoiler();
    const panel = this.shadowRoot.querySelector('[data-live-panel="boiler"]');
    if (!panel) return;
    const boiler = this._state(this._config.boiler_entity),
      attributes = boiler?.attributes || {},
      heating =
        this._available(this._config.boiler_entity) &&
        boiler.state !== "off" &&
        (attributes.hvac_action === "heating" || attributes.heating === true),
      time = this._formatHeatingTime(this._heatingMinutes(attributes));
    this._setHidden('[data-live="boiler-time"]', !heating || !time, panel);
    this._setText(
      '[data-live="boiler-time"] span',
      time ? `До нагрівання · ${time}` : "",
      panel,
    );
    if (!this._available(this._config.boiler_entity))
      this._setText('[data-live="boiler-target"]', "—", panel);
    this._setHidden(
      '[data-live="boiler-progress"]',
      !this._available(this._config.boiler_entity) ||
        this._number(
          this._state(this._config.boiler_entity)?.attributes
            ?.current_temperature,
        ) === null,
      panel,
    );
    for (const [key, unit] of [
      ["boiler-current", "boiler-current-unit"],
      ["boiler-target", "boiler-target-unit"],
    ]) {
      const value = panel.querySelector(`[data-live="${key}"]`),
        missing =
          !value || this._number(value.textContent.replace(/,/g, ".")) === null;
      value?.parentElement?.classList.toggle("temperature-missing", missing);
      this._setHidden(`[data-live="${unit}"]`, missing, panel);
    }
    let hasVisibleFeature = false;
    for (const [key, label] of [
      ["memo_entity", "Memo U"],
      ["mega_entity", "Mega Water"],
      ["sterilization_entity", "Стерилізація"],
    ]) {
      const entity = this._featureEntity(key);
      const button = Array.from(
        panel.querySelectorAll('[data-action="feature"]'),
      ).find((candidate) => candidate.dataset.entity === entity);
      if (!button) continue;
      const feature = this._state(entity),
        exists = !!feature,
        available = this._available(entity);
      button.hidden = !exists;
      button.disabled = !available || this._busy(entity);
      button.setAttribute("aria-pressed", String(feature?.state === "on"));
      button.title =
        exists && !available ? `${label}: тимчасово недоступно` : label;
      button.setAttribute("aria-label", button.title);
      hasVisibleFeature ||= exists;
    }
    this._setHidden(".features", !hasVisibleFeature, panel);
    if (boiler?.state === "off") {
      for (const button of panel.querySelectorAll("button[data-action]")) {
        if (button.dataset.action !== "boiler-power") button.disabled = true;
      }
    }
  }

  _click(event) {
    const button = event.target.closest("button[data-action]");
    if (this._state(this._config.boiler_entity)?.state === "off" && button?.dataset.action !== "boiler-power")
      return;
    super._click(event);
  }

  _updateTemperatureFeedback() {
    const entity = this._config.boiler_entity;
    const pending = this._pendingTargets.has(entity);
    for (const button of this.shadowRoot.querySelectorAll(
      ".round[data-action]",
    )) {
      const active =
        pending && button.dataset.action === this._temperatureAction;
      if (button.dataset.pending !== String(active))
        button.dataset.pending = String(active);
      if (button.getAttribute("aria-busy") !== String(active))
        button.setAttribute("aria-busy", String(active));
    }
  }
  _updateCardDynamic({ all, has, serviceEntity }) {
    const sources = [
      this._config.boiler_entity,
      this._config.boiler_hours,
      this._config.boiler_minutes,
      this._featureEntity("memo_entity"),
      this._featureEntity("mega_entity"),
      this._featureEntity("sterilization_entity"),
      this._autoHeatingTimeSensor,
    ];
    if (all || sources.some(has) || sources.includes(serviceEntity))
      this._updateBoiler();
    return { temperatureFeedback: true };
  }
  _graphDefinitions() {
    return {
      boiler: {
        title: "Потужність бойлера · 24 години",
        entities: [this._config.power_entity],
      },
    };
  }
}
if (!customElements.get("home-boiler-card"))
  customElements.define("home-boiler-card", HomeBoilerCard);
class HomeAirCard extends HomeDeviceStandaloneCard {
  connectedCallback() {
    super.connectedCallback();
    this._airRefreshAttached = true;
    this._airVisibilityListener ||= () => this._syncAirRefresh();
    document.addEventListener("visibilitychange", this._airVisibilityListener);
    this._syncAirRefresh();
  }

  disconnectedCallback() {
    this._airRefreshAttached = false;
    document.removeEventListener("visibilitychange", this._airVisibilityListener);
    clearTimeout(this._airRefreshTimer);
    this._airRefreshTimer = null;
    super.disconnectedCallback();
  }

  _canRefreshAir() {
    const entity = this._airId();
    return this._airRefreshAttached && document.visibilityState === "visible" &&
      this._available(entity) && this._state(entity).state !== "off";
  }

  _syncAirRefresh() {
    if (!this._canRefreshAir()) {
      clearTimeout(this._airRefreshTimer);
      this._airRefreshTimer = null;
      return;
    }
    if (this._airRefreshTimer != null || this._airRefreshPending) return;
    this._airRefreshTimer = setTimeout(() => this._refreshAir(), 10000);
  }

  async _refreshAir() {
    this._airRefreshTimer = null;
    if (!this._canRefreshAir() || this._airRefreshPending) return;
    this._airRefreshPending = true;
    try {
      await this._hass.callService("homeassistant", "update_entity", {
        entity_id: this._airId(),
      });
    } catch {
      // A background refresh must not interrupt the card's controls or retry early.
    } finally {
      this._airRefreshPending = false;
      this._syncAirRefresh();
    }
  }

  static get cardType() {
    return "air";
  }
  static get cardTitle() {
    return ["air_entity", "Кондиціонер"];
  }
  _content() {
    return `<div class="desktop-board"><div class="desktop-air">${this._air()}</div></div>`;
  }
  _temperature(entity, delta) {
    if (this._busy(entity) || !this._available(entity)) return;
    this._temperatureAction = `air-${delta > 0 ? "plus" : "minus"}`;
    super._temperature(entity, delta);
  }

  _air() {
    const id = this._airId(),
      state = this._state(id),
      a = state?.attributes || {},
      available = this._available(id);
    const room = this._number(a.current_temperature);
    const fullMode = this._swingOption(a.swing_modes, "swing_full"),
      defaultMode = this._swingOption(a.swing_modes, "default");
    const moving = String(a.swing_mode || "")
      .toLowerCase()
      .startsWith("swing");
    const fixed = String(a.swing_mode || "")
      .toLowerCase()
      .startsWith("fixed");
    const fixedPosition = fixed ? this._fixedSwingPosition(a.swing_mode) : 2;
    const fixedModes = this._fixedSwingModes(a.swing_modes);
    const firstKeys = [
      "air_lights_entity",
      "air_x_fan_entity",
      "air_sleep_entity",
    ];
    const first = this._airSwitches(firstKeys);
    const second = this._airSwitches([
      "air_health_entity",
      "air_8deg_heat_entity",
      "air_power_save_entity",
      "air_beeper_entity",
    ]);
    const swingButtons = `<button class="air-swing-main-button" data-action="air-swing-toggle" title="Вгору-вниз" aria-label="Вгору-вниз" aria-pressed="${moving}" ${this._disabled(!available || !fullMode || !defaultMode, id)}><span class="air-swing-main-icon">${this._swingMainIcon("up-down")}</span><span>Рух</span></button><button class="air-swing-main-button" data-action="air-swing-palette" title="Фіксований кут" aria-label="Фіксований кут" aria-pressed="${fixed || !!this._airFixedPaletteOpen}" aria-expanded="${!!this._airFixedPaletteOpen}" aria-controls="air-fixed-palette" ${this._disabled(!available || !fixedModes.length, id)}><span class="air-swing-main-icon" data-position="${fixedPosition}">${this._fixedAngleIcon(fixedPosition)}</span><span>Кут</span></button>`;
    const palette = `<div class="air-fixed-palette" id="air-fixed-palette" data-air-fixed-palette ${this._airFixedPaletteOpen ? "" : "hidden"}>${this._fixedSwingButtons(fixedModes, a.swing_mode, available, this._busy(id))}</div>`;
    const controls = `<div class="air-unified"><div class="air-unified-first">${swingButtons}${first}</div><div class="air-unified-second" ${this._airFixedPaletteOpen ? "hidden" : ""}>${second}</div>${palette}</div>`;
    const modes = a.hvac_modes || [],
      target =
        this._pendingTargets.get(id)?.temperature ?? this._number(a.temperature),
      on = available && state.state !== "off";
    const names = {
      cool: "Охолодження",
      heat: "Обігрів",
      dry: "Осушення",
      fan_only: "Вентиляція",
      auto: "Авто",
      heat_cool: "Авто",
    };
    const status = !state
      ? "Не підключений до HA"
      : !available
        ? "Недоступний"
        : on
          ? names[state.state] || "Увімкнений"
          : "Вимкнений";
    const minimum = this._number(a.min_temp) ?? 16,
      maximum = this._number(a.max_temp) ?? 30;
    const busy = this._busy(id),
      pending = this._pendingTargets.has(id);

    return `<article class="panel" aria-label="Кондиціонер" data-live-panel="air"><div class="panel-top"><div class="heading"><span class="device-icon cool">${this._lucideIcon("air-vent")}</span><div><h2>Кондиціонер</h2><span class="secondary"><span data-live="air-status">${status}</span></span></div></div>${this._powerButton({ action: "air-power", entity: id, label: `${on ? "Вимкнути" : "Увімкнути"} кондиціонер`, on, available, busy: this._busy(id), className: "icon-button" })}</div>
    <div class="air-temperature"><button class="round" data-action="air-minus" aria-label="Зменшити температуру кондиціонера" ${this._disabled(!available || target === null || target <= minimum, id)}>${this._lucideIcon("minus")}</button><div><span class="air-value" data-live="air-target">${available ? this._format(target) : "—"}</span><span class="air-degree">°C</span><span class="secondary" data-live="air-room-caption">У кімнаті ${available ? this._format(room) : "—"} °C</span><span class="secondary pending-hint" data-live="air-pending" data-pending="${pending}" aria-hidden="${!pending}" role="status">Очікує підтвердження</span></div><button class="round" data-action="air-plus" aria-label="Збільшити температуру кондиціонера" ${this._disabled(!available || target === null || target >= maximum, id)}>${this._lucideIcon("plus")}</button></div>
    <div class="modes" role="group" aria-label="Режим кондиціонера">${this._airModeButtons(modes, state?.state, available, busy)}</div><div class="air-fan"><div class="air-fan-heading"><span>Швидкість вентилятора</span><span class="air-fan-speed" data-live="air-fan-speed">${this._escape(this._fanLabel(a.fan_mode) || "—")}</span></div><div class="air-fan-speeds" data-air-fan-speeds role="group" aria-label="Швидкість вентилятора кондиціонера">${this._airFanButtons(a.fan_modes, a.fan_mode, available, busy)}</div></div>${controls}</article>`;
  }

  _airModeButtons(modes, current, available, busy) {
    const definitions = [
      ["cool", "snowflake", "Охолодження"],
      ["heat", "sun", "Обігрів"],
      ["fan_only", "fan", "Вентиляція"],
      ["dry", "droplet", "Осушення"],
      ["auto", "circle-a", "Автоматичний режим"],
    ];
    return definitions
      .filter(([mode]) => (modes || []).includes(mode))
      .map(
        ([mode, icon, label]) =>
          `<button class="mode" data-action="air-mode" data-mode="${mode}" title="${label}" aria-label="${label}" aria-pressed="${current === mode}" ${this._disabled(!available || busy, this._airId())}>${this._lucideIcon(icon)}</button>`,
      )
      .join("");
  }

  /*
   * Lucide ISC License
   * Copyright (c) 2026 Lucide Icons and Contributors
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   * Feather-derived Lucide icons (circle, headphones, moon, minus, plus):
   * MIT License, Copyright (c) 2013-present Cole Bemis
   * Permission is hereby granted, free of charge, to any person obtaining a copy
   * of this software and associated documentation files (the "Software"), to deal
   * in the Software without restriction, including without limitation the rights
   * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
   * copies of the Software, and to permit persons to whom the Software is
   * furnished to do so, subject to the following conditions:
   * The above copyright notice and this permission notice shall be included in all
   * copies or substantial portions of the Software.
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
   * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
   * SOFTWARE.
   */

  _airFanButtons(modes, current, available, busy) {
    const order = [
      "auto",
      "quiet",
      "low",
      "medium_low",
      "medium",
      "medium_high",
      "high",
      "turbo",
    ];
    const names = {
      auto: "Авто",
      quiet: "Тихий",
      low: "Низька",
      medium_low: "Нижче середньої",
      medium: "Середня",
      medium_high: "Вище середньої",
      high: "Висока",
      turbo: "Турбо",
    };
    const blades = {
      low: 2,
      medium_low: 3,
      medium: 4,
      medium_high: 5,
      high: 6,
    };
    return order
      .filter((mode) => (modes || []).includes(mode))
      .map((mode) => {
        const icon =
          mode === "auto"
            ? this._lucideIcon("gauge")
            : mode === "quiet"
              ? this._lucideIcon("headphones")
              : mode === "turbo"
                ? this._lucideIcon("zap")
                : this._fanBladeIcon(blades[mode]);
        return `<button data-action="air-fan-mode" data-mode="${mode}" aria-label="${names[mode]}" title="${names[mode]}" aria-pressed="${current === mode}" ${this._disabled(!available || busy, this._airId())}>${icon}</button>`;
      })
      .join("");
  }

  _fanBladeIcon(bladeCount) {
    const blades = Array.from(
      { length: bladeCount },
      (_, index) =>
        `<path d="M21 16C23 10 29 5 31 10c3 6-4 9-8 9" transform="rotate(${(index * 360) / bladeCount} 20 20)"/>`,
    ).join("");
    return `<svg class="air-fan-blades" viewBox="0 0 40 40" aria-hidden="true">${blades}<circle cx="20" cy="20" r="2"/></svg>`;
  }

  _airSwitches(keys) {
    const definitions = [
      ["air_x_fan_entity", "X-Fan · просушування", "X-Fan", "x-fan"],
      ["air_lights_entity", "Підсвічування", "Світло", "light"],
      ["air_health_entity", "Іонізація · Health", "Health", "health"],
      ["air_power_save_entity", "Енергоощадження", "Економія", "save"],
      ["air_8deg_heat_entity", "Підтримання +8 °C", "+8 °C", "eight"],
      ["air_sleep_entity", "Сон", "Сон", "sleep"],
      ["air_valve_entity", "Клапан повітря", "Клапан", "valve"],
      [
        "air_anti_direct_blow_entity",
        "Захист від прямого потоку",
        "Захист потоку",
        "airflow",
      ],
      [
        "air_light_sensor_entity",
        "Датчик освітлення",
        "Датчик світла",
        "sensor",
      ],
      ["air_auto_x_fan_entity", "Автоматичний X-Fan", "Авто X-Fan", "x-fan"],
      [
        "air_auto_light_entity",
        "Автоматичне підсвічування",
        "Авто світло",
        "light",
      ],
      ["air_beeper_entity", "Звуковий сигнал", "Звук", "beeper"],
    ];
    return keys
      .map((key) => definitions.find((definition) => definition[0] === key))
      .filter(Boolean)
      .map(([key, label, short, icon]) => {
        const entity = this._config[key],
          feature = this._state(entity);
        if (!entity) return "";
        const unavailable = feature && !this._available(entity),
          title = unavailable ? `${label}: тимчасово недоступно` : label;
        return `<button class="air-switch" data-action="feature" data-entity="${this._escape(entity)}" title="${this._escape(title)}" aria-label="${this._escape(title)}" aria-pressed="${feature?.state === "on"}" ${feature ? this._disabled(!this._available(entity), entity) : "hidden disabled"}><span class="air-control-icon">${this._airOptionIcon(icon)}</span><span>${this._escape(short)}</span></button>`;
      })
      .join("");
  }

  _airOptionIcon(icon) {
    const icons = {
      "x-fan": "wind",
      light: "lightbulb",
      health: "trees",
      save: "leaf",
      eight: "house",
      sleep: "moon",
      valve: "air-vent",
      airflow: "wind",
      sensor: "sun",
      beeper: "volume-2",
    };
    return this._lucideIcon(icons[icon] || "wind");
  }

  _swingLabel(mode) {
    const key = String(mode)
      .toLowerCase()
      .replace(/[\s_-]/g, "");
    return (
      {
        default: "Стандартне",
        swingfull: "Повне хитання",
        fixedupmost: "Верхнє положення",
        fixedmiddleup: "Вище середини",
        fixedmiddle: "Середнє положення",
        fixedmiddlelow: "Нижче середини",
        fixedlowest: "Нижнє положення",
        swingdownmost: "Нижній діапазон",
        swingmiddlelow: "Середньо-нижній діапазон",
        swingmiddle: "Середній діапазон",
        swingmiddleup: "Середньо-верхній діапазон",
        swingupmost: "Верхній діапазон",
      }[key] || mode
    );
  }

  _swingOption(options, value) {
    const key = String(value)
      .toLowerCase()
      .replace(/[\s_-]/g, "");
    return (
      (options || []).find(
        (option) =>
          String(option)
            .toLowerCase()
            .replace(/[\s_-]/g, "") === key,
      ) || null
    );
  }

  _fixedSwingModes(modes) {
    return [
      "fixed_upmost",
      "fixed_middle_up",
      "fixed_middle",
      "fixed_middle_low",
      "fixed_lowest",
    ]
      .map((mode) => this._swingOption(modes, mode))
      .filter(Boolean);
  }

  _fixedSwingPosition(mode) {
    return [
      "fixed_upmost",
      "fixed_middle_up",
      "fixed_middle",
      "fixed_middle_low",
      "fixed_lowest",
    ].findIndex((value) => this._swingOption([mode], value));
  }

  _swingMainIcon(kind) {
    return kind === "fixed"
      ? HOME_AIR_SWING_ASSETS[2]
      : HOME_AIR_SWING_ASSETS[5];
  }

  _fixedAngleIcon(position = -1) {
    return (
      HOME_AIR_SWING_ASSETS[position < 0 ? 2 : position] ||
      HOME_AIR_SWING_ASSETS[2]
    );
  }

  _fixedSwingButtons(modes, current, available, busy) {
    return modes
      .map((mode) => {
        const position = this._fixedSwingPosition(mode);
        const label = this._swingLabel(mode),
          caption = `Положення ${position + 1}: ${label}`;
        return `<button class="air-fixed-position" data-action="air-fixed-position" data-mode="${this._escape(mode)}" title="${this._escape(caption)}" aria-label="${this._escape(caption)}" aria-pressed="${current === mode}" ${this._disabled(!available || busy, this._airId())}><span class="air-fixed-position-icon">${this._fixedAngleIcon(position)}</span><span>${position + 1}</span></button>`;
      })
      .join("");
  }

  _fanLabel(mode) {
    return (
      {
        auto: "Авто",
        low: "Низька",
        medium_low: "Нижче середньої",
        medium: "Середня",
        medium_high: "Вище середньої",
        high: "Висока",
        turbo: "Турбо",
        quiet: "Тихий",
      }[mode] || mode
    );
  }

  _updateAir() {
    super._updateAir();
    const panel = this.shadowRoot.querySelector('[data-live-panel="air"]');
    if (!panel) return;
    const id = this._airId(),
      state = this._state(id),
      a = state?.attributes || {},
      available = this._available(id);
    const roomTemperature = available
      ? this._number(a.current_temperature)
      : null;
    this._setText(
      '[data-live="air-room-caption"]',
      roomTemperature === null
        ? "Температура в кімнаті недоступна"
        : `У кімнаті ${this._format(roomTemperature)} °C`,
      panel,
    );
    const targetValue = available ? this._number(a.temperature) : null,
      targetNode = panel.querySelector(".air-value");
    if (!available) this._setText('[data-live="air-target"]', "—", panel);
    targetNode?.classList.toggle("temperature-missing", targetValue === null);
    this._setHidden(".air-degree", targetValue === null, panel);
    const modeGroup = panel.querySelector(".modes"),
      supportedModes = ["cool", "heat", "fan_only", "dry", "auto"].filter(
        (mode) => (a.hvac_modes || []).includes(mode),
      );
    if (modeGroup) {
      const currentModes = Array.from(
        modeGroup.querySelectorAll('[data-action="air-mode"]'),
      ).map((button) => button.dataset.mode);
      if (supportedModes.join("|") !== currentModes.join("|"))
        modeGroup.innerHTML = this._airModeButtons(
          supportedModes,
          state?.state,
          available,
          this._busy(id),
        );
      modeGroup.hidden = supportedModes.length === 0;
      for (const button of modeGroup.querySelectorAll(
        '[data-action="air-mode"]',
      )) {
        button.disabled = !available || this._busy(id);
        button.title = available
          ? button.getAttribute("aria-label")
          : "Режим тимчасово недоступний";
        button.setAttribute(
          "aria-pressed",
          String(state?.state === button.dataset.mode),
        );
      }
    }
    const fanGroup = panel.querySelector("[data-air-fan-speeds]"),
      fanModes = a.fan_modes || [];
    if (fanGroup) {
      const currentModes = Array.from(
        fanGroup.querySelectorAll('[data-action="air-fan-mode"]'),
      ).map((button) => button.dataset.mode);
      const orderedModes = [
        "auto",
        "quiet",
        "low",
        "medium_low",
        "medium",
        "medium_high",
        "high",
        "turbo",
      ].filter((mode) => fanModes.includes(mode));
      if (orderedModes.join("|") !== currentModes.join("|"))
        fanGroup.innerHTML = this._airFanButtons(
          fanModes,
          a.fan_mode,
          available,
          this._busy(id),
        );
      fanGroup.hidden = orderedModes.length === 0;
      for (const button of fanGroup.querySelectorAll(
        '[data-action="air-fan-mode"]',
      )) {
        button.disabled = !available || this._busy(id);
        button.title = available
          ? button.getAttribute("aria-label")
          : "Вентилятор тимчасово недоступний";
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.mode === a.fan_mode),
        );
      }
    }
    this._setText(
      '[data-live="air-fan-speed"]',
      this._fanLabel(a.fan_mode) || "—",
      panel,
    );
    this._updateAirSwing(panel, a, available);
    for (const [key] of HOME_DEVICE_CARD_FIELDS.air) {
      if (key === "air_entity") continue;
      const entity = this._config[key];
      const button =
        entity &&
        panel.querySelector(
          `[data-action="feature"][data-entity="${this._escape(entity)}"]`,
        );
      if (!button) continue;
      const feature = this._state(entity);
      const label =
        HOME_DEVICE_CARD_FIELDS.air.find((field) => field[0] === key)?.[1] ||
        key;
      button.hidden = !feature;
      button.disabled = !this._available(entity) || this._busy(entity);
      button.title =
        feature && !this._available(entity)
          ? `${label}: тимчасово недоступно`
          : label;
      button.setAttribute("aria-pressed", String(feature?.state === "on"));
      button.setAttribute("aria-label", button.title);
    }
    if (state?.state === "off") {
      for (const button of panel.querySelectorAll("button[data-action]")) {
        if (button.dataset.action !== "air-power") button.disabled = true;
      }
    }
  }

  _updateAirSwing(panel, attributes, available) {
    const modes = attributes.swing_modes || [],
      fixedModes = this._fixedSwingModes(modes),
      current = attributes.swing_mode;
    const fullMode = this._swingOption(modes, "swing_full"),
      defaultMode = this._swingOption(modes, "default");
    const toggle = panel.querySelector('[data-action="air-swing-toggle"]'),
      paletteButton = panel.querySelector('[data-action="air-swing-palette"]');
    const palette = panel.querySelector("[data-air-fixed-palette]"),
      busy = this._busy(this._airId());
    if (toggle) {
      toggle.hidden = !fullMode || !defaultMode;
      toggle.disabled = !available || !fullMode || !defaultMode || busy;
      toggle.title = available ? "Рух жалюзі" : "Жалюзі тимчасово недоступні";
      toggle.setAttribute(
        "aria-pressed",
        String(
          String(current || "")
            .toLowerCase()
            .startsWith("swing"),
        ),
      );
    }
    if (paletteButton) {
      paletteButton.hidden = !fixedModes.length;
      paletteButton.disabled = !available || !fixedModes.length || busy;
      paletteButton.title = available
        ? "Фіксований кут жалюзі"
        : "Жалюзі тимчасово недоступні";
      paletteButton.setAttribute(
        "aria-pressed",
        String(
          String(current || "")
            .toLowerCase()
            .startsWith("fixed") || this._airFixedPaletteOpen,
        ),
      );
      paletteButton.setAttribute(
        "aria-expanded",
        String(!!this._airFixedPaletteOpen),
      );
      const position = String(current || "")
        .toLowerCase()
        .startsWith("fixed")
        ? this._fixedSwingPosition(current)
        : 2;
      const icon = paletteButton.querySelector(".air-swing-main-icon");
      if (icon && icon.dataset.position !== String(position)) {
        icon.dataset.position = String(position);
        icon.innerHTML = this._fixedAngleIcon(position);
      }
    }
    if (!palette) return;
    const currentModes = Array.from(
      palette.querySelectorAll('[data-action="air-fixed-position"]'),
    ).map((button) => button.dataset.mode);
    if (fixedModes.join("|") !== currentModes.join("|"))
      palette.innerHTML = this._fixedSwingButtons(
        fixedModes,
        current,
        available,
        busy,
      );
    palette.hidden = !this._airFixedPaletteOpen || !fixedModes.length;
    const secondRow = panel.querySelector(".air-unified-second");
    if (secondRow) secondRow.hidden = !palette.hidden;
    const swingGroup = panel.querySelector(".air-swing-main");
    if (swingGroup)
      swingGroup.hidden =
        (!toggle || toggle.hidden) && (!paletteButton || paletteButton.hidden);
    for (const button of palette.querySelectorAll(
      '[data-action="air-fixed-position"]',
    )) {
      button.disabled = !available || busy;
      if (!available) button.title = "Положення жалюзі тимчасово недоступне";
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.mode === current),
      );
    }
  }

  _updateTemperatureFeedback() {
    const entity = this._airId();
    const pending = this._pendingTargets.has(entity);
    for (const button of this.shadowRoot.querySelectorAll(
      ".round[data-action]",
    )) {
      const active =
        pending && button.dataset.action === this._temperatureAction;
      if (button.dataset.pending !== String(active))
        button.dataset.pending = String(active);
      if (button.getAttribute("aria-busy") !== String(active))
        button.setAttribute("aria-busy", String(active));
    }
  }
  _updateCardDynamic({ all, has, serviceEntity }) {
    this._syncAirRefresh();
    const sources = [
      this._airId(),
      ...HOME_DEVICE_CARD_FIELDS.air
        .filter((field) => field[0] !== "air_entity")
        .map(([name]) => this._config[name]),
    ];
    if (
      all ||
      sources.some(has) ||
      (serviceEntity && sources.includes(serviceEntity))
    )
      this._updateAir();
    return { temperatureFeedback: true };
  }
  _handleCardClick(button) {
    if (button?.dataset.action === "air-fan-mode") {
      const entity = this._airId(),
        state = this._state(entity),
        mode = button.dataset.mode;
      if (
        !button.disabled &&
        this._available(entity) &&
        (state?.attributes?.fan_modes || []).includes(mode) &&
        !this._busy(entity)
      )
        this._service("climate", "set_fan_mode", {
          entity_id: entity,
          fan_mode: mode,
        });
      return true;
    }
    if (button?.dataset.action === "air-swing-palette") {
      this._airFixedPaletteOpen = !this._airFixedPaletteOpen;
      const state = this._state(this._airId());
      this._updateAirSwing(
        this.shadowRoot.querySelector('[data-live-panel="air"]'),
        state?.attributes || {},
        this._available(this._airId()),
      );
      return true;
    }
    if (
      ["air-swing-toggle", "air-fixed-position"].includes(
        button?.dataset.action,
      )
    ) {
      const entity = this._airId(),
        state = this._state(entity),
        modes = state?.attributes?.swing_modes || [];
      if (!button.disabled && this._available(entity) && !this._busy(entity)) {
        const mode =
          button.dataset.action === "air-swing-toggle"
            ? this._swingOption(
                modes,
                String(state?.attributes?.swing_mode || "")
                  .toLowerCase()
                  .startsWith("swing")
                  ? "default"
                  : "swing_full",
              )
            : this._swingOption(modes, button.dataset.mode);
        if (mode) {
          if (button.dataset.action === "air-fixed-position") {
            this._airFixedPaletteOpen = false;
            this._updateAirSwing(
              this.shadowRoot.querySelector('[data-live-panel="air"]'),
              state?.attributes || {},
              true,
            );
          }
          this._service("climate", "set_swing_mode", {
            entity_id: entity,
            swing_mode: mode,
          });
        }
      }
      return true;
    }
    return false;
  }
  _click(event) {
    const button = event.target.closest("button[data-action]");
    if (this._state(this._airId())?.state === "off" && button?.dataset.action !== "air-power")
      return;
    if (this._handleCardClick(button))
      return;
    super._click(event);
  }
}
if (!customElements.get("home-air-card"))
  customElements.define("home-air-card", HomeAirCard);
function homeBinarySensorStatus(state, activeLabel, normalLabel) {
  if (!state || state.state === "unavailable") return { label: "Немає зв’язку", state: "offline" };
  if (state.state === "unknown") return { label: "Стан невідомий", state: "offline" };
  if (state.state === "on") return { label: activeLabel, state: "active" };
  if (state.state === "off") return { label: normalLabel, state: "normal" };
  return { label: "Невідомий стан", state: "offline" };
}

class HomeSensorStatusCard extends HomeDeviceStandaloneCard {
  _sensorName() {
    const [entity, fallback] = this.constructor.cardTitle;
    return this._displayName(entity, this._config.title, fallback);
  }

  _updateCardName() {
    const name = this._sensorName();
    this._setText('[data-live="sensor-name"]', name);
    this._setHidden('.sensor-heading p', name === this._config.location);
    this.shadowRoot.querySelector('.door-history')?.setAttribute('aria-label', `Історія відкривань: ${name}`);
  }

  _reading(key, name) {
    const value = this._value(this._config[key]);
    this._setHidden(`[data-live="sensor-${name}"]`, value === null);
    this._setText(`[data-live="sensor-${name}-value"]`, value === null ? '' : this._format(value, 0));
  }

  _status(entity) {
    const leak = this._cardType === 'leak';
    return homeBinarySensorStatus(
      this._state(this._config[entity]),
      leak ? 'Виявлено воду' : 'Відчинено',
      leak ? 'Сухо' : 'Зачинено',
    );
  }

  _updateStatus() {
    const primary = this._status(this._cardType === 'leak' ? 'leak_entity' : 'door_entity');
    this._setText('[data-live="sensor-status"]', primary.label);
    const article = this.shadowRoot.querySelector('[data-live-panel="sensor"]');
    article?.setAttribute('data-state', primary.state);
    this._reading('battery_entity', 'battery');
    this._reading('linkquality_entity', 'lqi');
    if (this._cardType !== 'door') return;
    const history = this.shadowRoot.querySelector('.door-history');
    if (history) history.disabled = !this._state(this._config.door_entity);

    const vibrationId = this._config.vibration_entity,
      vibration = this._state(vibrationId),
      unavailable = !vibration || vibration.state === 'unavailable';
    this._setText('[data-live="vibration-value"]', !vibrationId || unavailable ? '' : vibration.state === 'on' ? 'Вібрація' : vibration.state === 'off' ? 'Без вібрації' : 'Стан невідомий');
    this._setHidden('[data-live="vibration"]', !vibrationId || unavailable);
    this._setHidden('[data-live="vibration-missing"]', !vibrationId || !unavailable);
  }

  _content() {
    const leak = this._cardType === 'leak',
      title = this._sensorName(),
      location = this._config.location,
      state = this._status(leak ? 'leak_entity' : 'door_entity'),
      icon = leak ? 'droplets' : 'door-closed',
      vibrationId = this._config.vibration_entity;
    const battery = this._config.battery_entity ? `<span class="sensor-reading" data-live="sensor-battery" hidden><span class="sensor-inline-icon">${this._lucideIcon('battery-medium')}</span><span class="sensor-reading-label">Заряд батареї </span><span><span data-live="sensor-battery-value"></span>%</span></span>` : '';
    const lqi = this._config.linkquality_entity ? `<span class="sensor-reading" data-live="sensor-lqi" hidden><span class="sensor-inline-icon">${this._lucideIcon('chart-no-axes-column')}</span><span class="sensor-reading-label">Якість зв’язку Zigbee (LQI) </span><span data-live="sensor-lqi-value"></span></span>` : '';
    const vibration = !leak && vibrationId ? `<div class="sensor-extra" data-live="vibration" hidden><span class="sensor-caption">${this._lucideIcon('activity')}Вібрація</span><span class="sensor-extra-value" data-live="vibration-value"></span></div><div class="sensor-extra sensor-extra-missing" data-live="vibration-missing" hidden>Вібрація: немає зв’язку</div>` : '';
    return `<article class="sensor-status-card" data-live-panel="sensor" data-kind="${leak ? 'leak' : 'door'}" data-state="${state.state}">
      ${!leak ? `<button type="button" class="door-history" data-action="more" data-entity="${this._escape(this._config.door_entity)}" aria-label="${this._escape(`Історія відкривань: ${title}`)}" ${this._disabled(!this._state(this._config.door_entity))}></button>` : ''}
      <header class="sensor-header">
        <span class="sensor-icon">${this._lucideIcon(icon)}</span>
        <div class="sensor-meta">${battery}${lqi}</div>
      </header>
      <div class="sensor-heading">
        ${location
          ? `<h2>${this._escape(location)}</h2><p data-live="sensor-name"${location === title ? ' hidden' : ''}>${this._escape(title)}</p>`
          : `<h2 data-live="sensor-name">${this._escape(title)}</h2>`}
      </div>
      <div class="sensor-main"><span class="sensor-dot" aria-hidden="true"></span><span class="sensor-status" data-live="sensor-status" aria-live="polite">${this._escape(state.label)}</span></div>
      ${vibration}
    </article>`;
  }

  _updateCardDynamic({ all, has }) {
    const entities = this._cardType === 'leak'
      ? ['leak_entity', 'battery_entity', 'linkquality_entity']
      : ['door_entity', 'vibration_entity', 'battery_entity', 'linkquality_entity'];
    if (all || entities.some(key => has(this._config[key]))) this._updateStatus();
  }
}

class HomeLeakCard extends HomeSensorStatusCard {
  static get cardType() { return 'leak'; }
  static get cardTitle() { return ['leak_entity', 'Протікання води']; }
}

class HomeDoorCard extends HomeSensorStatusCard {
  static get cardType() { return 'door'; }
  static get cardTitle() { return ['door_entity', 'Вхідні двері']; }
}

if (!customElements.get('home-leak-card')) customElements.define('home-leak-card', HomeLeakCard);
if (!customElements.get('home-door-card')) customElements.define('home-door-card', HomeDoorCard);
class HomeMotionCard extends HomeDeviceStandaloneCard {
  static get cardType() { return 'motion'; }
  static get cardTitle() { return ['motion_entity', 'Рух']; }
  getCardSize() { return 2; }
  getGridOptions() { return { columns: 6, rows: 2, min_columns: 3, min_rows: 2 }; }

  setConfig(config) {
    if (config?.motion_entity !== this._config?.motion_entity) this._lastMotion = null;
    super.setConfig(config);
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this._motionTimer) this._motionTimer = setInterval(() => this._updateMotion(), 30000);
  }

  disconnectedCallback() {
    clearInterval(this._motionTimer);
    this._motionTimer = null;
    super.disconnectedCallback();
  }

  _content() {
    return `<style>
      .motion-card{position:relative;display:grid;grid-template-columns:38px minmax(0,1fr) auto;align-items:center;gap:10px;padding:14px;border-radius:20px;background:var(--k-card)}
      .motion-icon{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:var(--k-soft);color:var(--k-muted)}
      .motion-icon svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
      .motion-card[data-state=active] .motion-icon{background:var(--k-accent-bg);color:var(--k-accent)}
      .motion-card h2{font-size:14px;overflow-wrap:anywhere}.motion-state{font-size:12px;margin-top:3px}.motion-card[data-state=active] .motion-state{color:var(--k-accent)}
      .motion-time{font-size:11px;color:var(--k-muted);margin-top:3px}.motion-meta{display:flex;flex-direction:column;align-items:flex-end;gap:5px}.motion-illuminance{font-size:11px;color:var(--k-muted);white-space:nowrap}
      .motion-battery{display:flex;align-items:center;gap:4px;font-size:11px;color:var(--k-muted);white-space:nowrap}
      .motion-battery svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.6}.motion-battery[data-low=true]{color:var(--k-danger)}
      .motion-history{position:absolute;inset:0;width:100%;height:100%;background:transparent;border-radius:20px}.motion-history:focus-visible{outline-offset:-3px}
    </style><article class="motion-card" data-state="offline">
      <span class="motion-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="13" cy="4" r="2"/><path d="m7 21 3-6m6 6-2-5-3-3 1-5m-5 5 3-5 4 1 3 4h3M3 8h2M2 12h2"/></svg></span>
      <div><h2></h2><div class="motion-state" data-motion="state" aria-live="polite"></div><div class="motion-time" data-motion="time" hidden></div></div>
      <div class="motion-meta"><span class="motion-illuminance" data-motion="illuminance" hidden></span><span class="motion-battery" data-motion="battery" hidden>${this._lucideIcon('battery-medium')}<span data-motion="battery-value"></span></span></div>
      <button type="button" class="motion-history" data-action="more" data-entity="${this._escape(this._config.motion_entity || '')}" aria-label="Історія руху" disabled></button>
    </article>`;
  }

  _elapsed(timestamp) {
    const elapsed = Date.now() - timestamp;
    if (!Number.isFinite(elapsed) || elapsed < 0) return '';
    const minutes = Math.floor(elapsed / 60000);
    if (!minutes) return 'менше хвилини';
    if (minutes < 60) return `${minutes} хв`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)} год${minutes % 60 ? ` ${minutes % 60} хв` : ''}`;
    return `${Math.floor(minutes / 1440)} дн`;
  }

  _updateCardDynamic() { this._updateMotion(); }

  _updateMotion() {
    if (!this._config || !this._hass) return;
    const article = this.shadowRoot.querySelector('.motion-card');
    if (!article) return;
    const state = this._state(this._config.motion_entity);
    const presence = state?.attributes?.device_class === 'occupancy' || state?.attributes?.device_class === 'presence';
    const status = homeBinarySensorStatus(state, presence ? 'Є присутність' : 'Є рух', presence ? 'Немає присутності' : 'Немає руху');
    article.dataset.state = status.state;
    this._setText('[data-motion="state"]', this._config.motion_entity ? status.label : 'Виберіть датчик руху');
    const button = this.shadowRoot.querySelector('.motion-history');
    button.disabled = !state;
    button.setAttribute('aria-label', `Історія ${presence ? 'присутності' : 'руху'}: ${this._displayName('motion_entity', this._config.title, 'Рух')}`);
    const changed = Date.parse(state?.last_changed);
    if (state?.state === 'on' && Number.isFinite(changed)) this._lastMotion = changed;
    const explicit = Date.parse(this._state(this._config.last_motion_entity)?.state);
    const last = Number.isFinite(explicit) ? explicit : this._lastMotion;
    let time = '';
    if (status.state === 'normal') {
      if (last && this._elapsed(last)) time = `Остання активність ${this._elapsed(last)} тому`;
      else if (this._elapsed(changed)) time = `${presence ? 'Без присутності' : 'Без руху'} ${this._elapsed(changed)}`;
    }
    this._setText('[data-motion="time"]', time);
    this._setHidden('[data-motion="time"]', !time);
    const illuminanceState = this._state(this._config.illuminance_entity);
    const illuminance = this._number(illuminanceState?.state);
    const validIlluminance = illuminance !== null && illuminance >= 0 && ['lx', 'lux'].includes(illuminanceState?.attributes?.unit_of_measurement);
    this._setHidden('[data-motion="illuminance"]', !validIlluminance);
    this._setText('[data-motion="illuminance"]', validIlluminance ? `${this._format(illuminance, 0)} лк` : '');
    const battery = this._value(this._config.battery_entity);
    const validBattery = battery !== null && battery >= 0 && battery <= 100;
    this._setHidden('[data-motion="battery"]', !validBattery);
    this._setText('[data-motion="battery-value"]', validBattery ? `${this._format(battery, 0)}%` : '');
    const batteryNode = this.shadowRoot.querySelector('[data-motion="battery"]');
    batteryNode.dataset.low = String(validBattery && battery <= 20);
    batteryNode.setAttribute('aria-label', validBattery ? `Заряд батареї ${this._format(battery, 0)}%` : '');
  }
}

if (!customElements.get('home-motion-card')) customElements.define('home-motion-card', HomeMotionCard);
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
class HomeLeakListCard extends HomeNamedSensorListCard {
  static get cardType() {
    return "leak_list";
  }

  static getConfigForm() {
    return homeRepeatableCardForm("sensors", "Датчики", {
      name: HOME_SENSOR_LIST_NAME_FIELD,
      icon: { label: "Іконка", selector: { icon: {} } },
      entity: {
        label: "Датчик протікання",
        required: true,
        selector: { entity: { filter: { domain: "binary_sensor", device_class: "moisture" } } },
      },
    }, { label_field: "entity" });
  }

  setConfig(config) {
    const sensors = config?.sensors ?? [];
    if (!Array.isArray(sensors)) throw new Error('Configuration option "sensors" must be a list.');
    super.setConfig({
      ...this._validatedConfig(config, [], ["title"]),
      sensors: sensors.map(sensor => this._validatedConfig(sensor, ["entity"], ["icon"])),
    });
  }

  getCardSize() {
    return 1 + (this._config?.sensors.length ?? 0);
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }

  _entityIds() {
    return (this._config?.sensors ?? []).map(({ entity }) => entity).filter(Boolean);
  }

  _content() {
    const { sensors, title } = this._config;
    const rows = sensors.map(({ name, entity, icon: configuredIcon }) => {
      const icon = this._sensorListIcon(entity, "mdi:water-outline", configuredIcon);
      const label = this._sensorListName(entity, name, "Датчик протікання");
      const state = this._state(entity);
      const status = homeBinarySensorStatus(state, "Виявлено воду", "Сухо");
      return `<div class="sensor-list-row" role="listitem">
        <span class="sensor-list-name">${icon}${this._escape(label)}</span>
        <button type="button" class="sensor-list-reading leak-list-status" data-action="more"
          data-entity="${this._escape(entity)}" data-state="${status.state}" data-label="${this._escape(label)}"
          aria-label="${this._escape(label)}: ${status.label}" ${this._disabled(!state)}>${status.label}</button>
      </div>`;
    }).join("");
    return `<article class="sensor-list leak-list">
      <div class="sensor-list-row sensor-list-heading">
        <div class="sensor-list-title">
          <span class="sensor-list-icon">${this._icon("waves")}</span>
          <h2>${this._escape(title?.trim() || "Протікання води")}</h2>
        </div>
      </div>
      ${rows ? `<div role="list">${rows}</div>` : '<p class="secondary">Додай датчики в редакторі картки.</p>'}
    </article>`;
  }

  _updateCardDynamic({ all, has }) {
    this._updateSensorListIcons({ all, has });
    for (const button of this.shadowRoot.querySelectorAll(".leak-list-status")) {
      const { entity, label } = button.dataset;
      if (!all && !has(entity)) continue;
      const state = this._state(entity);
      const status = homeBinarySensorStatus(state, "Виявлено воду", "Сухо");
      if (button.textContent !== status.label) button.textContent = status.label;
      button.dataset.state = status.state;
      button.setAttribute("aria-label", `${label}: ${status.label}`);
      button.disabled = !state;
    }
  }
}

if (!customElements.get("home-leak-list-card"))
  customElements.define("home-leak-list-card", HomeLeakListCard);
class HomeRoomsCard extends HomeNamedSensorListCard {
  static get cardType() {
    return "rooms";
  }

  static getConfigForm() {
    return homeRepeatableCardForm("rooms", "Кімнати", {
      name: HOME_SENSOR_LIST_NAME_FIELD,
      icon: { label: "Іконка", selector: { icon: {} } },
      temperature_entity: { label: "Температура", selector: { entity: { domain: ["sensor"] } } },
      humidity_entity: { label: "Вологість", selector: { entity: { domain: ["sensor"] } } },
    }, { label_field: "temperature_entity", description_field: "humidity_entity" });
  }

  setConfig(config) {
    const rooms = config?.rooms ?? [];
    if (!Array.isArray(rooms)) throw new Error('Configuration option "rooms" must be a list.');
    super.setConfig({
      ...this._validatedConfig(config, [], ["title"]),
      rooms: rooms.map(room => this._validatedConfig(
        room,
        ["temperature_entity", "humidity_entity"],
        ["icon"],
      )),
    });
  }

  getCardSize() {
    return 1 + (this._config?.rooms.length ?? 0);
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }

  _entityIds() {
    return (this._config?.rooms ?? [])
      .flatMap(({ temperature_entity, humidity_entity }) => [temperature_entity, humidity_entity])
      .filter(Boolean);
  }

  _roomReading(entity, metric) {
    const temperature = metric === "temperature";
    const state = this._state(entity);
    const value = this._value(entity);
    const unit = state?.attributes?.unit_of_measurement || (temperature ? "°C" : "%");
    return value === null ? "—" : this._format(value, temperature ? 1 : 0) + (unit === "%" ? "" : " ") + unit;
  }

  _roomReadingButton(entity, metric, room) {
    const id = this._escape(entity);
    const label = this._escape((metric === "temperature" ? "Температура" : "Вологість") + " · " + room);
    const reading = this._escape(this._roomReading(entity, metric));
    return `<button type="button" class="sensor-list-reading rooms-${metric}" data-rooms-metric="${metric}"
      data-action="more" data-entity="${id}" aria-label="${label}: ${reading}" data-label="${label}"
      ${this._disabled(!this._state(entity))}>${reading}</button>`;
  }

  _content() {
    const { rooms, title } = this._config;
    const rows = rooms.map(room => {
      const entity = room.temperature_entity || room.humidity_entity;
      const name = this._sensorListName(entity, room.name, "Кімната");
      const icon = this._sensorListIcon(entity, "mdi:home-outline", room.icon);
      return `<div class="sensor-list-row" role="listitem">
        <span class="sensor-list-name">${icon}${this._escape(name)}</span>
        ${this._roomReadingButton(room.temperature_entity, "temperature", name)}
        ${this._roomReadingButton(room.humidity_entity, "humidity", name)}
      </div>`;
    }).join("");
    return `<article class="sensor-list">
      <div class="sensor-list-row sensor-list-heading">
        <div class="sensor-list-title">
          <span class="sensor-list-icon">${this._lucideIcon("thermometer")}</span>
          <h2>${this._escape(title?.trim() || "Мікроклімат")}</h2>
        </div>
      </div>
      ${rows ? `<div role="list">${rows}</div>` : '<p class="secondary">Додай кімнати в редакторі картки.</p>'}
    </article>`;
  }

  _updateCardDynamic({ all, has }) {
    this._updateSensorListIcons({ all, has });
    for (const button of this.shadowRoot.querySelectorAll("[data-rooms-metric]")) {
      const { entity, roomsMetric, label } = button.dataset;
      if (!all && !has(entity)) continue;
      const reading = this._roomReading(entity, roomsMetric);
      if (button.textContent !== reading) button.textContent = reading;
      button.setAttribute("aria-label", `${label}: ${reading}`);
      button.disabled = !this._state(entity);
    }
  }
}

if (!customElements.get("home-rooms-card"))
  customElements.define("home-rooms-card", HomeRoomsCard);
class HomeRoomCard extends HomeDeviceStandaloneCard {
  constructor() {
    super();
    this._roomHistories = new Map();
    this._roomHistoryTokens = new Map();
    this._roomHistoryLoading = new Set();
    this._roomHistoryLoadedAt = new Map();
  }

  setConfig(config) {
    for (const [key, entityKey] of Object.entries({
      temperature: "room_temperature_entity",
      humidity: "humidity_entity",
    })) {
      if (config?.[entityKey] !== this._config?.[entityKey]) this._clearRoomHistory(key);
    }
    super.setConfig(config);
    if (this.isConnected) this._loadRoomHistory();
  }

  set hass(hass) {
    super.hass = hass;
    this._loadRoomHistory();
  }

  connectedCallback() {
    super.connectedCallback();
    this._loadRoomHistory();
  }

  disconnectedCallback() {
    for (const key of ["temperature", "humidity"])
      this._roomHistoryTokens.set(key, (this._roomHistoryTokens.get(key) || 0) + 1);
    this._roomHistoryLoading.clear();
    super.disconnectedCallback();
  }

  static get cardType() {
    return "room";
  }
  static get cardTitle() {
    return ["room_temperature_entity", "Спальня"];
  }
  getGridOptions() {
    return { columns: 6, rows: 3, min_columns: 3, min_rows: 2 };
  }
  getCardSize() {
    return 3;
  }
  _content() {
    return this._room();
  }
  _roomValue(entityKey, digits) {
    const id = this._config[entityKey];
    return this._available(id) ? this._format(this._value(id), digits) : "—";
  }

  _clearRoomHistory(key) {
    this._roomHistoryTokens.set(key, (this._roomHistoryTokens.get(key) || 0) + 1);
    this._roomHistoryLoading.delete(key);
    this._roomHistoryLoadedAt.delete(key);
    this._roomHistories.delete(key);
  }

  async _loadRoomHistory() {
    if (!this.isConnected || typeof this._hass?.callApi !== "function") return;
    await Promise.all([
      this._loadRoomHistoryFor("temperature", "room_temperature_entity"),
      this._loadRoomHistoryFor("humidity", "humidity_entity"),
    ]);
  }

  async _loadRoomHistoryFor(key, entityKey) {
    const entity = this._config?.[entityKey];
    const loadedAt = this._roomHistoryLoadedAt.get(key);
    if (!entity || this._roomHistoryLoading.has(key) ||
      (loadedAt && Date.now() - loadedAt < 300000)) return;
    this._roomHistoryLoading.add(key);
    const token = (this._roomHistoryTokens.get(key) || 0) + 1;
    this._roomHistoryTokens.set(key, token);
    const end = new Date(), start = new Date(end.getTime() - 24 * 60 * 60 * 1000);
    const path = `history/period/${encodeURIComponent(start.toISOString())}?filter_entity_id=${encodeURIComponent(entity)}&end_time=${encodeURIComponent(end.toISOString())}&minimal_response&no_attributes`;
    try {
      const response = await this._hass.callApi("GET", path);
      if (token !== this._roomHistoryTokens.get(key) || !this.isConnected || this._config?.[entityKey] !== entity) return;
      const samples = Array.isArray(response?.[0]) ? response[0] : [];
      const points = samples.map((sample) => ({
        time: Date.parse(sample?.last_changed || sample?.last_updated),
        value: this._number(sample?.state),
      })).filter((point) => Number.isFinite(point.time))
        .sort((left, right) => left.time - right.time);
      const reduced = this._downsampleRoomHistory(points, 60);
      this._roomHistories.set(key, reduced.filter((point) => point.value !== null).length > 1
        ? { points: reduced, start: start.getTime(), end: end.getTime() }
        : null);
      this._roomHistoryLoadedAt.set(key, Date.now());
      this._renderRoomHistory(key);
    } catch {
      if (token === this._roomHistoryTokens.get(key)) {
        this._roomHistories.set(key, null);
        this._roomHistoryLoadedAt.set(key, Date.now());
        this._renderRoomHistory(key);
      }
    } finally {
      if (token === this._roomHistoryTokens.get(key)) this._roomHistoryLoading.delete(key);
    }
  }

  _downsampleRoomHistory(points, limit) {
    if (points.length <= limit) return points;
    const buckets = Array.from({ length: limit }, () => []);
    const first = points[0].time, last = points.at(-1).time;
    for (const point of points) {
      const index = Math.min(limit - 1, Math.floor((point.time - first) * limit / (last - first || 1)));
      buckets[index].push(point);
    }
    return buckets.flatMap((bucket) => {
      const reduced = [];
      let run = [];
      const flush = () => {
        if (!run.length) return;
        reduced.push({
          time: run.reduce((sum, point) => sum + point.time, 0) / run.length,
          value: run.reduce((sum, point) => sum + point.value, 0) / run.length,
        });
        run = [];
      };
      for (const point of bucket) {
        if (point.value === null) {
          flush();
          if (reduced.at(-1)?.value !== null) reduced.push(point);
        } else {
          run.push(point);
        }
      }
      flush();
      return reduced;
    });
  }

  _renderRoomHistory(key) {
    const button = this.shadowRoot.querySelector(`[data-live="room-history-${key}"]`);
    const history = this._roomHistories.get(key);
    if (!button) return;
    if (!history) {
      button.hidden = true;
      return;
    }
    const { points, start, end } = history;
    const values = points
      .map(({ value }) => value)
      .filter((value) => value !== null);
    const min = Math.min(...values), max = Math.max(...values);
    const width = 180, height = 24, padding = 1;
    const low = min === max ? min - 0.5 : min;
    const high = min === max ? max + 0.5 : max;
    const x = (point) =>
      start === end
        ? padding
        : padding + (point.time - start) * (width - padding * 2) / (end - start);
    const y = (value) =>
      height - padding - (value - low) * (height - padding * 2) / (high - low);
    let path = "";
    let previousWasValid = false;
    points.forEach((point) => {
      if (point.value === null) {
        previousWasValid = false;
        return;
      }
      path += `${previousWasValid ? "L" : "M"}${x(point).toFixed(1)} ${y(point.value).toFixed(1)} `;
      previousWasValid = true;
    });
    button.hidden = false;
    button.setAttribute("aria-label", `${key === "temperature" ? "Температура" : "Вологість"} за 24 години. Відкрити сутність.`);
    button.querySelector("[data-live-room-history-path]")?.setAttribute("d", path);
  }

  _room() {
    const c = this._config,
      batteryId = c.battery_entity,
      battery = this._state(batteryId);
    const batteryAvailable = this._available(batteryId);
    const batteryValue = batteryAvailable ? this._number(battery.state) : null;
    const icon = (name) => this._lucideIcon(name);
    const batteryHtml = batteryId
      ? '<span class="room-battery" data-live="room-battery" ' +
        (batteryAvailable ? "" : "hidden") +
        ">" +
        icon("battery-medium") +
        "<span>" +
        (batteryValue === null ? "—" : this._format(batteryValue, 0) + "%") +
        "</span></span>"
      : "";
    return (
      '<article class="room-sensor-card" data-live-panel="room" aria-label="Температура та вологість">' +
      '<header class="room-header"><span class="room-icon">' +
      icon("thermometer") +
      '</span><div class="room-heading"><h2>' +
      this._escape(c.title || "Спальня") +
      '</h2><span class="secondary">Температура та вологість</span></div>' +
      batteryHtml +
      "</header>" +
      '<div class="room-readings"><div class="room-reading"><span class="secondary">' +
      icon("thermometer") +
      this._escape(c.room_temperature_label || "Температура") +
      '</span><button class="metric-value room-more-info" data-room-more="temperature" data-action="more" data-entity="' +
      this._escape(c.room_temperature_entity || "") +
      '" aria-label="Відкрити температуру" ' +
      this._disabled(!this._state(c.room_temperature_entity)) +
      '><span data-live="room-temperature">' +
      this._roomValue("room_temperature_entity", 1) +
      "</span><small>°C</small></button><button class=\"room-history\" data-live=\"room-history-temperature\" data-room-more=\"history-temperature\" data-action=\"more\" data-entity=\"" +
      this._escape(c.room_temperature_entity || "") +
      '" aria-label="Відкрити історію температури" ' +
      this._disabled(!this._state(c.room_temperature_entity)) +
      ' hidden><svg class="room-history-chart" viewBox="0 0 180 24" preserveAspectRatio="none" role="img" aria-label="Температура за 24 години"><path data-live-room-history-path></path></svg></button></div>' +
      '<div class="room-reading"><span class="secondary">' +
      icon("droplets") +
      this._escape(c.humidity_label || "Вологість") +
      '</span><button class="metric-value room-more-info" data-room-more="humidity" data-action="more" data-entity="' +
      this._escape(c.humidity_entity || "") +
      '" aria-label="Відкрити вологість" ' +
      this._disabled(!this._state(c.humidity_entity)) +
      '><span data-live="room-humidity">' +
      this._roomValue("humidity_entity", 0) +
      "</span><small>%</small></button><button class=\"room-history\" data-live=\"room-history-humidity\" data-room-more=\"history-humidity\" data-action=\"more\" data-entity=\"" +
      this._escape(c.humidity_entity || "") +
      '" aria-label="Відкрити історію вологості" ' +
      this._disabled(!this._state(c.humidity_entity)) +
      ' hidden><svg class="room-history-chart" viewBox="0 0 180 24" preserveAspectRatio="none" role="img" aria-label="Вологість за 24 години"><path data-live-room-history-path></path></svg></button></div></div>' +
      "</article>"
    );
  }

  _updateRoom() {
    for (const key of ["room-temperature", "room-humidity"]) {
      const value = this._roomValue(
        key === "room-temperature"
          ? "room_temperature_entity"
          : "humidity_entity",
        1,
      );
      this.shadowRoot
        .querySelector(`[data-live="${key}"]`)
        ?.parentElement?.classList.toggle("room-missing", value === "—");
    }
    this._setText(
      '[data-live="room-temperature"]',
      this._roomValue("room_temperature_entity", 1),
    );
    this._setText(
      '[data-live="room-humidity"]',
      this._roomValue("humidity_entity", 0),
    );
    for (const [selector, key] of [
      ['[data-room-more="temperature"]', "room_temperature_entity"],
      ['[data-room-more="humidity"]', "humidity_entity"],
      ['[data-room-more="history-temperature"]', "room_temperature_entity"],
      ['[data-room-more="history-humidity"]', "humidity_entity"],
    ]) {
      const button = this.shadowRoot.querySelector(selector);
      if (button) {
        button.dataset.entity = this._config[key] || "";
        button.disabled = !this._state(this._config[key]);
      }
    }
    this._renderRoomHistory("temperature");
    this._renderRoomHistory("humidity");
    const batteryId = this._config.battery_entity,
      battery = this._state(batteryId);
    const available = this._available(batteryId),
      value = available ? this._number(battery.state) : null;
    this._setHidden('[data-live="room-battery"]', !batteryId || !available);
    this._setText(
      '[data-live="room-battery"] span',
      value === null ? "—" : this._format(value, 0) + "%",
    );
  }
  _updateCardDynamic({ all, has }) {
    const sources = [
      this._config.room_temperature_entity,
      this._config.humidity_entity,
      this._config.battery_entity,
    ];
    if (all || sources.some(has)) this._updateRoom();
  }
}
if (!customElements.get("home-room-card"))
  customElements.define("home-room-card", HomeRoomCard);
function bindSocketPower(card, action, setPower) {
  const root = card.shadowRoot;
  const selector = `button[data-action="${action}"]`;
  let press;
  const holdMs = 500;
  function cancel() {
    if (press?.timer != null) clearTimeout(press.timer);
    press?.button.removeAttribute("data-holding");
    press = null;
  }
  function start(event, id) {
    const button = event.target.closest(selector);
    if (!button || button.disabled) return;
    const entity = button.dataset.entity;
    const state = card._state(entity)?.state;
    if (state !== "on" && state !== "off") return;
    press = { button, id, entity, state, time: event.timeStamp, x: event.clientX, y: event.clientY, generation: card._generation };
    if (state === "on") {
      button.setAttribute("data-holding", "");
      press.timer = setTimeout(commit, holdMs);
    }
  }
  function moved(event) {
    return Math.hypot(event.clientX - press.x, event.clientY - press.y) > 8;
  }
  function commit() {
    const { button, entity, state, generation } = press;
    cancel();
    if (!card.isConnected || !root.contains(button) || button.disabled || generation !== card._generation ||
        card._state(entity)?.state !== state) return;
    setPower(entity, state === "off");
  }
  function finish(event, id) {
    if (!press || press.id !== id) return;
    if (event.type === "pointerup" && moved(event)) return cancel();
    const held = event.timeStamp - press.time >= holdMs;
    if ((press.state === "on") === held) commit();
    else cancel();
  }
  root.addEventListener("pointerdown", event => {
    cancel();
    if (!event.isPrimary || event.button !== 0) return;
    start(event, event.pointerId);
    if (press) press.button.setPointerCapture(event.pointerId);
  });
  root.addEventListener("pointermove", event => {
    if (press?.id === event.pointerId && moved(event)) cancel();
  });
  root.addEventListener("pointerup", event => finish(event, event.pointerId));
  for (const type of ["lostpointercapture", "pointercancel"]) {
    root.addEventListener(type, event => { if (press?.id === event.pointerId) cancel(); });
  }
  for (const type of ["keydown", "keyup"]) {
    root.addEventListener(type, event => {
      if (![" ", "Enter"].includes(event.key) || !event.target.closest(selector)) return;
      event.preventDefault();
      if (type === "keyup") finish(event, event.key);
      else if (!event.repeat) { cancel(); start(event, event.key); }
    });
  }
  root.addEventListener("focusout", event => { if (press?.button === event.target) cancel(); });
  root.addEventListener("wheel", cancel, { passive: true });
  root.addEventListener("contextmenu", event => {
    if (event.target.closest(selector)) event.preventDefault();
  });
}

class HomeSocketCard extends HomeDeviceStandaloneCard {
  constructor() {
    super();
    bindSocketPower(this, "socket-toggle", (_, on) => this._toggleSocket(on));
    this._socketHistories = new Map();
    this._socketHistoryTokens = new Map();
    this._socketHistoryLoading = new Set();
    this._socketHistoryLoadedAt = new Map();
    this._socketHistoryDay = null;
  }

  setConfig(config) {
    if (config?.energy_daily_entity !== this._config?.energy_daily_entity)
      this._clearSocketHistory("energy");
    super.setConfig(config);
    if (this.isConnected) this._loadSocketEnergy();
  }

  set hass(hass) {
    super.hass = hass;
    this._loadSocketEnergy();
  }

  connectedCallback() {
    super.connectedCallback();
    this._loadSocketEnergy();
  }

  disconnectedCallback() {
    this._socketHistoryTokens.set(
      "energy",
      (this._socketHistoryTokens.get("energy") || 0) + 1,
    );
    this._socketHistoryLoading.delete("energy");
    super.disconnectedCallback();
  }

  static get cardType() {
    return "socket";
  }
  static get cardTitle() {
    return ["switch_entity", "Розетка"];
  }
  _content() {
    return this._socket();
  }
  _socketReading(key, digits = 1, conversion = null) {
    const id = this._config[key],
      state = this._state(id);
    let value = this._available(id) ? this._number(state.state) : null;
    const unit = String(state?.attributes?.unit_of_measurement || "")
      .trim()
      .toLowerCase();
    if (
      value !== null &&
      conversion === "power" &&
      ["kw", "kilowatt", "kilowatts"].includes(unit)
    )
      value *= 1000;
    if (
      value !== null &&
      conversion === "voltage" &&
      ["mv", "millivolt", "millivolts"].includes(unit)
    )
      value /= 1000;
    if (
      value !== null &&
      conversion === "current" &&
      ["ma", "milliamp", "milliamps"].includes(unit)
    )
      value /= 1000;
    if (
      value !== null &&
      conversion === "energy" &&
      ["wh", "watt-hour", "watt hours"].includes(unit)
    )
      value /= 1000;
    return value === null ? "—" : this._format(value, digits);
  }

  _clearSocketHistory(key) {
    this._socketHistoryTokens.set(
      key,
      (this._socketHistoryTokens.get(key) || 0) + 1,
    );
    this._socketHistoryLoading.delete(key);
    this._socketHistoryLoadedAt.delete(key);
    if (key === "energy") this._socketHistoryDay = null;
    this._socketHistories.delete(key);
  }

  _canLoadSocketHistory(key) {
    if (this._socketHistoryLoading.has(key)) return false;
    const loadedAt = this._socketHistoryLoadedAt.get(key);
    if (key === "energy" && this._socketHistoryDay) {
      const timeZone = this._hass.config?.time_zone || "UTC";
      const date = this._socketLocalDateParts(Date.now(), timeZone).date;
      if (this._socketHistoryDay !== `${timeZone}|${date}`) return true;
    }
    return !(loadedAt && Date.now() - loadedAt < 300000);
  }

  _beginSocketHistory(key) {
    this._socketHistoryLoading.add(key);
    const token = (this._socketHistoryTokens.get(key) || 0) + 1;
    this._socketHistoryTokens.set(key, token);
    return token;
  }

  _isCurrentSocketHistory(key, token, entityKey, entity) {
    return token === this._socketHistoryTokens.get(key) &&
      this.isConnected &&
      this._config?.[entityKey] === entity;
  }

  _finishSocketHistory(key) {
    this._socketHistoryLoadedAt.set(key, Date.now());
    this._socketHistoryLoading.delete(key);
  }

  async _loadSocketEnergy() {
    const entity = this._config?.energy_daily_entity;
    if (!this.isConnected || !this._hass || !entity ||
      typeof this._hass.callWS !== "function" ||
      !this._canLoadSocketHistory("energy")) return;
    const token = this._beginSocketHistory("energy");
    const now = new Date();
    const start = new Date(now.getTime() - 26 * 60 * 60 * 1000);
    const timeZone = this._hass.config?.time_zone || "UTC";
    try {
      const response = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: start.toISOString(),
        end_time: now.toISOString(),
        statistic_ids: [entity],
        period: "hour",
        units: { energy: "kWh" },
        types: ["change"],
      });
      if (!this._isCurrentSocketHistory("energy", token, "energy_daily_entity", entity)) return;
      const dateParts = this._socketLocalDateParts(now.getTime(), timeZone);
      this._socketHistoryDay = `${timeZone}|${dateParts.date}`;
      const hours = Array(24).fill(null);
      const rows = Array.isArray(response?.[entity]) ? response[entity] : [];
      for (const row of rows) {
        const timestamp = typeof row?.start === "number" ? row.start : Date.parse(row?.start);
        const change = this._number(row?.change);
        if (!Number.isFinite(timestamp) || timestamp > now.getTime() || change === null || change < 0) continue;
        const parts = this._socketLocalDateParts(timestamp, timeZone);
        if (parts.date !== dateParts.date || parts.hour > dateParts.hour) continue;
        hours[parts.hour] = (hours[parts.hour] ?? 0) + change;
      }
      this._socketHistories.set("energy", hours.some((value) => value !== null)
        ? { type: "bars", values: hours }
        : null);
      this._finishSocketHistory("energy");
      this._renderSocketHistory("energy");
    } catch {
      if (this._isCurrentSocketHistory("energy", token, "energy_daily_entity", entity)) {
        this._socketHistories.set("energy", null);
        this._finishSocketHistory("energy");
        this._renderSocketHistory("energy");
      }
    }
  }

  _socketLocalDateParts(timestamp, timeZone) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date(timestamp));
    const value = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    return { date: `${value.year}-${value.month}-${value.day}`, hour: Number(value.hour) };
  }

  _renderSocketHistory(key) {
    const chart = this.shadowRoot.querySelector(`[data-socket-chart="${key}"]`);
    const history = this._socketHistories.get(key);
    if (!chart) return;
    if (!history) {
      chart.toggleAttribute("hidden", true);
      return;
    }
    chart.toggleAttribute("hidden", false);
    if (history.type === "bars") {
      const values = history.values;
      const max = Math.max(0, ...values.filter((value) => value !== null));
      const slot = 192 / 24, width = slot * 0.7;
      let path = "";
      values.forEach((value, hour) => {
        const height = value === null || max === 0 || value === 0
          ? 0.8
          : value / max * 32;
        const x = hour * slot + (slot - width) / 2;
        const y = 40 - height;
        path += `M${x.toFixed(1)} 40 V${y.toFixed(1)} H${(x + width).toFixed(1)} V40 Z `;
      });
      chart.querySelector("path")?.setAttribute("d", path);
    }
  }

  _socket() {
    const c = this._config,
      state = this._state(c.switch_entity);
    const available = this._available(c.switch_entity),
      on = available && state.state === "on";
    const pending = !!this._socketPending,
      icon = (name) => this._lucideIcon(name);
    return (
      '<article class="socket-card" data-live-panel="socket" aria-label="Розетка">' +
      '<header class="socket-header"><span class="socket-icon">' +
      icon("plug") +
      '</span><div class="socket-heading"><h2>' +
      this._escape(c.title || "Розетка") +
      '</h2><span class="secondary" data-live="socket-status">' +
      (pending
        ? "Очікує підтвердження"
        : on
          ? "Увімкнено"
          : available
            ? "Вимкнено"
            : "Недоступна") +
      '</span></div>' +
      this._powerButton({ action: "socket-toggle", entity: c.switch_entity, label: (on ? "Вимкнути" : "Увімкнути") + " розетку", on, available, busy: pending || this._busy(c.switch_entity), className: "socket-power-button" }) +
      "</header>" +
      '<button class="socket-energy" type="button" data-action="more" data-socket-metric="energy" data-entity="' +
      this._escape(c.energy_daily_entity || "") +
      '" aria-label="Відкрити енергію сьогодні" ' +
      this._disabled(!this._state(c.energy_daily_entity)) +
      '><span class="socket-energy-copy"><span class="secondary">' +
      this._escape(c.energy_label || "Енергія сьогодні") +
      '</span><span class="socket-energy-value"><span data-live="socket-energy">' +
      this._socketReading("energy_daily_entity", 2, "energy") +
      '</span><small>кВт·год</small></span></span><svg class="socket-energy-chart" data-socket-chart="energy" viewBox="0 0 192 40" preserveAspectRatio="none" role="img" aria-label="Споживання енергії за годинами сьогодні" hidden><path></path></svg></button>' +
      '<div class="socket-metrics">' +
      this._socketReadingMetric("power", "power_entity", "Потужність", "zap", 0, "power", "socket-power", "Вт") +
      this._socketReadingMetric("voltage", "voltage_entity", "Напруга", "activity", 1, "voltage", "socket-voltage", "В") +
      this._socketReadingMetric("current", "current_entity", "Струм", "gauge", 2, "current", "socket-current", "А") +
      "</div></article>"
    );
  }

  _socketReadingMetric(key, entityKey, label, iconName, digits, conversion, liveKey, unit) {
    const entity = this._config[entityKey] || "";
    return '<button class="socket-reading" type="button" data-action="more" data-socket-metric="' +
      key + '" data-entity="' + this._escape(entity) + '" aria-label="Відкрити ' +
      this._escape(label) + '" ' + this._disabled(!this._state(entity)) +
      '><span class="socket-reading-label secondary">' + this._lucideIcon(iconName) +
      this._escape(label) + '</span><span class="socket-reading-value"><span data-live="' + liveKey + '">' +
      this._socketReading(entityKey, digits, conversion) + '</span><small>' + unit +
      "</small></span></button>";
  }

  _updateSocket() {
    const entity = this._config.switch_entity,
      state = this._state(entity);
    const available = this._available(entity),
      on = available && state.state === "on";
    if (
      this._socketPending &&
      this._socketPending.entity === entity &&
      available &&
      on === this._socketPending.on
    ) {
      clearTimeout(this._socketPending.timer);
      this._socketPending = null;
    }
    const pending = !!this._socketPending;
    const button = this.shadowRoot.querySelector(
      '[data-action="socket-toggle"]',
    );
    this._setText(
      '[data-live="socket-status"]',
      pending
        ? "Очікує підтвердження"
        : on
          ? "Увімкнено"
          : available
            ? "Вимкнено"
            : "Недоступна",
    );
    if (button) {
      button.disabled = !available || pending || this._busy(entity);
      button.setAttribute("aria-pressed", String(on));
      button.setAttribute("aria-busy", String(pending));
      button.setAttribute(
        "aria-label",
        (on ? "Утримайте, щоб вимкнути" : "Увімкнути") + " розетку",
      );
      button.dataset.pending = String(pending);
    }
    const values = [
      ["power", "power_entity", "socket-power", 0, "power"],
      ["voltage", "voltage_entity", "socket-voltage", 1, "voltage"],
      ["current", "current_entity", "socket-current", 2, "current"],
      ["energy", "energy_daily_entity", "socket-energy", 2, "energy"],
    ];
    for (const [key, entityKey, liveKey, digits, conversion] of values) {
      const value = this._socketReading(entityKey, digits, conversion);
      this._setText(`[data-live="${liveKey}"]`, value);
      const metric = this.shadowRoot.querySelector(`[data-socket-metric="${key}"]`);
      if (metric) {
        metric.disabled = !this._state(this._config[entityKey]);
        metric.dataset.entity = this._config[entityKey] || "";
      }
      metric?.querySelector(".socket-reading-value, .socket-energy-value")
        ?.classList.toggle("socket-missing", value === "—");
      metric?.querySelector(".socket-reading-value small, .socket-energy-value small")
        ?.toggleAttribute("hidden", value === "—");
    }
    this._renderSocketHistory("energy");
  }

  async _toggleSocket(on) {
    const entity = this._config.switch_entity;
    if (!this._available(entity) || this._busy(entity) || this._socketPending)
      return;
    const generation = this._generation;
    if (this._state(entity)?.state !== (on ? "off" : "on")) return;
    this._error = "";
    this._setHidden('[data-live="error"]', true);
    const pending = { entity, on, timer: null };
    this._socketPending = pending;
    this._updateSocket();
    pending.timer = setTimeout(() => {
      if (this._socketPending !== pending) return;
      this._socketPending = null;
      this._error =
        (this._state(entity)?.attributes?.friendly_name || entity) +
        " не підтвердив зміну стану за 15 секунд.";
      this._updateSocket();
      this._setText('[data-live="error"]', this._error);
      this._setHidden('[data-live="error"]', false);
    }, 15000);
    try {
      await this._hass.callService("switch", on ? "turn_on" : "turn_off", {
        entity_id: entity,
      });
      if (generation === this._generation) this._updateSocket();
    } catch (error) {
      if (generation !== this._generation) return;
      if (this._socketPending === pending) {
        clearTimeout(pending.timer);
        this._socketPending = null;
      }
      this._error = error?.message || "Не вдалося змінити стан розетки.";
      this._updateSocket();
      this._setText('[data-live="error"]', this._error);
      this._setHidden('[data-live="error"]', false);
    }
  }
  _updateCardDynamic({ all, has }) {
    const sources = HOME_DEVICE_CARD_FIELDS.socket.map(
      ([name]) => this._config[name],
    );
    if (all || sources.some(has)) this._updateSocket();
  }
  _handleCardClick(button) {
    if (button?.dataset.action !== "socket-toggle") return false;
    return true;
  }
  _click(event) {
    if (this._handleCardClick(event.target.closest("button[data-action]")))
      return;
    super._click(event);
  }
}
if (!customElements.get("home-socket-card"))
  customElements.define("home-socket-card", HomeSocketCard);
const HOME_SOCKETS_STYLE = `
.single-card .outlets-card svg{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.single-card .outlets-row{display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:18px;align-items:center;padding:8px 0}
.single-card .outlets-row+.outlets-row{border-top:1px solid var(--k-line)}
.single-card .outlets-content{min-width:0}
.single-card .outlets-main{display:flex;align-items:center;justify-content:space-between;gap:12px}
.single-card .outlets-main h3{margin:0;font-size:14px;font-weight:400;overflow-wrap:anywhere}
.single-card .outlets-reading{display:flex;align-items:center;gap:3px;min-width:0;min-height:24px;padding:0;background:transparent;color:var(--k-muted);font:12px/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;position:relative}
.single-card .outlets-reading small{font-size:11px;color:var(--k-muted)}
.single-card .outlets-reading svg{width:12px;height:12px;flex-shrink:0}
.single-card .outlets-power{font-size:14px;line-height:1.4;font-weight:600;color:var(--k-text);flex-shrink:0}
.single-card .outlets-power small{font-size:12px;font-weight:400;letter-spacing:0}
.single-card .outlets-row[data-on=false] .outlets-power{color:var(--k-muted)}
.single-card .outlets-metrics{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:center}
.single-card .outlets-metrics button:last-child{justify-content:flex-end}
.single-card .outlets-status{font-size:11px;color:var(--k-muted)}
@container device-card (max-width:365px){.single-card .outlets-row{gap:15px}.single-card .outlets-metrics{gap:5px}.single-card .outlets-reading{font-size:11px;gap:2px}.single-card .outlets-reading svg{width:11px;height:11px}.single-card .outlets-power{font-size:14px}}
@container device-card (max-width:290px){.single-card .outlets-metrics{grid-template-columns:1fr 1fr}.single-card .outlets-metrics button:last-child{grid-column:1/-1;justify-content:flex-start}}
`;

class HomeSocketsCard extends HomeNamedSensorListCard {
  constructor() {
    super();
    bindSocketPower(this, "outlet-toggle", (entity, on) => this._toggleOutlet(entity, on));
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
        ${this._powerButton({ action: 'outlet-toggle', entity: row.switch_entity, label: name, className: 'outlets-toggle' })}
      </section>`;
    }).join('');
    return `<style>${HOME_SOCKETS_STYLE}</style><article class="sensor-list outlets-card"><div class="sensor-list-row sensor-list-heading"><div class="sensor-list-title"><span class="sensor-list-icon">${this._lucideIcon('plug')}</span><h2>${this._escape(this._config.title?.trim() || 'Розетки')}</h2></div></div>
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
      toggle.setAttribute('aria-label', `${on ? 'Утримайте, щоб вимкнути' : 'Увімкнути'}: ${name}`);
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

  async _toggleOutlet(entity, on) {
    if (!this._config.sockets.some(row => row.switch_entity === entity) || this._outletPending.has(entity)) return;
    const state = this._state(entity)?.state;
    if (state !== (on ? 'off' : 'on')) return;
    const pending = { on, timer: null };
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
class HomeLightCard extends HomeDeviceStandaloneCard {
  static get cardType() { return 'light'; }
  static get cardTitle() { return ['switch_entity', 'Підсвітка']; }

  _content() {
    return `<style>
      .light-card{position:relative;display:grid;grid-template-columns:42px minmax(0,1fr) 48px;align-items:center;gap:10px;padding:12px 14px;border:1px solid var(--k-line);border-radius:18px;background:var(--k-card)}
      .light-card .device-icon{width:42px;height:42px;border-radius:13px}
      .light-card .device-icon svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
      .light-card[data-on="true"] .device-icon{background:var(--k-warm-bg);color:var(--k-warm)}
      .light-card h2{font-weight:650;overflow-wrap:anywhere}
      .light-card .secondary{font-size:13px}
      .light-history{position:absolute;inset:0;width:100%;height:100%;background:transparent;border-radius:18px}.light-history:focus-visible{outline-offset:-3px}
      .light-toggle{position:relative;z-index:1;display:grid;place-items:center;min-height:44px;background:transparent;padding:0}
      .light-toggle span{display:flex;align-items:center;width:38px;height:22px;padding:2px 3px;border:1px solid var(--k-line);border-radius:99px;background:var(--k-soft)}
      .light-toggle span::before{content:"";width:16px;height:16px;border-radius:50%;background:var(--k-muted)}
      .light-toggle[aria-checked="true"] span{justify-content:flex-end;background:var(--k-warm-bg);border-color:var(--k-warm)}
      .light-toggle[aria-checked="true"] span::before{background:var(--k-warm)}
    </style><article class="light-card">
      <button type="button" class="light-history" data-action="more" data-entity="${this._escape(this._config.switch_entity || '')}" aria-label="Історія підсвітки" disabled></button>
      <span class="device-icon neutral">${this._lucideIcon('lightbulb')}</span>
      <div><h2></h2><span class="secondary" data-live="light-status" aria-live="polite"></span></div>
      <button type="button" class="light-toggle" data-action="light-toggle" role="switch" aria-checked="false" aria-label="Підсвітка" disabled><span aria-hidden="true"></span></button>
    </article>`;
  }

  _updateCardDynamic({ all, has, serviceEntity }) {
    const entity = this._config.switch_entity;
    if (!all && !has(entity) && serviceEntity !== entity) return;
    const state = this._state(entity)?.state;
    const on = state === 'on';
    const available = on || state === 'off';
    const status = available ? (on ? 'Увімкнено' : 'Вимкнено')
      : (state === 'unknown' ? 'Стан невідомий' : 'Немає зв’язку');
    const card = this.shadowRoot.querySelector('.light-card');
    const button = this.shadowRoot.querySelector('.light-toggle');
    if (!card || !button) return;
    card.setAttribute('data-on', String(on));
    button.setAttribute('aria-checked', String(on));
    button.setAttribute('aria-label', this._displayName('switch_entity', this._config.title, 'Підсвітка'));
    button.disabled = !available || this._busy(entity);
    const history = this.shadowRoot.querySelector('.light-history');
    if (history) {
      history.disabled = !this._state(entity);
      history.setAttribute('aria-label', `Історія підсвітки: ${this._displayName('switch_entity', this._config.title, 'Підсвітка')}`);
    }
    this._setText('[data-live="light-status"]', status);
  }

  _click(event) {
    const history = event.target.closest('button.light-history');
    if (history) {
      if (!history.disabled && this._state(this._config.switch_entity)) {
        this.dispatchEvent(new CustomEvent('hass-more-info', {
          detail: { entityId: this._config.switch_entity, view: 'history' },
          bubbles: true,
          composed: true,
        }));
      }
      return;
    }
    if (!event.target.closest('button[data-action="light-toggle"]')) return super._click(event);
    const entity = this._config.switch_entity;
    const state = this._state(entity)?.state;
    if (state === 'on' || state === 'off') {
      return this._service('switch', state === 'on' ? 'turn_off' : 'turn_on', { entity_id: entity });
    }
  }
}

if (!customElements.get('home-light-card'))
  customElements.define('home-light-card', HomeLightCard);
class HomeRiverCard extends HomeDeviceStandaloneCard {
  static get cardType() {
    return "river";
  }
  static get cardTitle() {
    return ["river_status", "EcoFlow RIVER Max"];
  }
  _content() {
    return this._river();
  }
  _riverRead(configKey, unit, digits = 1) {
    if (!this._riverOnline()) return "—";
    const state = this._state(this._config[configKey]);
    let value = this._number(state?.state);
    if (value === null) return "—";
    const sensorUnit = String(state?.attributes?.unit_of_measurement || "")
      .trim()
      .toLowerCase();
    if (
      unit === "A" &&
      (!sensorUnit ||
        sensorUnit === "ma" ||
        sensorUnit === "milliamp" ||
        sensorUnit === "milliamps")
    )
      value /= 1000;
    if (
      ["V", "В"].includes(unit) &&
      (sensorUnit === "mv" ||
        sensorUnit === "millivolt" ||
        sensorUnit === "millivolts")
    )
      value /= 1000;
    return unit
      ? `${this._format(value, digits)} ${unit}`
      : this._format(value, digits);
  }

  _riverRuntime() {
    if (!this._riverOnline()) return "—";
    const state = this._state(this._config.river_runtime);
    const value = this._number(state?.state);
    if (value === null || value <= 0) return "—";
    const unit = String(state?.attributes?.unit_of_measurement || "min")
      .trim()
      .toLowerCase();
    const minutes =
      unit === "s" || unit.startsWith("sec")
        ? value / 60
        : unit === "h" || unit.startsWith("hour")
          ? value * 60
          : value;
    const total = Math.round(minutes),
      hours = Math.floor(total / 60),
      remainingMinutes = total % 60;
    return hours
      ? `${hours} год ${remainingMinutes} хв`
      : `${remainingMinutes} хв`;
  }

  _river() {
    const c = this._config,
      online = this._riverOnline();
    const percent = online
      ? this._number(this._state(c.river_battery)?.state)
      : null;
    const fill = percent === null ? 0 : Math.max(0, Math.min(100, percent));
    const icon = (name) => this._lucideIcon(name);
    const output = (configKey, label, iconName) =>
      `<div><span>${icon(iconName)}${label}</span><strong><span data-live="river-output-${configKey.replace(/^river_/, "").replace(/_output$/, "")}">${this._riverRead(configKey, "", 0)}</span><small>Вт</small></strong></div>`;
    const battery = (title, prefix, iconName) => {
      const level = online
        ? this._number(this._state(c[`${prefix}_level_entity`])?.state)
        : null;
      const levelFill = level === null ? 0 : Math.max(0, Math.min(100, level));
      return `<div class="river-battery"><div class="river-battery-title">${icon(iconName)}<span>${title}</span></div><div class="river-percent"><span data-live="river-${prefix}-level">${level === null ? "—" : this._format(level, 0)}</span><small>%</small></div><div class="river-track"><span data-live="river-${prefix}-fill" style="width:${levelFill}%"></span></div><div class="river-readings"><div class="river-reading">${icon("thermometer")}<span data-live="river-${prefix}-temperature">${this._riverRead(`${prefix}_temperature_entity`, "°C", 0)}</span></div><div class="river-reading">${icon("zap")}<span data-live="river-${prefix}-volts">${this._riverRead(`${prefix}_volts_entity`, "В", 1)}</span></div></div></div>`;
    };
    const detailRows = [
      [
        "Струм",
        this._riverRead("main_current_entity", "A", 1),
        this._riverRead("slave_current_entity", "A", 1),
        "current",
      ],
      [
        "Цикли",
        this._riverRead("main_cycles_entity", "", 0),
        this._riverRead("slave_cycles_entity", "", 0),
        "cycles",
      ],
      [
        "Мін. комірка",
        this._riverRead("main_min_cells_entity", "В", 2),
        this._riverRead("slave_min_cells_entity", "В", 2),
        "min-cell",
      ],
      [
        "Макс. комірка",
        this._riverRead("main_max_cells_entity", "В", 2),
        this._riverRead("slave_max_cells_entity", "В", 2),
        "max-cell",
      ],
    ];
    return `<style>
.river-card{--river-line:var(--k-line);--river-soft:var(--k-soft);--river-accent:var(--k-accent);width:100%;max-width:none;margin:0;padding:20px;border-radius:23px;background:var(--k-card);color:var(--k-text);font:14px/1.4 system-ui,sans-serif}
.river-card *{box-sizing:border-box}.river-card svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}.river-card .secondary{display:flex;align-items:center;gap:5px;margin-top:0;color:var(--k-muted);font-size:12px;line-height:1.4}.river-header{display:flex;align-items:center;gap:10px;padding:0}.river-device{display:grid;place-items:center;width:39px;height:39px;border-radius:14px;background:var(--k-accent-bg);color:var(--k-accent)}.river-device svg{width:21px;height:21px}.river-heading{flex:1;min-width:0}.river-heading h2{font-size:14px;font-weight:500;line-height:1.4;letter-spacing:normal;margin:0}.river-heading .secondary{margin:1px 0 0}.river-connection{display:flex;align-items:center;color:var(--k-accent)}.river-connection.offline{color:var(--k-muted)}
.river-charge{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:16px 0 12px}.river-large{font-size:46px;line-height:1;letter-spacing:-2px;font-variant-numeric:tabular-nums;margin-bottom:6px}.river-large small{font-size:18px;letter-spacing:0;vertical-align:top;margin-left:4px}.river-runtime{text-align:right}.river-runtime .secondary{justify-content:flex-end}.river-runtime strong{display:block;font-size:18px;font-weight:400;margin-top:6px;font-variant-numeric:tabular-nums}.river-track{height:5px;border-radius:5px;background:var(--river-soft);overflow:hidden}.river-track>span{display:block;height:100%;border-radius:inherit;background:var(--river-accent);transition:width .2s ease}
.river-power{display:grid;grid-template-columns:1fr 1fr;margin:12px 0 14px}.river-power>div:last-child{border-left:1px solid var(--river-line);padding-left:20px}.river-power .secondary{display:flex;align-items:center;gap:5px}.river-power strong{display:block;font-size:25px;font-weight:400;margin-top:5px;font-variant-numeric:tabular-nums}.river-power strong small{font-size:12px;color:var(--k-muted);margin-left:5px}
.river-outputs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-bottom:14px;padding:0 0 14px;border-bottom:1px solid var(--river-line)}.river-outputs[hidden],.river-outputs>div>div[hidden]{display:none}.river-output-column{display:contents}.river-outputs>div>div{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:0;font-size:11px}.river-outputs>div>div>span{display:flex;align-items:center;gap:4px;color:var(--k-muted);white-space:nowrap}.river-outputs svg{width:14px;height:14px}.river-outputs strong{font-size:13px;font-weight:500;white-space:nowrap;font-variant-numeric:tabular-nums}.river-outputs strong small{font-size:10px;color:var(--k-muted);margin-left:2px}
.river-batteries{display:grid;grid-template-columns:1fr 1fr;background:var(--river-soft);border-radius:14px;padding:12px 0}.river-battery{padding:0 14px;min-width:0}.river-battery+.river-battery{border-left:1px solid var(--river-line)}.river-battery-title{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--k-muted)}.river-percent{font-size:28px;line-height:1.2;letter-spacing:-.6px;margin:8px 0 7px;font-variant-numeric:tabular-nums}.river-percent small{font-size:12px;margin-left:3px;color:var(--k-muted)}.river-battery .river-track{height:4px;margin-bottom:8px;background:var(--k-card)}.river-readings{display:flex;justify-content:space-between;align-items:center;gap:5px}.river-reading{display:flex;align-items:center;gap:3px;font-size:11px;white-space:nowrap;font-variant-numeric:tabular-nums}.river-reading svg{width:14px;height:14px;color:var(--k-muted)}
.river-details{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:44px;padding:12px 0 0;background:transparent;color:var(--k-muted);font-size:12px}.river-details svg{transition:transform .15s ease}.river-details[aria-expanded=true] svg{transform:rotate(180deg)}.river-detail-row{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:6px;padding:10px 0;border-bottom:1px solid var(--river-line);font-size:11px}.river-detail-row>span:not(:first-child){text-align:right;font-variant-numeric:tabular-nums}.river-detail-head{color:var(--k-muted)}
@container device-card (max-width:380px){.river-card{padding:16px}.river-battery{padding:0 10px}.river-outputs{gap:3px}.river-outputs>div>div>span{gap:2px;font-size:10px}.river-outputs svg{width:12px;height:12px}.river-outputs strong{font-size:12px}}
</style><article class="river-card" aria-label="EcoFlow RIVER Max" data-live-panel="river" data-offline="${!online}"><header class="river-header"><span class="river-device">${icon("battery-charging")}</span><div class="river-heading"><h2>${this._escape(this._config.title || "EcoFlow RIVER Max")}</h2><span class="secondary" data-live="river-status">${online ? "Онлайн" : "Станція офлайн"}</span></div><span class="river-connection ${online ? "" : "offline"}" data-live="river-connection" aria-label="${online ? "Онлайн" : "Офлайн"}">${icon("wifi")}</span></header><p class="river-offline-note" data-live="river-offline-note" ${online ? "hidden" : ""}>Станція офлайн. Поточні дані знову будуть після підключення.</p><div class="river-charge"><div><div class="river-large"><span data-live="river-battery">${percent === null ? "—" : this._format(percent, 0)}</span><small>%</small></div><span class="secondary">Загальний заряд</span></div><div class="river-runtime"><span class="secondary">${icon("clock-3")}Залишилось</span><strong data-live="river-runtime">${this._riverRuntime()}</strong></div></div><div class="river-track" role="meter" aria-label="Загальний заряд" aria-valuemin="0" aria-valuemax="100" ${percent === null ? "" : `aria-valuenow="${fill}"`}><span data-live="river-charge-fill" style="width:${fill}%"></span></div><div class="river-power"><div><span class="secondary">${icon("arrow-down-left")}Вхід</span><strong><span data-live="river-input">${this._riverRead("river_input", "", 0)}</span><small>Вт</small></strong></div><div><span class="secondary">${icon("arrow-up-right")}Загальний вихід</span><strong><span data-live="river-output">${this._riverRead("river_output", "", 0)}</span><small>Вт</small></strong></div></div><section class="river-outputs" aria-label="Потужність виходів"><div class="river-output-column">${output("river_ac_output", "AC", "plug")}${output("river_dc_output", "DC", "cable")}${output("river_usb_c_output", "USB-C", "usb")}</div><div class="river-output-column">${output("river_usb_1_output", "USB 1", "usb")}${output("river_usb_2_output", "USB 2", "usb")}${output("river_usb_3_output", "USB 3", "usb")}</div></section><section class="river-batteries" aria-label="Дві батареї">${battery("Основна", "main", "battery")}${battery("Додаткова", "slave", "battery-plus")}</section><button class="river-details" data-action="river-details" aria-expanded="false" aria-controls="river-extra"><span>Деталі батарей</span>${icon("chevron-down")}</button><div id="river-extra" hidden><div class="river-detail-row river-detail-head"><span></span><span>Основна</span><span>Додаткова</span></div>${detailRows.map(([label, main, slave, key]) => `<div class="river-detail-row"><span>${label}</span><span data-live="river-main-${key}">${main}</span><span data-live="river-slave-${key}">${slave}</span></div>`).join("")}</div></article>`;
  }

  _updateRiver() {
    const online = this._riverOnline();
    const riverCard = this.shadowRoot.querySelector(".river-card");
    if (riverCard) riverCard.dataset.offline = String(!online);
    this._setHidden('[data-live="river-offline-note"]', online);
    const status = online ? "Онлайн" : "Станція офлайн";
    this._setText('[data-live="river-status"]', status);
    const connection = this.shadowRoot.querySelector(
      '[data-live="river-connection"]',
    );
    if (connection) {
      connection.classList.toggle("offline", !online);
      connection.setAttribute("aria-label", online ? "Онлайн" : "Офлайн");
    }
    const percent = online
      ? this._number(this._state(this._config.river_battery)?.state)
      : null;
    const fill = percent === null ? 0 : Math.max(0, Math.min(100, percent));
    this._setText(
      '[data-live="river-battery"]',
      percent === null ? "—" : this._format(percent, 0),
    );
    this.shadowRoot
      .querySelector(".river-large")
      ?.classList.toggle("river-missing", percent === null);
    const runtime = this._riverRuntime();
    this._setText('[data-live="river-runtime"]', runtime);
    this.shadowRoot
      .querySelector('[data-live="river-runtime"]')
      ?.classList.toggle("river-missing", runtime === "—");
    const input = this._riverRead("river_input", "", 0),
      output = this._riverRead("river_output", "", 0);
    this._setText('[data-live="river-input"]', input);
    this._setText('[data-live="river-output"]', output);
    this.shadowRoot
      .querySelector('[data-live="river-input"]')
      ?.parentElement?.classList.toggle("river-missing", input === "—");
    this.shadowRoot
      .querySelector('[data-live="river-output"]')
      ?.parentElement?.classList.toggle("river-missing", output === "—");
    let activePorts = 0;
    for (const key of [
      "river_ac_output",
      "river_dc_output",
      "river_usb_c_output",
      "river_usb_1_output",
      "river_usb_2_output",
      "river_usb_3_output",
    ]) {
      const port = this.shadowRoot.querySelector(
        `[data-live="river-output-${key.replace(/^river_/, "").replace(/_output$/, "")}"]`,
      )?.parentElement?.parentElement;
      const active =
        online &&
        (this._number(this._state(this._config[key])?.state) ?? 0) > 0;
      if (port) port.hidden = !active;
      if (active) activePorts++;
      this._setText(
        `[data-live="river-output-${key.replace(/^river_/, "").replace(/_output$/, "")}"]`,
        this._riverRead(key, "", 0),
      );
    }
    const outputs = this.shadowRoot.querySelector(".river-outputs");
    if (outputs) outputs.hidden = activePorts === 0;
    const chargeFill = this.shadowRoot.querySelector(
      '[data-live="river-charge-fill"]',
    );
    if (chargeFill) chargeFill.style.width = `${fill}%`;
    const meter = this.shadowRoot.querySelector('.river-card [role="meter"]');
    if (meter) {
      if (percent === null) meter.removeAttribute("aria-valuenow");
      else meter.setAttribute("aria-valuenow", String(fill));
    }
    for (const prefix of ["main", "slave"]) {
      const level = online
        ? this._number(
            this._state(this._config[`${prefix}_level_entity`])?.state,
          )
        : null;
      const levelFill = level === null ? 0 : Math.max(0, Math.min(100, level));
      this._setText(
        `[data-live="river-${prefix}-level"]`,
        level === null ? "—" : this._format(level, 0),
      );
      this.shadowRoot
        .querySelector(`[data-live="river-${prefix}-level"]`)
        ?.parentElement?.classList.toggle("river-missing", level === null);
      const fillEl = this.shadowRoot.querySelector(
        `[data-live="river-${prefix}-fill"]`,
      );
      if (fillEl) fillEl.style.width = `${levelFill}%`;
      this._setText(
        `[data-live="river-${prefix}-temperature"]`,
        this._riverRead(`${prefix}_temperature_entity`, "°C", 0),
      );
      this._setText(
        `[data-live="river-${prefix}-volts"]`,
        this._riverRead(`${prefix}_volts_entity`, "В", 1),
      );
      this._setText(
        `[data-live="river-${prefix}-current"]`,
        this._riverRead(`${prefix}_current_entity`, "A", 1),
      );
      this._setText(
        `[data-live="river-${prefix}-cycles"]`,
        this._riverRead(`${prefix}_cycles_entity`, "", 0),
      );
      this._setText(
        `[data-live="river-${prefix}-min-cell"]`,
        this._riverRead(`${prefix}_min_cells_entity`, "В", 2),
      );
      this._setText(
        `[data-live="river-${prefix}-max-cell"]`,
        this._riverRead(`${prefix}_max_cells_entity`, "В", 2),
      );
    }
  }
  _updateCardDynamic({ all, has }) {
    const sources = HOME_DEVICE_CARD_FIELDS.river.map(
      ([name]) => this._config[name],
    );
    if (all || sources.some(has)) this._updateRiver();
  }
  _handleCardClick(button) {
    if (button?.dataset.action !== "river-details") return false;
    const details = this.shadowRoot.querySelector("#river-extra");
    if (details) {
      details.hidden = !details.hidden;
      button.setAttribute("aria-expanded", String(!details.hidden));
    }
    return true;
  }
  _click(event) {
    if (this._handleCardClick(event.target.closest("button[data-action]")))
      return;
    super._click(event);
  }
  _graphDefinitions() {
    return {
      "river-current": {
        title: "Струм батарей · 24 години",
        entities: [
          { entity: this._config.main_current_entity, name: "Основна" },
          { entity: this._config.slave_current_entity, name: "Додаткова" },
        ],
      },
      "river-cells": {
        title: "Напруги комірок · 24 години",
        entities: [
          { entity: this._config.main_min_cells_entity, name: "Осн. мін." },
          { entity: this._config.main_max_cells_entity, name: "Осн. макс." },
          { entity: this._config.slave_min_cells_entity, name: "Дод. мін." },
          { entity: this._config.slave_max_cells_entity, name: "Дод. макс." },
        ],
      },
    };
  }
}
if (!customElements.get("home-river-card"))
  customElements.define("home-river-card", HomeRiverCard);
class HomeOutageCard extends HomeDeviceStandaloneCard {
  constructor() {
    super();
    this._outageDay = "today";
    this._outageTimer = null;
  }

  static get cardType() {
    return "outage";
  }

  static get cardTitle() {
    return ["outage_entity", "Графік відключень"];
  }

  getCardSize() {
    return 5;
  }

  _content() {
    return `<article class="panel outage-card" aria-label="Графік відключень">
      <header class="outage-header"><div><h2>Графік відключень</h2><span class="outage-group" data-live="outage-group">—</span></div><div class="outage-header-tools"><span data-live="outage-updated"></span><a data-live="operator-link" target="_blank" rel="noopener noreferrer" hidden>Графік оператора ↗</a></div></header>
      <div class="outage-status" data-live="outage-status" data-status="unknown" aria-live="polite"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M3 6h18M5 6v4m14-4v4M7 3v3m10-3v3M8 22l4-12 4 12M6 14h12"/></svg><div><strong data-live="outage-status-title">Виберіть сутність графіка</strong><p class="outage-countdown" data-live="outage-countdown" hidden></p></div></div>
      <div class="outage-change" data-live="outage-change" aria-live="polite" hidden><strong data-live="change-title">Графік змінився</strong><div class="outage-comparison" data-live="change-comparison"></div></div>
      <div class="outage-source-warning" data-live="source-warning" role="status" hidden>Джерело графіка зараз не відповідає. Показано останній відомий графік.</div>
      <div class="outage-day-row"><div class="outage-tabs" role="group" aria-label="День графіка"><button type="button" aria-pressed="true" data-action="outage-day" data-day="today">Сьогодні</button><button type="button" aria-pressed="false" data-action="outage-day" data-day="tomorrow">Завтра</button></div><span class="outage-duration" data-live="outage-duration"></span></div>
      <div class="outage-ticks" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div><div class="outage-track" data-live="outage-track" role="img" aria-label="Графік ще не завантажено"></div>
      <div class="outage-intervals" data-live="outage-intervals" aria-live="polite"></div>
      <div class="outage-legend"><span><i class="outage-key outage-key-off"></i>Без світла</span><span><i class="outage-key outage-key-possible"></i>Можливе</span><span><i class="outage-key outage-key-changed"></i>Зміни</span></div>
    </article>`;
  }

  connectedCallback() {
    super.connectedCallback();
    if (this._hass && !this._outageTimer) {
      this._outageTimer = setInterval(() => this._tickOutageClock(), 30000);
    }
  }

  disconnectedCallback() {
    if (this._outageTimer) clearInterval(this._outageTimer);
    this._outageTimer = null;
    this._operatorRequest = null;
    this._operatorFetchedAt = 0;
    super.disconnectedCallback?.();
  }

  setConfig(config) {
    if (this._config) {
      const keys = HOME_DEVICE_CARD_FIELDS.outage.map(([name]) => name);
      if (keys.some((name) => config?.[name] !== this._config[name])) {
        const eventId = config?.schedule_event;
        const eventState = eventId ? this._hass?.states?.[eventId] : null;
        this._ignoredScheduleEvent = `${eventId || ""}|${JSON.stringify(eventState)}`;
      }
      if (config?.outage_entity !== this._config.outage_entity) this._outageDay = "today";
    }
    this._operatorRequest = null;
    this._operatorData = null;
    this._operatorFetchedAt = 0;
    super.setConfig(config);
  }

  _scheduleEventState() {
    const eventId = this._config?.schedule_event;
    const eventState = this._state(eventId);
    const signature = `${eventId || ""}|${JSON.stringify(eventState)}`;
    if (this._ignoredScheduleEvent === signature) return null;
    this._ignoredScheduleEvent = null;
    return eventState;
  }

  _click(event) {
    const button = event.target.closest('button[data-action="outage-day"]');
    if (button) {
      this._outageDay = button.dataset.day === "tomorrow" ? "tomorrow" : "today";
      this._updateOutageView();
      return;
    }
    super._click(event);
  }

  _updateCardDynamic() {
    this._updateOutageView();
    this._fetchOperatorSchedule();
    if (this.isConnected && !this._outageTimer) {
      this._outageTimer = setInterval(() => this._tickOutageClock(), 30000);
    }
  }

  _kyivDate(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Kyiv",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(date);
    const value = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    return `${value.year}-${value.month}-${value.day}`;
  }

  _dayOffset(date, offset) {
    const [year, month, day] = date.split("-").map(Number);
    return new Date(Date.UTC(year, month - 1, day + offset)).toISOString().slice(0, 10);
  }

  _intervals(value) {
    return Array.isArray(value) ? value.filter((item) => typeof item === "string" && /^\d{2}:\d{2}–\d{2}:\d{2}$/.test(item)) : null;
  }

  _renderIntervals(intervals, possible, changed, previous, previousPossible, published = true) {
    const regular = intervals || [];
    const uncertain = possible || [];
    const changedSet = new Set(changed || []);
    const all = [...regular.map((value) => ({ value, possible: false })), ...uncertain.map((value) => ({ value, possible: true }))];
    const list = this.shadowRoot.querySelector('[data-live="outage-intervals"]');
    const track = this.shadowRoot.querySelector('[data-live="outage-track"]');
    if (!list || !track) return;
    list.replaceChildren();
    const slots = Array.from({ length: 48 }, () => ({ current: "none", previous: "none" }));
    const fill = (values, kind, key) => {
      for (const value of values || []) {
        const [from, to] = value.split("–").map((time) => {
          const [hours, minutes] = time.split(":").map(Number);
          return hours * 60 + minutes;
        });
        const start = Math.max(0, Math.min(48, Math.floor(from / 30)));
        const end = Math.max(start, Math.min(48, Math.ceil(to / 30)));
        for (let i = start; i < end; i++) {
          if (slots[i][key] === "none" || kind === "off") slots[i][key] = kind;
        }
      }
    };
    fill(regular, "off", "current");
    fill(uncertain, "possible", "current");
    fill(previous, "off", "previous");
    fill(previousPossible, "possible", "previous");
    if (!published) slots.forEach((slot) => { slot.current = "unknown"; slot.previous = "unknown"; });
    for (const { value, possible: maybe } of all) {
      const row = document.createElement("span");
      row.className = `outage-interval${maybe ? " is-possible" : ""}${changedSet.has(value) ? " is-changed" : ""}`;
      row.textContent = `${maybe ? "Можливе · " : ""}${value}${changedSet.has(value) ? " · зміна" : ""}`;
      list.append(row);
    }
    if (track.children.length !== 48) {
      track.replaceChildren(...Array.from({ length: 48 }, () => {
        const cell = document.createElement("span");
        cell.className = "outage-cell";
        cell.setAttribute("aria-hidden", "true");
        return cell;
      }));
    }
    for (const [index, slot] of slots.entries()) {
      const cell = track.children[index];
      const changed = slot.current !== slot.previous;
      cell.className = `outage-cell${slot.current === "none" ? "" : ` is-${slot.current}`}${changed ? " is-changed" : ""}`;
    }
    const summary = all.length ? all.map(({ value, possible: maybe }) => `${maybe ? "можливе відключення" : "відключення"} ${value}`).join(", ") : "За графіком відключень немає";
    track.setAttribute("aria-label", summary);
  }

  _renderChange(eventState, date, today) {
    const panel = this.shadowRoot.querySelector('[data-live="outage-change"]');
    if (!panel) return;
    const attrs = eventState?.attributes || {};
    const type = attrs.event_type;
    const eventDate = attrs.date;
    const relevantDate = eventDate === date;
    const fresh = eventDate === today || eventDate === this._dayOffset(today, 1);
    const previous = this._intervals(attrs.previous);
    const current = this._intervals(attrs.outages);
    const previousPossible = this._intervals(attrs.previous_possible);
    const currentPossible = this._intervals(attrs.possible);
    const changedForGroup = type === "schedule_changed" && (
      (previous && current && JSON.stringify(previous) !== JSON.stringify(current)) ||
      (previousPossible && currentPossible && JSON.stringify(previousPossible) !== JSON.stringify(currentPossible))
    );
    panel.hidden = !relevantDate || !fresh || !changedForGroup;
    if (panel.hidden) return;
    this._setText('[data-live="change-title"]', "Графік змінився");
    const comparison = this.shadowRoot.querySelector('[data-live="change-comparison"]');
    comparison.replaceChildren();
    const regularChanged = previous && current && JSON.stringify(previous) !== JSON.stringify(current);
    const possibleChanged = previousPossible && currentPossible && JSON.stringify(previousPossible) !== JSON.stringify(currentPossible);
    const rows = [
      ...(regularChanged ? [{ label: "Було", values: previous }, { label: "Стало", values: current }] : []),
      ...(possibleChanged ? [{ label: "Можливі · було", values: previousPossible }, { label: "Можливі · стало", values: currentPossible }] : []),
    ];
    for (const row of rows) {
      const label = document.createElement("span"); label.className = "outage-change-label"; label.textContent = row.label;
      const values = document.createElement("strong"); values.className = "outage-change-values"; values.textContent = row.values.length ? row.values.join(", ") : "Немає";
      const column = document.createElement("div");
      column.append(label, values);
      comparison.append(column);
    }
  }

  _updateOutageView() {
    if (!this.shadowRoot || !this._config) return;
    const today = this._kyivDate();
    this._outageRenderedDate = today;
    const date = this._outageDay === "tomorrow" ? this._dayOffset(today, 1) : today;
    const state = this._state(this._config.outage_entity);
    const attrs = state?.attributes || {};
    const schedule = this._intervals(attrs[this._outageDay]);
    const possible = this._intervals(attrs[`${this._outageDay}_possible`]) || [];
    const group = attrs.group;
    this._setText('[data-live="outage-group"]', group ? `Група ${group}` : "Група —");
    const todaySchedule = this._intervals(attrs.today);
    const outageStatus = !state || ["unknown", "unavailable"].includes(state.state) || !["on", "off"].includes(state.state) || todaySchedule === null
      ? "unknown" : state.state === "on" ? "outage" : "available";
    this.shadowRoot.querySelector('[data-live="outage-status"]')?.setAttribute("data-status", outageStatus);
    this._setText('[data-live="outage-status-title"]', outageStatus === "unknown"
      ? "Немає даних про графік"
      : outageStatus === "outage" ? "Світла немає" : "Світло є");
    for (const button of this.shadowRoot.querySelectorAll('[data-action="outage-day"]')) {
      const selected = button.dataset.day === this._outageDay;
      button.setAttribute("aria-selected", String(selected));
      button.setAttribute("aria-pressed", String(selected));
    }
    const intervals = schedule || [];
    const eventState = this._scheduleEventState();
    const eventMatchesDay = eventState?.attributes?.date === date;
    const validChange = eventMatchesDay && eventState.attributes.event_type === "schedule_changed";
    const previousRegular = validChange ? this._intervals(eventState.attributes.previous) : null;
    const previousPossible = validChange ? this._intervals(eventState.attributes.previous_possible) : null;
    const currentRegular = this._intervals(eventState?.attributes?.outages);
    const currentPossible = this._intervals(eventState?.attributes?.possible);
    const changedRegular = validChange && previousRegular && currentRegular && JSON.stringify(previousRegular) !== JSON.stringify(currentRegular)
      ? currentRegular : [];
    const changedPossible = validChange && previousPossible && currentPossible && JSON.stringify(previousPossible) !== JSON.stringify(currentPossible)
      ? currentPossible : [];
    const changed = [...changedRegular, ...changedPossible];
    const outageUpdated = this._state(this._config.outage_entity)?.last_reported || this._state(this._config.outage_entity)?.last_updated;
    const outageUpdatedDate = outageUpdated ? this._kyivDate(new Date(outageUpdated)) : today;
    const staleSchedule = !!state && outageUpdatedDate !== today;
    const scheduleForView = staleSchedule ? null : schedule;
    if (staleSchedule) {
      this.shadowRoot.querySelector('[data-live="outage-status"]').setAttribute("data-status", "unknown");
      this._setText('[data-live="outage-status-title"]', "Графік застарів");
    }
    this._setText('[data-live="outage-duration"]', scheduleForView === null ? "Ще не опубліковано" : "Без світла · " + this._duration(scheduleForView));
    const displayedIntervals = scheduleForView || [];
    const displayedPossible = staleSchedule || scheduleForView === null ? [] : possible;
    this._renderIntervals(displayedIntervals, displayedPossible, changed, previousRegular || displayedIntervals, previousPossible || displayedPossible, scheduleForView !== null && !staleSchedule);
    const intervalList = this.shadowRoot.querySelector('[data-live="outage-intervals"]');
    if (intervalList && scheduleForView === null) {
      intervalList.textContent = staleSchedule ? "Графік на сьогодні ще не оновився" : "Графік на цей день ще не опубліковано";
      this.shadowRoot.querySelector('[data-live="outage-track"]')?.setAttribute("aria-label", staleSchedule ? "Графік на сьогодні ще не оновився" : "Графік ще не опубліковано");
    } else if (intervalList && !intervals.length && !possible.length) {
      intervalList.textContent = "За графіком відключень немає";
    }
    this._renderChange(eventState, date, today);
    const source = this._state(this._config.source_entity);
    const sourceUnavailable = !!this._config.source_entity && (!source || source.state !== "on" || ["unknown", "unavailable"].includes(source.state));
    this._setHidden('[data-live="source-warning"]', !sourceUnavailable);
    const updated = this._state(this._config.updated_entity)?.state;
    const updatedDate = updated && updated !== "unknown" && updated !== "unavailable" ? new Date(updated) : null;
    this._setText('[data-live="outage-updated"]', updatedDate && Number.isFinite(updatedDate.getTime())
      ? `Оновлено ${new Intl.DateTimeFormat("uk-UA", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Kyiv" }).format(updatedDate)}`
      : "Оновлення графіка невідоме");
    this._updateOperatorHeader(date);
    this._updateOutageCountdown();
  }

  _updateOutageCountdown() {
    if (!this._config || !this.shadowRoot) return;
    const countdown = this.shadowRoot.querySelector('[data-live="outage-countdown"]');
    if (!countdown) return;
    const outage = this._state(this._config.outage_entity);
    const status = outage?.state;
    if (this.shadowRoot.querySelector('[data-live="outage-status"]')?.dataset.status === "unknown") { countdown.hidden = true; return; }
    if (!outage || ["unknown", "unavailable"].includes(status) || !["on", "off"].includes(status) || this._intervals(outage.attributes?.today) === null) { countdown.hidden = true; return; }
    const targetId = status === "on" ? this._config.power_back_entity : this._config.next_outage_entity;
    const target = this._state(targetId)?.state;
    const timestamp = target && !["unknown", "unavailable"].includes(target) ? Date.parse(target) : NaN;
    if (!Number.isFinite(timestamp)) { countdown.hidden = true; return; }
    const minutes = Math.max(0, Math.ceil((timestamp - Date.now()) / 60000));
    if (minutes === 0) { countdown.hidden = true; return; }
    const hours = Math.floor(minutes / 60), remainder = minutes % 60;
    const label = status === "on" ? "Увімкнуть" : "Вимкнуть";
    const time = new Intl.DateTimeFormat("uk-UA", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Kyiv" }).format(timestamp);
    countdown.textContent = `${label} о ${time} · через ${hours ? `${hours} год ` : ""}${remainder} хв`;
    countdown.hidden = false;
  }

  _duration(intervals) {
    const minutes = new Set();
    for (const interval of intervals) {
      const [from, to] = interval.split("–").map(value => {
        const [hours, minutes] = value.split(":").map(Number);
        return Math.min(1440, hours * 60 + minutes);
      });
      for (let minute = from; minute < to; minute++) minutes.add(minute);
    }
    const hours = Math.floor(minutes.size / 60), remainder = minutes.size % 60;
    return [hours ? hours + " год" : "", remainder || !hours ? remainder + " хв" : ""].filter(Boolean).join(" ");
  }

  async _fetchOperatorSchedule() {
    const deviceId = this._hass?.entities?.[this._config?.outage_entity]?.device_id;
    if (!deviceId || !this._hass.callWS || !this.isConnected || this._operatorRequest || Date.now() - (this._operatorFetchedAt || 0) < 60000) return;
    const request = {};
    this._operatorRequest = request;
    this._operatorFetchedAt = Date.now();
    try {
      const data = await this._hass.callWS({ type: "ukraine_outages/card", device_id: deviceId });
      if (this._operatorRequest !== request || !this.isConnected) return;
      this._operatorData = data;
      this._updateOutageView();
    } catch {
      if (this._operatorRequest === request) {
        this._operatorData = null;
        this._updateOutageView();
      }
    } finally {
      if (this._operatorRequest === request) this._operatorRequest = null;
    }
  }

  _updateOperatorHeader(date) {
    const data = this._operatorData;
    const group = this._state(this._config.outage_entity)?.attributes?.group;
    this._setText('[data-live="outage-group"]', [data?.operator, group ? "Група " + group : ""].filter(Boolean).join(" · "));
    const day = data?.days?.find(day => day.date === date);
    const link = this.shadowRoot.querySelector('[data-live="operator-link"]');
    let url;
    try { url = new URL(day?.image_url); } catch { /* No operator image for this day. */ }
    link.hidden = url?.protocol !== "https:";
    if (link.hidden) link.removeAttribute("href");
    else link.href = url.href;
    if (!this._config.updated_entity && day?.updated_at && Number.isFinite(Date.parse(day.updated_at))) {
      this._setText('[data-live="outage-updated"]', "Оновлено " + new Intl.DateTimeFormat("uk-UA", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Kyiv" }).format(new Date(day.updated_at)));
    }
  }

  _tickOutageClock() {
    if (!this.isConnected) return;
    if (this._outageRenderedDate !== this._kyivDate()) this._updateOutageView();
    else this._updateOutageCountdown();
    this._fetchOperatorSchedule();
  }
}

if (!customElements.get("home-outage-card")) customElements.define("home-outage-card", HomeOutageCard);
class HomeWeatherCard extends HomeDeviceStandaloneCard {
  static get cardType() { return 'weather'; }
  static get cardTitle() { return []; }
  getCardSize() { return 3; }
  getGridOptions() { return { columns: 6, rows: 4, min_columns: 6, min_rows: 3 }; }

  constructor() {
    super();
    this._forecastType = 'hourly';
    this._weatherSubscriptions = new Map();
  }

  setConfig(config) {
    if (config?.weather_entity && !config.weather_entity.startsWith?.('weather.')) {
      throw new Error('Configuration option "weather_entity" must be a weather entity.');
    }
    this._clearWeatherSubscriptions();
    super.setConfig(config);
  }

  set hass(value) {
    super.hass = value;
    this._syncWeatherSubscriptions();
  }

  connectedCallback() {
    super.connectedCallback();
    this._syncWeatherSubscriptions();
    if (!this._weatherTimer) this._weatherTimer = setInterval(() => {
      for (const [type, job] of this._weatherSubscriptions) {
        if (job.failed) this._weatherSubscriptions.delete(type);
      }
      this._syncWeatherSubscriptions();
      this._renderWeather();
    }, 60000);
  }

  disconnectedCallback() {
    clearInterval(this._weatherTimer);
    this._weatherTimer = null;
    this._clearWeatherSubscriptions();
    super.disconnectedCallback();
  }

  _clearWeatherSubscriptions() {
    for (const job of this._weatherSubscriptions.values()) {
      if (job.unsubscribe) Promise.resolve().then(job.unsubscribe).catch(() => {});
    }
    this._weatherSubscriptions.clear();
    this._weatherConnection = null;
  }

  _supportedWeatherTypes() {
    const flags = this._state(this._config?.weather_entity)?.attributes?.supported_features || 0;
    return [['hourly', 2], ['daily', 1]].filter(([, flag]) => flags & flag).map(([type]) => type);
  }

  _syncWeatherSubscriptions() {
    if (!this.isConnected || !this._config || !this._hass) return;
    const connection = this._hass.connection;
    const types = this._supportedWeatherTypes();
    const entity = this._config.weather_entity;
    const available = this._available(entity);
    const key = `${entity}|${types.join(',')}|${available}`;
    if (connection !== this._weatherConnection || key !== this._weatherSubscriptionKey) {
      this._clearWeatherSubscriptions();
      this._weatherConnection = connection;
      this._weatherSubscriptionKey = key;
    }
    if (!available || !connection?.subscribeMessage) return;
    for (const type of types) {
      if (this._weatherSubscriptions.has(type)) continue;
      const job = { forecast: null, failed: false };
      this._weatherSubscriptions.set(type, job);
      Promise.resolve().then(() => connection.subscribeMessage(event => {
        if (this._weatherSubscriptions.get(type) !== job) return;
        job.forecast = Array.isArray(event?.forecast) ? event.forecast : [];
        job.failed = false;
        this._renderWeather();
      }, { type: 'weather/subscribe_forecast', entity_id: entity, forecast_type: type }))
        .then(unsubscribe => {
          if (this._weatherSubscriptions.get(type) !== job) return unsubscribe();
          job.unsubscribe = unsubscribe;
        }).catch(() => {
          if (this._weatherSubscriptions.get(type) !== job) return;
          job.failed = true;
          this._renderWeather();
        });
    }
  }

  _content() {
    return `<style>
      .weather-card{padding:12px 16px;border-radius:20px;background:var(--k-card);font-variant-numeric:tabular-nums;line-height:1.4}
      .weather-muted{font-size:11px;color:var(--k-muted)}
      .weather-current{display:grid;grid-template-columns:auto minmax(0,1fr) 34px;align-items:center;gap:12px;padding:8px 0}
      .weather-temperature{font-size:40px;line-height:1.1;letter-spacing:-1.5px}.weather-condition{font-size:12px;overflow-wrap:anywhere}.weather-feels{margin-top:3px}
      .weather-symbol svg{width:34px;height:34px;color:var(--k-accent)}.weather-card svg{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
      .weather-metrics{display:flex;flex-wrap:wrap;gap:7px 14px;font-size:11px}.weather-metrics span{display:flex;align-items:center;gap:4px}.weather-metrics svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.6}.weather-metrics ha-icon{--mdc-icon-size:13px}
      .weather-forecast-header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 8px;margin-top:5px}
      .weather-tabs{display:flex;gap:12px}.weather-tabs button{min-height:44px;padding:0;background:transparent;border-bottom:2px solid transparent;border-radius:0;font-size:11px;color:var(--k-muted)}.weather-tabs button[aria-pressed=true]{color:var(--k-accent);border-bottom-color:var(--k-accent)}
      .weather-forecast{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding-top:6px}.weather-slot{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;font-size:11px}.weather-slot strong{font-size:12px;font-weight:500}.weather-slot svg{width:19px;height:19px;color:var(--k-accent)}.weather-empty{grid-column:1/-1;font-size:11px;color:var(--k-muted);padding-bottom:3px}
    </style><article class="weather-card" aria-label="Погода">
      <div class="weather-current"><span class="weather-temperature" data-weather="temperature">—</span><div><div class="weather-condition" data-weather="condition"></div><div class="weather-feels weather-muted" data-weather="feels"></div></div><span class="weather-symbol" data-weather="icon" aria-hidden="true"></span></div>
      <div class="weather-metrics" data-weather="metrics"></div>
      <div class="weather-forecast-header"><div class="weather-tabs" role="group" aria-label="Період прогнозу"><button type="button" data-action="weather-period" data-period="hourly" aria-pressed="true">Погодинно</button><button type="button" data-action="weather-period" data-period="daily" aria-pressed="false">На 5 днів</button></div><span class="weather-muted" data-weather="range"></span></div>
      <div class="weather-forecast" data-weather="forecast" aria-live="polite"></div>
    </article>`;
  }

  _weatherCondition(condition) {
    return {
      sunny: ['Сонячно', 'sunny'], 'clear-night': ['Ясна ніч', 'night'],
      partlycloudy: ['Мінлива хмарність', 'partly-cloudy'], cloudy: ['Хмарно', 'cloudy'],
      rainy: ['Дощ', 'rainy'], pouring: ['Злива', 'pouring'], snowy: ['Сніг', 'snowy'],
      'snowy-rainy': ['Сніг із дощем', 'snowy-rainy'], fog: ['Туман', 'fog'],
      hail: ['Град', 'hail'], lightning: ['Гроза', 'lightning'],
      'lightning-rainy': ['Гроза з дощем', 'lightning-rainy'], windy: ['Вітряно', 'windy'],
      'windy-variant': ['Хмарно та вітряно', 'windy-variant'], exceptional: ['Небезпечна погода', 'cloudy-alert'],
    }[condition] || ['Немає даних', 'cloudy'];
  }

  _weatherTemp(value, unit = '°') {
    const number = this._number(value);
    if (number === null) return '—';
    const rounded = Math.round(number);
    return `${rounded > 0 ? '+' : ''}${rounded}${unit}`;
  }

  _weatherIcon(condition) {
    if (condition === 'sunny') return this._lucideIcon('sun');
    if (condition === 'clear-night') return this._lucideIcon('moon');
    if (condition === 'windy') return this._lucideIcon('wind');
    if (condition === 'snowy') return this._lucideIcon('snowflake');
    const cloud = '<path d="M20 16a4 4 0 0 0-.9-7.9A6 6 0 0 0 7.2 7 4.5 4.5 0 0 0 6.5 16H20Z"/>';
    const marks = {
      partlycloudy: '<path d="M12 3v1M4.2 4.2l.7.7M2 10h1M19.8 4.2l-.7.7"/>',
      rainy: '<path d="m8 19-1 2m6-2-1 2m6-2-1 2"/>',
      pouring: '<path d="m8 18-2 4m7-4-2 4m7-4-2 4"/>',
      'snowy-rainy': '<path d="m8 19-1 2m10-2-1 2M12 20h.01"/>',
      hail: '<path d="M8 20h.01M13 20h.01M18 20h.01"/>',
      fog: '<path d="M4 19h16M6 22h12"/>',
      lightning: '<path d="m13 16-3 4h4l-2 3"/>',
      'lightning-rainy': '<path d="m13 16-3 4h4l-2 3m-6-4-1 2m14-2-1 2"/>',
      'windy-variant': '<path d="M3 20h14m-7 3h10"/>',
      exceptional: '<path d="M12 10v2m0 2h.01"/>',
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${cloud}${marks[condition] || ''}</svg>`;
  }

  _weatherDate(value) {
    return new Intl.DateTimeFormat('en-CA', { timeZone: this._hass?.config?.time_zone || 'Europe/Kyiv', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(value));
  }

  _weatherForecast(type) {
    const today = this._weatherDate(Date.now());
    return (this._weatherSubscriptions.get(type)?.forecast || [])
      .filter(item => item && Number.isFinite(Date.parse(item.datetime)))
      .filter(item => type === 'daily' ? this._weatherDate(item.datetime) >= today : Date.parse(item.datetime) >= Date.now() - 3600000)
      .sort((a, b) => Date.parse(a.datetime) - Date.parse(b.datetime));
  }

  _updateCardDynamic() {
    this._syncWeatherSubscriptions();
    this._renderWeather();
  }

  _renderWeather() {
    if (!this._config || !this.shadowRoot.querySelector('[data-weather="forecast"]')) return;
    const state = this._state(this._config.weather_entity);
    const available = this._available(this._config.weather_entity);
    const attrs = available ? state.attributes : {};
    const zone = this._hass?.config?.time_zone || 'Europe/Kyiv';
    const time = value => new Intl.DateTimeFormat('uk-UA', { timeZone: zone, hour: '2-digit', minute: '2-digit' }).format(new Date(value));
    const set = (key, value) => this._setText(`[data-weather="${key}"]`, value);
    const unit = attrs.temperature_unit || this._hass?.config?.unit_system?.temperature || '°C';
    set('temperature', this._weatherTemp(attrs.temperature, unit === '°C' ? '°' : unit));
    const [condition] = this._weatherCondition(available ? state.state : null);
    set('condition', !this._config.weather_entity ? 'Виберіть сутність погоди' : condition);
    const iconNode = this.shadowRoot.querySelector('[data-weather="icon"]');
    iconNode.innerHTML = available ? this._weatherIcon(state.state) : '';
    iconNode.hidden = !available;
    set('feels', this._number(attrs.apparent_temperature) === null ? '' : `Відчувається як ${this._weatherTemp(attrs.apparent_temperature)}`);
    const metrics = [];
    if (this._number(attrs.wind_speed) !== null) {
      const bearing = this._number(attrs.wind_bearing);
      const direction = bearing === null ? (attrs.wind_bearing || '') : ['Пн', 'ПнСх', 'Сх', 'ПдСх', 'Пд', 'ПдЗх', 'Зх', 'ПнЗх'][((Math.round(bearing / 45) % 8) + 8) % 8];
      const windUnit = { 'm/s': 'м/с', 'km/h': 'км/год' }[attrs.wind_speed_unit] || attrs.wind_speed_unit || '';
      metrics.push(`${this._lucideIcon('wind')}<span>${this._escape(`${this._format(attrs.wind_speed)} ${windUnit} ${direction}`)}</span>`);
    }
    if (this._number(attrs.humidity) !== null) metrics.push(`${this._lucideIcon('droplet')}<span>${this._format(attrs.humidity, 0)}%</span>`);
    // Do not invent precipitation probability: UkrHMC supplies amounts, not probabilities.
    if (this._number(attrs.precipitation_probability) !== null) metrics.push(`<ha-icon icon="mdi:umbrella-outline" aria-hidden="true"></ha-icon><span>${this._format(attrs.precipitation_probability, 0)}%</span>`);
    this.shadowRoot.querySelector('[data-weather="metrics"]').innerHTML = metrics.map(value => `<span>${value}</span>`).join('');
    const types = this._supportedWeatherTypes();
    if (!types.includes(this._forecastType)) this._forecastType = types[0] || 'hourly';
    for (const button of this.shadowRoot.querySelectorAll('[data-action="weather-period"]')) {
      button.hidden = !types.includes(button.dataset.period);
      button.setAttribute('aria-pressed', String(button.dataset.period === this._forecastType));
    }
    const daily = available ? this._weatherForecast('daily') : [];
    const today = daily.find(item => this._weatherDate(item.datetime) === this._weatherDate(Date.now()));
    set('range', today && this._number(today.temperature) !== null && this._number(today.templow) !== null ? `↑ ${this._weatherTemp(today.temperature)} ↓ ${this._weatherTemp(today.templow)}` : '');
    const forecast = available ? this._weatherForecast(this._forecastType).slice(0, 5) : [];
    const container = this.shadowRoot.querySelector('[data-weather="forecast"]');
    if (!forecast.length) {
      const job = this._weatherSubscriptions.get(this._forecastType);
      container.innerHTML = `<span class="weather-empty">${!available ? 'Прогноз недоступний' : !types.length ? 'Джерело не надає прогнозу' : job?.failed ? 'Не вдалося отримати прогноз' : job && job.forecast === null ? 'Завантаження прогнозу…' : 'Немає прогнозу'}</span>`;
      return;
    }
    container.innerHTML = forecast.map(item => {
      const [label] = this._weatherCondition(item.condition);
      const date = this._weatherDate(item.datetime);
      const tomorrow = new Date(`${this._weatherDate(Date.now())}T12:00:00Z`);
      tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
      const day = date === this._weatherDate(Date.now()) ? 'Сьогодні' : date === tomorrow.toISOString().slice(0, 10) ? 'Завтра' : new Intl.DateTimeFormat('uk-UA', { timeZone: zone, weekday: 'short' }).format(new Date(item.datetime));
      return `<div class="weather-slot"><span class="weather-muted">${this._escape(this._forecastType === 'hourly' ? time(item.datetime) : day)}</span><span role="img" aria-label="${label}">${this._weatherIcon(item.condition)}</span><strong>${this._weatherTemp(item.temperature)}</strong>${this._forecastType === 'daily' ? `<span class="weather-muted">${this._weatherTemp(item.templow)}</span>` : ''}</div>`;
    }).join('');
  }

  _click(event) {
    const button = event.target.closest('[data-action="weather-period"]');
    if (!button) return super._click(event);
    if (!this._supportedWeatherTypes().includes(button.dataset.period)) return;
    this._forecastType = button.dataset.period;
    this._renderWeather();
  }
}

if (!customElements.get('home-weather-card')) customElements.define('home-weather-card', HomeWeatherCard);
class HomeBatteryCard extends HomeDeviceStandaloneCard {
  static get cardType() {
    return "battery";
  }
  _content() {
    return this._batteryDetails();
  }
  _batteryDetails() {
    const online = this._riverOnline();
    const read = (entity, unit, digits = 1, positive = false) => {
      const value = this._value(this._config[entity]);
      return online && value !== null && (!positive || value > 0)
        ? this._format(value, digits) + (unit ? ` ${unit}` : "")
        : "—";
    };
    const sections = [
      [
        "Основна батарея",
        "main",
        [
          ["Заряд", "level_entity", "%", 1],
          ["Повна ємність", "full_entity", "мА·год", 0, true],
          ["Залишкова ємність", "remain_entity", "мА·год", 0],
          ["Напруга батареї", "volts_entity", "В", 3, true],
          ["Струм батареї", "current_entity", "мА", 0],
          [
            "Комірки · мін. / макс.",
            ["min_cells_entity", "max_cells_entity"],
            "В",
            3,
            true,
          ],
          [
            "Температури · мін. / макс.",
            ["min_temperature_entity", "max_temperature_entity"],
            "°C",
            1,
          ],
          ["Цикли", "cycles_entity", "", 0],
        ],
      ],
      [
        "Додаткова батарея",
        "slave",
        [
          ["Заряд", "level_entity", "%", 1],
          ["Повна ємність", "full_entity", "мА·год", 0, true],
          ["Залишкова ємність", "remain_entity", "мА·год", 0],
          ["Напруга батареї", "volts_entity", "В", 3, true],
          ["Струм батареї", "current_entity", "мА", 0],
          [
            "Комірки · мін. / макс.",
            ["min_cells_entity", "max_cells_entity"],
            "В",
            3,
            true,
          ],
          [
            "Температури · мін. / макс.",
            ["min_temperature_entity", "max_temperature_entity"],
            "°C",
            1,
          ],
          ["Цикли", "cycles_entity", "", 0],
        ],
      ],
    ];
    const rows = sections
      .map(
        ([title, prefix, fields]) =>
          `<article class="panel"><h2>${title}</h2>${fields
            .map(([label, field, unit, digits, positive]) => {
              const entity = (name) => `${prefix}_${name}`;
              const value = Array.isArray(field)
                ? field
                    .map((name) => read(entity(name), unit, digits, positive))
                    .join(" / ")
                : read(entity(field), unit, digits, positive);
              const key = `battery-${prefix}-${label === "Заряд" ? "level" : label === "Повна ємність" ? "full" : label === "Залишкова ємність" ? "remain" : label === "Напруга батареї" ? "volts" : label === "Струм батареї" ? "current" : label.startsWith("Комірки") ? "cells" : label.startsWith("Температури") ? "temps" : "cycles"}`;
              return this._row(label, value, key);
            })
            .join("")}</article>`,
      )
      .join("");
    return `<article class="panel" data-live="river-offline-note" ${online ? "hidden" : ""}><p class="notice">Станція офлайн. Поточні вимірювання приховані; попередні записи доступні на графіках.</p></article>${rows}<div class="graph-slot" data-graph="river-current"></div><div class="graph-slot" data-graph="river-cells"></div>`;
  }

  _updateBattery() {
    const online = this._riverOnline();
    const read = (entity, unit, digits = 1, positive = false) => {
      const value = this._value(this._config[entity]);
      return online && value !== null && (!positive || value > 0)
        ? this._format(value, digits) + (unit ? ` ${unit}` : "")
        : "—";
    };
    const values = {};
    for (const prefix of ["main", "slave"]) {
      values[`battery-${prefix}-level`] = read(`${prefix}_level_entity`, "%");
      values[`battery-${prefix}-full`] = read(
        `${prefix}_full_entity`,
        "мА·год",
        0,
        true,
      );
      values[`battery-${prefix}-remain`] = read(
        `${prefix}_remain_entity`,
        "мА·год",
        0,
      );
      values[`battery-${prefix}-volts`] = read(
        `${prefix}_volts_entity`,
        "В",
        3,
        true,
      );
      values[`battery-${prefix}-current`] = read(
        `${prefix}_current_entity`,
        "мА",
        0,
      );
      values[`battery-${prefix}-cells`] =
        `${read(`${prefix}_min_cells_entity`, "В", 3, true)} / ${read(`${prefix}_max_cells_entity`, "В", 3, true)}`;
      values[`battery-${prefix}-temps`] =
        `${read(`${prefix}_min_temperature_entity`, "°C")} / ${read(`${prefix}_max_temperature_entity`, "°C")}`;
      values[`battery-${prefix}-cycles`] = read(
        `${prefix}_cycles_entity`,
        "",
        0,
      );
    }
    for (const [key, value] of Object.entries(values))
      this._setText(`[data-live="${key}"]`, value);
    this._setHidden('[data-live="river-offline-note"]', online);
  }
  _updateCardDynamic({ all, has }) {
    const sources = [
      this._config.river_status,
      ...HOME_DEVICE_CARD_FIELDS.battery
        .filter((field) => field[2] === "sensor")
        .map(([id]) => this._config[id]),
    ];
    if (all || sources.some(has)) this._updateBattery();
  }
}
if (!customElements.get("home-battery-card"))
  customElements.define("home-battery-card", HomeBatteryCard);
class HomeTvCard extends HomeDeviceStandaloneCard {
  static get cardType() {
    return "tv";
  }

  static get cardTitle() {
    return ["remote_entity", "Телевізор"];
  }

  setConfig(config) {
    if (this._tvPending) clearTimeout(this._tvPending.timer);
    this._tvPending = null;
    super.setConfig(config);
  }

  disconnectedCallback() {
    if (this._tvPending) clearTimeout(this._tvPending.timer);
    this._tvPending = null;
    super.disconnectedCallback();
  }

  _content() {
    const command = (key, label, icon, extra = "") =>
      `<button type="button" data-action="tv-send" data-command="${key}" aria-label="${label}" title="${label}" ${extra}>${Array.isArray(icon) ? icon.map(name => this._lucideIcon(name)).join("") : icon ? this._lucideIcon(icon) : "OK"}<span class="tv-pending" aria-hidden="true"></span></button>`;
    const remote = this._state(this._config.remote_entity),
      available = this._available(this._config.remote_entity),
      isOn = available && remote.state !== "off",
      app = this._tvAppName();
    const appText = isOn && app ? ` · ${this._escape(app)}` : "";
    const status = !available
      ? "Пульт недоступний"
      : isOn
        ? `Увімкнено${appText}`
        : "Вимкнено";
    return `<style>${HOME_TV_CARD_STYLE}</style>
      <article class="tv-card" data-live-panel="tv" aria-label="Пульт Android TV">
        <header class="tv-header">
          <span class="tv-symbol">${this._lucideIcon("tv")}</span>
          <div class="tv-heading"><h2 data-live="tv-name">${this._escape(this._displayName("remote_entity", this._config.title, "Телевізор"))}</h2><span class="tv-status" data-live="tv-status" title="${this._escape(status)}">${status}</span></div>
          ${this._powerButton({ action: "tv-send", command: "POWER", entity: this._config.remote_entity, label: "Живлення", on: isOn, available, className: "tv-power" })}
        </header>
        <div class="tv-main">
          ${command("ASSIST", "Відкрити асистента", "mic", 'class="tv-assist"')}
          <div class="tv-dpad" role="group" aria-label="Навігація">
            ${command("DPAD_UP", "Вгору", "chevron-up", 'class="tv-up"')}
            ${command("DPAD_LEFT", "Ліворуч", "chevron-left", 'class="tv-left"')}
            ${command("DPAD_CENTER", "Підтвердити", null, 'class="tv-ok"')}
            ${command("DPAD_RIGHT", "Праворуч", "chevron-right", 'class="tv-right"')}
            ${command("DPAD_DOWN", "Вниз", "chevron-down", 'class="tv-down"')}
          </div>
          <div class="tv-volume" role="group" aria-label="Гучність">
            ${command("VOLUME_UP", "Гучніше", "plus")}
            ${command("VOLUME_MUTE", "Без звуку", "volume-2")}
            ${command("VOLUME_DOWN", "Тихіше", "minus")}
          </div>
        </div>
        <div class="tv-system" role="group" aria-label="Системні кнопки">
          ${command("BACK", "Назад", "arrow-left")}
          ${command("HOME", "Додому", "circle")}
        </div>
        <div class="tv-media" role="group" aria-label="Керування відтворенням">
          ${command("MEDIA_PREVIOUS", "Попереднє", "skip-back")}
          ${command("MEDIA_PLAY_PAUSE", "Відтворення або пауза", ["play", "pause"])}
          ${command("MEDIA_NEXT", "Наступне", "skip-forward")}
        </div>
      </article>`;
  }

  _tvAppName() {
    const player = this._state(this._config.media_player_entity),
      remote = this._state(this._config.remote_entity),
      playerApp = player?.attributes?.app_name,
      activity = remote?.attributes?.current_activity;
    return typeof playerApp === "string" && playerApp.trim()
      ? playerApp.trim()
      : typeof activity === "string" && activity.trim()
        ? activity.trim()
        : "";
  }

  _updateTV() {
    const entity = this._config.remote_entity,
      remote = this._state(entity),
      available = this._available(entity),
      isOn = available && remote.state !== "off",
      pending = this._tvPending,
      app = this._tvAppName();
    const status = !available
      ? "Пульт недоступний"
      : isOn
        ? `Увімкнено${app ? ` · ${app}` : ""}`
        : "Вимкнено";
    if (!available && this._tvPending) {
      clearTimeout(this._tvPending.timer);
      this._tvPending = null;
    }
    this._setText('[data-live="tv-name"]', this._displayName("remote_entity", this._config.title, "Телевізор"));
    this._setText('[data-live="tv-status"]', status);
    const statusNode = this.shadowRoot.querySelector('[data-live="tv-status"]');
    statusNode?.setAttribute("title", status);
    for (const button of this.shadowRoot.querySelectorAll('[data-action="tv-send"]')) {
      const power = button.dataset.command === "POWER";
      button.disabled = !available || (!isOn && !power) || !!pending;
      if (power) button.setAttribute("aria-pressed", String(isOn));
      button.dataset.pending = String(pending?.command === button.dataset.command);
      button.setAttribute("aria-busy", String(pending?.command === button.dataset.command));
    }
    this._setText('[data-live="error"]', this._error);
    this._setHidden('[data-live="error"]', !this._error);
  }

  async _sendRemoteCommand(command) {
    const entity = this._config.remote_entity,
      remote = this._state(entity),
      available = this._available(entity);
    if (
      !available ||
      (remote.state === "off" && command !== "POWER") ||
      this._tvPending
    )
      return;
    this._error = "";
    const generation = this._generation,
      pending = { command, timer: null };
    this._tvPending = pending;
    this._updateTV();
    pending.timer = setTimeout(() => {
      if (this._tvPending !== pending) return;
      this._tvPending = null;
      this._error = "Home Assistant не відповів на команду за 15 секунд.";
      this._updateTV();
    }, 15000);
    try {
      await this._hass.callService("remote", "send_command", {
        entity_id: entity,
        command,
      });
      if (generation !== this._generation || this._tvPending !== pending) return;
      clearTimeout(pending.timer);
      this._tvPending = null;
      this._updateTV();
    } catch (error) {
      if (generation !== this._generation || this._tvPending !== pending) return;
      clearTimeout(pending.timer);
      this._tvPending = null;
      this._error = error?.message || "Не вдалося надіслати команду телевізору.";
      this._updateTV();
    }
  }

  _updateCardDynamic({ all, has }) {
    const entities = HOME_DEVICE_CARD_FIELDS.tv.map(([name]) => this._config[name]);
    if (all || entities.some(has)) this._updateTV();
  }

  _handleCardClick(button) {
    if (button?.dataset.action !== "tv-send") return false;
    this._sendRemoteCommand(button.dataset.command);
    return true;
  }

  _click(event) {
    if (this._handleCardClick(event.target.closest('button[data-action="tv-send"]')))
      return;
    super._click(event);
  }
}

if (!customElements.get("home-tv-card"))
  customElements.define("home-tv-card", HomeTvCard);
window.customCards = window.customCards || [];
for (const [type, name, description] of Object.values(HOME_DEVICE_CARD_META)) {
  if (!window.customCards.some(card => card.type === type)) window.customCards.push({ type, name, description, preview: true });
}

});
