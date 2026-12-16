"use strict";
/* ==========================================================================
   DATOS DEL JUEGO  ·  js/datos.js
   Aquí está todo lo que se puede cambiar SIN tocar la lógica del juego:
   enemigos, armas, reliquias y doncellas. ¡Es el mejor sitio para empezar!

   Ejemplo: para añadir un enemigo, copia una línea de ENEMIGOS, cámbiale el
   nombre y los números, y reutiliza el sprite de otro (campo "sprite").
   ========================================================================== */

const W = 320, H = 240;                       // resolución "real" del juego
const SALAS = 7;                              // salas antes del dragón

/* Paleta de colores (cada letra es un color; los sprites se dibujan con estas letras) */
const PAL = {
  k: "#000000", w: "#fcfcfc", e: "#bcbcbc", E: "#747474",
  r: "#d82800", R: "#881400", o: "#fc9838", y: "#fcd838",
  g: "#58d854", G: "#007800", b: "#3cbcfc", B: "#0058f8",
  p: "#b058e8", P: "#6a2a9c", n: "#b87830", N: "#6c3c10",
  s: "#fcc8a0", c: "#38e0d0",
  h: "#fcd838", v: "#f8b8f8", V: "#d070d0", l: "#d8d8e8",   // h=pelo, v/V=vestido, l=hoja
};

/* ---------- ENEMIGOS ----------
   hp: vida · fuerza: daño máximo de su ataque · desde/hasta: en qué salas puede aparecer
   rasgo: veneno | doble | esquiva | robamp | blindado   ·   muerto: es un no-muerto
   vuela: flota en el aire */
const ENEMIGOS = [
  { nombre: "SLIME",       sprite: "slime",      hp: 11, fuerza: 4, desde: 1, hasta: 3, sonido: "slime" },
  { nombre: "MURCIÉLAGO",  sprite: "murcielago", hp: 10, fuerza: 5, desde: 1, hasta: 4, vuela: true, sonido: "murcielago" },
  { nombre: "ARAÑA",       sprite: "arana",      hp: 13, fuerza: 5, desde: 2, hasta: 5, rasgo: "veneno", sonido: "arana" },
  { nombre: "GOBLIN",      sprite: "goblin",     hp: 15, fuerza: 6, desde: 2, hasta: 5, sonido: "goblin" },
  { nombre: "LOBO",        sprite: "lobo",       hp: 17, fuerza: 6, desde: 3, hasta: 6, rasgo: "doble", sonido: "lobo" },
  { nombre: "ESQUELETO",   sprite: "esqueleto",  hp: 18, fuerza: 7, desde: 3, hasta: 7, muerto: true, sonido: "esqueleto" },
  { nombre: "FANTASMA",    sprite: "fantasma",   hp: 15, fuerza: 7, desde: 4, hasta: 7, rasgo: "esquiva", muerto: true, vuela: true, sonido: "fantasma" },
  { nombre: "ORCO",        sprite: "orco",       hp: 30, fuerza: 9, desde: 5, hasta: 7, sonido: "orco" },
  { nombre: "MAGO OSCURO", sprite: "mago",       hp: 22, fuerza: 8, desde: 5, hasta: 7, rasgo: "robamp", sonido: "mago" },
];
/* Jefes y enemigos especiales (carga = ataque terrible que avisa un turno antes) */
const MIMICO   = { nombre: "MÍMICO", sprite: "mimico", hp: 24, fuerza: 8, sonido: "mimico" };
const GUARDIAN = { nombre: "GOLEM", sprite: "golem", hp: 44, fuerza: 8, rasgo: "blindado", guardian: true, sonido: "golem",
  carga: { cada: 3, dano: [11, 15], aviso: "¡El GOLEM levanta sus enormes puños! ¡Prepárate: DEFENDER!",
           ataque: "¡El GOLEM golpea el suelo con furia!", fx: "temblor" } };
const DRAGON   = { nombre: "DRAGÓN", sprite: "dragon", hp: 110, fuerza: 11, jefe: true, sonido: "rugido",
  carga: { cada: 3, dano: [20, 26], aviso: "¡El DRAGÓN respira hondo y se llena de fuego! ¡Prepárate: DEFENDER!",
           ataque: "¡El DRAGÓN escupe una llamarada!", fx: "llamarada" } };

/* ---------- ARMAS MÁGICAS ----------
   dibujo: qué sprite usa · pal: cambia colores del sprite (letra → letra de PAL)
   dano: daño extra en cada ataque · efecto: poder especial */
const ARMAS = [
  { id: "vieja",  nombre: "ESPADA VIEJA",  dibujo: "espada", pal: { l: "E", w: "e" }, dano: 0,
    info: "Tu fiel espada de siempre." },
  { id: "fuego",  nombre: "ESPADA FUEGO",  dibujo: "espada", pal: { l: "o", w: "y" }, dano: 2, efecto: "quema",
    info: "+2 de daño. A veces quema al enemigo (+4 de daño)." },
  { id: "hielo",  nombre: "ESPADA HIELO",  dibujo: "espada", pal: { l: "b", w: "w" }, dano: 2, efecto: "hielo",
    info: "+2 de daño. A veces congela al enemigo y pierde su turno." },
  { id: "santa",  nombre: "ESPADA SANTA",  dibujo: "espada", pal: { l: "y", w: "w" }, dano: 3, efecto: "santa",
    info: "+3 de daño. Doble contra no-muertos. Cada golpe te cura 1 HP." },
  { id: "rayo",   nombre: "DAGA DEL RAYO", dibujo: "daga",   pal: { l: "y", w: "w" }, dano: 1, efecto: "critico",
    info: "+1 de daño. Un golpe crítico de cada tres." },
  { id: "titan",  nombre: "HACHA TITÁN",   dibujo: "hacha",  pal: {},                 dano: 5, efecto: "torpe",
    info: "+5 de daño, pero falla uno de cada cuatro golpes." },
  { id: "baculo", nombre: "BÁCULO ARCANO", dibujo: "baculo", pal: {},                 dano: 0, efecto: "magia",
    info: "La magia cuesta 2 MP en vez de 3 y hace +4 de daño." },
];

/* ---------- RELIQUIAS (se activan solas al encontrarlas) ---------- */
const RELIQUIAS = [
  { id: "anillo",  nombre: "ANILLO DE MANÁ",  dibujo: "anillo",  info: "Recuperas 1 MP al inicio de cada turno." },
  { id: "escudo",  nombre: "ESCUDO DE LUZ",   dibujo: "escudo",  info: "Todos los golpes te hacen 2 de daño menos." },
  { id: "amuleto", nombre: "AMULETO DE VIDA", dibujo: "amuleto", info: "+10 de vida máxima y te cura 10 HP." },
];

/* ---------- DONCELLAS ----------
   pal: colores de su pelo (h) y vestido (v, V)
   ayuda: lo que hace cuando va contigo en los combates */
const DONCELLAS = [
  { id: "lirael", nombre: "LIRAEL", rol: "SANADORA", pal: { h: "y", v: "w", V: "c" }, ayuda: "curar",
    frase: "Mis manos curan heridas y venenos. ¡Déjame acompañarte!" },
  { id: "selene", nombre: "SELENE", rol: "HECHICERA", pal: { h: "p", v: "P", V: "B" }, ayuda: "rayo",
    frase: "La magia de la cueva responde a mi voz. ¡Lucharé a tu lado!" },
  { id: "aria",   nombre: "ARIA",   rol: "ARQUERA",   pal: { h: "r", v: "g", V: "G" }, ayuda: "flecha",
    frase: "Mi arco nunca falla. ¡Te cubriré las espaldas!" },
];
const DONCELLA_LUNA = { id: "luna", nombre: "LUNA", rol: "GUARDIANA DE LA FUENTE", pal: { h: "w", v: "c", V: "b" } };
