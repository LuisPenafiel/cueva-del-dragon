## 🗂️ Historial de versiones
 
Este proyecto nació como una práctica para aprender GitHub y fue creciendo. Aquí está todo lo que hemos hecho, de la primera versión a la última.
 
### Resumen
 
| Versión | Qué es | Archivos | Se juega en |
|---------|--------|----------|-------------|
| **v0 · Texto** | El juego original en Python, con 5 salas y un dragón | `juego.py` | La terminal |
| **v0 · Colab** (opcional) | El mismo juego de texto en un notebook | `cueva_del_dragon.ipynb` | Google Colab |
| **v1 · 8 bits** | El juego con gráficos de píxeles, menús y sonido, todo en un solo archivo | `index.html` + `fonts/` | El navegador |
| **v2 · Aventura 8 bits** | Más enemigos, armas mágicas, doncellas, música y 7 salas | `index.html` + `js/` + `fonts/` | El navegador |
| **v3 · 27 salas** (la actual) | Tres zonas, jefes, selector de zona y más contenido | `index.html` + `js/` + `fonts/` | El navegador |
 
---
 
### v0 · Texto (`juego.py`)
 
El punto de partida: un juego de aventuras por turnos en Python puro, de unas 110 líneas.
 
- 5 salas y un dragón al final.
- Combate por turnos con dados, eventos de sala (cofres, trampas, curandero) y monstruos.
- Es la mejor versión para **leer y entender el código**.
 
Cómo jugar (en Codespaces o en tu ordenador):
 
```bash
python3 juego.py
```
 
> Ojo con el espacio entre `python3` y `juego.py`. Si `python3` no funciona, prueba con `python`.
 
### v0 · Google Colab (`cueva_del_dragon.ipynb`)
 
El mismo juego de texto, convertido en un notebook para jugarlo desde el navegador sin instalar nada. Es opcional: lo usamos para enseñar cómo se guarda un notebook en GitHub.
 
---
 
### v1 · 8 bits (todo en un solo archivo)
 
Primera versión gráfica, para jugar en el navegador.
 
- Gráficos de píxeles dibujados con código (canvas de 320×240, ampliado sin difuminar).
- Letra "Press Start 2P" incluida en `fonts/`.
- Menú de combate con atacar, magia, defender, poción y huir.
- Efectos de sonido generados con código (sin archivos de audio).
- Enemigos: slime, murciélago, goblin, esqueleto y el dragón, con cofres, trampas de pinchos y un curandero.
- Todo el código estaba dentro de `index.html`.
 
### v2 · Aventura 8 bits
 
La gran mejora: el juego deja de ser un solo archivo y se reparte en `js/`, cada archivo con una sola tarea.
 
- **9 enemigos normales** con trucos (veneno, doble ataque, esquiva, robo de MP, piel de piedra), más el **mímico** (cofres trampa) y el **golem** guardián.
- **7 armas mágicas** y **3 reliquias** que se encuentran por el camino.
- **3 doncellas aliadas** (Lirael, Selene y Aria) que te ayudan en los combates, y **Luna**, que te bendice antes del dragón.
- **Niveles**, un menú de objetos (bomba, elixir, antídoto) y ataques de jefe que avisan con `¡PELIGRO!` para que uses `DEFENDER`.
- Unos **44 efectos de sonido** y música de fondo para el título, la cueva, las batallas, los jefes y las doncellas.
- 7 salas y la guarida del dragón.
 
### v3 · 27 salas en 3 zonas (la versión actual)
 
Veinte salas más, repartidas en tres zonas con su propio aspecto y música.
 
| Zona | Salas | Guardián | Jefe |
|------|-------|----------|------|
| 1 · La Cueva | 1-9 | Golem | Rey Goblin |
| 2 · La Cripta | 10-18 | Araña Reina | Necromante |
| 3 · El Volcán | 19-27 | Golem Lava | Demonio |
 
- **7 enemigos nuevos:** zombi, vampiro (chupa sangre), bruja, slime lava, salamandra, diablillo y troll (se regenera).
- **6 jefes y guardianes** con sprites propios, y el dragón final, más fuerte.
- Una **doncella distinta en cada zona**; si ya viajas con una, eliges con cuál seguir.
- Mapa por zonas con puerta de salida y marcas `!` en las salas peligrosas.
- Música nueva para la cripta y el volcán, y un sonido para cada enemigo nuevo.
- **Selector de zona** en la pantalla de inicio, para ver las zonas 2 y 3 sin jugar desde el principio.
- Las pociones, el curandero y las doncellas escalan con tu nivel.
- Dificultad equilibrada con simulaciones: jugando bien se gana alrededor del 76 % de las partidas.
 
---
 
### Cómo ha ido creciendo el código
 
| Versión | Archivos principales | Líneas de código (aprox.) |
|---------|----------------------|---------------------------|
| v0 | `juego.py` | 110 |
| v1 | `index.html` | un solo archivo |
| v2 y v3 | `index.html` + `js/datos.js`, `sprites.js`, `sonido.js`, `pantalla.js`, `juego.js` | más de 1.100 en `js/` |
 
La estructura de `js/` en v2 y v3 es la que mejor sirve para aprender GitHub: `datos.js` (enemigos, armas, zonas) se puede editar sin saber programar, y como cada archivo hace una cosa, dos personas pueden trabajar a la vez en ramas distintas sin pisarse.
 
### Qué versión elegir
 
- **Quiero leer el código y aprender Python:** `juego.py` (v0).
- **Quiero jugar la versión completa:** v3 (`index.html`).
- **Quiero practicar GitHub con mi primer cambio:** abre `js/datos.js` y añade un enemigo (guía en `GUIA.md`).
 
