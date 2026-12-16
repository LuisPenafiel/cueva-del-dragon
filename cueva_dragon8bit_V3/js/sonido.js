"use strict";
/* ==========================================================================
   SONIDO  ·  js/sonido.js
   Todo el audio se genera con código (ondas cuadradas, triangulares y ruido),
   como en las consolas de 8 bits. No hay ningún archivo de sonido.
     1. Herramientas: tono() y ruido()      3. Música (pistas escritas con notas)
     2. Efectos de sonido (SFX)
   ========================================================================== */

let audio = null;
let silencio = false;                         // M: apaga todo el sonido
let sinMusica = false;                        // N: apaga solo la música

function ac() {                               // crea el audio la primera vez que el jugador pulsa algo
  if (!audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (audio && audio.state === "suspended" && !audio.startRendering) audio.resume();
  return audio;
}

/* ---------- 1. HERRAMIENTAS ---------- */
// tono: nota que va de la frecuencia f1 a f2 durante "dur" segundos
function tono(f1, dur, f2 = f1, retraso = 0, tipo = "square", vol = 0.05) {
  if (silencio) return;
  const a = ac(); if (!a) return;
  const t = a.currentTime + retraso, o = a.createOscillator(), g = a.createGain();
  o.type = tipo;
  o.frequency.setValueAtTime(f1, t); o.frequency.linearRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
// ruido: "pssst" filtrado (sirve para golpes, explosiones, fuego, percusión...)
let bufRuido = null;
function ruido(dur, vol = 0.05, f1 = 2000, f2 = f1, retraso = 0, filtro = "lowpass") {
  if (silencio) return;
  const a = ac(); if (!a) return;
  if (!bufRuido) {
    bufRuido = a.createBuffer(1, a.sampleRate, a.sampleRate);
    const d = bufRuido.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = a.currentTime + retraso, s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = bufRuido; s.loop = true;
  f.type = filtro; f.frequency.setValueAtTime(f1, t); f.frequency.linearRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(a.destination); s.start(t); s.stop(t + dur + 0.02);
}
const melodia = (notas, paso = 0.1, tipo = "square", vol = 0.05) =>
  notas.forEach((f, i) => tono(f, paso * 1.3, f, i * paso, tipo, vol));

/* ---------- 2. EFECTOS DE SONIDO ----------
   Los sonidos de aparición de cada enemigo se llaman igual que su campo "sonido" en datos.js */
const SFX = {
  // interfaz
  ok:       () => tono(880, 0.06),
  mover:    () => tono(520, 0.04),
  paso:     () => tono(120, 0.05, 70, 0, "triangle", 0.06),
  tecla:    () => tono(900 + Math.random() * 300, 0.02, 900, 0, "square", 0.012),
  alarma:   () => { tono(880, 0.12); tono(660, 0.12, 660, 0.14); tono(880, 0.12, 880, 0.28); },
  // combate
  ataque:   () => { ruido(0.12, 0.06, 4000, 800, 0, "bandpass"); tono(420, 0.1, 120, 0, "square", 0.04); },
  golpe:    () => { tono(160, 0.18, 50, 0, "sawtooth", 0.08); ruido(0.1, 0.05, 1200, 300); },
  critico:  () => { SFX.golpe(); melodia([784, 1046, 1568], 0.05); },
  esquiva:  () => ruido(0.25, 0.05, 500, 3000, 0, "bandpass"),
  fallo:    () => ruido(0.2, 0.04, 3000, 400, 0, "bandpass"),
  escudo:   () => { tono(300, 0.1, 300, 0, "square", 0.05); tono(450, 0.12, 450, 0.06, "triangle", 0.05); },
  magia:    () => { tono(250, 0.45, 1300); tono(255, 0.45, 1310, 0.02, "triangle", 0.04); },
  fuego:    () => { ruido(0.5, 0.07, 3000, 300); tono(200, 0.5, 60, 0, "sawtooth", 0.05); },
  quema:    () => ruido(0.35, 0.05, 6000, 2500, 0, "highpass"),
  hielo:    () => [1568, 2093, 2637].forEach((f, i) => tono(f, 0.14, f * 0.8, i * 0.05, "triangle", 0.05)),
  rayo:     () => { ruido(0.25, 0.08, 6000, 500, 0, "highpass"); tono(1800, 0.2, 90, 0, "sawtooth", 0.06); },
  santa:    () => melodia([784, 988, 1175, 1568], 0.07, "triangle"),
  flecha:   () => { tono(1400, 0.12, 500, 0, "triangle", 0.05); ruido(0.08, 0.03, 5000, 2000, 0.1, "highpass"); },
  bomba:    () => { ruido(0.7, 0.12, 1800, 80); tono(120, 0.6, 35, 0, "sawtooth", 0.1); },
  curar:    () => melodia([523, 659, 784, 1046], 0.08),
  veneno:   () => { tono(180, 0.35, 120, 0, "sawtooth", 0.04); tono(190, 0.35, 110, 0.05, "triangle", 0.04); },
  robo:     () => { tono(900, 0.3, 200, 0, "triangle", 0.05); tono(450, 0.3, 100, 0.05, "square", 0.03); },
  congelado:() => { tono(2200, 0.3, 600, 0, "triangle", 0.04); },
  temblor:  () => { ruido(0.6, 0.12, 400, 60); tono(70, 0.6, 30, 0, "sawtooth", 0.09); },
  // recompensas
  moneda:   () => { tono(988, 0.07); tono(1319, 0.18, 1319, 0.07); },
  cofre:    () => melodia([659, 784, 988, 1319], 0.07),
  objeto:   () => melodia([784, 1046], 0.08),
  equipar:  () => melodia([392, 523, 659, 784, 1046], 0.07),
  nivel:    () => melodia([523, 659, 784, 1046, 784, 1046, 1319], 0.09),
  doncella: () => melodia([523, 659, 784, 1046, 1319, 1568], 0.1, "triangle"),
  victoria: () => melodia([523, 523, 523, 659, 784, 659, 784, 1046], 0.13),
  derrota:  () => melodia([392, 370, 349, 330, 294, 262, 196], 0.18, "triangle"),
  // aparición de cada enemigo
  slime:      () => { tono(220, 0.18, 130, 0, "triangle", 0.07); tono(260, 0.14, 150, 0.15, "triangle", 0.06); },
  murcielago: () => { tono(2000, 0.07, 2600); tono(2200, 0.07, 2800, 0.1); tono(2000, 0.07, 2600, 0.2); },
  arana:      () => [0, 0.07, 0.14, 0.28, 0.35].forEach((r) => tono(3000, 0.03, 2500, r, "square", 0.03)),
  goblin:     () => [400, 520, 400, 560, 420].forEach((f, i) => tono(f, 0.07, f, i * 0.07, "square", 0.04)),
  lobo:       () => { tono(300, 0.5, 750, 0, "triangle", 0.07); tono(750, 0.5, 330, 0.5, "triangle", 0.07); },
  esqueleto:  () => [0, 0.06, 0.12, 0.22].forEach((r) => ruido(0.04, 0.06, 3000, 3000, r, "bandpass")),
  fantasma:   () => { for (let i = 0; i < 8; i++) tono(500 + (i % 2) * 60, 0.08, 480, i * 0.07, "triangle", 0.05); },
  orco:       () => { tono(95, 0.5, 65, 0, "sawtooth", 0.08); ruido(0.3, 0.04, 500, 200); },
  mago:       () => { tono(300, 0.5, 900, 0, "sawtooth", 0.04); tono(305, 0.5, 910, 0.03, "square", 0.03); },
  mimico:     () => { ruido(0.1, 0.07, 1500, 800); ruido(0.1, 0.07, 1500, 800, 0.18); tono(110, 0.35, 60, 0.05, "sawtooth", 0.07); },
  golem:      () => { ruido(0.6, 0.1, 300, 50); tono(60, 0.6, 35, 0, "sawtooth", 0.09); },
  zombi:      () => { tono(80, 0.5, 55, 0, "sawtooth", 0.07); tono(85, 0.5, 60, 0.12, "square", 0.025); ruido(0.2, 0.03, 400, 150, 0.1); },
  vampiro:    () => { tono(1800, 0.06, 2400); tono(900, 0.4, 300, 0.1, "triangle", 0.06); tono(1800, 0.06, 2400, 0.2); },
  bruja:      () => [600, 780, 520, 900, 650, 1000].forEach((f, i) => tono(f, 0.08, f * 1.1, i * 0.08, "square", 0.035)),
  lava:       () => { ruido(0.45, 0.07, 700, 200); tono(140, 0.4, 90, 0, "triangle", 0.07); tono(180, 0.15, 120, 0.3, "triangle", 0.05); },
  salamandra: () => { ruido(0.3, 0.05, 5000, 1500, 0, "highpass"); tono(260, 0.4, 520, 0, "sawtooth", 0.04); },
  diablillo:  () => [800, 1000, 800, 1200, 900, 1300, 800].forEach((f, i) => tono(f, 0.05, f, i * 0.05, "square", 0.035)),
  troll:      () => { tono(70, 0.6, 50, 0, "sawtooth", 0.09); tono(90, 0.25, 60, 0.3, "square", 0.04); ruido(0.4, 0.05, 400, 120); },
  rugido:     () => { tono(110, 0.8, 45, 0, "sawtooth", 0.09); ruido(0.7, 0.07, 600, 100); },
};
const sonidoDe = (e) => (SFX[e.sonido] || SFX.alarma)();

/* ---------- 3. MÚSICA ----------
   Cada canal es una lista de notas separadas por espacios:
     A4 = la de la octava 4 · C#5 = do sostenido · Bb3 = si bemol
     .  = silencio · - = la nota anterior sigue sonando
   En los canales de percusión: k = bombo, s = caja, h = platillo.
   Cada "paso" dura la cantidad de segundos indicada en "paso". */
const PISTAS = {
  titulo: { paso: 0.22, canales: [
    { onda: "square", vol: 0.03, notas:
      "A4 . C5 E5 A5 . G5 E5  F5 . E5 D5 E5 - - .  A4 . C5 E5 A5 . B5 C6  B5 - A5 G5 A5 - - ." },
    { onda: "triangle", vol: 0.08, notas:
      "A2 - - - A2 - - -  F2 - - - E2 - - -  A2 - - - A2 - - -  F2 - - - E2 - - -" },
  ] },
  cueva: { paso: 0.28, canales: [
    { onda: "square", vol: 0.02, notas:
      ". . D4 . . F4 . .  . . A3 . . C4 . .  . . D4 . . E4 . F4  - . A3 - - - . ." },
    { onda: "square", vol: 0.012, notas:
      "D3 F3 A3 F3 D3 F3 A3 F3  A2 C3 E3 C3 A2 C3 E3 C3  Bb2 D3 F3 D3 Bb2 D3 F3 D3  A2 C3 E3 C3 A2 C3 E3 C3" },
    { onda: "triangle", vol: 0.08, notas:
      "D2 - - - - - - -  A1 - - - - - - -  Bb1 - - - - - - -  A1 - - - - - - -" },
  ] },
  batalla: { paso: 0.14, canales: [
    { onda: "square", vol: 0.03, notas:
      "E5 . E5 G5 . E5 . D5  C5 . C5 E5 . C5 . B4  A4 . A4 C5 . A4 . B4  B4 - D5 - F#5 - E5 ." },
    { onda: "triangle", vol: 0.09, notas:
      "E2 E2 E3 E2 E2 E3 E2 E2  C2 C2 C3 C2 C2 C3 C2 C2  A1 A1 A2 A1 A1 A2 A1 A1  B1 B1 B2 B1 B1 B2 B1 B1" },
    { perc: true, vol: 1, notas: "k . h . s . h .  k . h . s . h h" },
  ] },
  jefe: { paso: 0.12, canales: [
    { onda: "square", vol: 0.032, notas:
      "D5 D5 . D5 F5 . E5 D5  C5 C5 . C5 E5 . D5 C5  Bb4 Bb4 . Bb4 D5 . C5 Bb4  A4 - A4 C#5 E5 - A5 ." },
    { onda: "sawtooth", vol: 0.018, notas:
      "D3 . A3 . D3 . A3 .  C3 . G3 . C3 . G3 .  Bb2 . F3 . Bb2 . F3 .  A2 . E3 . A2 . E3 ." },
    { onda: "triangle", vol: 0.09, notas:
      "D2 D2 D3 D2 D2 D3 D2 D2  C2 C2 C3 C2 C2 C3 C2 C2  Bb1 Bb1 Bb2 Bb1 Bb1 Bb2 Bb1 Bb1  A1 A1 A2 A1 A1 A2 A1 A1" },
    { perc: true, vol: 1, notas: "k h s h k k s h" },
  ] },
  cripta: { paso: 0.3, canales: [
    { onda: "triangle", vol: 0.06, notas:
      "E4 . . G4 . . B4 . .  A4 . . . . . . . .  E4 . . G4 . . C5 . .  B4 . . . . . . . ." },
    { onda: "square", vol: 0.012, notas:
      "E3 B3 E4 B3 E3 B3 E4 B3  A2 E3 A3 E3 A2 E3 A3 E3  C3 G3 C4 G3 C3 G3 C4 G3  B2 F#3 B3 F#3 B2 F#3 B3 F#3" },
    { onda: "triangle", vol: 0.08, notas:
      "E2 - - - - - - -  A1 - - - - - - -  C2 - - - - - - -  B1 - - - - - - -" },
  ] },
  volcan: { paso: 0.2, canales: [
    { onda: "sawtooth", vol: 0.016, notas:
      "A3 . A3 C4 . A3 . G3  F3 . F3 A3 . F3 . E3  D3 . D3 F3 . D3 . E3  E3 - G#3 - B3 - E4 ." },
    { onda: "square", vol: 0.012, notas:
      "A4 . . E4 . . C5 .  F4 . . C4 . . A4 .  D4 . . A3 . . F4 .  E4 . G#4 . B4 . . ." },
    { onda: "triangle", vol: 0.09, notas:
      "A1 A1 A2 A1 A1 A2 A1 A1  F1 F1 F2 F1 F1 F2 F1 F1  D1 D1 D2 D1 D1 D2 D1 D1  E1 E1 E2 E1 E1 E2 E1 E1" },
    { perc: true, vol: 1, notas: "k . . h s . h .  k . h . s . . h" },
  ] },
  doncella: { paso: 0.25, canales: [
    { onda: "triangle", vol: 0.07, notas:
      "E5 - G5 - C6 - G5 -  F5 - A5 - C6 - A5 -  E5 - G5 - B5 - G5 -  D5 - F5 - A5 - G5 -" },
    { onda: "sine", vol: 0.05, notas:
      "C4 E4 G4 E4 C4 E4 G4 E4  F3 A3 C4 A3 F3 A3 C4 A3  G3 B3 D4 B3 G3 B3 D4 B3  C4 E4 G4 E4 C4 E4 G4 E4" },
  ] },
};

/* Convierte los textos de notas en listas que el programa puede tocar */
const NOTA_BASE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function aMidi(tok) {
  const m = /^([A-G])([#b]?)(\d)$/.exec(tok);
  if (!m) throw new Error("Nota rara en la música: " + tok);
  return 12 * (+m[3] + 1) + NOTA_BASE[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
}
for (const pista of Object.values(PISTAS)) {
  for (const c of pista.canales) {
    const toks = c.notas.trim().split(/\s+/);
    c.seq = toks.map((t, i) => {
      if (c.perc) return t === "." ? null : t;
      if (t === "." || t === "-") return null;
      let dur = 1; while (toks[i + dur] === "-") dur++;      // cuántos pasos dura esta nota
      return { f: 440 * Math.pow(2, (aMidi(t) - 69) / 12), dur };
    });
  }
}

const mus = { id: null, paso: 0, prox: 0, timer: null };
function musica(id) {                         // musica("batalla"), musica(null) para parar
  if (mus.id === id) return;
  mus.id = id; mus.paso = 0; mus.prox = 0;
  if (!mus.timer) mus.timer = setInterval(planificar, 100);
}
function programar(a, hasta) {                // programa las notas que tocan hasta el instante "hasta"
  const p = PISTAS[mus.id];
  if (!mus.prox || mus.prox < a.currentTime) mus.prox = a.currentTime + 0.05;
  while (mus.prox < hasta) {
    for (const c of p.canales) {
      const n = c.seq[mus.paso % c.seq.length]; if (!n) continue;
      const r = mus.prox - a.currentTime;
      if (c.perc) {
        if (n === "k") tono(150, 0.13, 40, r, "sine", 0.09);
        else if (n === "s") ruido(0.11, 0.03, 1900, 1200, r, "bandpass");
        else if (n === "h") ruido(0.04, 0.014, 7000, 7000, r, "highpass");
      } else tono(n.f, Math.max(0.1, n.dur * p.paso * 0.95), n.f, r, c.onda, c.vol);
    }
    mus.prox += p.paso; mus.paso++;
  }
}
function planificar() {
  if (!mus.id || silencio || sinMusica || !audio || audio.state !== "running") { mus.prox = 0; return; }
  programar(audio, audio.currentTime + 0.3);
}
