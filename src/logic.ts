export type Tone = "neutral" | "good" | "warn" | "bad" | "info";

export interface StatusInfo {
  label: string;
  tone: Tone;
}

export interface ModeOption {
  value: string;
  label: string;
}

export interface HassState {
  entity_id: string;
  state: string;
  attributes?: Record<string, unknown>;
}

export interface EntityMap {
  switch: string;
  mode: string;
  current: string;
  status: string;
  total_energy: string;
  session_energy: string;
  power: string;
  temperature: string;
}

export interface Limits {
  current_min: number;
  current_max: number;
  current_step: number;
  allowed_modes?: string[];
}

export interface Labels {
  section_info: string;
  section_control: string;
  section_sensors: string;
  section_diagnostics: string;
  switch: string;
  mode: string;
  current: string;
  status: string;
  total_energy: string;
  session_energy: string;
  power: string;
  temperature: string;
  diagnostics: string;
  modes: Record<string, string>;
  statuses: Record<string, string | StatusInfo>;
}

export interface CarChargerCardConfig {
  type: string;
  title: string;
  area?: string;
  device_id?: string;
  device_label: string;
  integration: string;
  entities: EntityMap;
  limits: Limits;
  labels: Labels;
  expanded: boolean;
  max_power: number;
  confirm_power_toggle: boolean;
  show_diagnostics_button: boolean;
  energy_decimals: number;
  power_decimals: number;
  temperature_decimals: number;
}

export type UserConfig = Partial<Omit<CarChargerCardConfig, "entities" | "limits" | "labels">> & {
  entities?: Partial<EntityMap>;
  limits?: Partial<Limits>;
  labels?: Partial<Omit<Labels, "modes" | "statuses">> & {
    modes?: Record<string, string>;
    statuses?: Record<string, string | StatusInfo>;
  };
};

/** Реальные entity_id из HA 2026.12.3 (Tuya 3.5KW EV Charger, Гараж). */
export const DEFAULT_ENTITIES: EntityMap = {
  switch: "switch.3_5kw_ev_charger_switch",
  mode: "select.garazh_car_charger_charging_mode",
  current: "number.garazh_car_charger_charging_current",
  status: "sensor.garazh_car_charger_status",
  total_energy: "sensor.garazh_car_charger_total_energy",
  session_energy: "sensor.garazh_car_charger_session_energy",
  power: "sensor.garazh_car_charger_total_power",
  temperature: "sensor.garazh_car_charger_temperature",
};

/** Tuya отдаёт number с min=1, max=255; физический предел 3.5 kW зарядки — 6..16 A. */
export const DEFAULT_LIMITS: Limits = {
  current_min: 6,
  current_max: 16,
  current_step: 1,
};

export const DEFAULT_MODES: Record<string, string> = {
  charge_now: "Зарядить сейчас",
  charge_pct: "Зарядить до %",
  charge_energy: "Зарядить до kWh",
  charge_schedule: "По расписанию",
};

export const DEFAULT_STATUSES: Record<string, StatusInfo> = {
  charger_free: { label: "Не подключён", tone: "neutral" },
  charger_insert: { label: "Подключён", tone: "info" },
  charger_free_fault: { label: "Ошибка подключения", tone: "bad" },
  charger_wait: { label: "Ожидание", tone: "info" },
  charger_charging: { label: "Зарядка", tone: "good" },
  charger_pause: { label: "Пауза", tone: "warn" },
  charger_end: { label: "Завершено", tone: "good" },
  charger_fault: { label: "Ошибка", tone: "bad" },
};

export const DEFAULT_LABELS: Labels = {
  section_info: "Информация об устройстве",
  section_control: "Управление",
  section_sensors: "Сенсоры",
  section_diagnostics: "Диагностика",
  switch: "Выключатель",
  mode: "Режим зарядки",
  current: "Ток зарядки",
  status: "Статус",
  total_energy: "Всего энергия",
  session_energy: "Энергия сеанса",
  power: "Общая мощность",
  temperature: "Температура",
  diagnostics: "Скачать диагностические данные",
  modes: DEFAULT_MODES,
  statuses: DEFAULT_STATUSES,
};

export function normalizeConfig(raw: UserConfig = {}): CarChargerCardConfig {
  const rawLimits = raw.limits ?? {};
  const min = finiteOr(rawLimits.current_min, DEFAULT_LIMITS.current_min);
  const max = Math.max(min + 1, finiteOr(rawLimits.current_max, DEFAULT_LIMITS.current_max));
  const step = Math.max(0.1, finiteOr(rawLimits.current_step, DEFAULT_LIMITS.current_step));
  const rawLabels = raw.labels ?? {};
  const statuses: Record<string, string | StatusInfo> = {
    ...DEFAULT_STATUSES,
    ...(rawLabels.statuses ?? {}),
  };
  return {
    type: raw.type ?? "custom:car-charger-card",
    title: raw.title ?? "Car Charger",
    area: raw.area ?? "Гараж",
    device_id: raw.device_id ?? "a43bf5c12f9f7ca53d3cf8ce4f874884",
    device_label: raw.device_label ?? "3.5KW EV Charger (t9e1rwpqlttrk39u)",
    integration: raw.integration ?? "Tuya",
    entities: { ...DEFAULT_ENTITIES, ...(raw.entities ?? {}) },
    limits: {
      current_min: min,
      current_max: max,
      current_step: step,
      allowed_modes: rawLimits.allowed_modes?.length ? [...rawLimits.allowed_modes] : undefined,
    },
    labels: {
      ...DEFAULT_LABELS,
      ...stripCustomKeys(rawLabels),
      modes: { ...DEFAULT_MODES, ...(rawLabels.modes ?? {}) },
      statuses,
    },
    expanded: raw.expanded ?? false,
    max_power: Math.max(0.1, finiteOr(raw.max_power, 3.5)),
    confirm_power_toggle: raw.confirm_power_toggle ?? false,
    show_diagnostics_button: raw.show_diagnostics_button ?? true,
    energy_decimals: clampDecimals(raw.energy_decimals, 2),
    power_decimals: clampDecimals(raw.power_decimals, 2),
    temperature_decimals: clampDecimals(raw.temperature_decimals, 1),
  };
}

function stripCustomKeys(labels: UserConfig["labels"]): Omit<Labels, "modes" | "statuses"> {
  const { modes: _m, statuses: _s, ...rest } = labels ?? {};
  return rest as Omit<Labels, "modes" | "statuses">;
}

function finiteOr(value: unknown, fallback: number): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function clampDecimals(value: unknown, fallback: number): number {
  const n = Math.trunc(finiteOr(value, fallback));
  return Math.min(4, Math.max(0, n));
}

export function isAvailable(state?: HassState): boolean {
  return Boolean(state && state.state && state.state !== "unavailable" && state.state !== "unknown");
}

export function parseNumeric(value: unknown): number | null {
  const n = typeof value === "number" ? value : Number(value);
  return value === null || value === undefined || value === "" || !Number.isFinite(n) ? null : n;
}

/** Приводит значение к безопасному диапазону и шагу устройства. */
export function clampCurrent(value: unknown, limits: Limits): number | null {
  const n = parseNumeric(value);
  if (n === null) return null;
  const bounded = Math.min(limits.current_max, Math.max(limits.current_min, n));
  const steps = Math.round((bounded - limits.current_min) / limits.current_step);
  const snapped = limits.current_min + steps * limits.current_step;
  return Math.round(Math.min(limits.current_max, Math.max(limits.current_min, snapped)) * 100) / 100;
}

export function formatNumber(value: unknown, decimals: number): string {
  const n = parseNumeric(value);
  if (n === null) return "—";
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);
}

export function formatWithUnit(value: unknown, unit: string | undefined, decimals: number): string {
  const formatted = formatNumber(value, decimals);
  if (formatted === "—") return formatted;
  return unit ? `${formatted} ${unit}` : formatted;
}

export function statusInfo(code: string | undefined, overrides: Labels["statuses"]): StatusInfo {
  if (!code || !isAvailable({ entity_id: "", state: code })) return { label: "—", tone: "neutral" };
  const custom = overrides[code];
  if (typeof custom === "string") return { label: custom, tone: "neutral" };
  if (custom && typeof custom === "object") return custom;
  const preset = DEFAULT_STATUSES[code];
  return preset ?? { label: code, tone: "neutral" };
}

export function modeOptions(
  available: unknown,
  limits: Limits,
  overrides: Record<string, string>,
): ModeOption[] {
  const list = Array.isArray(available) ? available.filter((v): v is string => typeof v === "string") : [];
  const source = list.length ? list : Object.keys(DEFAULT_MODES);
  const allowed = limits.allowed_modes;
  return source
    .filter((value) => !allowed || allowed.includes(value))
    .map((value) => ({ value, label: overrides[value] ?? DEFAULT_MODES[value] ?? value }));
}

export function unitOf(state?: HassState): string | undefined {
  const unit = state?.attributes?.unit_of_measurement;
  return typeof unit === "string" ? unit : undefined;
}

/** Заполнение полукруговой шкалы мощности в процентах от макс. мощности зарядки (кВт). */
export function gaugePercent(value: unknown, unit: string | undefined, maxPower: number): number {
  const n = parseNumeric(value);
  if (n === null || !Number.isFinite(maxPower) || maxPower <= 0) return 0;
  const kw = unit === "W" ? n / 1000 : unit === "MW" ? n * 1000 : n;
  return Math.round(Math.min(100, Math.max(0, (kw / maxPower) * 100)) * 10) / 10;
}
