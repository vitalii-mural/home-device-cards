const HOME_BOILER_MODES = [
  ["memo_entity", "house"],
  ["mega_entity", "droplets"],
  ["sterilization_entity", "shield-check"],
];

class HomeBoilerCard extends HomeDeviceStandaloneCard {
  _heatingMinutes(attributes) {
    if (this._config.heating_time_entity)
      return this._sensorMinutes(this._config.heating_time_entity);
    const attributeMinutes = this._number(attributes.heating_time_remaining);
    if (attributeMinutes !== null) return attributeMinutes;
    const hours = this._value(this._config.boiler_hours);
    const minutes = this._value(this._config.boiler_minutes);
    if (hours !== null && minutes !== null && hours >= 0 && minutes >= 0)
      return hours * 60 + minutes;
    return null;
  }

  _sensorMinutes(entity) {
    const sensor = this._state(entity);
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

  _boilerCycle(attributes, on) {
    const heater = this._state(this._config.heating_entity)?.state;
    const warm = this._state(this._config.keep_warm_entity)?.state;
    const heating = on && (heater === "on" ||
      (heater !== "off" && (attributes.hvac_action === "heating" || attributes.heating === true)));
    const keepWarm = warm === "on" ||
      (warm !== "off" && (attributes.hvac_action === "idle" || attributes.keep_warm === true));
    const time = this._formatHeatingTime(this._heatingMinutes(attributes));
    return { heating, keepWarm, time };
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
      { heating, keepWarm, time } = this._boilerCycle(a, on);
    const current = this._number(a.current_temperature),
      pendingTarget = this._pendingTargets.get(c.boiler_entity),
      target = pendingTarget?.temperature ?? this._number(a.temperature),
      min = this._number(a.min_temp) ?? 30;
    const progress =
      current !== null && target !== null && target > min
        ? Math.min(100, Math.max(0, ((current - min) / (target - min)) * 100))
        : 0;
    const status = !state
      ? "Не підключено"
      : !available
        ? "Недоступний"
        : !on
          ? "Вимкнено"
          : heating
            ? "Нагрівання"
            : keepWarm
              ? "Підтримання температури"
              : "Увімкнено";

    return `<article class="panel" aria-label="Бойлер" data-live-panel="boiler"><div class="panel-top"><div class="heading"><span class="device-icon warm">${this._lucideIcon("heater")}</span><div><h2>Гаряча вода</h2><span class="secondary ${heating ? "heating" : ""}" data-live="boiler-status">${status}</span></div></div>${this._powerButton({ action: "boiler-power", entity: c.boiler_entity, label: `${on ? "Вимкнути" : "Увімкнути"} бойлер`, on, available, busy: this._busy(c.boiler_entity), className: "icon-button" })}</div>
    <div class="water-large"><span class="secondary boiler-current-label">Температура води</span><span class="current"><span data-live="boiler-current">${available ? this._format(current) : "—"}</span><small class="degree" data-live="boiler-current-unit">°C</small></span><div class="setpoint"><span class="secondary">Нагріти до</span><div class="adjust"><button class="round" data-action="boiler-minus" aria-label="Зменшити температуру бойлера" ${this._disabled(!available || target === null || target <= min, c.boiler_entity)}>${this._lucideIcon("minus")}</button><span class="target"><span data-live="boiler-target">${this._format(target)}</span><small data-live="boiler-target-unit">°C</small></span><button class="round" data-action="boiler-plus" aria-label="Збільшити температуру бойлера" ${this._disabled(!available || target === null || target >= (this._number(a.max_temp) ?? 80), c.boiler_entity)}>${this._lucideIcon("plus")}</button></div><span class="secondary pending-hint" data-live="boiler-pending" data-pending="${!!pendingTarget}" aria-hidden="${!pendingTarget}" role="status">Очікує підтвердження</span></div></div>
    <div class="progress ${heating ? "" : "waiting"}" data-live="boiler-progress" role="progressbar" aria-label="Температура води до заданої" aria-valuenow="${Math.round(progress)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${progress}%"></span></div>
    <div class="time" data-live="boiler-time" ${heating && time ? "" : "hidden"}>${this._icon("clock-outline")}<span>До нагрівання · ${time}</span></div>${this._boilerFeatures()}</article>`;
  }

  _modeName(entity) {
    const state = this._state(entity);
    return (state && this._hass.formatEntityName?.(state, { type: "entity" })) ||
      state?.attributes?.friendly_name || entity;
  }

  _boilerFeatures() {
    const buttons = HOME_BOILER_MODES
      .map(([key, icon]) => {
        const entity = this._config[key];
        if (!entity) return "";
        const feature = this._state(entity);
        const label = this._modeName(entity);
        const unavailable = feature && !this._available(entity);
        const title = unavailable ? `${label}: тимчасово недоступно` : label;
        return `<button class="feature" data-action="feature" data-entity="${this._escape(entity)}" title="${this._escape(title)}" aria-label="${this._escape(title)}" aria-pressed="${feature?.state === "on"}" ${feature ? this._disabled(!this._available(entity), entity) : "hidden disabled"}><span class="boiler-feature-icon">${this._lucideIcon(icon)}</span><span class="mode-name">${this._escape(label)}</span></button>`;
      })
      .join("");
    if (!buttons) return "";
    const hasVisibleFeature = HOME_BOILER_MODES.some(([key]) =>
      this._state(this._config[key]),
    );
    return `<div class="features" role="group" aria-label="Режими бойлера" ${hasVisibleFeature ? "" : "hidden"}>${buttons}</div>`;
  }

  _updateBoiler() {
    super._updateBoiler();
    const panel = this.shadowRoot.querySelector('[data-live-panel="boiler"]');
    if (!panel) return;
    const boiler = this._state(this._config.boiler_entity);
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
    for (const button of panel.querySelectorAll('[data-action="feature"]')) {
      const entity = button.dataset.entity;
      const label = this._modeName(entity);
      this._setText(".mode-name", label, button);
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
    const sources = this._entityIds();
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
