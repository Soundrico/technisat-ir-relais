# TechniSat IR-Relais mit Fernbedienungskarte für Home Assistant

Ein Wemos D1 Mini (ESPHome) empfängt die Signale der Originalfernbedienung, gibt sie
über eine IR-LED an ein Gerät im geschlossenen Schrank weiter und sendet angelernte
Tasten aus Home Assistant. Dazu gehört eine Lovelace-Karte im Layout der Fernbedienung.

<img src="docs/karte.png" alt="Fernbedienungskarte" width="300">

## Funktionen

- **IR-Relais:** durchreichen mit 38-kHz-Träger, auch ohne WLAN
- **Anlernen direkt in der Karte** (49 Tasten), Codes überstehen Neustarts
- **RC5-Toggle-Bit:** wechselt bei jedem Senden, andere Protokolle bleiben unverändert
- **Schaltausgang** (Relais-Shield), z. B. für Licht
- Native Infrarot-Entitäten für [HAIR](https://github.com/DAB-LABS/HAIR)

Getestet mit einem TechniSat Digit ISIO S1 (RC5, Adresse 0x08).

## Hardware

| Bauteil | Wert / Typ |
|---|---|
| Mikrocontroller | Wemos D1 Mini |
| IR-Empfänger | KY-022 (38 kHz) |
| IR-LED | 850 nm (940 nm passt meist besser) |
| T1 | BC547, PH2222 oder PN2222A |
| R1 (Basis) | 1 kΩ |
| R2 (LED) | 47 Ω, 0,25 W |
| K1 (optional) | D1-Mini-Relais-Shield |
| Versorgung | USB 5 V, mindestens 1 A |

![Schaltplan](docs/schaltplan.svg)

**Beinbelegung beachten:** Der PN2222A ist gegenüber BC547 meist gespiegelt.
Im Zweifel mit dem Multimeter prüfen.

**Aufbau:** Der Empfänger sitzt außerhalb des Schranks und darf die IR-LED nicht sehen,
sonst entsteht eine Echo-Schleife.

**Netzspannung:** Schaltet K1 230 V, sind geschlossenes Gehäuse, Zugentlastung und
sichere Trennung zur Kleinspannung nötig. Arbeiten daran nur durch Fachkundige.

## Installation

### 1. ESPHome

1. `esphome/secrets.yaml.example` als `secrets.yaml` speichern und ausfüllen.
2. `esphome/ir-relais.yaml` flashen.
3. Gerät in Home Assistant unter *Geräte & Dienste → ESPHome* hinzufügen.

### 2. Package

1. `homeassistant/packages/technisat.yaml` nach `/config/packages/` kopieren.
2. In der `configuration.yaml`:

```yaml
homeassistant:
  packages: !include_dir_named packages
```

3. Konfiguration prüfen und Home Assistant neu starten.

**Entitäts-IDs prüfen:** Ist das Gerät einem Bereich zugeordnet, kann Home Assistant
den Bereich voranstellen, z. B. `switch.wohnzimmer_ir_relais_lernmodus`. Dann die IDs
im Package und in der Karte anpassen oder die Entitäten umbenennen.

### 3. Karte

1. `homeassistant/www/technisat-remote-card.js` nach `/config/www/` kopieren.
2. *Einstellungen → Dashboards → ⋮ → Ressourcen*:
   `/local/technisat-remote-card.js`, Typ *JavaScript-Modul*.
3. Karte hinzufügen:

```yaml
type: custom:technisat-remote-card
relay_entity: switch.ir_relais_licht
```

| Option | Standard |
|---|---|
| `relay_entity` / `relay_name` | `switch.ir_relais_licht` / `Licht` |
| `codes_entity` | `sensor.technisat_codes` |
| `learn_key_entity` | `input_text.technisat_lerntaste` |
| `backend_entity` | `input_select.technisat_system` |
| `scale` | `1` |
| `split_width` | `640` (ab dieser Breite zweispaltig) |
| `border_color` / `border_width` | `#f2f2f2` / `1` |
| `hair_prefix` / `hair_entities` | `button.technisat_` / `{}` |

## Bedienung

1. **Lernen** antippen. Orange Punkte zeigen noch nicht angelernte Tasten.
2. Taste in der Karte antippen.
3. Innerhalb von 30 s dieselbe Taste auf der Originalfernbedienung drücken.
4. Der Punkt wird grün, weiter mit der nächsten Taste.
5. Zum Beenden erneut **Lernen** antippen.

Langes Drücken im Lernmodus löscht eine Taste.

## Fehlersuche

| Problem | Ursache / Prüfung |
|---|---|
| `script.technisat_lernen` nicht gefunden | Package nicht geladen |
| Lernmodus geht beim Antippen nicht an | Entitäts-ID passt nicht (Bereichsname) |
| `Sending remote code`, Gerät reagiert nicht | LED-Ausrichtung, Polung, Transistorbeine; LED mit Handykamera prüfen |
| Senden läuft endlos | Empfänger sieht die LED |

## Hinweise

- Der HAIR-Modus der Karte (Umschalter *System*) ist **nicht getestet**.
- Die Beschriftung `EPG` und die Zuordnung der Farbtasten F1 bis F4 sind Annahmen.
- Das Kartendesign ist optisch an die LG WebOS Remote Card angelehnt.
- Privates Projekt, keine Verbindung zu TechniSat. Markennamen gehören ihren Inhabern.

## Lizenz

[MIT](LICENSE)
