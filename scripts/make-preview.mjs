import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const bundle = fs.readFileSync(path.join(root, "dist/car-charger-card.js"), "utf8").replace(/<\/script/gi, "<\\/script");
const mockStates = JSON.parse(fs.readFileSync(path.join(root, "test/fixtures/states.json"), "utf8"));

const html = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Car Charger Card — предпросмотр</title>
<style>
  :root {
    --ha-card-background: #fff;
    --card-background-color: #fff;
    --primary-text-color: #1f2937;
    --secondary-text-color: #6b7280;
    --divider-color: rgba(0,0,0,.12);
    --primary-color: #1976d2;
    --state-icon-active-color: #2e7d32;
    --warning-color: #ef6c00;
    --error-color: #c62828;
    color-scheme: light;
  }
  :root.dark {
    --ha-card-background: #1c1f24;
    --card-background-color: #1c1f24;
    --primary-text-color: #e9edf2;
    --secondary-text-color: #9aa5b1;
    --divider-color: rgba(255,255,255,.14);
    --primary-color: #58a6ff;
    --state-icon-active-color: #4caf50;
    color-scheme: dark;
  }
  body { margin: 0; padding: 20px; background: #eef2f7; font: 15px/1.4 system-ui, -apple-system, sans-serif; color: var(--primary-text-color); }
  :root.dark body { background: #111418; }
  .wrap { max-width: 940px; margin: 0 auto; }
  .toolbar { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
  button { border: 1px solid var(--divider-color); background: var(--ha-card-background); color: var(--primary-text-color); border-radius: 8px; padding: 6px 12px; cursor: pointer; font: inherit; }
  ha-icon { display: inline-flex; align-items: center; justify-content: center; font-style: normal; font-size: 20px; line-height: 1; }
  .note { margin-top: 12px; font-size: 12px; color: var(--secondary-text-color); }
</style>
</head>
<body>
<div class="wrap">
  <div class="toolbar">
    <button id="theme">Тёмная тема</button>
    <button id="expand">Раскрыть настройки</button>
    <button id="width">Узкий экран</button>
  </div>
  <car-charger-card id="card"></car-charger-card>
  <div class="note">Предпросмотр на реальных состояниях HA (снято 2026-12-27). Кнопки управления в этом предпросмотре меняют локальное состояние, не отправляя команды на устройство.</div>
</div>
<script>
  const glyphs = { "mdi:power": "⏻", "mdi:format-list-bulleted": "☰", "mdi:current-ac": "∿", "mdi:lightning-bolt": "⚡", "mdi:flash": "⚡", "mdi:eye": "◉", "mdi:thermometer": "🌡", "mdi:download": "⬇" };
  if (!customElements.get("ha-icon")) {
    customElements.define("ha-icon", class extends HTMLElement {
      connectedCallback() { this.textContent = glyphs[this.getAttribute("icon")] || "•"; }
      attributeChangedCallback() { this.textContent = glyphs[this.getAttribute("icon")] || "•"; }
      static get observedAttributes() { return ["icon"]; }
    });
  }
</script>
<script type="module">
${bundle}

const states = ${JSON.stringify(mockStates, null, 2)};
const card = document.getElementById("card");
card.setConfig({ type: "custom:car-charger-card" });
const hass = {
  states,
  async callService(domain, service, data) {
    const id = data?.entity_id;
    if (!id || !states[id]) throw new Error("entity unavailable");
    if (domain === "switch") {
      states[id].state = service === "turn_on" ? "on" : "off";
      const cur = Number(states["number.garazh_car_charger_charging_current"].state);
      states["sensor.garazh_car_charger_total_power"].state = service === "turn_on" ? (cur * 0.23).toFixed(2) : "0.0";
      states["sensor.garazh_car_charger_status"].state = service === "turn_on" ? "charger_charging" : "charger_end";
    }
    if (domain === "select" && service === "select_option") states[id].state = data.option;
    if (domain === "number" && service === "set_value") {
      states[id].state = String(data.value);
      if (states["switch.3_5kw_ev_charger_switch"].state === "on") {
        states["sensor.garazh_car_charger_total_power"].state = (data.value * 0.23).toFixed(2);
      }
    }
    card.hass = { ...hass, states: { ...states } };
  },
};
card.hass = hass;

let expanded = false, dark = false, narrow = false;
document.getElementById("theme").onclick = (e) => { dark = !dark; document.documentElement.classList.toggle("dark", dark); e.target.textContent = dark ? "Светлая тема" : "Тёмная тема"; };
document.getElementById("expand").onclick = (e) => { expanded = !expanded; card._expanded = expanded; e.target.textContent = expanded ? "Свернуть настройки" : "Раскрыть настройки"; };
document.getElementById("width").onclick = (e) => { narrow = !narrow; document.querySelector(".wrap").style.maxWidth = narrow ? "380px" : "940px"; e.target.textContent = narrow ? "Широкий экран" : "Узкий экран"; };
</script>
</body>
</html>
`;

const out = path.join(root, "examples/preview.html");
fs.writeFileSync(out, html);
console.log("written", out, `${(html.length / 1024).toFixed(1)} KB`);
