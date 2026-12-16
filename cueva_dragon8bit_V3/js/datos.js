"use strict";
/* ==========================================================================
   DATOS DEL JUEGO  ·  js/datos.js
   Aquí está todo lo que se puede cambiar SIN tocar la lógica del juego:
   enemigos, armas, reliquias y doncellas. ¡Es el mejor sitio para empezar!

   Ejemplo: para añadir un enemigo, copia una línea de ENEMIGOS, cámbiale el
   nombre y los números, y reutiliza el sprite de otro (campo "sprite").
   ========================================================================== */

const W = 320, H = 240;                       // resolución "real" del juego
const SALAS_ZONA = 9;                         // salas de cada zona
const SALAS = SALAS_ZONA * 3;                 // 27 salas antes del dragón

/* ---------- ZONAS ----------
   mult: lo fuertes que son los enemigos normales de esa zona (1 = normales)
   fondo / musica: cómo se ven y suenan · guardian: sala del jefe intermedio
   jefe: sala del jefe de la zona · curandero: sala donde descansas (en la última zona hay santuario) */
const ZONAS = [
  { nombre: "LA CUEVA",   fondo: "cueva",  musica: "cueva",  mult: 1.0, guardian: 5, jefe: 9, curandero: 8,
    frase: "Una cueva oscura y húmeda. ¡Aquí empieza tu aventura!" },
  { nombre: "LA CRIPTA",  fondo: "cripta", musica: "cripta", mult: 1.5, guardian: 5, jefe: 9, curandero: 8,
    frase: "Una cripta antigua. Los no-muertos duermen entre las tumbas..." },
  { nombre: "EL VOLCÁN",  fondo: "volcan", musica: "volcan", mult: 2.1, guardian: 5, jefe: 8, curandero: 7,
    frase: "El aire quema. Estás en las entrañas del volcán, cerca del dragón." },
];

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
   hp: vida · fuerza: daño máximo de su ataque · desde/hasta: en qué salas (1-27) puede aparecer
   rasgo: veneno | doble | esquiva | robamp | blindado | chupa | regenera
   muerto: es un no-muerto · vuela: flota en el aire
   repinta: reutiliza el dibujo de "base" con otros colores (así no hay que dibujar de nuevo)
   Los enemigos normales se hacen más fuertes en cada zona (mult de ZONAS). */
const ENEMIGOS = [
  // --- Zona 1: la cueva (salas 1-9) ---
  { nombre: "SLIME",       sprite: "slime",      hp: 11, fuerza: 4, desde: 1,  hasta: 5,  sonido: "slime" },
  { nombre: "MURCIÉLAGO",  sprite: "murcielago", hp: 10, fuerza: 5, desde: 1,  hasta: 7,  vuela: true, sonido: "murcielago" },
  { nombre: "ARAÑA",       sprite: "arana",      hp: 13, fuerza: 5, desde: 2,  hasta: 12, rasgo: "veneno", sonido: "arana" },
  { nombre: "GOBLIN",      sprite: "goblin",     hp: 15, fuerza: 6, desde: 2,  hasta: 10, sonido: "goblin" },
  { nombre: "LOBO",        sprite: "lobo",       hp: 17, fuerza: 6, desde: 5,  hasta: 13, rasgo: "doble", sonido: "lobo" },
  // --- Zona 2: la cripta (salas 10-18) ---
  { nombre: "ESQUELETO",   sprite: "esqueleto",  hp: 18, fuerza: 7, desde: 6,  hasta: 18, muerto: true, sonido: "esqueleto" },
  { nombre: "FANTASMA",    sprite: "fantasma",   hp: 15, fuerza: 7, desde: 10, hasta: 22, rasgo: "esquiva", muerto: true, vuela: true, sonido: "fantasma" },
  { nombre: "ZOMBI",       sprite: "zombi",      hp: 24, fuerza: 8, desde: 10, hasta: 18, muerto: true, sonido: "zombi",
    base: "esqueleto", repinta: { w: "g", e: "G", E: "G" } },
  { nombre: "VAMPIRO",     sprite: "vampiro",    hp: 18, fuerza: 8, desde: 11, hasta: 27, rasgo: "chupa", vuela: true, sonido: "vampiro",
    base: "murcielago", repinta: { p: "E", P: "R", r: "y" } },
  { nombre: "BRUJA",       sprite: "bruja",      hp: 20, fuerza: 8, desde: 12, hasta: 20, rasgo: "veneno", sonido: "bruja",
    base: "mago", repinta: { P: "G", p: "g", y: "r" } },
  { nombre: "ORCO",        sprite: "orco",       hp: 30, fuerza: 9, desde: 13, hasta: 27, sonido: "orco" },
  { nombre: "MAGO OSCURO", sprite: "mago",       hp: 22, fuerza: 8, desde: 14, hasta: 27, rasgo: "robamp", sonido: "mago" },
  // --- Zona 3: el volcán (salas 19-27) ---
  { nombre: "SLIME LAVA",  sprite: "lava",       hp: 26, fuerza: 7, desde: 19, hasta: 27, rasgo: "blindado", sonido: "lava",
    base: "slime", repinta: { g: "o", G: "r", w: "y" } },
  { nombre: "SALAMANDRA",  sprite: "salamandra", hp: 20, fuerza: 8, desde: 19, hasta: 27, rasgo: "doble", sonido: "salamandra",
    base: "lobo", repinta: { E: "r", e: "o" } },
  { nombre: "DIABLILLO",   sprite: "diablillo",  hp: 18, fuerza: 8, desde: 19, hasta: 27, rasgo: "robamp", sonido: "diablillo",
    base: "goblin", repinta: { g: "r", G: "R" } },
  { nombre: "TROLL",       sprite: "troll",      hp: 34, fuerza: 9, desde: 20, hasta: 27, rasgo: "regenera", sonido: "troll",
    base: "orco", repinta: { G: "E", E: "e", r: "y" } },
];
/* Jefes y enemigos especiales (carga = ataque terrible que avisa un turno antes)
   guardian: jefe intermedio de cada zona · jefe: jefe de zona · siempre dejan un tesoro mágico */
const MIMICO   = { nombre: "MÍMICO", sprite: "mimico", hp: 24, fuerza: 8, sonido: "mimico" };
const GUARDIANES = [
  { nombre: "GOLEM", sprite: "golem", hp: 44, fuerza: 8, rasgo: "blindado", guardian: true, sonido: "golem",
    intro: "¡Un GOLEM de piedra bloquea el paso! Es el guardián de la cueva.",
    carga: { cada: 3, dano: [11, 15], aviso: "¡El GOLEM levanta sus enormes puños! ¡Prepárate: DEFENDER!",
             ataque: "¡El GOLEM golpea el suelo con furia!", fx: "temblor" } },
  { nombre: "ARAÑA REINA", sprite: "arana_reina", hp: 78, fuerza: 10, rasgo: "veneno", guardian: true, sonido: "arana", escala: 6,
    base: "arana", repinta: { P: "R", E: "y", r: "w" },
    intro: "¡Telas gigantes cubren la sala! La ARAÑA REINA baja del techo...",
    carga: { cada: 3, dano: [14, 19], aviso: "¡La ARAÑA REINA teje una red enorme! ¡Prepárate: DEFENDER!",
             ataque: "¡La ARAÑA REINA se lanza sobre ti!", fx: "temblor" } },
  { nombre: "GOLEM LAVA", sprite: "golem_lava", hp: 115, fuerza: 13, rasgo: "blindado", guardian: true, sonido: "golem",
    base: "golem", repinta: { e: "o", E: "R", c: "y", G: "y" },
    intro: "¡El suelo tiembla! Un GOLEM de lava rocosa te corta el camino.",
    carga: { cada: 3, dano: [20, 27], aviso: "¡El GOLEM LAVA se pone al rojo vivo! ¡Prepárate: DEFENDER!",
             ataque: "¡El GOLEM LAVA lanza una explosión de magma!", fx: "llamarada" } },
];
const JEFES = [
  { nombre: "REY GOBLIN", sprite: "rey_goblin", hp: 64, fuerza: 10, jefe: true, sonido: "rugido", escala: 5,
    base: "goblin", repinta: { n: "y", g: "G", G: "g" },
    intro: "¡El REY GOBLIN, con su corona de oro, te desafía!",
    carga: { cada: 3, dano: [12, 16], aviso: "¡El REY GOBLIN alza su enorme maza! ¡Prepárate: DEFENDER!",
             ataque: "¡El REY GOBLIN machaca el suelo!", fx: "temblor" } },
  { nombre: "NECROMANTE", sprite: "necromante", hp: 125, fuerza: 12, rasgo: "robamp", jefe: true, sonido: "fantasma", escala: 5,
    base: "mago", repinta: { P: "E", p: "e", y: "r" },
    intro: "¡El NECROMANTE alza a los muertos de sus tumbas!",
    carga: { cada: 3, dano: [19, 26], aviso: "¡El NECROMANTE reúne energía oscura! ¡Prepárate: DEFENDER!",
             ataque: "¡El NECROMANTE lanza un rayo oscuro!", fx: "rayo" } },
  { nombre: "DEMONIO", sprite: "demonio", hp: 175, fuerza: 14, jefe: true, sonido: "rugido", escala: 5,
    base: "orco", repinta: { G: "r", E: "R", w: "y", n: "R", N: "k", r: "y" },
    intro: "¡Un DEMONIO de fuego surge de la lava! Es el guardián del dragón.",
    carga: { cada: 3, dano: [25, 34], aviso: "¡El DEMONIO inhala fuego! ¡Prepárate: DEFENDER!",
             ataque: "¡El DEMONIO escupe una columna de fuego!", fx: "llamarada" } },
];
const DRAGON   = { nombre: "DRAGÓN", sprite: "dragon", hp: 260, fuerza: 16, jefe: true, final: true, sonido: "rugido",
  carga: { cada: 3, dano: [32, 44], aviso: "¡El DRAGÓN respira hondo y se llena de fuego! ¡Prepárate: DEFENDER!",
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
