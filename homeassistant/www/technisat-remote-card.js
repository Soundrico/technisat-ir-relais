/* Technisat-Fernbedienungskarte: Anordnung wie das Original.
   Raster: Breite 296, Außenspalten 56/240, alle Rundtasten Ø 48, Zeilenabstand 58 */
// Symbole um den Nullpunkt gezeichnet: [Pfad, gefüllt?]
const ICONS = {
  power: ["M0,-10V0M-5.5,-7A9,9 0 1 0 5.5,-7"],
  up: ["M-8,4L0,-4L8,4"], down: ["M-8,-4L0,4L8,-4"], left: ["M4,-8L-4,0L4,8"], right: ["M-4,-8L4,0L-4,8"],
  page_up: ["M-7,0L0,-7L7,0M-7,8L0,1L7,8"], page_down: ["M-7,-8L0,-1L7,-8M-7,0L0,7L7,0"],
  rew: ["M-9,0L0,-7V7ZM0,0L9,-7V7Z", 1], ffw: ["M9,0L0,-7V7ZM0,0L-9,-7V7Z", 1],
  stop: ["M-6,-6H6V6H-6Z", 1], play: ["M-10,-7L0,0L-10,7ZM3,-7H6V7H3ZM9,-7H12V7H9Z", 1],
  rec: ["M-7,0A7,7 0 1 0 7,0A7,7 0 1 0 -7,0Z", 1],
};
const CX = 148, CY = 550, R = 24, RING = 70;
const C3 = [56, CX, 240], C4 = [56, 117.3, 178.7, 240];

const key = (id, name, x, y, w, h, o = {}) => ({ id, name, x, y, w, h, rx: Math.min(w, h) / 2, ...o });
const round = (id, name, x, y, o = {}, r = R) => key(id, name, x, y, 2 * r, 2 * r, o);
const sector = (a) => {
  const p = (r, g) => `${(CX + r * Math.cos(g * Math.PI / 180)).toFixed(1)},${(CY + r * Math.sin(g * Math.PI / 180)).toFixed(1)}`;
  return `M${p(RING - 2, a - 45)}A${RING - 2},${RING - 2} 0 0 1 ${p(RING - 2, a + 45)}L${p(33, a + 45)}A33,33 0 0 0 ${p(33, a - 45)}Z`;
};
const arrow = (id, name, a) => ({ id, name, d: sector(a), icon: id, cls: "seg",
  x: Math.round(CX + 50 * Math.cos(a * Math.PI / 180)), y: Math.round(CY + 50 * Math.sin(a * Math.PI / 180)), w: 24, h: 24 });

const KEYS = [
  round("power", "Ein/Standby", CX, 44, { icon: "power", cls: "power" }),
  ...[["mute", "Stumm", "MUTE"], ["sleep", "Sleep", "SLEEP"], ["code", "Code", "CODE"]]
    .map(([id, n, t], i) => key(id, n, C3[i], 111, 56, 30, { text: t })),
  ...["", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ"]
    .map((sub, i) => round("num" + (i + 1), String(i + 1), C3[i % 3], 162 + 58 * Math.floor(i / 3), { text: String(i + 1), sub, cls: "digit" })),
  round("rec", "Aufnahme", C3[0], 336, { icon: "rec", cls: "rec" }),
  round("num0", "0", C3[1], 336, { text: "0", sub: "AV", cls: "digit" }),
  round("tvradio", "TV/Radio", C3[2], 336, { text: "TV", sub: "RADIO", cls: "duo" }),
  round("rew", "Zurückspulen", C4[0], 406, { icon: "rew" }), round("stop", "Stopp / DVR", C4[1], 406, { icon: "stop" }),
  round("play", "Play/Pause", C4[2], 406, { icon: "play" }), round("ffw", "Vorspulen", C4[3], 406, { icon: "ffw" }),
  round("oben_links", "Oben links", C3[0], CY - 66, { text: "EPG" }), round("www", "WWW", C3[2], CY - 66, { text: "WWW" }),
  key("page_up", "Seite auf", C3[0], CY, 28, 52, { icon: "page_up" }), key("page_down", "Seite ab", C3[2], CY, 28, 52, { icon: "page_down" }),
  round("back", "Zurück", C3[0], CY + 66, { text: "ZURÜCK" }), round("info", "Info / Vor", C3[2], CY + 66, { text: "INFO", sub: "VOR", cls: "duo" }),
  arrow("up", "Hoch", -90), arrow("right", "Rechts", 0), arrow("down", "Runter", 90), arrow("left", "Links", 180),
  round("ok", "OK", CX, CY, { text: "OK", cls: "ok" }, 31),
  key("prog_up", "Programm +", C3[0], 696, 48, 62, { text: "+", cls: "rock" }), key("prog_down", "Programm −", C3[0], 760, 48, 62, { text: "−", cls: "rock" }),
  key("vol_up", "Lauter", C3[2], 696, 48, 62, { text: "+", cls: "rock" }), key("vol_down", "Leiser", C3[2], 760, 48, 62, { text: "−", cls: "rock" }),
  round("opt", "Option", CX, 690, { text: "OPT" }), round("nav", "Navigation", CX, 766, { text: "NAV", cls: "accent" }),
  ...[["f1", "Funktion 1 (rot)", "c-red"], ["f2", "Funktion 2 (grün)", "c-green"], ["f3", "Funktion 3 (gelb)", "c-yellow"], ["f4", "Funktion 4 (blau)", "c-blue"]]
    .map(([id, n, c], i) => key(id, n, C4[i], 822, 48, 14, { cls: c })),
  ...[["menu", "Menü", "MENÜ"], ["timer", "Timer", "TIMER"], ["ton", "Ton", "TON"], ["zoom", "Zoom", "ZOOM"]]
    .map(([id, n, t], i) => key(id, n, C4[i], 856, 52, 30, { text: t })),
  ...[["txt", "Videotext", "TXT"], ["still", "Standbild", "STILL"], ["hdmi", "HDMI", "HDMI"], ["pip", "PiP", "PIP"]]
    .map(([id, n, t], i) => key(id, n, C4[i], 894, 52, 30, { text: t })),
];
// Flächen hinter den Tasten: Navigationsring und Wippen
const PLATES = `<circle class="ringbase" cx="${CX}" cy="${CY}" r="${RING}"/>` +
  [C3[0], C3[2]].map((x) => `<rect class="plate" x="${x - 24}" y="664" width="48" height="128" rx="24"/>`).join("") +
  `<path class="rule" d="M32,926H264"/>`;
const PRINT = [["SAT 1", C3[0] + 5, 82], ["SAT 2", C3[1] + 5, 82], ["TV", C3[2] + 5, 82], ["DVR", C4[1], 440], ["P", C3[0], 728], ["VOL", C3[2], 728]];
const LEDS = [C3[0] - 17, C3[1] - 17, C3[2] - 7];
const REPEAT = ["vol_up", "vol_down", "prog_up", "prog_down", "up", "down", "left", "right", "page_up", "page_down"];

class TechnisatRemoteCard extends HTMLElement {
  setConfig(config) {
    this.cfg = {
      relay_entity: "switch.ir_relais_licht", relay_name: "Licht", backend_entity: "input_select.technisat_system",
      codes_entity: "sensor.technisat_codes", learn_key_entity: "input_text.technisat_lerntaste",
      hair_prefix: "button.technisat_", hair_entities: {}, split_width: 640,
      scale: 1, border_width: 1, border_color: "#f2f2f2", ...config,
    };
    this.learn = false;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this._ro = new ResizeObserver(([e]) => {
        const split = e.contentRect.width >= this.cfg.split_width;
        if (split !== this.split) { this.split = split; this._render(); }
      });
    }
    this._ro.observe(this);
    this._render();
  }
  getCardSize() { return 14; }
  static getStubConfig() { return {}; }
  disconnectedCallback() { this._stop(); }
  connectedCallback() { this._ro?.observe(this); }

  set hass(h) { this._hass = h; this._update(); }

  get hair() { return this._hass?.states[this.cfg.backend_entity]?.state === "HAIR"; }
  _hairId(id) { return this.cfg.hair_entities[id] || this.cfg.hair_prefix + id; }
  _known(id) {
    const s = this._hass?.states;
    if (!s) return false;
    return this.hair ? !!s[this._hairId(id)] : !!s[this.cfg.codes_entity]?.attributes?.codes?.[id];
  }

  _key(k) {
    const ic = k.icon && ICONS[k.icon];
    const up = k.sub ? 4 : 0;
    const box = `x="${k.x - k.w / 2}" y="${k.y - k.h / 2}" width="${k.w}" height="${k.h}" rx="${k.rx}"`;
    const face = k.d ? `<path class="face" d="${k.d}"/>`
      : `${k.cls === "rock" ? "" : `<rect class="shadow" ${box} transform="translate(0 2)"/>`}<rect class="face" ${box}/>`;
    return `<g class="key ${k.cls || ""}" data-id="${k.id}" role="button" tabindex="0" aria-label="${k.name}">${face}
      ${ic ? `<path class="${ic[1] ? "fill" : "line"}" transform="translate(${k.x} ${k.y - up}) scale(.8)" d="${ic[0]}"/>` : ""}
      ${k.text ? `<text class="t" x="${k.x}" y="${k.y - up}">${k.text}</text>` : ""}
      ${k.sub ? `<text class="t sub" x="${k.x}" y="${k.y + 11}">${k.sub}</text>` : ""}
      <circle class="dot" cx="${k.x + (k.d ? 9 : k.w / 2 - 6)}" cy="${k.y - (k.d ? 9 : k.h / 2 - 6)}" r="3"/></g>`;
  }
  _button(act, x, label) {
    return `<g class="key util" data-act="${act}" role="button" tabindex="0" aria-label="${label}">
      <rect class="face" x="${x}" y="940" width="74" height="32" rx="10"/>
      <text class="t" data-label="${act}" x="${x + 37}" y="956">${label}</text></g>`;
  }

  _render() {
    if (!this.cfg) return;
    const body = PLATES + KEYS.map((k) => this._key(k)).join("") +
      LEDS.map((x) => `<circle class="led" cx="${x}" cy="82" r="3"/>`).join("") +
      PRINT.map(([t, x, y]) => `<text class="print" x="${x}" y="${y}">${t}</text>`).join("") +
      this._button("relay", 30, this.cfg.relay_name) + this._button("learn", 111, "Lernen") + this._button("backend", 192, "System") +
      `<text class="print status" x="${CX}" y="991"></text>`;
    const defs = `<defs>
      <linearGradient id="gCase" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#17181b"/><stop offset=".5" stop-color="#222428"/><stop offset="1" stop-color="#17181b"/></linearGradient>
      <linearGradient id="gKey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#40434a"/><stop offset="1" stop-color="#2c2e34"/></linearGradient></defs>`;
    const svg = (top, height) => `<svg viewBox="0 ${top} 296 ${height}">${defs}
      <rect class="case" x="2" y="${top + 2}" width="292" height="${height - 4}" rx="35"/>${body}</svg>`;
    this.shadowRoot.innerHTML = `<style>
      :host{display:block}
      ha-card{padding:12px;display:flex;gap:16px;justify-content:center;align-items:flex-start;background:none;border:none;box-shadow:none;
        user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
      svg{width:100%;max-width:${Math.round(296 * this.cfg.scale)}px;height:auto;touch-action:manipulation;font-family:var(--primary-font-family,Roboto,sans-serif)}
      .case{fill:url(#gCase);stroke:${this.cfg.border_color};stroke-width:${this.cfg.border_width};vector-effect:non-scaling-stroke}
      .face{fill:url(#gKey);stroke:#4b4f57;stroke-width:1}
      .shadow{fill:#000;opacity:.45}
      .plate,.ringbase{fill:url(#gKey);stroke:#4b4f57}
      .ringbase{stroke:#b9bdc4;stroke-width:3}
      .seg .face,.rock .face{fill:transparent;stroke:none}
      .ok .face{fill:#202226;stroke:#121315;stroke-width:3}
      .accent .face{fill:#d9dbdf;stroke:#fff}.accent .t{fill:#1b1c1f}
      .rule{stroke:#3a3d43;stroke-width:1}
      .key{cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent}
      .t,.print{fill:#eceef1;text-anchor:middle;dominant-baseline:central;pointer-events:none}
      .t{font-size:10px;font-weight:600;letter-spacing:.04em}.digit .t{font-size:19px;font-weight:500;letter-spacing:0}
      .duo .t{font-size:10px}.rock .t{font-size:22px;font-weight:300}.ok .t{font-size:14px}
      .t.sub,.digit .t.sub,.duo .t.sub{font-size:7.5px;font-weight:600;fill:#9ea3ac;letter-spacing:.1em}
      .print{font-size:9px;font-weight:600;fill:#9ea3ac;letter-spacing:.1em}
      .util .face{fill:transparent;stroke:#4b4f57}
      .line{fill:none;stroke:#eceef1;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
      .fill{fill:#eceef1;pointer-events:none}
      .power .line{stroke:#ff5a52}.rec .fill{fill:#ff5a52}
      .c-red .face{fill:#d8453e}.c-green .face{fill:#3f9b52}.c-yellow .face{fill:#e8bd2e}.c-blue .face{fill:#3478d1}
      .c-red .face,.c-green .face,.c-yellow .face,.c-blue .face{stroke:none}
      .led{fill:#4b4f57}.led.tx{fill:#ff5a52}
      .key.down .face,.key.on .face{fill:var(--primary-color,#03a9f4)}
      .key:focus-visible .face{stroke:var(--primary-color,#03a9f4);stroke-width:2}
      .dot{display:none;pointer-events:none;fill:#ff9800}
      .learn .dot{display:inline}.learn .known .dot{fill:#43d07a}
      .key.wait .face{stroke:#ff9800;stroke-width:3;animation:p .8s infinite alternate}
      @keyframes p{to{stroke-opacity:.2}}
    </style><ha-card>${this.split ? svg(0, 456) : svg(0, 1008)}${this.split ? svg(446, 562) : ""}</ha-card>`;

    this.shadowRoot.querySelectorAll(".key").forEach((el) => {
      el.addEventListener("pointerdown", (e) => { if (e.button === 0) this._down(el); });
      ["pointerup", "pointerleave", "pointercancel"].forEach((n) => el.addEventListener(n, (e) => this._up(el, e)));
      el.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); this._down(el); this._up(el, { type: "pointerup" }); } });
      el.addEventListener("contextmenu", (e) => e.preventDefault());
    });
    this._update();
  }

  _down(el) {
    this._stop();
    el.classList.add("down");
    this._armed = el;
    this._long = false;
    const id = el.dataset.id;
    if (!id) return;
    if (this.learn) {
      this._timer = setTimeout(() => { this._long = true; this._delete(id); }, 900);
    } else if (REPEAT.includes(id)) {
      this._timer = setTimeout(() => {
        this._long = true;
        this._timer = setInterval(() => this._send(id), 250);
      }, 450);
    }
  }
  _up(el, e) {
    el.classList.remove("down");
    if (this._armed !== el) return;
    this._armed = null;
    this._stop();
    if (e.type !== "pointerup" || this._long) return;
    const { id, act } = el.dataset;
    if (act) this._action(act);
    else if (this.learn) this._learn(id);
    else this._send(id);
  }
  _stop() { clearTimeout(this._timer); clearInterval(this._timer); }

  _msg(t) {
    this._message = t;
    clearTimeout(this._msgTimer);
    this._msgTimer = setTimeout(() => { this._message = ""; this._update(); }, 8000);
    this._update();
  }
  async _call(domain, service, data) {
    try { await this._hass.callService(domain, service, data); }
    catch (err) { this._msg(`Fehler: ${err.message || err.code}`); }
  }
  _flash() {
    const leds = this.shadowRoot.querySelectorAll(".led");
    leds.forEach((l) => l.classList.add("tx"));
    setTimeout(() => leds.forEach((l) => l.classList.remove("tx")), 150);
  }
  _send(id) {
    if (!this._known(id)) { this._stop(); return this._msg(`"${id}" ist noch nicht angelernt`); }
    this._flash();
    navigator.vibrate?.(10);
    if (this.hair) this._call("button", "press", { entity_id: this._hairId(id) });
    else this._call("script", "technisat_senden", { taste: id });
  }
  _learn(id) {
    if (this.hair) return this._msg(`In HAIR: Befehl "${id}" (${this._hairId(id)})`);
    this._msg(`Originaltaste für "${id}" drücken`);
    this._call("script", "technisat_lernen", { taste: id });
  }
  _delete(id) {
    if (this.hair) return this._msg("Löschen in HAIR");
    this._msg(`"${id}" gelöscht`);
    this._call("script", "technisat_loeschen", { taste: id });
  }
  _action(act) {
    if (act === "relay") this._call("switch", "toggle", { entity_id: this.cfg.relay_entity });
    if (act === "learn") { this.learn = !this.learn; this._msg(this.learn ? "Taste antippen. Lang drücken löscht." : ""); }
    if (act === "backend") this._call("input_select", "select_next", { entity_id: this.cfg.backend_entity });
  }

  _update() {
    if (!this.shadowRoot || !this._hass) return;
    const s = this._hass.states;
    const waiting = this.learn ? s[this.cfg.learn_key_entity]?.state : "";
    const count = KEYS.filter((k) => this._known(k.id)).length;
    this.shadowRoot.querySelectorAll("svg").forEach((v) => v.classList.toggle("learn", this.learn));
    this.shadowRoot.querySelectorAll("[data-id]").forEach((el) => {
      el.classList.toggle("known", this._known(el.dataset.id));
      el.classList.toggle("wait", el.dataset.id === waiting);
    });
    this.shadowRoot.querySelectorAll('[data-act="relay"]').forEach((el) => el.classList.toggle("on", s[this.cfg.relay_entity]?.state === "on"));
    this.shadowRoot.querySelectorAll('[data-act="learn"]').forEach((el) => el.classList.toggle("on", this.learn));
    this.shadowRoot.querySelectorAll('[data-label="backend"]').forEach((el) => (el.textContent = this.hair ? "HAIR" : "Eigen"));
    this.shadowRoot.querySelectorAll(".status").forEach((el) => (el.textContent = this._message || (this.learn ? `${count}/${KEYS.length} angelernt` : "")));
  }
}
customElements.define("technisat-remote-card", TechnisatRemoteCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: "technisat-remote-card", name: "Technisat Remote", description: "Technisat-Fernbedienung mit Anlernen" });
