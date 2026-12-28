import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";

const root = path.resolve(import.meta.dirname, "..");
const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost/",
  pretendToBeVisual: true,
});

for (const key of [
  "window", "document", "Document", "HTMLElement", "customElements", "CustomEvent",
  "CSSStyleSheet", "ShadowRoot", "Node", "Element", "Event",
]) {
  globalThis[key] = dom.window[key];
}

await import(path.join(root, "dist/car-charger-card.js"));

const fixture = JSON.parse(fs.readFileSync(path.join(root, "test/fixtures/states.json"), "utf8"));
const states = Object.fromEntries(
  Object.entries(fixture).map(([id, s]) => [id, { ...s }]),
);

const calls = [];
const hass = {
  states,
  async callService(domain, service, data) {
    calls.push({ domain, service, data });
    if (data?.entity_id && states[data.entity_id]) {
      if (domain === "switch") states[data.entity_id].state = service === "turn_on" ? "on" : "off";
      if (domain === "select") states[data.entity_id].state = data.option;
      if (domain === "number") states[data.entity_id].state = String(data.value);
    }
    return true;
  },
};

const card = document.createElement("car-charger-card");
card.setConfig({ type: "custom:car-charger-card" });
card.hass = hass;
document.body.appendChild(card);
await card.updateComplete;

const collapsed = card.shadowRoot.textContent;
for (const expected of [
  "Car Charger", "Гараж", "Ожидание",
  "0,00 kW", "6 A", "13,66 kWh", "1\u00a0424,44 kWh", "Настройки ›",
]) {
  assert.ok(collapsed.includes(expected), `отсутствует в свёрнутом виде: ${expected}`);
}
assert.ok(!collapsed.includes("Зарядить сейчас"), "выбор режима не должен быть в свёрнутом виде");
assert.equal(card.shadowRoot.querySelector(".mode-chip"), null);
assert.equal(card.shadowRoot.querySelector(".settings").hidden, true, "настройки должны быть скрыты по умолчанию");
assert.equal(card.shadowRoot.querySelector(".gauge-fill").getAttribute("stroke-dashoffset"), "100");

// Питание доступно в свёрнутом виде
card.shadowRoot.querySelector(".pwr").click();
await new Promise((r) => setImmediate(r));
assert.equal(calls.at(-1).service, "turn_on");

// Раскрытие полных настроек
card.shadowRoot.querySelector(".expand-btn").click();
await card.updateComplete;
assert.equal(card.shadowRoot.querySelector(".settings").hidden, false);
const expanded = card.shadowRoot.textContent;
for (const expected of ["Режим зарядки", "Зарядить сейчас", "Ток зарядки", "3,0 °C", "Скачать диагностические данные"]) {
  assert.ok(expanded.includes(expected), `отсутствует в настройках: ${expected}`);
}

// Ключевая проверка безопасности: 255 A из сырого DP не должны уйти на устройство
const slider = card.shadowRoot.querySelector("#charger-current");
assert.ok(slider);
assert.equal(slider.min, "6");
assert.equal(slider.max, "16");
slider.value = "255";
slider.dispatchEvent(new dom.window.Event("change"));
await new Promise((r) => setImmediate(r));
assert.deepEqual(calls.at(-1), {
  domain: "number",
  service: "set_value",
  data: { entity_id: "number.garazh_car_charger_charging_current", value: 16 },
});

const mode = card.shadowRoot.querySelector("#charger-mode");
mode.value = "charge_schedule";
mode.dispatchEvent(new dom.window.Event("change"));
await new Promise((r) => setImmediate(r));
assert.equal(calls.at(-1).service, "select_option");
assert.equal(calls.at(-1).data.option, "charge_schedule");

// Редактор конфигурации
const editor = document.createElement("car-charger-card-editor");
editor.setConfig({ type: "custom:car-charger-card" });
editor.hass = hass;
document.body.appendChild(editor);
await editor.updateComplete;
assert.ok(editor.shadowRoot.querySelectorAll("ha-entity-picker").length >= 8);

console.log(JSON.stringify({
  status: "ok",
  layout: "mushroom-эскиз-4 (Энергия-центр)",
  collapsed_preview: collapsed.replace(/\s+/g, " ").trim().slice(0, 160),
  calls,
}, null, 2));
