"use strict";
/* ==========================================================================
   SPRITES  ·  js/sprites.js
   Cada dibujo se escribe con letras (cada letra = un color de PAL, "." = vacío).
   Solo dibujamos la MITAD IZQUIERDA y el programa la refleja. ¡Mitad de trabajo!
   Prueba a cambiar alguna letra y recarga la página.
   ========================================================================== */

/* mapa (opcional): cambia unas letras por otras, para repintar un mismo dibujo */
function compilar(filas, alto, mapa = {}) {
  const medio = filas[0].length;
  const src = { filas, alto };                // se guarda para poder repintar el dibujo con otros colores
  filas = filas.slice();
  while (filas.length < alto) filas.push(".".repeat(medio));
  const o = document.createElement("canvas");
  o.width = medio * 2; o.height = alto;
  const g = o.getContext("2d");
  let pie = 0;
  filas.forEach((fila, y) => {
    if (fila.length !== medio) throw new Error("Fila " + y + " mide " + fila.length + " y debería medir " + medio);
    const completa = fila + [...fila].reverse().join("");
    for (let x = 0; x < completa.length; x++) {
      const c = mapa[completa[x]] || completa[x];
      if (c === ".") continue;
      if (!PAL[c]) throw new Error("Color desconocido '" + c + "' en la fila " + y);
      g.fillStyle = PAL[c]; g.fillRect(x, y, 1, 1);
      pie = Math.max(pie, y + 1);
    }
  });
  o.pie = pie;                                // fila donde "pisa el suelo"
  o.src = src;
  return o;
}

/* Dibujos de objetos y de la doncella (se repintan según el arma o la doncella) */
const DIB = {
  espada: [
    ".......l", "......lw", "......lw", "......lw", "......lw", "......lw", "......lw", "......lw",
    "......lw", "..yyyyyy", ".......N", ".......N", ".......N", "......yy",
  ],
  daga: [
    "........", "........", "........", ".......l", "......lw", "......lw", "......lw", "......lw",
    "......lw", "....yyyy", ".......N", ".......N", "......yy",
  ],
  hacha: [
    "........", "........", "..ee...n", ".eeee..n", "Eeeeeeen", "Eeeeeeen", ".Eeeeeen", "..EEEE.n",
    ".......n", ".......n", ".......n", ".......n", ".......n", ".......n", "......nn",
  ],
  baculo: [
    "......cc", ".....cww", ".....cwc", ".....ccc", "......cc", ".....eeN", ".......N", ".......N",
    ".......N", ".......N", ".......N", ".......N", ".......N", ".......N", ".......N", "......NN",
  ],
  anillo: [
    "........", "........", "........", "......bb", "......BB", "....yyyy", "...yy...", "..yy....",
    "..y.....", "..y.....", "..yy....", "...yy...", "....yyyy",
  ],
  escudo: [
    "........", "........", "..yyyyyy", "..ybbbbw", "..ybbbbw", "..ywwwww", "..ybbbbw", "..ybbbbw",
    "...ybbbw", "...ybbbw", "....ybbw", ".....ybw", "......yy",
  ],
  amuleto: [
    "........", "....y...", "...y....", "...y....", "....y...", ".....yyy", "......yr", ".....yrr",
    "....yrrw", "....yrwr", ".....yrr", "......yr", ".......y",
  ],
  doncella: [                                 // h = pelo · v / V = vestido
    "........", ".....yyy", "....hhhh", "...hhhhh", "...hhsss", "...hhsks", "...hhsss", "...hhssr",
    "....hhss", "..hhvvvs", "..hhvvvv", "..hhvvVV", "..hhvvvv", ".hhvvvvv", ".hvvVvvV", ".VVVVVVV",
  ],
};

const SPR = {
  heroe: compilar([
    "........", "......rr", ".....rrr", "....eeee", "...eeeee", "...essss", "...eskss", "...essss",
    "....eeee", "..ebbbbb", ".eebbbbb", ".sebbbbb", "..nnnnyy", "..bbbbbb", "...eee..", "..nnnn..",
  ], 16),

  /* ----- enemigos ----- */
  slime: compilar([
    "........", "........", "........", "........", "......gg", "....gggg", "...ggwgg", "..ggwggg",
    "..ggkkgg", ".gggkkgg", ".ggggggg", ".gggggkk", ".ggggggg", ".GGGGGGG", "..GGGGGG", "........",
  ], 16),
  murcielago: compilar([
    "........", "........", "........", "........", "........", "........", "p.....P.", "pp....PP",
    "ppp..PPP", "pppp.PrP", "ppppPPPP", "pppppPPP", "p.ppPPwP", "...p.PPP", "......P.", "........",
  ], 16),
  arana: compilar([
    "........", "........", "........", "........", "E.......", ".E....PP", "..E.PPPP", "E.EPPPPP",
    ".EEPrrPP", "E.EPPPPP", ".EEPPPww", "E.EPPPPP", "..E.PPPP", ".E....PP", "E.......", "........",
  ], 16),
  goblin: compilar([
    "........", "........", "....gggg", "...ggggg", "gg.ggggg", "ggggkygg", ".ggggggg", "..ggggGG",
    "....gkkk", "....gkwk", "..nnnnnn", ".gnnnnnn", ".gnnnnyn", "..nnnnnn", "...GG...", "..nnn...",
  ], 16),
  lobo: compilar([
    "........", "........", ".E......", ".EE.....", ".EEEEEEE", "..EEEEEE", "..EkyEEE", "..EEEEee",
    "...eeeee", "...eeekk", "...ekkkk", "...ewkwk", "......rr", "..EEEEEE", ".EEEEEEE", ".EE..EE.",
  ], 16),
  esqueleto: compilar([
    "........", "....wwww", "...wwwww", "...wwwww", "...wkkww", "...wkkww", "...wwwwk", "....wwww",
    "....wkwk", ".....eee", "..eeeeee", "..eeeeee", "..eEEEEe", "..eeeeee", "..eEEEEe", "...ee...",
  ], 16),
  fantasma: compilar([
    "........", "........", "....wwww", "...wwwww", "..wwwwww", "..wwwwww", "..wkkwww", "..wkkwww",
    "..wwwwww", "..wwwwkk", ".wwwwwkk", ".wwwwwww", ".ewwwwww", ".wwwwwww", ".ww.ww.w", ".w..w...",
  ], 16),
  orco: compilar([
    "........", "........", "...EEEEE", "..EEEEEE", "..EGGGGG", "..GrrGGG", "..GGGGGG", "..GGGGGG",
    "..GwGkkk", "..GwGGkk", ".EEEEEEE", "EEnnnnnn", "EGnnnnnn", ".GnnnNyy", "..nnnnnn", "..NNN...",
  ], 16),
  mago: compilar([
    "........", ".......P", "......PP", ".....PPP", "....PPPP", "...PPPPP", "...Pkkkk", "...Pkykk",
    "...Pkkkk", "...PPPPP", "..PPPPPP", ".PPpPPPP", ".PPPPPyy", ".PPPPPPP", ".PPpPPPP", ".PPPPPPP",
  ], 16),
  golem: compilar([
    "........", "...EEEEE", "..eeeeee", "..eeccee", "..eeeeee", "..eEEEEE", "EEEEEEEE", "Eeeeeeee",
    "EeeGeeee", "EEeeeeee", "Eeeeeeee", "EEeeeeee", "EEEeeeee", ".EEEEEEE", "..EEE...", "..EEEE..",
  ], 16),
  mimico: compilar([
    "........", "........", "........", "........", "..NNNNNN", ".Nnnnnnn", ".Nnyynnn", ".Nnnknnn",
    ".Nkkkkkk", ".Nkwkwkw", ".Nkrrrrr", ".Nkwkwkw", ".Nnnnnnn", ".Nyyyyyy", ".NNNNNNN", "........",
  ], 16),
  dragon: compilar([
    "............", "..w.........", "..ww........", "...ww..RRRRR", "...wwrrrrrrr", "....rrRRRRrr",
    "...rrrrrrrrr", "..rrrykyrrrr", "..rrrrrrrrkr", "e..rrrrrrrrr", "eR..rrrrrrrr", "eRR.kkkkkkkk",
    "eRRRwrwrwrwr", "eRRRrrrrrrrr", "eRRRRrrrrrrr", "eRRRRrrrryyy", ".eRRRrrryyyy", ".eRRRrrryyyy",
    "..eRRrrryyyy", "...eRrrryyyy", "....rrrryyyy", "....rrrrrrrr", "...wrrr...rr", "..www.rr..rr",
  ], 24),

  /* ----- escenas y objetos ----- */
  cofre: compilar([
    "........", "........", "........", "........", "........", "........", "..NNNNNN", ".Nnnnnnn",
    ".Nnnnnnn", ".Nyyyyyy", ".Nnnnnyy", ".Nnnnnnn", ".Nnnnnnn", ".NNNNNNN", "........", "........",
  ], 16),
  pinchos: compilar([
    "........", "........", "........", "........", "........", "........", "........", ".w...w..",
    ".e...e..", "eee.eee.", "eee.eee.", "EEEEEEEE", "EEEEEEEE", "........", "........", "........",
  ], 16),
  curandero: compilar([
    "........", "........", "....cccc", "...ccccc", "..cccccc", "..ccssss", "..ccskss", "..ccswww",
    "..cccwww", "..cccwww", ".ccccccc", ".ccccccc", ".cccBBBB", ".ccccccc", ".ccccccc", ".BBBBBBB",
  ], 16),
};

/* Sprites que se generan a partir de los datos de datos.js */
for (const a of ARMAS)      SPR["arma_" + a.id]      = compilar(DIB[a.dibujo], 16, a.pal);
for (const r of RELIQUIAS)  SPR["reliquia_" + r.id]  = compilar(DIB[r.dibujo], 16);
for (const d of [...DONCELLAS, DONCELLA_LUNA]) SPR["doncella_" + d.id] = compilar(DIB.doncella, 16, d.pal);

/* Enemigos y jefes repintados: mismo dibujo que "base", con los colores de "repinta" */
for (const e of [...ENEMIGOS, ...GUARDIANES, ...JEFES]) {
  if (!e.base) continue;
  const { filas, alto } = SPR[e.base].src;
  SPR[e.sprite] = compilar(filas, alto, e.repinta);
}
