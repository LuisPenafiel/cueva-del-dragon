"use strict";
/* ==========================================================================
   JUEGO  ·  js/juego.js
   Estado, controles y reglas. Gracias a async/await el juego se lee como una
   receta: "await say(...)" muestra un mensaje y espera a que pulses Enter.
     1. Estado        2. Controles        3. Herramientas
     4. Combate       5. Eventos          6. La partida
   ========================================================================== */

/* ---------- 1. ESTADO ---------- */
const J = {};                                 // el jugador
function nuevoJugador(zona = 0) {
  Object.assign(J, {
    hp: 30, hpMax: 30, mp: 10, mpMax: 10, nivel: 1, victorias: 0,
    pociones: 2, bombas: 1, elixires: 0, antidotos: 0, oro: 0,
    arma: ARMAS[0], armasVistas: ["vieja"], reliquias: [],
    aliada: null, defendiendo: false, veneno: 0, bendicion: 0,
  });
  if (zona > 0) {                             // empezar en una zona más avanzada: equipo a su altura
    const n = 1 + 3 * zona;                   // nivel inicial
    Object.assign(J, { nivel: n, victorias: 2 * (n - 1), hpMax: 30 + 4 * (n - 1), mpMax: 10 + (n - 1),
      pociones: 3 + zona, bombas: 2, elixires: 1, antidotos: 1 });
    J.hp = J.hpMax; J.mp = J.mpMax;
    const armas = ARMAS.filter((a) => a.id !== "vieja");
    const mia = armas[(zona * 2) % armas.length];
    J.arma = mia; J.armasVistas.push(mia.id);
  }
}
nuevoJugador();

const ui = {                                  // lo que el dibujo necesita saber
  escena: "titulo", fondo: FONDO_CUEVA, zona: 0, enemigo: null, sala: 0, heroeX: nodoX(0),
  msg: "", shown: 0, nTec: 0, esperando: null, menu: null,
  heroeVisible: true, enemigoVisible: true,
  shake: 0, fx: null, flotantes: [], t: 0, ganado: false,
};
let mejor = 0;
try { mejor = +localStorage.getItem("cueva8bit_mejor") || 0; } catch (e) {}

/* ---------- 2. CONTROLES: teclado, ratón y táctil ---------- */
function accionOk() {
  ac();
  if (ui.menu) {
    const m = ui.menu; ui.menu = null; ui.msg = ""; SFX.ok(); m.res(m.cursor); return;
  }
  if (ui.msg && ui.shown < ui.msg.length) { ui.shown = ui.msg.length; return; }   // saltar la escritura
  if (ui.esperando) { const r = ui.esperando; ui.esperando = null; SFX.ok(); r(); }
}
function mover(dx, dy) {
  const m = ui.menu; if (!m) return;
  const n = m.items.length, c = m.cursor;
  let nuevo = c;
  if (ui.escena === "titulo") nuevo = Math.max(0, Math.min(n - 1, c + (dy || dx)));   // lista vertical
  else {                                      // cuadrícula de 2 columnas
    if (dx < 0 && c % 2 === 1) nuevo = c - 1;
    if (dx > 0 && c % 2 === 0 && c + 1 < n) nuevo = c + 1;
    if (dy < 0 && c - 2 >= 0) nuevo = c - 2;
    if (dy > 0 && c + 2 < n) nuevo = c + 2;
  }
  if (nuevo !== c) { m.cursor = nuevo; SFX.mover(); }
}
addEventListener("keydown", (ev) => {
  ac();
  const k = ev.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "enter"].includes(k)) ev.preventDefault();
  if (k === "enter" || k === " " || k === "z") accionOk();
  else if (k === "arrowleft" || k === "a") mover(-1, 0);
  else if (k === "arrowright" || k === "d") mover(1, 0);
  else if (k === "arrowup" || k === "w") mover(0, -1);
  else if (k === "arrowdown" || k === "s") mover(0, 1);
  else if (k === "m") silencio = !silencio;
  else if (k === "n") sinMusica = !sinMusica;
});
function posicion(ev) {
  const r = cv.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height };
}
function opcionBajo(p) {
  if (!ui.menu) return -1;
  if (ui.escena === "titulo") return ui.menu.items.findIndex((_, i) => p.y >= 183 + i * 14 && p.y < 197 + i * 14);
  return ui.menu.items.findIndex((_, i) => {
    const x = 28 + (i % 2) * 80, y = 166 + ((i / 2) | 0) * 20;
    return p.x >= x - 16 && p.x < x + 66 && p.y >= y - 5 && p.y < y + 14;
  });
}
cv.addEventListener("pointermove", (ev) => {
  const i = opcionBajo(posicion(ev));
  if (i >= 0 && i !== ui.menu.cursor) { ui.menu.cursor = i; SFX.mover(); }
});
cv.addEventListener("pointerdown", (ev) => {
  const i = opcionBajo(posicion(ev));
  if (ui.menu) { if (i >= 0) { ui.menu.cursor = i; accionOk(); } } else accionOk();
});

/* ---------- 3. HERRAMIENTAS ---------- */
const curaPocion = () => Math.max(12, Math.round(J.hpMax * 0.3));   // la poción cura más según tu vida máxima
const fondoZona = () => FONDOS[ZONAS[ui.zona].fondo];
let sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const azar = (lista) => lista[Math.floor(Math.random() * lista.length)];

function say(texto) {                         // muestra un mensaje y espera a que pulses Enter
  return new Promise((res) => { ui.msg = texto; ui.shown = 0; ui.nTec = 0; ui.esperando = res; });
}
function esperarOk() { ui.msg = ""; return new Promise((res) => { ui.esperando = res; }); }
function choose(items) {                      // muestra un menú y devuelve la posición elegida
  return new Promise((res) => { ui.menu = { items, cursor: 0, res }; });
}
async function efecto(fx, ms) {               // reproduce una animación durante "ms" milisegundos
  const t0 = performance.now(); ui.fx = () => fx(Math.min(1, (performance.now() - t0) / ms));
  await sleep(ms); ui.fx = null;
}
function flota(s, x, y, c) { ui.flotantes.push({ s, x, y, c, t0: performance.now() }); }
async function parpadear(quien, veces = 3) {
  const clave = quien + "Visible";
  for (let i = 0; i < veces; i++) { ui[clave] = false; await sleep(70); ui[clave] = true; await sleep(70); }
}
function escenaEncuentro(sprite, extra = {}) {          // el héroe y "algo" frente a él (cofre, trampa, doncella...)
  ui.escena = "batalla"; ui.fondo = extra.fondo || fondoZona(); ui.heroeVisible = true; ui.enemigoVisible = true;
  ui.enemigo = { sprite, escala: extra.escala || 5, brillo: !!extra.brillo };
}

/* ---------- 4. COMBATE ---------- */
async function danarHeroe(d, frase) {
  if (J.defendiendo) d = Math.max(1, Math.floor(d / 2));
  if (J.reliquias.includes("escudo")) d = Math.max(1, d - 2);
  J.hp = Math.max(0, J.hp - d);
  SFX.golpe(); ui.shake = 12; flota("-" + d, POS.heroe[0], 60, "#d82800");
  await parpadear("heroe");
  await say(frase + " Pierdes " + d + " HP" + (J.defendiendo ? " (¡defendido!)." : "."));
  return d;
}
async function danarEnemigo(e, d, color = "#fcd838") {
  e.hp = Math.max(0, e.hp - d);
  SFX.golpe(); flota("-" + d, 216, 40, color);
  await parpadear("enemigo");
}

async function atacar(e) {
  const arma = J.arma, [c1, c2] = colorArma(arma);
  SFX.ataque(); await efecto(FX.tajo(c1, c2, arma.efecto === "torpe" ? 8 : 5), 280);
  if (arma.efecto === "torpe" && rnd(1, 4) === 1) {
    SFX.fallo(); await say("¡Fallas el golpe! El hacha pesa demasiado."); return;
  }
  if (e.rasgo === "esquiva" && rnd(1, 100) <= 35) {
    SFX.esquiva(); flota("FALLO", 216, 40, "#bcbcbc");
    await say("¡Tu golpe atraviesa a " + e.nombre + " como si fuera humo! (La magia sí le hace daño.)"); return;
  }
  let d = rnd(3, 8) + arma.dano + (J.nivel - 1) + (J.bendicion > 0 ? 3 : 0);
  if (J.bendicion > 0) J.bendicion--;
  const crit = rnd(1, arma.efecto === "critico" ? 3 : 8) === 1;
  if (crit) d *= 2;
  let extra = "";
  if (arma.efecto === "santa" && e.muerto) { d *= 2; extra += " ¡La luz sagrada lo abrasa!"; }
  if (e.rasgo === "blindado") { d = Math.max(1, d - 3); extra += " La piedra amortigua el golpe."; }
  if (arma.efecto === "quema" && rnd(1, 4) === 1) {
    d += 4; extra += " ¡Lo quemas!"; SFX.quema(); await efecto(FX.chispas(["#d82800", "#fc9838", "#fcd838"]), 300);
  }
  if (crit) SFX.critico();
  await danarEnemigo(e, d, crit ? "#fc9838" : undefined);
  if (arma.efecto === "santa") { J.hp = Math.min(J.hpMax, J.hp + 1); flota("+1", POS.heroe[0], 60, "#58d854"); SFX.santa(); }
  if (arma.efecto === "hielo" && e.hp > 0 && rnd(1, 4) === 1) {
    e.congelado = 1; extra += " ¡Lo congelas!"; SFX.hielo(); await efecto(FX.hielo, 350);
  }
  await say((crit ? "¡GOLPE CRÍTICO! " + d + " de daño." : "Atacas y haces " + d + " de daño.") + extra);
}
async function magia(e) {                     // devuelve true si gasta el turno
  const coste = J.arma.efecto === "magia" ? 2 : 3;
  if (J.mp < coste) { await say("¡No tienes MP suficiente!"); return false; }
  J.mp -= coste; SFX.magia(); await efecto(FX.bola, 500);
  SFX.fuego();
  const d = rnd(7, 12) + (J.nivel - 1) + (J.arma.efecto === "magia" ? 4 : 0);
  await danarEnemigo(e, d, "#fc9838");
  await say("¡BOLA DE FUEGO! " + d + " de daño.");
  return true;
}
async function menuObjeto(e) {                // devuelve true si gasta el turno
  const op = await choose([
    { t: "BOMBA x" + J.bombas, gris: J.bombas < 1 }, { t: "ELIXIR x" + J.elixires, gris: J.elixires < 1 },
    { t: "ANTÍD. x" + J.antidotos, gris: J.antidotos < 1 }, { t: "ATRÁS" },
  ]);
  if (op === 3) return false;
  if (op === 0) {
    if (J.bombas < 1) { await say("¡No te quedan bombas!"); return false; }
    J.bombas--; SFX.bomba(); await efecto(FX.bomba, 800); ui.shake = 14;
    const d = rnd(11, 16) + (J.nivel - 1); await danarEnemigo(e, d, "#fc9838");
    await say("¡BOOOM! La bomba le hace " + d + " de daño."); return true;
  }
  if (op === 1) {
    if (J.elixires < 1) { await say("¡No te quedan elixires!"); return false; }
    J.elixires--; J.mp = J.mpMax; SFX.curar(); flota("MP", POS.heroe[0], 60, "#3cbcfc");
    await say("Bebes un elixir azul: ¡MP al máximo!"); return true;
  }
  if (J.antidotos < 1) { await say("¡No te quedan antídotos!"); return false; }
  if (J.veneno < 1) { await say("No estás envenenado."); return false; }
  J.antidotos--; J.veneno = 0; SFX.curar(); await say("Tomas el antídoto: ¡el veneno desaparece!"); return true;
}
async function aliadaActua(e) {               // la doncella ayuda después de tu acción
  const a = J.aliada; if (!a || e.hp <= 0) return;
  const b = Math.floor((J.nivel - 1) / 2);     // las doncellas también mejoran con tu nivel
  if (a.ayuda === "flecha") {
    SFX.flecha(); await efecto(FX.flecha, 350);
    const d = rnd(3, 5) + b; await danarEnemigo(e, d, "#58d854");
    await say(a.nombre + " dispara una flecha: " + d + " de daño.");
  } else if (a.ayuda === "rayo") {
    if (rnd(1, 2) === 1) {
      SFX.rayo(); await efecto(FX.rayo, 300);
      const d = rnd(5, 8) + b; await danarEnemigo(e, d, "#fcd838");
      await say("¡" + a.nombre + " lanza un rayo! " + d + " de daño.");
    } else {
      J.mp = Math.min(J.mpMax, J.mp + 2); SFX.curar(); flota("+2 MP", POS.heroe[0], 60, "#3cbcfc");
      await say(a.nombre + " te presta su magia: +2 MP.");
    }
  } else if (J.hp < J.hpMax || J.veneno > 0) {
    const c = Math.min(rnd(3, 5) + b, J.hpMax - J.hp), curaVeneno = J.veneno > 0;
    J.hp += c; J.veneno = 0; SFX.curar(); await efecto(FX.sanar(POS.heroe[0]), 400); flota("+" + c, POS.heroe[0], 60, "#58d854");
    await say(a.nombre + " cura tus heridas: +" + c + " HP" + (curaVeneno ? " y limpia el veneno." : "."));
  }
}
async function turnoEnemigo(e, turnos) {
  if (e.congelado) { e.congelado = 0; await say("¡" + e.nombre + " sigue congelado y no puede moverse!"); return; }
  const c = e.carga;
  if (c && e.cargando) {                      // el ataque terrible que avisó antes
    e.cargando = false; await say(c.ataque);
    if (c.fx === "llamarada") { SFX.fuego(); await efecto(FX.llamarada, 700); }
    else if (c.fx === "rayo") { SFX.rayo(); ui.shake = 20; await efecto(FX.rayo, 500); }
    else { SFX.temblor(); ui.shake = 25; await efecto(FX.temblor, 600); }
    await danarHeroe(rnd(c.dano[0], c.dano[1]), c.fx === "llamarada" ? "El fuego te envuelve." : c.fx === "rayo" ? "La energía oscura te atraviesa." : "El golpe te lanza por los aires.");
  } else if (c && turnos % c.cada === 0) {    // se prepara: aviso para que uses DEFENDER
    e.cargando = true; SFX.alarma(); ui.shake = 20; await say(c.aviso);
  } else if (e.rasgo === "doble") {           // el lobo muerde dos veces
    for (let i = 0; i < 2 && J.hp > 0; i++) { SFX.ataque(); await sleep(100); await danarHeroe(rnd(1, e.fuerza - 1), e.nombre + " te muerde."); }
  } else {
    SFX.ataque(); await sleep(150);
    const dano = await danarHeroe(rnd(e.jefe || e.guardian ? Math.ceil(e.fuerza / 5) : 1, e.fuerza), e.nombre + " te ataca.");
    if (e.rasgo === "chupa" && e.hp < e.hpMax) {
      const c = Math.min(Math.ceil(dano / 2), e.hpMax - e.hp); e.hp += c; SFX.robo(); flota("+" + c, 216, 40, "#d82800");
      await say("¡" + e.nombre + " chupa tu sangre y recupera " + c + " HP!");
    }
    if (e.rasgo === "veneno" && J.hp > 0 && J.veneno === 0 && rnd(1, 2) === 1) {
      J.veneno = 3; SFX.veneno(); await say("¡La picadura te envenena! Perderás vida cada turno (usa un antídoto).");
    }
    if (e.rasgo === "robamp" && J.hp > 0 && J.mp > 0 && rnd(1, 2) === 1) {
      const r = Math.min(2, J.mp); J.mp -= r; SFX.robo(); await say("¡" + e.nombre + " te roba " + r + " MP!");
    }
  }
}

async function combate(e, intro) {            // devuelve 'ganado', 'huido' o 'muerto'
  ui.escena = "batalla"; ui.enemigo = e; ui.enemigoVisible = true; ui.heroeVisible = true; ui.fx = null;
  ui.fondo = e.jefe ? FONDO_JEFE : e.guardian ? FONDO_GUARDIAN : fondoZona();
  e.hpMax = e.hp; e.escala = e.escala || (e.jefe ? 4 : e.guardian ? 5 : 5);
  musica(e.jefe || e.guardian ? "jefe" : "batalla");
  sonidoDe(e);
  if (intro !== null) await say(intro || "¡Aparece " + (e.jefe ? "el " : "un ") + e.nombre + "!");
  let turnos = 0, resultado;
  while (true) {
    J.defendiendo = false;
    const coste = J.arma.efecto === "magia" ? 2 : 3;
    const op = await choose([
      { t: "ATACAR" }, { t: "MAGIA", gris: J.mp < coste }, { t: "DEFENDER" },
      { t: "POCIÓN", gris: J.pociones < 1 }, { t: "OBJETO" }, { t: "HUIR" },
    ]);
    let gasta = true;
    if (op === 0) await atacar(e);
    else if (op === 1) gasta = await magia(e);
    else if (op === 2) {
      J.defendiendo = true; J.mp = Math.min(J.mpMax, J.mp + 1); SFX.escudo();
      await say("Te proteges con el escudo. El próximo golpe dolerá la mitad. (+1 MP)");
    } else if (op === 3) {
      if (J.pociones < 1) { await say("¡No te quedan pociones!"); gasta = false; }
      else {
        J.pociones--; const cura = Math.min(curaPocion(), J.hpMax - J.hp); J.hp += cura;
        SFX.curar(); flota("+" + cura, POS.heroe[0], 60, "#58d854");
        await say("Bebes una poción y recuperas " + cura + " HP.");
      }
    } else if (op === 4) gasta = await menuObjeto(e);
    else {
      if (e.jefe || e.guardian) { await say("¡No puedes huir de " + e.nombre + "!"); gasta = false; }
      else if (rnd(1, 6) >= 4) { await say("¡Escapas corriendo!"); resultado = "huido"; break; }
      else await say("¡No consigues escapar!");
    }
    if (!gasta) continue;
    if (e.hp > 0) await aliadaActua(e);
    if (e.hp <= 0) {                          // el enemigo cae
      await parpadear("enemigo", 5); ui.enemigoVisible = false;
      await say("¡" + e.nombre + " derrotado!"); resultado = "ganado"; break;
    }
    turnos++;
    await turnoEnemigo(e, turnos);
    if (J.veneno > 0 && J.hp > 0) {
      J.veneno--; J.hp = Math.max(0, J.hp - 2); SFX.veneno(); flota("-2", POS.heroe[0], 60, "#58d854");
      await say("El veneno te hace 2 de daño." + (J.veneno === 0 ? " Por fin se disipa." : ""));
    }
    if (e.rasgo === "regenera" && e.hp > 0 && e.hp < e.hpMax) {
      const c = Math.min(Math.ceil(e.hpMax * 0.07), e.hpMax - e.hp); e.hp += c; flota("+" + c, 216, 40, "#58d854"); SFX.curar();
      await say("¡" + e.nombre + " regenera sus heridas! (+" + c + " HP)");
    }
    if (J.reliquias.includes("anillo") && J.hp > 0) J.mp = Math.min(J.mpMax, J.mp + 1);
    if (J.hp <= 0) { resultado = "muerto"; break; }
  }
  J.veneno = 0; J.defendiendo = false; ui.fx = null;
  return resultado;
}

/* ---------- 5. EVENTOS DE SALA ---------- */
async function darObjeto() {                  // regalo al azar
  const tipo = azar(["pocion", "pocion", "bomba", "elixir", "antidoto"]);
  SFX.objeto();
  if (tipo === "pocion") { J.pociones++; await say("Encuentras una poción."); }
  else if (tipo === "bomba") { J.bombas++; await say("Encuentras una bomba."); }
  else if (tipo === "elixir") { J.elixires++; await say("Encuentras un elixir de maná."); }
  else { J.antidotos++; await say("Encuentras un antídoto."); }
}
async function subirNivel() {
  J.nivel++; J.hpMax += 4; J.mpMax += 1;
  J.hp = Math.min(J.hpMax, J.hp + 6); J.mp = Math.min(J.mpMax, J.mp + 2);
  SFX.nivel(); flota("¡NIVEL " + J.nivel + "!", POS.heroe[0], 50, "#fcd838");
  await say("¡SUBES AL NIVEL " + J.nivel + "! +4 de vida máxima, +1 de magia máxima y +1 de daño.");
}
async function recompensa(e) {                // lo que ganas al vencer a un enemigo
  const oro = rnd(1, 6) * 10 + e.fuerza * 3 + (e.oroExtra || 0);
  J.oro += oro; J.mp = Math.min(J.mpMax, J.mp + 2); SFX.moneda();
  await say("¡Victoria! Encuentras " + oro + " monedas de oro. (+2 MP)");
  if (rnd(1, 100) <= 35) await darObjeto();
  J.victorias += e.guardian || e.jefe ? 2 : 1;
  while (J.victorias >= J.nivel * 2) await subirNivel();
}
async function encontrarMagia() {             // un arma mágica o una reliquia
  const armas = ARMAS.filter((a) => !J.armasVistas.includes(a.id));
  const reliq = RELIQUIAS.filter((r) => !J.reliquias.includes(r.id));
  if (!armas.length && !reliq.length) { J.oro += 100; SFX.moneda(); await say("Hay un montón de joyas: +100 de oro."); return; }
  const esArma = armas.length && (!reliq.length || rnd(1, 100) <= 60);
  if (esArma) {
    const a = azar(armas); J.armasVistas.push(a.id);
    escenaEncuentro("arma_" + a.id, { escala: 6, brillo: true }); SFX.equipar();
    await say("¡Un arma mágica! " + a.nombre + ". " + a.info);
    const op = await choose([{ t: "EQUIPAR" }, { t: "DEJAR" }]);
    if (op === 0) { J.arma = a; SFX.equipar(); await say("Equipas " + a.nombre + ". ¡Se nota su poder!"); }
    else await say("Guardas el arma en la mochila... y sigues con la tuya.");
  } else {
    const r = azar(reliq); J.reliquias.push(r.id);
    escenaEncuentro("reliquia_" + r.id, { escala: 6, brillo: true }); SFX.equipar();
    if (r.id === "amuleto") { J.hpMax += 10; J.hp = Math.min(J.hpMax, J.hp + 10); }
    await say("¡Una reliquia mágica! " + r.nombre + ". " + r.info);
  }
}
async function eventoTesoro() {
  escenaEncuentro("cofre"); SFX.cofre();
  if (rnd(1, 100) <= 20) {                    // ¡es un mímico!
    await say("¡Un cofre! Te acercas con cuidado...");
    ui.shake = 15; sonidoDe(MIMICO);
    await say("¡Era un MÍMICO! ¡El cofre te enseña los dientes!");
    const m = { ...MIMICO, oroExtra: 50 };
    const r = await combate(m, null);
    if (r === "ganado") { await recompensa(m); await encontrarMagia(); }
    return r;
  }
  const oro = rnd(1, 6) * 15; J.oro += oro; J.pociones++;
  await say("¡Un cofre! Dentro hay " + oro + " monedas de oro y una poción.");
  if (rnd(1, 100) <= 30) await encontrarMagia();
}
async function eventoTrampa() {
  escenaEncuentro("pinchos");
  await say("¡Has pisado una trampa de pinchos!");
  J.defendiendo = false; await danarHeroe(rnd(2, 5), "Los pinchos te hieren.");
}
async function eventoCurandero() {
  escenaEncuentro("curandero"); SFX.curar();
  const cura = Math.min(Math.max(10, Math.round(J.hpMax * 0.45)), J.hpMax - J.hp), mpExtra = Math.max(4, Math.round(J.mpMax * 0.4));
  J.hp += cura; J.mp = Math.min(J.mpMax, J.mp + mpExtra);
  flota("+" + cura, POS.heroe[0], 60, "#58d854");
  await say("Un anciano curandero te ofrece un remedio: +" + cura + " HP y +" + mpExtra + " MP.");
}
async function eventoDoncella(libres) {       // rescatas a una doncella (una distinta en cada zona)
  const d = libres.length ? libres.splice(rnd(0, libres.length - 1), 1)[0] : azar(DONCELLAS);
  escenaEncuentro("doncella_" + d.id, { fondo: FONDO_LUZ, brillo: true }); musica("doncella"); SFX.doncella();
  await say("En una celda oculta ves a una doncella encadenada: " + d.nombre + ", la " + d.rol.toLowerCase() + ".");
  SFX.ataque(); ui.shake = 8;
  await say("¡Rompes sus cadenas! Ella te sonríe: «" + d.frase + "»");
  const ayuda = { curar: "Te curará en cada turno y limpiará el veneno.", rayo: "Lanzará rayos o te prestará su magia.", flecha: "Disparará flechas a tus enemigos." }[d.ayuda];
  if (J.aliada && J.aliada.id !== d.id) {     // ya viajabas con otra: eliges con quién seguir
    await say(d.nombre + " quiere acompañarte, pero " + J.aliada.nombre + " ya viaja contigo. " + ayuda);
    const op = await choose([{ t: "CON " + d.nombre }, { t: "CON " + J.aliada.nombre }]);
    if (op === 0) { J.aliada = d; SFX.equipar(); await say("¡" + d.nombre + " se une a tu aventura!"); }
    else await say(d.nombre + " lo entiende y te desea suerte. «¡Volveremos a vernos!»");
    return;
  }
  J.aliada = d; SFX.equipar();
  await say("¡" + d.nombre + " se une a tu aventura! " + ayuda);
}
async function eventoSantuario() {            // antes del dragón: la guardiana de la fuente te bendice
  escenaEncuentro("doncella_luna", { fondo: FONDO_LUZ, brillo: true }); musica("doncella"); SFX.doncella();
  await say("Una fuente de luz brilla en la última sala antes del dragón. " + DONCELLA_LUNA.nombre + ", " + DONCELLA_LUNA.rol.toLowerCase() + ", te espera.");
  J.hp = J.hpMax; J.mp = J.mpMax; J.veneno = 0; J.bombas++; J.elixires++; J.bendicion = 3;
  SFX.curar(); await efecto(FX.sanar(POS.heroe[0]), 500);
  await say("«Que la luz te proteja del dragón.» ¡HP y MP al máximo! Recibes una bomba y un elixir, y tus 3 próximos ataques serán más fuertes.");
}
async function eventoMonstruo(sala) {
  const mult = ZONAS[ui.zona].mult;           // los enemigos normales son más fuertes en cada zona
  const base = azar(ENEMIGOS.filter((x) => sala >= x.desde && sala <= x.hasta));
  const e = { ...base, hp: Math.round(base.hp * mult), fuerza: Math.round(base.fuerza * mult) };
  const r = await combate(e);
  if (r === "ganado") await recompensa(e);
  return r;
}
async function eventoJefe(e0) {               // guardián o jefe de una zona: siempre deja un tesoro mágico
  const e = { ...e0, carga: { ...e0.carga } };
  const r = await combate(e, e0.intro);
  if (r === "ganado") { await recompensa(e); await encontrarMagia(); }
  return r;
}

/* ---------- 6. LA PARTIDA ---------- */
async function caminar(desde, hasta) {        // el héroe camina por el mapa
  const x0 = nodoX(desde), x1 = nodoX(hasta);
  for (let i = 0; i <= 20; i++) { ui.heroeX = x0 + (x1 - x0) * i / 20; if (i % 5 === 0) SFX.paso(); await sleep(30); }
}
function planDeZona(z) {                      // qué pasa en cada sala (r = 1..9) de la zona z
  const Z = ZONAS[z], sorteo = ["monstruo", "monstruo", "monstruo", "tesoro", "tesoro", "trampa", "curandero"];
  const plan = {};
  for (let r = 1; r <= SALAS_ZONA; r++) plan[r] = azar(sorteo);
  plan[1] = "monstruo"; plan[azar([2, 3])] = "doncella"; plan[Z.guardian] = "guardian";
  plan[Z.jefe] = "jefe"; plan[Z.curandero] = "curandero"; plan[6] = "tesoro";
  if (z === ZONAS.length - 1) plan[SALAS_ZONA] = "santuario";
  return plan;
}
async function partida(zonaInicial = 0) {     // una partida completa; devuelve true si ganas
  nuevoJugador(zonaInicial); ui.heroeX = nodoX(0);
  const libres = DONCELLAS.slice();           // en cada zona rescatas a una doncella distinta
  if (zonaInicial > 0) { J.aliada = libres.splice(rnd(0, libres.length - 1), 1)[0]; }
  for (let z = zonaInicial; z < ZONAS.length; z++) {
    const Z = ZONAS[z], plan = planDeZona(z);
    ui.zona = z; ui.escena = "mapa"; ui.enemigo = null; ui.fondo = fondoZona(); ui.sala = 0; ui.heroeX = nodoX(0); musica(Z.musica);
    await say("ZONA " + (z + 1) + ": " + Z.nombre + ". " + Z.frase);
    for (let r = 1; r <= SALAS_ZONA; r++) {
      ui.escena = "mapa"; ui.enemigo = null; ui.fondo = fondoZona(); ui.sala = r - 1; musica(Z.musica);
      await caminar(r - 1, r); ui.sala = r;
      const sala = z * SALAS_ZONA + r, ev = plan[r];
      if (ev === "monstruo") await eventoMonstruo(sala);
      else if (ev === "tesoro") await eventoTesoro();
      else if (ev === "trampa") await eventoTrampa();
      else if (ev === "curandero") await eventoCurandero();
      else if (ev === "doncella") await eventoDoncella(libres);
      else if (ev === "guardian") await eventoJefe(GUARDIANES[z]);
      else if (ev === "jefe") await eventoJefe(JEFES[z]);
      else await eventoSantuario();
      if (J.hp <= 0) return false;
    }
    ui.escena = "mapa"; ui.enemigo = null; ui.fondo = z === ZONAS.length - 1 ? FONDO_JEFE : fondoZona(); ui.sala = SALAS_ZONA; musica(Z.musica);
    await caminar(SALAS_ZONA, SALAS_ZONA + 1); ui.sala = SALAS_ZONA + 1;
    if (z < ZONAS.length - 1) await say("¡Cruzas la puerta de piedra! Sientes que algo más grande te espera al otro lado...");
  }
  const dragon = { ...DRAGON, carga: { ...DRAGON.carga } };
  const r = await combate(dragon, "La guarida final... ¡Un DRAGÓN guarda el tesoro!");
  if (r !== "ganado") return false;
  J.oro += 500; SFX.moneda();
  await say("¡HAS DERROTADO AL DRAGÓN! +500 de oro.");
  return true;
}

async function main() {
  try { await document.fonts.load(FUENTE(8)); await document.fonts.load(FUENTE(16)); } catch (e) {}
  requestAnimationFrame(frame);
  while (true) {
    ui.escena = "titulo"; ui.msg = ""; ui.menu = null; nuevoJugador(); musica("titulo");
    const op = await choose([{ t: "NUEVA AVENTURA" }, { t: "ZONA 2: " + ZONAS[1].nombre }, { t: "ZONA 3: " + ZONAS[2].nombre }]);
    ui.menu = null;
    const gano = await partida(op);
    musica(null); if (gano) SFX.victoria(); else SFX.derrota();
    ui.ganado = gano; ui.escena = "fin"; ui.msg = ""; ui.enemigo = null;
    if (J.oro > mejor) { mejor = J.oro; try { localStorage.setItem("cueva8bit_mejor", mejor); } catch (e) {} }
    setTimeout(() => musica("titulo"), 2600);
    await esperarOk();
  }
}
main();
