import { LitElement, html, css, nothing } from "lit";
import {
  clampCurrent,
  formatWithUnit,
  isAvailable,
  modeOptions,
  normalizeConfig,
  statusInfo,
  unitOf,
  type CarChargerCardConfig,
  type HassState,
  type Tone,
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
    _draftCurrent: { state: true },
    _confirmPower: { state: true },
    _error: { state: true },
    _notice: { state: true },
  };

  declare hass?: HomeAssistant;
  declare config?: CarChargerCardConfig;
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
    this.config = normalizeConfig(config);
  }

  getCardSize(): number {
    return this.config?.compact ? 3 : 7;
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
      <div class="metric-row">
        <ha-icon class="row-icon" .icon=${icon}></ha-icon>
        <span class="row-label">${label}</span>
        <span class="row-value">${formatWithUnit(value, unit, decimals)}</span>
      </div>
    `;
  }

  private _renderControls(cfg: CarChargerCardConfig) {
    const switchState = this._state(cfg.entities.switch);
    const isOn = switchState?.state === "on";
    const switchReady = isAvailable(switchState);
    const modeState = this._state(cfg.entities.mode);
    const options = modeOptions(modeState?.attributes?.options, cfg.limits, cfg.labels.modes);
    const currentState = this._state(cfg.entities.current);
    const limits = cfg.limits;
    const currentValue =
      this._draftCurrent ?? clampCurrent(currentState?.state, limits) ?? limits.current_min;
    const currentAvailable = isAvailable(currentState);
    const outOfRange = currentAvailable && clampCurrent(currentState?.state, limits) === null;

    return html`
      <section class="panel">
        <h2 class="panel-title">${cfg.labels.section_control}</h2>

        <div class="control-row">
          <ha-icon class="row-icon" icon="mdi:power"></ha-icon>
          <span class="row-label">${cfg.labels.switch}</span>
          <button
            class="switch-btn ${isOn ? "is-on" : ""}"
            role="switch"
            aria-checked=${String(isOn)}
            aria-label=${cfg.labels.switch}
            ?disabled=${!switchReady}
            @click=${this._onTogglePower}
          >
            <span class="switch-knob"></span>
          </button>
        </div>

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
              <div class="control-row mode-row">
                <ha-icon class="row-icon" icon="mdi:format-list-bulleted"></ha-icon>
                <div class="select-wrap">
                  <label class="field-label" for="charger-mode">${cfg.labels.mode}</label>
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
              </div>
            `
          : nothing}

        <div class="control-row current-row">
          <ha-icon class="row-icon" icon="mdi:current-ac"></ha-icon>
          <label class="row-label" for="charger-current">${cfg.labels.current}</label>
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
      </section>
    `;
  }

  render() {
    const cfg = this.config;
    if (!cfg) return html`<ha-card><div class="empty">Конфигурация не задана</div></ha-card>`;

    const statusState = this._state(cfg.entities.status);
    const status = statusInfo(isAvailable(statusState) ? statusState?.state : undefined, cfg.labels.statuses);
    const tempState = this._state(cfg.entities.temperature);
    const temp = formatWithUnit(tempState?.state, unitOf(tempState) ?? "°C", cfg.temperature_decimals);
    const totalEnergy = this._state(cfg.entities.total_energy);
    const sessionEnergy = this._state(cfg.entities.session_energy);
    const power = this._state(cfg.entities.power);
    const current = this._state(cfg.entities.current);
    const switchState = this._state(cfg.entities.switch);
    const isOn = switchState?.state === "on";

    const header = html`
      <div class="header">
        <div class="title-block">
          <div class="title">${cfg.title}</div>
          ${cfg.area ? html`<div class="subtitle">${cfg.area}</div>` : nothing}
        </div>
        <div class="header-right">
          <span class="badge tone-${status.tone}">${status.label}</span>
          ${isAvailable(tempState) && cfg.compact ? html`<span class="temp-chip">${temp}</span>` : nothing}
        </div>
      </div>
    `;

    return html`
      <ha-card>
        ${header}
        ${this._error ? html`<div class="alert bad" role="alert">${this._error}</div>` : nothing}
        ${this._notice ? html`<div class="alert info" role="status">${this._notice}</div>` : nothing}

        ${cfg.compact
          ? html`
              <div class="compact-body">
                <div class="compact-stats">
                  <span class="compact-stat">${formatWithUnit(power?.state, unitOf(power), cfg.power_decimals)}</span>
                  <span class="compact-sep">·</span>
                  <span class="compact-stat">${formatWithUnit(current?.state, "A", 0)}</span>
                  <span class="compact-sep">·</span>
                  <span class="compact-stat">${formatWithUnit(sessionEnergy?.state, unitOf(sessionEnergy), cfg.energy_decimals)}</span>
                </div>
                ${this._renderControls(cfg)}
              </div>
            `
          : html`
              <div class="layout">
                <section class="panel">
                  <h2 class="panel-title">${cfg.labels.section_info}</h2>
                  <div class="device-name">${cfg.device_label}</div>
                  <div class="device-integration">${cfg.integration}</div>
                  <div class="device-footer">
                    ${cfg.area ? html`<span class="area-chip">${cfg.area}</span>` : nothing}
                    ${cfg.show_diagnostics_button && cfg.device_id
                      ? html`
                          <button class="link-btn" @click=${this._downloadDiagnostics}>
                            <ha-icon icon="mdi:download"></ha-icon>
                            <span>${cfg.labels.diagnostics}</span>
                          </button>
                        `
                      : nothing}
                  </div>
                </section>

                ${this._renderControls(cfg)}

                <section class="panel">
                  <h2 class="panel-title">${cfg.labels.section_sensors}</h2>
                  ${this._metricRow("mdi:lightning-bolt", cfg.labels.total_energy, totalEnergy?.state, unitOf(totalEnergy), cfg.energy_decimals)}
                  ${this._metricRow("mdi:flash", cfg.labels.power, power?.state, unitOf(power), cfg.power_decimals)}
                  ${this._metricRow("mdi:eye", cfg.labels.status, status.label)}
                  ${this._metricRow("mdi:lightning-bolt", cfg.labels.session_energy, sessionEnergy?.state, unitOf(sessionEnergy), cfg.energy_decimals)}
                </section>

                <section class="panel">
                  <h2 class="panel-title">${cfg.labels.section_diagnostics}</h2>
                  ${this._metricRow("mdi:thermometer", cfg.labels.temperature, tempState?.state, unitOf(tempState) ?? "°C", cfg.temperature_decimals)}
                  <div class="state-line">
                    <span class="dot ${isOn ? "on" : ""}"></span>
                    <span>${isAvailable(switchState) ? (isOn ? "Питание включено" : "Питание выключено") : "Состояние недоступно"}</span>
                  </div>
                </section>
              </div>
            `}
      </ha-card>
    `;
  }

  static styles = css`
    :host {
      display: block;
      --cc-surface: var(--ha-card-background, var(--card-background-color, #fff));
      --cc-border: var(--divider-color, rgba(0, 0, 0, 0.12));
      --cc-text: var(--primary-text-color, #1f2937);
      --cc-muted: var(--secondary-text-color, #6b7280);
      --cc-good: var(--state-icon-active-color, #2e7d32);
      --cc-warn: var(--warning-color, #ef6c00);
      --cc-bad: var(--error-color, #c62828);
      --cc-info: var(--primary-color, #1976d2);
    }

    ha-card {
      container-type: inline-size;
      background: var(--cc-surface);
      color: var(--cc-text);
      padding: 16px;
      border-radius: var(--ha-card-border-radius, 12px);
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 14px;
    }

    .title {
      font-size: 22px;
      font-weight: 500;
      line-height: 1.2;
    }

    .subtitle {
      font-size: 13px;
      color: var(--cc-info);
      margin-top: 2px;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }

    .badge,
    .temp-chip {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      background: color-mix(in srgb, var(--cc-muted) 12%, transparent);
      color: var(--cc-muted);
      white-space: nowrap;
    }

    .tone-good { background: color-mix(in srgb, var(--cc-good) 16%, transparent); color: var(--cc-good); }
    .tone-warn { background: color-mix(in srgb, var(--cc-warn) 16%, transparent); color: var(--cc-warn); }
    .tone-bad { background: color-mix(in srgb, var(--cc-bad) 16%, transparent); color: var(--cc-bad); }
    .tone-info { background: color-mix(in srgb, var(--cc-info) 16%, transparent); color: var(--cc-info); }

    .layout {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      align-items: start;
    }

    .panel {
      border: 1px solid var(--cc-border);
      border-radius: 12px;
      padding: 14px 16px;
      min-width: 0;
    }

    .panel-title {
      margin: 0 0 12px;
      font-size: 18px;
      font-weight: 500;
    }

    .device-name { font-size: 15px; font-weight: 500; }
    .device-integration { font-size: 13px; color: var(--cc-muted); margin-top: 2px; }
    .device-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      margin-top: 14px;
      padding-top: 10px;
      border-top: 1px solid var(--cc-border);
    }

    .area-chip {
      background: color-mix(in srgb, #8d6e63 18%, transparent);
      color: var(--cc-text);
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 13px;
    }

    .link-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: none;
      background: none;
      padding: 4px 0;
      color: var(--cc-info);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      text-align: left;
    }
    .link-btn ha-icon { --mdc-icon-size: 18px; }

    .control-row,
    .metric-row {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
    }
    .control-row + .control-row,
    .metric-row + .metric-row {
      border-top: 1px solid var(--cc-border);
      margin-top: 2px;
      padding-top: 6px;
    }

    .row-icon {
      --mdc-icon-size: 22px;
      color: var(--cc-muted);
      flex: 0 0 26px;
    }
    .row-label {
      flex: 1 1 auto;
      min-width: 0;
      font-size: 15px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .row-value {
      font-size: 15px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .switch-btn {
      flex: 0 0 auto;
      width: 48px;
      height: 26px;
      border-radius: 999px;
      border: 1px solid var(--cc-border);
      background: color-mix(in srgb, var(--cc-muted) 28%, transparent);
      padding: 2px;
      cursor: pointer;
      transition: background 150ms ease;
    }
    .switch-btn.is-on { background: var(--cc-info); border-color: var(--cc-info); }
    .switch-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .switch-knob {
      display: block;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      transform: translateX(0);
      transition: transform 150ms ease;
    }
    .switch-btn.is-on .switch-knob { transform: translateX(22px); }

    .select-wrap {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      padding: 4px 0;
    }
    .field-label {
      font-size: 12px;
      color: var(--cc-muted);
    }
    .mode-select {
      width: 100%;
      background: color-mix(in srgb, var(--cc-muted) 10%, transparent);
      color: var(--cc-text);
      border: none;
      border-bottom: 1px solid var(--cc-muted);
      border-radius: 6px 6px 0 0;
      padding: 6px 8px;
      font: inherit;
      font-size: 15px;
    }
    .mode-select:disabled { opacity: 0.5; }

    .current-row { gap: 10px; }
    .current-slider {
      flex: 1 1 90px;
      min-width: 60px;
      accent-color: var(--cc-info);
      cursor: pointer;
    }
    .current-slider:disabled { opacity: 0.5; cursor: not-allowed; }
    .current-value {
      flex: 0 0 auto;
      font-size: 15px;
      font-variant-numeric: tabular-nums;
      min-width: 44px;
      text-align: right;
    }

    .confirm-bar,
    .hint,
    .alert {
      font-size: 13px;
      padding: 8px 10px;
      border-radius: 8px;
      margin-top: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .confirm-bar { background: color-mix(in srgb, var(--cc-warn) 12%, transparent); }
    .hint.warn { color: var(--cc-warn); background: color-mix(in srgb, var(--cc-warn) 12%, transparent); }
    .alert.bad { color: var(--cc-bad); background: color-mix(in srgb, var(--cc-bad) 12%, transparent); }
    .alert.info { color: var(--cc-info); background: color-mix(in srgb, var(--cc-info) 12%, transparent); }

    .mini-btn {
      border: 1px solid var(--cc-border);
      border-radius: 6px;
      background: var(--cc-info);
      color: #fff;
      padding: 3px 10px;
      font: inherit;
      cursor: pointer;
    }
    .mini-btn.ghost { background: transparent; color: var(--cc-text); }

    .state-line {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid var(--cc-border);
      font-size: 13px;
      color: var(--cc-muted);
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--cc-muted);
    }
    .dot.on { background: var(--cc-good); }

    .compact-body { display: flex; flex-direction: column; gap: 10px; }
    .compact-stats {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--cc-muted);
      font-variant-numeric: tabular-nums;
    }
    .compact-stat { color: var(--cc-text); font-weight: 500; }
    .compact-sep { opacity: 0.5; }
    .empty { padding: 20px; text-align: center; color: var(--cc-muted); }

    @container (max-width: 620px) {
      .layout { grid-template-columns: 1fr; }
      .title { font-size: 19px; }
      .panel { padding: 12px; }
      .panel-title { font-size: 16px; }
    }
  `;
}

if (!customElements.get("car-charger-card")) {
  customElements.define("car-charger-card", CarChargerCard);
}
