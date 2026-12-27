import { LitElement, html, css, nothing } from "lit";
import {
  clampCurrent,
  formatWithUnit,
  gaugePercent,
  isAvailable,
  modeOptions,
  normalizeConfig,
  statusInfo,
  unitOf,
  type CarChargerCardConfig,
  type HassState,
  type UserConfig,
} from "./logic.js";
import "./car-charger-card-editor.js";

type HomeAssistant = {
  states: Record<string, HassState>;
  callService: (domain: string, service: string, data?: Record<string, unknown>) => Promise<unknown>;
};

function fireEvent(node: HTMLElement, name: string, detail: Record<string, unknown>): void {
  node.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
}

export class CarChargerCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _expanded: { state: true },
    _draftCurrent: { state: true },
    _confirmPower: { state: true },
    _error: { state: true },
    _notice: { state: true },
  };

  declare hass?: HomeAssistant;
  declare config?: CarChargerCardConfig;
  declare _expanded: boolean;
  declare _draftCurrent?: number;
  declare _confirmPower: boolean;
  declare _error: string;
  declare _notice: string;

  private _errorTimer?: ReturnType<typeof setTimeout>;
  private _noticeTimer?: ReturnType<typeof setTimeout>;

  static getStubConfig(): UserConfig {
    return {
      type: "custom:car-charger-card",
      title: "Car Charger",
      area: "Гараж",
    };
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("car-charger-card-editor");
  }

  setConfig(config: UserConfig): void {
    const first = this.config === undefined;
    this.config = normalizeConfig(config);
    if (first) this._expanded = this.config.expanded;
  }

  getCardSize(): number {
    return this._expanded ? 8 : 4;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._confirmPower = false;
    this._error = "";
    this._notice = "";
  }

  disconnectedCallback(): void {
    clearTimeout(this._errorTimer);
    clearTimeout(this._noticeTimer);
    super.disconnectedCallback();
  }

  private _state(entityId?: string): HassState | undefined {
    if (!entityId || !this.hass?.states) return undefined;
    return this.hass.states[entityId];
  }

  private _showError(message: string): void {
    this._error = message;
    clearTimeout(this._errorTimer);
    this._errorTimer = setTimeout(() => { this._error = ""; }, 6000);
  }

  private _showNotice(message: string): void {
    this._notice = message;
    clearTimeout(this._noticeTimer);
    this._noticeTimer = setTimeout(() => { this._notice = ""; }, 5000);
  }

  private async _service(domain: string, service: string, data: Record<string, unknown>): Promise<void> {
    if (!this.hass) return;
    try {
      await this.hass.callService(domain, service, data);
      this._error = "";
    } catch (err) {
      this._showError(`Не удалось выполнить ${domain}.${service}: ${String(err)}`);
    }
  }

  private _onToggleExpand(): void {
    this._expanded = !this._expanded;
  }

  private _onTogglePower(): void {
    if (!this.config) return;
    if (this.config.confirm_power_toggle && !this._confirmPower) {
      this._confirmPower = true;
      return;
    }
    const state = this._state(this.config.entities.switch);
    const turnOn = state?.state !== "on";
    void this._service("switch", turnOn ? "turn_on" : "turn_off", {
      entity_id: this.config.entities.switch,
    }).then(() => { this._confirmPower = false; });
  }

  private _onModeChange(event: Event): void {
    if (!this.config) return;
    const target = event.target as HTMLSelectElement;
    void this._service("select", "select_option", {
      entity_id: this.config.entities.mode,
      option: target.value,
    });
  }

  private _onCurrentInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = Number(target.value);
    if (Number.isFinite(value)) this._draftCurrent = value;
  }

  private _onCurrentChange(event: Event): void {
    if (!this.config) return;
    const target = event.target as HTMLInputElement;
    const safe = clampCurrent(target.value, this.config.limits);
    if (safe === null) {
      this._showError("Некорректное значение тока");
      return;
    }
    this._draftCurrent = safe;
    void this._service("number", "set_value", {
      entity_id: this.config.entities.current,
      value: safe,
    });
  }

  private async _downloadDiagnostics(): Promise<void> {
    if (!this.config?.device_id || !this.hass) return;
    try {
      await this.hass.callService("diagnostics", "download_device_diagnostics", {
        device_id: this.config.device_id,
      });
    } catch {
      this._showNotice("Выгрузка диагностики недоступна для этой интеграции — открываю страницу устройства");
      fireEvent(this, "hass-navigate", {
        path: `/config/devices/device/${this.config.device_id}`,
      });
    }
  }

  private _metricRow(icon: string, label: string, value: unknown, unit?: string, decimals = 2) {
    return html`
      <div class="stat">
        <span class="stat-lbl"><ha-icon .icon=${icon}></ha-icon>${label}</span>
        <span class="stat-val">${formatWithUnit(value, unit, decimals)}</span>
      </div>
    `;
  }

  private _renderSettings(cfg: CarChargerCardConfig) {
    const switchState = this._state(cfg.entities.switch);
    const isOn = switchState?.state === "on";
    const modeState = this._state(cfg.entities.mode);
    const options = modeOptions(modeState?.attributes?.options, cfg.limits, cfg.labels.modes);
    const currentState = this._state(cfg.entities.current);
    const limits = cfg.limits;
    const currentValue =
      this._draftCurrent ?? clampCurrent(currentState?.state, limits) ?? limits.current_min;
    const currentAvailable = isAvailable(currentState);
    const outOfRange = currentAvailable && clampCurrent(currentState?.state, limits) === null;
    const tempState = this._state(cfg.entities.temperature);
    const totalEnergy = this._state(cfg.entities.total_energy);
    const sessionEnergy = this._state(cfg.entities.session_energy);
    const power = this._state(cfg.entities.power);
    const statusState = this._state(cfg.entities.status);
    const status = statusInfo(isAvailable(statusState) ? statusState?.state : undefined, cfg.labels.statuses);

    return html`
      ${this._confirmPower
        ? html`
            <div class="confirm-bar">
              <span>${isOn ? "Выключить зарядное устройство?" : "Включить зарядное устройство?"}</span>
              <button class="mini-btn" @click=${this._onTogglePower}>Да</button>
              <button class="mini-btn ghost" @click=${() => { this._confirmPower = false; }}>Отмена</button>
            </div>
          `
        : nothing}

      ${options.length
        ? html`
            <div class="setting-row">
              <span class="lbl">${cfg.labels.mode}</span>
              <select
                id="charger-mode"
                class="mode-select"
                ?disabled=${!isAvailable(modeState)}
                .value=${isAvailable(modeState) ? modeState?.state ?? "" : ""}
                @change=${this._onModeChange}
              >
                ${!isAvailable(modeState)
                  ? html`<option value="">—</option>`
                  : options.map(
                      (o) => html`<option value=${o.value} ?selected=${o.value === modeState?.state}>${o.label}</option>`,
                    )}
              </select>
            </div>
          `
        : nothing}

      <div class="setting-row current-row">
        <span class="lbl">${cfg.labels.current}</span>
        <input
          id="charger-current"
          class="current-slider"
          type="range"
          min=${limits.current_min}
          max=${limits.current_max}
          step=${limits.current_step}
          .value=${String(currentValue)}
          ?disabled=${!currentAvailable}
          aria-label=${cfg.labels.current}
          @input=${this._onCurrentInput}
          @change=${this._onCurrentChange}
        />
        <span class="current-value">${currentAvailable ? `${currentValue} A` : "—"}</span>
      </div>
      ${outOfRange
        ? html`<div class="hint warn">Ток устройства вне безопасного диапазона ${limits.current_min}–${limits.current_max} A</div>`
        : nothing}

      <div class="settings-heading">${cfg.labels.section_sensors}</div>
      ${this._metricRow("mdi:lightning-bolt", cfg.labels.total_energy, totalEnergy?.state, unitOf(totalEnergy), cfg.energy_decimals)}
      ${this._metricRow("mdi:flash", cfg.labels.power, power?.state, unitOf(power), cfg.power_decimals)}
      ${this._metricRow("mdi:eye", cfg.labels.status, status.label)}
      ${this._metricRow("mdi:lightning-bolt", cfg.labels.session_energy, sessionEnergy?.state, unitOf(sessionEnergy), cfg.energy_decimals)}

      <div class="settings-heading">${cfg.labels.section_diagnostics}</div>
      ${this._metricRow("mdi:thermometer", cfg.labels.temperature, tempState?.state, unitOf(tempState) ?? "°C", cfg.temperature_decimals)}
      ${cfg.show_diagnostics_button && cfg.device_id
        ? html`
            <button class="diag-btn" @click=${this._downloadDiagnostics}>
              <ha-icon icon="mdi:download"></ha-icon>
              <span>${cfg.labels.diagnostics}</span>
            </button>
          `
        : nothing}
    `;
  }

  render() {
    const cfg = this.config;
    if (!cfg) return html`<ha-card><div class="empty">Конфигурация не задана</div></ha-card>`;

    const switchState = this._state(cfg.entities.switch);
    const isOn = switchState?.state === "on";
    const switchReady = isAvailable(switchState);
    const statusState = this._state(cfg.entities.status);
    const status = statusInfo(isAvailable(statusState) ? statusState?.state : undefined, cfg.labels.statuses);
    const modeState = this._state(cfg.entities.mode);
    const modeLabel = isAvailable(modeState)
      ? cfg.labels.modes[modeState?.state ?? ""] ?? modeState?.state ?? "—"
      : "—";
    const power = this._state(cfg.entities.power);
    const current = this._state(cfg.entities.current);
    const sessionEnergy = this._state(cfg.entities.session_energy);
    const totalEnergy = this._state(cfg.entities.total_energy);
    const powerUnit = unitOf(power) ?? "kW";
    const percent = gaugePercent(power?.state, powerUnit, cfg.max_power);

    return html`
      <ha-card>
        <div class="header">
          <div class="titles">
            <div class="title">${cfg.title}</div>
            ${cfg.area ? html`<div class="subtitle">${cfg.area}</div>` : nothing}
          </div>
          <div class="header-right">
            <span class="pill tone-${status.tone}">${status.label}</span>
            <button
              class="pwr ${isOn ? "is-on" : ""}"
              role="switch"
              aria-checked=${String(isOn)}
              aria-label=${cfg.labels.switch}
              ?disabled=${!switchReady}
              @click=${this._onTogglePower}
            ><i></i></button>
          </div>
        </div>

        ${this._error ? html`<div class="alert bad" role="alert">${this._error}</div>` : nothing}
        ${this._notice ? html`<div class="alert info" role="status">${this._notice}</div>` : nothing}

        <div class="gauge-row">
          <div class="gauge">
            <svg viewBox="0 0 120 72" aria-hidden="true">
              <path class="gauge-track" d="M12 64 A48 48 0 0 1 108 64" pathLength="100" />
              <path
                class="gauge-fill"
                d="M12 64 A48 48 0 0 1 108 64"
                pathLength="100"
                stroke-dasharray="100"
                stroke-dashoffset=${String(100 - percent)}
              />
            </svg>
            <div class="gauge-val">
              ${formatWithUnit(power?.state, undefined, cfg.power_decimals)} <small>${powerUnit}</small>
            </div>
          </div>
          <div class="gauge-info">
            <div class="mode-chip">
              <ha-icon icon="mdi:format-list-bulleted"></ha-icon>
              <span>${modeLabel}</span>
            </div>
            <div class="kv"><span>Ток</span><b>${formatWithUnit(current?.state, "A", 0)}</b></div>
            <div class="kv"><span>Сеанс</span><b>${formatWithUnit(sessionEnergy?.state, unitOf(sessionEnergy), cfg.energy_decimals)}</b></div>
            <div class="kv"><span>Всего</span><b>${formatWithUnit(totalEnergy?.state, unitOf(totalEnergy), cfg.energy_decimals)}</b></div>
          </div>
        </div>

        <button
          class="expand-btn"
          aria-expanded=${String(this._expanded)}
          @click=${this._onToggleExpand}
        >${this._expanded ? "Свернуть ⌃" : "Настройки ›"}</button>

        <div class="settings" ?hidden=${!this._expanded}>
          ${this._expanded ? this._renderSettings(cfg) : nothing}
        </div>
      </ha-card>
    `;
  }

  static styles = css`
    :host {
      display: block;
      --cc-card: var(--mushroom-card-background-color, var(--ha-card-background, var(--card-background-color, #fff)));
      --cc-chip: var(--mushroom-ripple-color, rgba(110, 120, 135, 0.10));
      --cc-primary: var(--mushroom-primary-color, var(--primary-color, #1976d2));
      --cc-text: var(--mushroom-title-color, var(--primary-text-color, #1f2937));
      --cc-muted: var(--mushroom-subtitle-color, var(--secondary-text-color, #6b7280));
      --cc-border: var(--divider-color, rgba(0, 0, 0, 0.10));
      --cc-good: var(--state-icon-active-color, #2e7d32);
      --cc-warn: var(--warning-color, #ef6c00);
      --cc-bad: var(--error-color, #c62828);
    }

    ha-card {
      background: var(--cc-card);
      color: var(--cc-text);
      padding: 16px;
      border-radius: var(--ha-card-border-radius, 16px);
      box-shadow: var(--ha-card-box-shadow, 0 2px 10px rgba(20, 30, 50, 0.06));
      border: 1px solid var(--cc-border);
      font: inherit;
    }

    .header, .header-right, .gauge-row, .setting-row, .stat, .kv { display: flex; align-items: center; }
    .header { justify-content: space-between; gap: 10px; }
    .titles { flex: 1; min-width: 0; }
    .title { font-size: 17px; font-weight: 600; line-height: 1.2; }
    .subtitle { font-size: 12px; color: var(--cc-muted); margin-top: 2px; }
    .header-right { gap: 8px; flex: 0 0 auto; }

    .pill {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      background: var(--cc-chip);
      color: var(--cc-muted);
    }
    .tone-good { background: color-mix(in srgb, var(--cc-good) 14%, transparent); color: var(--cc-good); }
    .tone-warn { background: color-mix(in srgb, var(--cc-warn) 14%, transparent); color: var(--cc-warn); }
    .tone-bad { background: color-mix(in srgb, var(--cc-bad) 14%, transparent); color: var(--cc-bad); }
    .tone-info { background: color-mix(in srgb, var(--cc-primary) 14%, transparent); color: var(--cc-primary); }

    .pwr {
      width: 46px;
      height: 26px;
      border-radius: 999px;
      border: none;
      background: var(--cc-chip);
      padding: 3px;
      cursor: pointer;
      flex: 0 0 auto;
      transition: background 180ms ease;
    }
    .pwr i {
      display: block;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
      transition: transform 180ms ease;
    }
    .pwr.is-on { background: var(--cc-primary); }
    .pwr.is-on i { transform: translateX(20px); }
    .pwr:disabled { opacity: 0.5; cursor: not-allowed; }

    .gauge-row { gap: 14px; margin-top: 10px; }
    .gauge { position: relative; width: 128px; height: 82px; flex: 0 0 auto; }
    .gauge svg { width: 100%; height: 100%; }
    .gauge-track { fill: none; stroke: var(--cc-chip); stroke-width: 10; stroke-linecap: round; }
    .gauge-fill {
      fill: none;
      stroke: var(--cc-primary);
      stroke-width: 10;
      stroke-linecap: round;
      transition: stroke-dashoffset 300ms ease;
    }
    .gauge-val {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 2px;
      text-align: center;
      font-size: 21px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--cc-text);
    }
    .gauge-val small { font-size: 11px; font-weight: 400; color: var(--cc-muted); margin-left: 2px; }
    .gauge-info { flex: 1; min-width: 0; }

    .mode-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      max-width: 100%;
      padding: 5px 10px;
      margin-bottom: 6px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--cc-primary) 12%, transparent);
      color: var(--cc-primary);
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mode-chip ha-icon { --mdc-icon-size: 15px; flex: 0 0 auto; }
    .kv { justify-content: space-between; gap: 8px; font-size: 12px; padding: 2px 0; }
    .kv span { color: var(--cc-muted); }
    .kv b { font-variant-numeric: tabular-nums; font-weight: 500; }

    .expand-btn {
      margin-top: 10px;
      width: 100%;
      border: none;
      background: transparent;
      color: var(--cc-primary);
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      text-align: center;
      padding: 6px;
      border-radius: 8px;
      cursor: pointer;
    }
    .expand-btn:hover { background: var(--cc-chip); }

    .settings {
      margin-top: 10px;
      padding-top: 12px;
      border-top: 1px solid var(--cc-border);
    }
    .settings[hidden] { display: none; }
    .settings-heading {
      font-size: 12px;
      font-weight: 600;
      color: var(--cc-muted);
      margin: 10px 0 4px;
    }
    .setting-row, .stat {
      justify-content: space-between;
      gap: 8px;
      padding: 7px 0;
      border-bottom: 1px solid var(--cc-border);
      font-size: 13px;
    }
    .setting-row .lbl, .stat-lbl {
      color: var(--cc-muted);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .stat-lbl ha-icon, .diag-btn ha-icon { --mdc-icon-size: 16px; }
    .stat-val { font-variant-numeric: tabular-nums; font-weight: 500; }
    .mode-select {
      flex: 1;
      border: none;
      border-bottom: 1px solid var(--cc-border);
      background: transparent;
      color: var(--cc-text);
      font: inherit;
      font-size: 13px;
      padding: 3px 0;
      max-width: 60%;
    }
    .mode-select:disabled { opacity: 0.5; }
    .current-slider { flex: 1; max-width: 160px; accent-color: var(--cc-primary); }
    .current-slider:disabled { opacity: 0.5; }
    .current-value { font-variant-numeric: tabular-nums; font-weight: 500; min-width: 40px; text-align: right; }

    .diag-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      width: 100%;
      margin-top: 10px;
      border: none;
      background: var(--cc-chip);
      color: var(--cc-primary);
      font: inherit;
      font-size: 12px;
      padding: 8px;
      border-radius: 8px;
      cursor: pointer;
    }

    .confirm-bar, .hint, .alert {
      font-size: 13px;
      padding: 8px 10px;
      border-radius: 8px;
      margin: 8px 0;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .confirm-bar { background: color-mix(in srgb, var(--cc-warn) 12%, transparent); }
    .hint.warn { color: var(--cc-warn); background: color-mix(in srgb, var(--cc-warn) 12%, transparent); }
    .alert.bad { color: var(--cc-bad); background: color-mix(in srgb, var(--cc-bad) 12%, transparent); }
    .alert.info { color: var(--cc-primary); background: color-mix(in srgb, var(--cc-primary) 12%, transparent); }
    .mini-btn {
      border: 1px solid var(--cc-border);
      border-radius: 6px;
      background: var(--cc-primary);
      color: #fff;
      padding: 3px 10px;
      font: inherit;
      cursor: pointer;
    }
    .mini-btn.ghost { background: transparent; color: var(--cc-text); }
    .empty { padding: 20px; text-align: center; color: var(--cc-muted); }
  `;
}

if (!customElements.get("car-charger-card")) {
  customElements.define("car-charger-card", CarChargerCard);
}
