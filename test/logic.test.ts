import assert from "node:assert/strict";
import test from "node:test";
import {
  clampCurrent,
  formatNumber,
  formatWithUnit,
  gaugePercent,
  isAvailable,
  modeOptions,
  normalizeConfig,
  statusInfo,
} from "../src/logic.ts";

test("normalizeConfig подставляет реальные entity_id и безопасный диапазон 6–16 A", () => {
  const cfg = normalizeConfig({ type: "custom:car-charger-card" });
  assert.equal(cfg.entities.switch, "switch.3_5kw_ev_charger_switch");
  assert.equal(cfg.entities.current, "number.garazh_car_charger_charging_current");
  assert.equal(cfg.entities.status, "sensor.garazh_car_charger_status");
  assert.deepEqual([cfg.limits.current_min, cfg.limits.current_max, cfg.limits.current_step], [6, 16, 1]);
  assert.equal(cfg.energy_decimals, 2);
  assert.equal(cfg.temperature_decimals, 1);
  assert.equal(cfg.expanded, false);
  assert.equal(cfg.max_power, 3.5);
});

test("gaugePercent заполняет полукруг по мощности и обрезает по пределам", () => {
  assert.equal(gaugePercent("0.0", "kW", 3.5), 0);
  assert.equal(gaugePercent("1.75", "kW", 3.5), 50);
  assert.equal(gaugePercent("2300", "W", 3.5), 65.7);
  assert.equal(gaugePercent("10", "kW", 3.5), 100);
  assert.equal(gaugePercent("unavailable", "kW", 3.5), 0);
  assert.equal(gaugePercent("1", "kW", 0), 0);
});

test("clampCurrent защищает от сырого диапазона Tuya 1–255 A", () => {
  const limits = normalizeConfig({}).limits;
  assert.equal(clampCurrent(255, limits), 16);
  assert.equal(clampCurrent(1, limits), 6);
  assert.equal(clampCurrent(10, limits), 10);
  assert.equal(clampCurrent(10.4, limits), 10);
  assert.equal(clampCurrent("abc", limits), null);
  assert.equal(clampCurrent(undefined, limits), null);
  assert.equal(clampCurrent(8.9, { current_min: 6, current_max: 16, current_step: 2 }), 8);
  assert.equal(clampCurrent(9, { current_min: 6, current_max: 16, current_step: 2 }), 10);
});

test("форматирование ru-RU совпадает со скриншотами Tuya", () => {
  assert.equal(formatNumber(1424.44, 2), "1\u00a0424,44");
  assert.equal(formatWithUnit("0.0", "kW", 2), "0,00 kW");
  assert.equal(formatWithUnit("13.66", "kWh", 2), "13,66 kWh");
  assert.equal(formatWithUnit("3.0", "°C", 1), "3,0 °C");
  assert.equal(formatWithUnit("unavailable", "kWh", 2), "—");
  assert.equal(formatWithUnit(undefined, "kW", 2), "—");
});

test("статусы получают русские подписи и tone", () => {
  const { labels } = normalizeConfig({});
  assert.deepEqual(statusInfo("charger_wait", labels.statuses), { label: "Ожидание", tone: "info" });
  assert.deepEqual(statusInfo("charger_end", labels.statuses), { label: "Завершено", tone: "good" });
  assert.equal(statusInfo("charger_fault", labels.statuses).tone, "bad");
  assert.equal(statusInfo("charger_charging", labels.statuses).label, "Зарядка");
  assert.equal(statusInfo("unknown_code", labels.statuses).label, "unknown_code");
  assert.equal(statusInfo("unavailable", labels.statuses).label, "—");

  const custom = normalizeConfig({ labels: { statuses: { charger_wait: "Жду авто" } } }).labels.statuses;
  assert.equal(statusInfo("charger_wait", custom).label, "Жду авто");
});

test("режимы берутся из options и фильтруются по allowed_modes", () => {
  const opts = modeOptions(
    ["charge_now", "charge_pct", "charge_energy", "charge_schedule"],
    { current_min: 6, current_max: 16, current_step: 1, allowed_modes: ["charge_now", "charge_schedule"] },
    {},
  );
  assert.deepEqual(opts, [
    { value: "charge_now", label: "Зарядить сейчас" },
    { value: "charge_schedule", label: "По расписанию" },
  ]);
  assert.equal(modeOptions(undefined, normalizeConfig({}).limits, {})[0].label, "Зарядить сейчас");
});

test("isAvailable отсекает unavailable/unknown", () => {
  assert.equal(isAvailable(undefined), false);
  assert.equal(isAvailable({ entity_id: "x", state: "unavailable" }), false);
  assert.equal(isAvailable({ entity_id: "x", state: "unknown" }), false);
  assert.equal(isAvailable({ entity_id: "x", state: "off" }), true);
});
