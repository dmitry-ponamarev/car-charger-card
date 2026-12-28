# Car Charger Card

Карточка Lovelace для управления **Tuya 3.5KW EV Charger** (`Car Charger`, зона «Гараж») в Home Assistant в стиле **Mushroom** (эскиз 4 «Энергия-центр»).

- **Свёрнутый вид:** переключатель питания, бейдж статуса, полукруговая шкала текущей мощности и три ключевых значения — ток, энергия сеанса, всего энергия.
- **По кнопке «Настройки»:** выбор режима зарядки (в свёрнутом виде не отображается), безопасный ползунок тока, все сенсоры, температура и кнопка диагностики.

Работает только через штатные сущности HA, без обращений к Tuya API.

## Что найдено в Home Assistant (2026.12.3)

| Элемент | Entity ID | Текущее состояние / атрибуты |
| --- | --- | --- |
| Выключатель | `switch.3_5kw_ev_charger_switch` | `off` |
| Режим зарядки | `select.garazh_car_charger_charging_mode` | `charge_now`, options: `charge_now`, `charge_pct`, `charge_energy`, `charge_schedule` |
| Ток зарядки | `number.garazh_car_charger_charging_current` | `6.0 A`, **сырой диапазон `min=1`, `max=255`, `step=1`** |
| Статус | `sensor.garazh_car_charger_status` | `charger_wait`, 8 enum-значений |
| Всего энергия | `sensor.garazh_car_charger_total_energy` | `1424.44 kWh` |
| Энергия сеанса | `sensor.garazh_car_charger_session_energy` | `13.66 kWh` |
| Общая мощность | `sensor.garazh_car_charger_total_power` | `0.0 kW` |
| Температура | `sensor.garazh_car_charger_temperature` | `3.0 °C` (diagnostic) |

> **Важно:** интеграция Tuya отдаёт для тока диапазон 1–255 A, хотя устройство физически рассчитано на 6–16 A. Карточка по умолчанию ограничивает ползунок и команду `number.set_value` диапазоном **6–16 A** и не допускает значения вне него.

Устройство: `device_id = a43bf5c12f9f7ca53d3cf8ce4f874884`, `model_id = t9e1rwpqlttrk39u`, Tuya ID `bfb47981104053c5cdixca`, зона `garazh`.

## Установка

### Способ 1: напрямую (быстрее всего)

1. Скопируйте `dist/car-charger-card.js` в `/config/www/car-charger-card.js` на хосте Home Assistant.
2. Настройки → Дашборды → Ресурсы → Добавить ресурс:
   - URL: `/local/car-charger-card.js`
   - Тип: `JavaScript module`
3. Добавьте карточку на дашборд (в визуальном редакторе: «Добавить карточку» → `Custom: Car Charger`, либо YAML из `examples/lovelace.yaml`).

### Способ 2: HACS (репозиторий)

HACS → Интеграции/Frontend → «Пользовательские репозитории» → добавить этот каталог как репозиторий типа *Lovelace* → установить `Car Charger Card` → ресурс подключится автоматически.

## Конфигурация

Минимальная (все entity_id подставлены по умолчанию под ваш HA):

```yaml
type: custom:car-charger-card
```

Полная:

```yaml
type: custom:car-charger-card
title: Car Charger
area: Гараж
device_id: a43bf5c12f9f7ca53d3cf8ce4f874884
entities:
  switch: switch.3_5kw_ev_charger_switch
  mode: select.garazh_car_charger_charging_mode
  current: number.garazh_car_charger_charging_current
  status: sensor.garazh_car_charger_status
  total_energy: sensor.garazh_car_charger_total_energy
  session_energy: sensor.garazh_car_charger_session_energy
  power: sensor.garazh_car_charger_total_power
  temperature: sensor.garazh_car_charger_temperature
max_power: 3.5
expanded: false
limits:
  current_min: 6
  current_max: 16
  current_step: 1
  allowed_modes: [charge_now, charge_schedule]   # опционально: скрыть непроверенные режимы
confirm_power_toggle: false
show_diagnostics_button: true
labels:
  modes:
    charge_now: Зарядить сейчас
    charge_schedule: По расписанию
  statuses:
    charger_wait: Ожидание
```

### Опции

| Опция | По умолчанию | Назначение |
| --- | --- | --- |
| `title`, `area` | `Car Charger`, `Гараж` | Заголовок и подпись зоны |
| `device_id` | `a43bf5c1…` | Для кнопки диагностики |
| `entities.*` | реальные ID из вашего HA | Любую сущность можно переопределить или не задавать (тогда берётся дефолт) |
| `limits.current_min/max/step` | `6 / 16 / 1` | Безопасный диапазон тока; **всегда перекрывает `min/max` сущности** |
| `limits.allowed_modes` | все из `options` | Белый список режимов зарядки |
| `max_power` | `3.5` | Максимальная мощность (кВт) для заполнения полукруговой шкалы |
| `expanded` | `false` | Раскрывать панель настроек по умолчанию (иначе — по кнопке «Настройки») |
| `confirm_power_toggle` | `false` | Внутреннее подтверждение перед включением/выключением |
| `show_diagnostics_button` | `true` | Кнопка «Скачать диагностические данные» |
| `energy_decimals`, `power_decimals`, `temperature_decimals` | `2 / 2 / 1` | Точность в формате `ru-RU` |
| `labels.*` | русские подписи | Переопределение подписей секций, полей, режимов и статусов |

### Статусы и цвета

`charger_free` — Не подключён (серый), `charger_insert` — Подключён (синий), `charger_free_fault` — Ошибка подключения (красный), `charger_wait` — Ожидание (синий), `charger_charging` — Зарядка (зелёный), `charger_pause` — Пауза (оранжевый), `charger_end` — Завершено (зелёный), `charger_fault` — Ошибка (красный). Любой статус можно переопределить строкой или объектом `{label, tone}`.

### Диагностика

Кнопка вызывает `diagnostics.download_device_diagnostics` с `device_id`. Если интеграция не поддерживает выгрузку, карточка показывает уведомление и открывает страницу устройства `/config/devices/device/<device_id>`.

## Разработка

```bash
npm install
npm run typecheck
npm test      # JUnit -> tests.xml (6 юнит-тестов логики)
npm run test:dom # рендер карточки в jsdom + проверка команд (255 A -> 16 A)
npm run build # dist/car-charger-card.js (ESM, 43 KB, lit внутри, без внешних зависимостей)
npm run preview # собирает автономный examples/preview.html на реальных состояниях
```

- `src/logic.ts` — чистая логика: конфиг, маппинги, форматирование `ru-RU`, ограничение тока.
- `src/car-charger-card.ts` — Lit-компонент карточки (`custom:car-charger-card`).
- `src/car-charger-card-editor.ts` — визуальный редактор конфигурации с `ha-entity-picker`.
- `test/logic.test.ts`, `test/fixtures/states.json` — юнит-тесты и снимок реальных состояний из HA.
- `scripts/smoke-dom.mjs`, `scripts/make-preview.mjs` — проверка рендера и генерация предпросмотра.
