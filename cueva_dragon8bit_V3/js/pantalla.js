"use strict";
/* ==========================================================================
   PANTALLA  ·  js/pantalla.js
   Todo lo que se DIBUJA: fondos, marcadores de vida, menús, mapa y efectos.
   Este archivo solo lee el estado del juego (J y ui, de juego.js); no lo cambia.
   ========================================================================== */

const cv = document.getElementById("c");
const ctx = cv.getContext("2d", { alpha: false });
cv.width = W; cv.height = H;
ctx.imageSmoothingEnabled = false;

function ajustarTamano() {                    // agranda el lienzo sin deformar los píxeles
  let k = Math.min(innerWidth / W, innerHeight / H);
  if (k >= 1) k = Math.floor(k);
  cv.style.width = W * k + "px";
  cv.style.height = H * k + "px";
}
addEventListener("resize", ajustarTamano); ajustarTamano();

/* ---------- Herramientas de dibujo ---------- */
const FUENTE = (px) => px + 'px "Press Start 2P", monospace';
/* Esta fuente dibuja Á É Í Ó Ú como si fueran minúsculas, así que las mayúsculas
   con tilde se pintan a mano: la letra normal + una tilde de 2 píxeles encima. */
const TILDES = { "Á": "A", "É": "E", "Í": "I", "Ó": "O", "Ú": "U" };
function texto(s, x, y, color = "#fff", px = 8, centrado = false) {
  ctx.font = FUENTE(px); ctx.textBaseline = "top";
  if (centrado) x = Math.round(x - ctx.measureText(s).width / 2);
  const u = px / 8;
  const pasada = (dx, dy, c) => {
    ctx.fillStyle = c; let cx = x + dx;
    for (const ch of s) {
      const base = TILDES[ch];
      ctx.fillText(base || ch, cx, y + dy);
      if (base) { ctx.fillRect(cx + 4 * u, y + dy - 2 * u, 2 * u, u); ctx.fillRect(cx + 3 * u, y + dy - u, 2 * u, u); }
      cx += px;
    }
  };
  pasada(px > 8 ? 2 : 1, px > 8 ? 2 : 1, "#000");
  pasada(0, 0, color);
}
function rect(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w | 0, h | 0); }
function caja(x, y, w, h) {                   // ventanita estilo RPG clásico
  rect(x, y, w, h, "#fff"); rect(x + 2, y + 2, w - 4, h - 4, "#000080"); rect(x + 4, y + 4, w - 8, h - 8, "#0000a8");
}
function barra(x, y, w, valor, max, color) {
  rect(x - 1, y - 1, w + 2, 8, "#fff"); rect(x, y, w, 6, "#000");
  const f = Math.max(0, Math.round(w * valor / max));
  rect(x, y, f, 6, valor / max < 0.3 ? "#d82800" : color);
}
function flecha(x, y, c = "#fcd838") { rect(x, y, 2, 8, c); rect(x + 2, y + 1, 2, 6, c); rect(x + 4, y + 2, 2, 4, c); rect(x + 6, y + 3, 2, 2, c); }
function ajustarLineas(s, max) {
  const out = []; let l = "";
  for (const p of s.split(" ")) {
    if ((l + " " + p).trim().length > max) { out.push(l); l = p; } else l = (l + " " + p).trim();
  }
  out.push(l); return out;
}
function linea(x0, y0, x1, y1, g, c) {        // línea gruesa hecha de cuadraditos
  const pasos = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / 2 | 0 || 1;
  for (let i = 0; i <= pasos; i++) rect(x0 + (x1 - x0) * i / pasos - g / 2, y0 + (y1 - y0) * i / pasos - g / 2, g, g, c);
}
function dibujarSprite(s, cx, pies, k, extra = 0) {
  const w = s.width * k, h = s.height * k;
  rect(cx - w * 0.35, pies - 3, w * 0.7, 5, "rgba(0,0,0,0.35)");     // sombra
  ctx.drawImage(s, Math.round(cx - w / 2), Math.round(pies - s.pie * k - extra), w, h);
}

/* ---------- Fondos (se dibujan una sola vez) ---------- */
function azarSemilla(a) {                     // números al azar repetibles
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function crearFondo(pared, piedras, estalactitas, suelo, lineas, semilla) {
  const o = document.createElement("canvas"); o.width = W; o.height = 144;
  const g = o.getContext("2d"), az = azarSemilla(semilla);
  g.fillStyle = pared; g.fillRect(0, 0, W, 108);
  g.fillStyle = piedras;
  for (let i = 0; i < 80; i++) g.fillRect((az() * W) | 0, (az() * 108) | 0, 8 + ((az() * 16) | 0), 4);
  g.fillStyle = estalactitas;
  for (let x = 0; x < W; x += 14 + ((az() * 14) | 0)) {
    const alto = 10 + ((az() * 26) | 0), ancho = 10 + ((az() * 8) | 0);
    for (let j = 0; j < alto; j += 2) {
      const a = Math.max(2, Math.round(ancho * (1 - j / alto) / 2) * 2);
      g.fillRect(x + ((ancho - a) >> 1), j, a, 2);
    }
  }
  g.fillStyle = suelo; g.fillRect(0, 108, W, 36);
  g.fillStyle = lineas;
  g.fillRect(0, 108, W, 2);
  for (let y = 116; y < 144; y += 8) for (let x = (y % 16 ? 0 : 12); x < W; x += 24) g.fillRect(x, y, 12, 2);
  return o;
}
const FONDO_CUEVA    = crearFondo("#1c1030", "#2c1c48", "#3c2860", "#2a2a3a", "#4a4a68", 7);
const FONDO_JEFE     = crearFondo("#2a0808", "#4a1010", "#6a1c1c", "#3a1a1a", "#6a3030", 11);
const FONDO_GUARDIAN = crearFondo("#10202c", "#1c3444", "#2c4c64", "#222c36", "#445c78", 19);
const FONDO_LUZ      = crearFondo("#12304a", "#1c4668", "#58a0c8", "#1c3c4c", "#3c7090", 23);
const FONDO_CRIPTA   = crearFondo("#0a1c18", "#143228", "#24543f", "#1a2a26", "#34584a", 31);
const FONDO_VOLCAN   = crearFondo("#2c1006", "#4c2008", "#7c3810", "#3a1c0c", "#8a4a1c", 37);
const FONDOS = { cueva: FONDO_CUEVA, cripta: FONDO_CRIPTA, volcan: FONDO_VOLCAN };

function antorcha(x, y) {                     // antorcha con llama que parpadea
  const f = Math.floor(ui.t / 90) % 3;
  ctx.fillStyle = "rgba(252,152,56,0.05)"; ctx.fillRect(x - 34, y - 30, 76, 76);
  ctx.fillStyle = "rgba(252,152,56,0.06)"; ctx.fillRect(x - 22, y - 18, 52, 52);
  ctx.fillStyle = "rgba(252,200,56,0.07)"; ctx.fillRect(x - 12, y - 8, 32, 32);
  rect(x, y + 8, 4, 12, "#6c3c10"); rect(x - 2, y + 6, 8, 3, "#b87830");
  rect(x - 1, y - 2 - (f === 1 ? 2 : 0), 6, 9 + (f === 1 ? 2 : 0), "#d82800");
  rect(x, y + 1 - (f === 2 ? 2 : 0), 4, 6 + (f === 2 ? 2 : 0), "#fc9838");
  rect(x + 1, y + 4, 2, 3, "#fcd838");
}
function brillos(cx, cy) {                    // estrellitas que titilan
  for (let i = 0; i < 9; i++) {
    const ang = i * 0.7 + ui.t / 1800, r = 34 + (i * 11) % 22;
    const x = Math.round(cx + Math.cos(ang) * r * 1.25), y = Math.round(cy + Math.sin(ang) * r * 0.85);
    const t = Math.floor(ui.t / 160 + i) % 3;
    if (t === 2) continue;
    const c = i % 2 ? "#fcd838" : "#fcfcfc", s = t ? 1 : 2;
    rect(x - s, y - 3 * s, 2 * s, 6 * s, c); rect(x - 3 * s, y - s, 6 * s, 2 * s, c);
  }
}

/* ---------- Efectos visuales (cada uno recibe p: avance de 0 a 1) ---------- */
const POS = { heroe: [88, 130], aliada: [30, 126], enemigo: [216, 110] };
const colorArma = (a) => [PAL[(a.pal && a.pal.l) || "w"], PAL[(a.pal && a.pal.w) || "e"]];
const FX = {
  tajo: (c1, c2, g = 5) => (p) => {           // golpe de espada: rayas diagonales
    const n = Math.min(3, Math.floor(p * 4) + 1);
    for (let i = 0; i < n; i++) {
      const x = 184 + i * 14, f = Math.min(1, p * 2.2 - i * 0.25);
      if (f > 0) { linea(x, 36, x + 56 * f, 36 + 64 * f, g, c1); linea(x + 3, 38, x + 3 + 56 * f, 38 + 64 * f, 2, c2); }
    }
  },
  chispas: (cols, n = 26) => (p) => {         // explosión de pixelitos sobre el enemigo
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, r = 6 + p * (26 + (i * 7) % 24);
      rect(216 + Math.cos(a) * r, 70 + Math.sin(a) * r * 0.8, 5 - 2 * p, 5 - 2 * p, cols[i % cols.length]);
    }
  },
  bola: (p) => {                              // bola de fuego del héroe al enemigo
    const x = 112 + 104 * p, y = 92 - 30 * Math.sin(p * Math.PI), t = p > 0.85 ? 22 : 10;
    rect(x - t, y - t, t * 2, t * 2, Math.random() < 0.5 ? "#d82800" : "#fc9838");
    rect(x - t / 2, y - t / 2, t, t, "#fcd838");
  },
  llamarada: (p) => {                         // aliento del dragón hacia el héroe
    for (let i = 0; i < 46; i++) {
      const u = Math.random() * Math.min(1, p * 1.4);
      rect(190 - 100 * u + (Math.random() - 0.5) * 24 * u, 70 + 40 * u + (Math.random() - 0.5) * 30 * u,
           6 + 6 * u, 6 + 6 * u, azar(["#d82800", "#fc9838", "#fcd838"]));
    }
  },
  rayo: (p) => {                              // rayo que cae sobre el enemigo
    if (p > 0.85) return;
    let x = 216; const col = Math.random() < 0.5 ? "#fcfcfc" : "#fcd838";
    for (let y = 0; y < 100; y += 10) { const nx = 216 + (Math.random() - 0.5) * 36; linea(x, y, nx, y + 10, 4, col); x = nx; }
    if (p < 0.3) rect(0, 0, W, 144, "rgba(252,252,200,0.25)");
  },
  flecha: (p) => {                            // flecha de la doncella arquera
    const x = 50 + 150 * p, y = 104 - 30 * p;
    rect(x - 12, y, 14, 2, "#b87830"); rect(x + 2, y - 2, 4, 6, "#bcbcbc"); rect(x - 14, y - 2, 4, 2, "#58d854"); rect(x - 14, y + 2, 4, 2, "#58d854");
  },
  hielo: (p) => {                             // cristales de hielo
    for (let i = 0; i < 14; i++) {
      const x = 180 + (i * 17) % 72, y = 40 + (i * 29) % 64, s = (4 + (i % 3) * 3) * Math.min(1, p * 2);
      rect(x, y, s, s * 1.6, ["#3cbcfc", "#fcfcfc", "#38e0d0"][i % 3]);
    }
  },
  sanar: (x) => (p) => {                      // cruces verdes que suben (cura)
    for (let i = 0; i < 8; i++) {
      const px = x - 28 + (i * 9) % 56, py = 120 - p * 50 - (i * 7) % 26;
      rect(px, py - 3, 2, 8, "#58d854"); rect(px - 3, py, 8, 2, "#58d854");
    }
  },
  bomba: (p) => {                             // bomba que vuela y explota
    if (p < 0.55) { const q = p / 0.55; rect(112 + 104 * q, 100 - 50 * Math.sin(q * Math.PI), 10, 10, "#000"); rect(114 + 104 * q, 98 - 50 * Math.sin(q * Math.PI), 4, 3, "#fc9838"); }
    else for (let i = 0; i < 40; i++) {
      const q = (p - 0.55) / 0.45, a = i * 2.4, r = 4 + q * (22 + (i * 5) % 38);
      rect(216 + Math.cos(a) * r, 70 + Math.sin(a) * r, 8 - 4 * q, 8 - 4 * q, ["#fcd838", "#fc9838", "#d82800", "#fcfcfc"][i % 4]);
    }
  },
  temblor: (p) => {                           // piedras que caen
    for (let i = 0; i < 12; i++) rect(20 + (i * 53) % 280, ((p * 160 + i * 37) % 120), 6, 6, "#747474");
  },
};

/* ---------- Dibujo de cada pantalla ---------- */
const nodoX = (i) => 24 + i * 27;             // 0 = entrada de la zona · 1-9 = salas · 10 = salida

function hud() {                              // vida, magia, nivel y estados
  const e = ui.enemigo;
  if (e && e.hpMax) { texto(e.nombre, 8, 8, "#fcd838"); barra(8, 19, 112, e.hp, e.hpMax, "#58d854"); }
  texto("HP", 8, 33); barra(28, 34, 60, J.hp, J.hpMax, "#58d854"); texto(J.hp + "/" + J.hpMax, 94, 33);
  texto("MP", 8, 45); barra(28, 46, 60, J.mp, J.mpMax, "#3cbcfc"); texto(J.mp + "/" + J.mpMax, 94, 45);
  texto("NV" + J.nivel + " ORO " + J.oro, 8, 57, "#bcbcbc");
  if (J.veneno > 0) texto("VENENO", 128, 57, "#58d854");
  if (J.bendicion > 0 && ui.escena === "batalla") texto("BENDITO", 8, 69, "#fcd838");
}
function dibujarEscena() {
  const e = ui.enemigo;
  if (ui.escena === "titulo" || ui.escena === "fin") {
    const fondo = ui.escena === "fin" && !ui.ganado ? FONDO_JEFE : FONDO_CUEVA;
    ctx.drawImage(fondo, 0, 0);
    for (let y = 144; y < H; y += 36) ctx.drawImage(fondo, 0, 108, W, 36, 0, y, W, 36);
    antorcha(20, 40); antorcha(296, 40);
    return;
  }
  ctx.drawImage(ui.fondo, 0, 0);
  rect(0, 144, W, 96, "#0b0b13");
  antorcha(16, 44); antorcha(300, 44);
  if (ui.escena === "mapa") {                 // el camino por la zona
    const z = ZONAS[ui.zona], ult = SALAS_ZONA + 1;
    rect(nodoX(0), 100, nodoX(ult) - nodoX(0), 4, "#6c3c10");
    for (let i = 0; i <= ult; i++) {
      if (i === ult) {                        // al final: el dragón o la puerta a la zona siguiente
        if (ui.zona === ZONAS.length - 1) ctx.drawImage(SPR.dragon, nodoX(i) - 20, 66, 40, 40);
        else {
          rect(nodoX(i) - 10, 62, 20, 44, "#6c3c10"); rect(nodoX(i) - 7, 66, 14, 40, "#0b0b13");
          rect(nodoX(i) - 5, 64, 10, 4, "#0b0b13"); rect(nodoX(i) + 2, 88, 3, 3, "#fcd838");
        }
        continue;
      }
      const hecho = i < ui.sala, actual = i === ui.sala;
      rect(nodoX(i) - 6, 96, 12, 12, "#fff");
      rect(nodoX(i) - 4, 98, 8, 8, actual ? "#fcd838" : hecho ? "#58d854" : "#747474");
      if (i > ui.sala && i > 0) {
        const fuerte = i === z.guardian || i === z.jefe;
        texto(fuerte ? "!" : "?", nodoX(i) - 3, 84, fuerte ? "#d82800" : "#9c9c9c");
      }
    }
    texto("ZONA " + (ui.zona + 1) + " · " + z.nombre, W / 2, 114, "#fcd838", 8, true);
    const global = ui.zona * SALAS_ZONA + ui.sala;
    texto(ui.sala > SALAS_ZONA ? (ui.zona === ZONAS.length - 1 ? "GUARIDA" : "SALIDA") : ui.sala > 0 ? "SALA " + global + " DE " + SALAS : "ENTRADA", W / 2, 128, "#fff", 8, true);
    const salto = Math.round(Math.sin(ui.t / 160) * 2);
    ctx.drawImage(SPR.heroe, Math.round(ui.heroeX - 16), 58 + salto, 32, 32);
  } else {                                    // combate o encuentro
    const bob = Math.round(Math.sin(ui.t / 380));
    if (ui.heroeVisible) dibujarSprite(SPR.heroe, POS.heroe[0], POS.heroe[1], 4, bob > 0 ? 1 : 0);
    if (J.aliada && ui.heroeVisible) {
      dibujarSprite(SPR["doncella_" + J.aliada.id], POS.aliada[0], POS.aliada[1], 3, bob < 0 ? 1 : 0);
      texto(J.aliada.nombre, POS.aliada[0], POS.aliada[1] + 6, "#f8b8f8", 8, true);
    }
    if (e && ui.enemigoVisible) {
      const vuelo = e.vuela ? 12 + Math.round(Math.sin(ui.t / 200) * 4) : (Math.sin(ui.t / 450) > 0.6 ? 1 : 0);
      dibujarSprite(SPR[e.sprite], POS.enemigo[0], POS.enemigo[1], e.escala || 5, vuelo);
      if (e.brillo) brillos(216, 70);
      if (e.cargando && Math.floor(ui.t / 250) % 2) texto("¡PELIGRO!", 216, 4, "#d82800", 8, true);
      if (e.congelado) rect(216 - 40, 110 - 80, 80, 80, "rgba(60,188,252,0.30)");
    }
  }
  hud();
  if (ui.fx) ui.fx();
  const ahora = performance.now();
  ui.flotantes = ui.flotantes.filter((f) => ahora - f.t0 < 800);
  for (const f of ui.flotantes) texto(f.s, f.x, f.y - (ahora - f.t0) / 40, f.c, 16, true);
}
function dibujarPanel() {
  if (ui.escena !== "mapa" && ui.escena !== "batalla") return;
  if (ui.menu) {                              // menú de acciones + ficha del héroe
    caja(8, 152, 176, 80); caja(192, 152, 120, 80);
    ui.menu.items.forEach((it, i) => {
      const c = i % 2, f = (i / 2) | 0, x = 28 + c * 80, y = 166 + f * 20;
      const sel = i === ui.menu.cursor;
      if (sel) flecha(x - 14, y);
      texto(it.t, x, y, it.gris ? "#9c9c9c" : sel ? "#fcd838" : "#fff");
    });
    texto(J.arma.nombre, 204, 162, "#fcd838");
    texto("HP " + J.hp + "/" + J.hpMax, 204, 176); texto("MP " + J.mp + "/" + J.mpMax, 204, 190);
    texto("NV" + J.nivel + " POC" + J.pociones, 204, 204); texto("ORO " + J.oro, 204, 218);
  } else if (ui.msg) {
    caja(8, 152, 304, 80);
    const lineas = ajustarLineas(ui.msg.slice(0, Math.floor(ui.shown)), 34);
    lineas.forEach((l, i) => texto(l, 20, 164 + i * 14));
    if (ui.esperando && ui.shown >= ui.msg.length && Math.floor(ui.t / 300) % 2)
      { rect(292, 216, 8, 2, "#fff"); rect(294, 218, 4, 2, "#fff"); }
  }
}
function dibujarTitulo() {
  ctx.drawImage(SPR.dragon, 124, 76, 72, 72);
  texto("LA CUEVA", W / 2, 12, "#fc9838", 16, true);
  texto("DEL DRAGÓN", W / 2, 34, "#fc9838", 16, true);
  texto("AVENTURA POR TURNOS", W / 2, 56, "#bcbcbc", 8, true);
  [["heroe", 96], ["doncella_lirael", 136], ["doncella_selene", 184], ["doncella_aria", 224]]
    .forEach(([n, x]) => ctx.drawImage(SPR[n], x - 16, 148 + Math.round(Math.sin(ui.t / 300 + x)), 32, 32));
  if (ui.menu) {                              // elegir dónde empezar
    ui.menu.items.forEach((it, i) => {
      const y = 186 + i * 14, sel = i === ui.menu.cursor;
      if (sel) flecha(W / 2 - 92, y);
      texto(it.t, W / 2, y, sel ? "#fcd838" : "#fff", 8, true);
    });
  } else {
    if (Math.floor(ui.t / 500) % 2) texto("PULSA ENTER", W / 2, 188, "#fff", 8, true);
    texto("FLECHAS + ENTER, O CLIC", W / 2, 204, "#9c9c9c", 8, true);
  }
  texto("M SONIDO " + (silencio ? "NO" : "SÍ") + "  N MÚSICA " + (sinMusica ? "NO" : "SÍ"), W / 2, ui.menu ? 230 : 216, "#9c9c9c", 8, true);
  if (mejor && !ui.menu) texto("MEJOR: " + mejor + " ORO", W / 2, 228, "#fcd838", 8, true);
}
function dibujarFin() {
  const gano = ui.ganado;
  ctx.drawImage(SPR.heroe, 128, 36, 64, 64);
  if (J.aliada) ctx.drawImage(SPR["doncella_" + J.aliada.id], 84, 52, 48, 48);
  texto(gano ? "¡VICTORIA!" : "GAME OVER", W / 2, 10, gano ? "#fcd838" : "#d82800", 16, true);
  texto("ORO: " + J.oro, W / 2, 116, "#fff", 8, true);
  texto("NIVEL " + J.nivel + " · " + J.arma.nombre, W / 2, 132, "#bcbcbc", 8, true);
  texto("MEJOR: " + mejor, W / 2, 148, "#fcd838", 8, true);
  if (Math.floor(ui.t / 500) % 2) texto("PULSA ENTER", W / 2, 186, "#fff", 8, true);
}
let ultimo = performance.now();
function frame(ahora) {
  const dt = ahora - ultimo; ultimo = ahora; ui.t = ahora;
  if (ui.msg && ui.shown < ui.msg.length) {
    ui.shown = Math.min(ui.msg.length, ui.shown + dt * 0.04);
    const n = Math.floor(ui.shown);
    if (n > ui.nTec && n % 3 === 0 && ui.msg[n - 1] !== " ") SFX.tecla();
    ui.nTec = n;
  }
  ctx.save();
  if (ui.shake > 0) { ctx.translate(Math.round((Math.random() - 0.5) * 8), Math.round((Math.random() - 0.5) * 8)); ui.shake--; }
  dibujarEscena();
  ctx.restore();
  dibujarPanel();
  if (ui.escena === "titulo") dibujarTitulo();
  if (ui.escena === "fin") dibujarFin();
  requestAnimationFrame(frame);
}
