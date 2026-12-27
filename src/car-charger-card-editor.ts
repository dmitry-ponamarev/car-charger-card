import { LitElement, html, css, nothing } from "lit";
import { normalizeConfig, type CarChargerCardConfig, type EntityMap } from "./logic.js";

type Hass = Record<string, unknown>;

const ENTITY_FIELDS: Array<{ key: keyof EntityMap; label: string; domain: string }> = [
  { key: "switch", label: "Выключатель", domain: "switch" },
  { key: "mode", label: "Режим зарядки", domain: "select" },
  { key: "current", label: "Ток зарядки", domain: "number" },
  { key: "status", label: "Статус", domain: "sensor" },
  { key: "total_energy", label: "Всего энергия", domain: "sensor" },
  { key: "session_energy", label: "Энергия сеанса", domain: "sensor" },
  { key: "power", label: "Общая мощность", domain: "sensor" },
  { key: "temperature", label: "Температура", domain: "sensor" },
];

export class CarChargerCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    _draft: { state: true },
  };

  declare hass?: Hass;
  declare config?: Partial<CarChargerCardConfig>;
  declare _draft?: CarChargerCardConfig;

  setConfig(config: Partial<CarChargerCardConfig>): void {
    this._draft = normalizeConfig(config as never);
  }

  private _emit(): void {
    if (!this._draft) return;
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: { ...this._draft } },
      bubbles: true,
      composed: true,
    }));
  }

  private _setField<K extends keyof CarChargerCardConfig>(key: K, value: CarChargerCardConfig[K]): void {
    if (!this._draft) return;
    this._draft = { ...this._draft, [key]: value } as CarChargerCardConfig;
    this._emit();
  }

  private _setEntity(key: keyof EntityMap, value: string): void {
    if (!this._draft) return;
    const entities = { ...this._draft.entities };
    if (value) entities[key] = value;
    else delete (entities as Partial<EntityMap>)[key];
    this._setField("entities", entities);
  }

  private _setLimit(key: "current_min" | "current_max" | "current_step", value: string): void {
    if (!this._draft) return;
    const n = Number(value);
    if (!Number.isFinite(n)) return;
    this._setField("limits", { ...this._draft.limits, [key]: n });
  }

  render() {
    const cfg = this._draft;
    if (!cfg) return nothing;

    return html`
      <div class="editor">
        <div class="group">
          <div class="group-title">Основное</div>
          <label class="field">
            <span>Заголовок</span>
            <input type="text" .value=${cfg.title} @input=${(e: Event) => this._setField("title", (e.target as HTMLInputElement).value)} />
          </label>
          <label class="field">
            <span>Зона / локация</span>
            <input type="text" .value=${cfg.area ?? ""} @input=${(e: Event) => this._setField("area", (e.target as HTMLInputElement).value)} />
          </label>
          <label class="field">
            <span>Device ID (для диагностики)</span>
            <input type="text" .value=${cfg.device_id ?? ""} @input=${(e: Event) => this._setField("device_id", (e.target as HTMLInputElement).value)} />
          </label>
        </div>

        <div class="group">
          <div class="group-title">Сущности</div>
          ${ENTITY_FIELDS.map(({ key, label, domain }) => html`
            <div class="entity-field">
              <span>${label}</span>
              <ha-entity-picker
                .hass=${this.hass}
                .value=${cfg.entities[key] ?? ""}
                .includeDomains=${[domain]}
                allow-custom-entity
                @value-changed=${(e: CustomEvent) => this._setEntity(key, String(e.detail?.value ?? ""))}
              ></ha-entity-picker>
            </div>
          `)}
        </div>

        <div class="group">
          <div class="group-title">Ограничение тока (реально 6–16 A)</div>
          <div class="limits">
            <label class="field">
              <span>Мин., A</span>
              <input type="number" .value=${String(cfg.limits.current_min)} @change=${(e: Event) => this._setLimit("current_min", (e.target as HTMLInputElement).value)} />
            </label>
            <label class="field">
              <span>Макс., A</span>
              <input type="number" .value=${String(cfg.limits.current_max)} @change=${(e: Event) => this._setLimit("current_max", (e.target as HTMLInputElement).value)} />
            </label>
            <label class="field">
              <span>Шаг, A</span>
              <input type="number" .value=${String(cfg.limits.current_step)} @change=${(e: Event) => this._setLimit("current_step", (e.target as HTMLInputElement).value)} />
            </label>
          </div>
        </div>

        <div class="group">
          <div class="group-title">Отображение</div>
          <label class="field">
            <span>Макс. мощность для шкалы, кВт</span>
            <input type="number" step="0.1" min="0.1" .value=${String(cfg.max_power)} @change=${(e: Event) => this._setField("max_power", Number((e.target as HTMLInputElement).value) || 3.5)} />
          </label>
          <label class="check"><input type="checkbox" .checked=${cfg.expanded} @change=${(e: Event) => this._setField("expanded", (e.target as HTMLInputElement).checked)} /> Раскрывать настройки по умолчанию</label>
          <label class="check"><input type="checkbox" .checked=${cfg.confirm_power_toggle} @change=${(e: Event) => this._setField("confirm_power_toggle", (e.target as HTMLInputElement).checked)} /> Подтверждать включение/выключение</label>
          <label class="check"><input type="checkbox" .checked=${cfg.show_diagnostics_button} @change=${(e: Event) => this._setField("show_diagnostics_button", (e.target as HTMLInputElement).checked)} /> Показывать кнопку диагностики</label>
        </div>
      </div>
    `;
  }

  static styles = css`
    .editor { display: flex; flex-direction: column; gap: 16px; padding: 4px 0; }
    .group { display: flex; flex-direction: column; gap: 10px; }
    .group-title { font-weight: 600; color: var(--primary-text-color); }
    .field, .entity-field { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--secondary-text-color); }
    .field input, .limits input {
      background: var(--form-background-color, transparent);
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 6px 8px;
      font: inherit;
    }
    .limits { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .check { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--primary-text-color); }
  `;
}

if (!customElements.get("car-charger-card-editor")) {
  customElements.define("car-charger-card-editor", CarChargerCardEditor);
}
