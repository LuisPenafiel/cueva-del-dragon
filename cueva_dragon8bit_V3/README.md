# 🐉 La Cueva del Dragón

Un juego de aventuras por turnos: atraviesas **27 salas en 3 zonas** (la cueva, la cripta y el volcán), luchas contra monstruos y jefes, recoges armas mágicas, rescatas doncellas y, al final, te enfrentas al dragón.

Está hecho en **dos versiones** del mismo juego:

| Versión                | Archivo      | Cómo es                                                        |
|------------------------|--------------|----------------------------------------------------------------|
| 🕹️ **8 bits**          | `index.html` + `js/` | Aventura de 27 salas con gráficos de píxeles, música, jefes, doncellas aliadas y armas mágicas. En el navegador. |
| ⌨️ **Texto**           | `juego.py`   | Python puro, se juega en la terminal. Ideal para aprender el código. |

Además, este repo sirve para **aprender GitHub** practicando con un proyecto real y pequeño (mira `GUIA.md`).

> **Nota:** donde veas `TU-USUARIO`, sustitúyelo por tu nombre de usuario de GitHub.

---

## ▶️ Cómo jugar

### Opción 1 · Versión 8 bits en Codespaces

1. En el repo pulsa **Code → Codespaces → Create codespace on main** (o abre el que ya tengas).
2. En la **terminal** de abajo escribe:

   ```bash
   python3 -m http.server 8000
   ```

3. Pulsa **Open in Browser** en el aviso que aparece abajo a la derecha. Si no sale, abre la pestaña **Puertos** (*Ports*) y haz clic en el icono del globo 🌐 junto al puerto 8000.
4. Para parar el servidor: haz clic en la terminal y pulsa `Ctrl+C`.

### Opción 2 · Versión de texto en Codespaces

En la terminal, **con un espacio** entre `python3` y el nombre del archivo:

```bash
python3 juego.py
```

Escribe `atacar`, `pocion` o `huir` y pulsa Enter. Para salir antes de tiempo: `Ctrl+C`.

> 💡 Escribe `python3 j` y pulsa **Tab**: la terminal completa el nombre del archivo sola.
> Si `python3` no funciona, prueba `python`.

### Opción 3 · En tu ordenador

Necesitas [Python 3](https://www.python.org/downloads/) y [Git](https://git-scm.com/downloads).

```bash
git clone https://github.com/TU-USUARIO/cueva-del-dragon.git
cd cueva-del-dragon
```

- **Versión texto:** `python3 juego.py` (en Windows: `python juego.py` o `py juego.py`).
- **Versión 8 bits:** `python3 -m http.server 8000` y abre <http://localhost:8000> en el navegador.

### Opción 4 · Online con GitHub Pages (un enlace para jugar desde cualquier sitio)

1. En el repo: **Settings → Pages**.
2. En *Build and deployment* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
3. Espera un par de minutos. El juego estará en:
   `https://TU-USUARIO.github.io/cueva-del-dragon/`

### Opción 5 · Google Colab (opcional)

Solo si has subido el notebook `cueva_del_dragon.ipynb`. Abre este enlace, ejecuta la primera celda de código y luego `jugar()`:

[![Abrir en Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/TU-USUARIO/cueva-del-dragon/blob/main/cueva_del_dragon.ipynb)

---

## 🎮 Controles y reglas

### Versión 8 bits

| Tecla / ratón                | Acción                                          |
|------------------------------|-------------------------------------------------|
| Flechas o `W A S D`          | Moverse por el menú                             |
| `Enter`, `Espacio` o `Z`     | Aceptar / pasar el mensaje                      |
| Clic o toque en la pantalla  | Lo mismo que Enter; un clic en una opción la elige |
| `M`                          | Activar o quitar todo el sonido                 |
| `N`                          | Activar o quitar solo la música                 |

Acciones de combate:

| Acción     | Qué hace                                                                  |
|------------|---------------------------------------------------------------------------|
| `ATACAR`   | 3-8 de daño + tu arma + tu nivel. Posible golpe crítico (el doble).       |
| `MAGIA`    | Bola de fuego: 7-12 de daño. Cuesta 3 MP.                                 |
| `DEFENDER` | El siguiente golpe te hace la mitad de daño y recuperas 1 MP.             |
| `POCIÓN`   | Recuperas el 30 % de tu vida máxima (mínimo 12 HP).                       |
| `OBJETO`   | Bomba (11-16 de daño), elixir (MP al máximo) o antídoto (cura el veneno). |
| `HUIR`     | 50 % de probabilidad de escapar (imposible contra los jefes).             |

**La aventura:** 3 zonas de 9 salas cada una, y al final la guarida del dragón (27 salas en total, unos 20-30 minutos). En el mapa, una `!` roja marca las salas peligrosas.

| Zona            | Salas  | Ambiente                   | Guardián (sala 5) | Jefe de la zona      |
|-----------------|--------|----------------------------|-------------------|----------------------|
| 1 · La Cueva    | 1-9    | Cueva morada               | Golem             | Rey Goblin (sala 9)  |
| 2 · La Cripta   | 10-18  | Tumbas y no-muertos        | Araña Reina       | Necromante (sala 9)  |
| 3 · El Volcán   | 19-27  | Lava y fuego               | Golem Lava        | Demonio (sala 8)     |

- En cada zona rescatas a una **doncella** distinta (así conoces a las tres). Si ya viajas con una, eliges con cuál seguir.
- En la sala 8 (sala 7 en el volcán) hay un **curandero** para descansar antes del jefe. En la última sala del volcán, **Luna** te cura y te bendice antes del dragón.
- Los guardianes y los jefes siempre dejan un **tesoro mágico** (un arma o una reliquia).
- Los enemigos normales son más fuertes en cada zona (`mult` en `js/datos.js`).
- **¿Quieres verlo todo rápido?** En la pantalla de inicio elige `ZONA 2` o `ZONA 3`: empiezas allí con un equipo a tu altura (es un poco más difícil que llegar jugando).

**Enemigos** (cada uno tiene su truco):

| Enemigo      | Zona | Truco                                                          |
|--------------|------|----------------------------------------------------------------|
| Slime, Murciélago, Goblin | 1 | Los básicos.                                     |
| Araña        | 1-2  | Su picadura te **envenena** (pierdes 2 HP por turno).          |
| Lobo         | 1-2  | Muerde **dos veces** por turno.                                |
| Esqueleto    | 1-2  | No-muerto: la ESPADA SANTA le hace el doble.                   |
| Fantasma     | 2-3  | **Esquiva** muchos golpes físicos, pero la magia siempre le da. |
| Zombi        | 2    | No-muerto resistente.                                          |
| Vampiro      | 2-3  | **Chupa sangre**: se cura con cada golpe que te da.            |
| Bruja        | 2    | Su hechizo te **envenena**.                                    |
| Orco         | 2-3  | Mucha vida y golpes muy fuertes.                               |
| Mago oscuro  | 2-3  | Te **roba MP**.                                                |
| Slime Lava   | 3    | Piel de roca ardiente (los golpes físicos hacen menos).        |
| Salamandra   | 3    | Muerde **dos veces** por turno.                                |
| Diablillo    | 3    | Te **roba MP**.                                                |
| Troll        | 3    | **Se regenera** cada turno: acábalo rápido.                    |
| Mímico       | todas| ¡A veces un cofre es un mímico! Pero guarda un tesoro mágico.  |
| Guardianes y jefes | | Golem, Araña Reina, Golem Lava, Rey Goblin, Necromante, Demonio y el Dragón. Todos **cargan un ataque enorme** (`¡PELIGRO!`) cada 3 turnos. |

**Doncellas aliadas** (una te acompaña en cada combate):

| Doncella | Ayuda                                              |
|----------|----------------------------------------------------|
| Lirael   | Sanadora: te cura cada turno y limpia el veneno.   |
| Selene   | Hechicera: lanza rayos o te presta MP.             |
| Aria     | Arquera: dispara una flecha cada turno.            |

**Armas mágicas:** Espada de Fuego (quema), Espada de Hielo (congela), Espada Santa (doble daño a no-muertos y te cura), Daga del Rayo (más críticos), Hacha Titán (mucho daño, a veces falla) y Báculo Arcano (magia más barata y más fuerte).
**Reliquias:** Anillo de Maná (+1 MP por turno), Escudo de Luz (−2 de daño recibido) y Amuleto de Vida (+10 de vida máxima).
**Niveles:** cada 2 victorias subes de nivel (+4 de vida máxima, +1 de MP máximo y +1 de daño). Los guardianes y jefes cuentan como 2 victorias. Las doncellas también mejoran con tu nivel.

> 🔥 **Truco para los guardianes y jefes:** cuando aparece `¡PELIGRO!`, su siguiente turno es un ataque enorme. Ese es el momento de `DEFENDER`.

### Versión de texto

| Comando   | Qué hace                                                  |
|-----------|-----------------------------------------------------------|
| `atacar`  | Tiras un dado (1-6) y le quitas esa vida al enemigo.      |
| `pocion`  | Recuperas 8 de vida (máximo 20). Empiezas con 2 pociones. |
| `huir`    | Escapas con un 50 % de probabilidad (dado de 4 o más).    |

En cada sala puede aparecer un monstruo, un cofre con oro y una poción, una trampa o un curandero. Tu puntuación es el oro que consigas.

---

## 📁 Qué hay en este repositorio

| Archivo / carpeta          | Para qué sirve                                                   |
|----------------------------|------------------------------------------------------------------|
| `index.html`               | Página de la versión 8 bits (carga los archivos de `js/`).       |
| `js/datos.js`              | **Enemigos, armas, reliquias y doncellas.** Lo más fácil de editar. |
| `js/sprites.js`            | Los dibujos de píxeles, hechos con letras.                       |
| `js/sonido.js`             | Efectos de sonido y música, generados con código.                |
| `js/pantalla.js`           | Todo lo que se dibuja: menús, mapa, efectos.                     |
| `js/juego.js`              | Las reglas del juego: combate, eventos, la partida.              |
| `fonts/`                   | Fuente pixelada que usa `index.html`, con su licencia.           |
| `juego.py`                 | Versión de texto en Python (unas 110 líneas con comentarios).    |
| `cueva_del_dragon.ipynb`   | *(Opcional)* La versión de texto como notebook para Colab.       |
| `README.md`                | Este archivo: la «portada» del proyecto.                         |
| `GUIA.md`                  | Guía paso a paso de GitHub y Codespaces.                         |
| `.gitignore`               | Archivos que Git debe ignorar (temporales, cachés).              |

## 🧩 Cómo está hecho

**`juego.py`** (Python):
- `tirar_dado()` genera números aleatorios.
- `pedir_opcion()` pregunta hasta recibir una respuesta válida.
- `combate()` gestiona la lucha por turnos.
- `evento_sala()` decide qué pasa en cada sala.
- `jugar()` es el bucle principal que une todo.

**Versión 8 bits** (`index.html` + `js/`): cada archivo hace una sola cosa, así que es fácil saber dónde tocar.

- **Añadir un enemigo** (¡sin saber programar!): abre `js/datos.js`, copia una línea de `ENEMIGOS`, cámbiale el nombre y los números (`desde` y `hasta` son las salas del 1 al 27 donde aparece). Para darle un dibujo nuevo sin dibujar, repinta otro: `base: "goblin", repinta: { g: "r" }` lo hace rojo.
- **Añadir una zona o cambiar sus salas:** `ZONAS` en `js/datos.js` (ahí están las salas del guardián, del jefe y del curandero).
- **Añadir un arma:** copia una línea de `ARMAS` y cambia sus colores con `pal`.
- **Dibujar un sprite:** en `js/sprites.js`, cada dibujo es una lista de letras (cada letra es un color de la paleta). Cambia una letra y recarga.
- **Cambiar la música:** en `js/sonido.js`, `PISTAS` contiene las canciones escritas con notas (`A4 . C5 E5`). Prueba a cambiar alguna nota.
- La lógica de `js/juego.js` se lee como una receta: `await say("...")` muestra un mensaje y espera a que pulses Enter.

## 💡 Ideas para ampliarlo (buenos primeros cambios)

- [ ] Añadir un enemigo nuevo en `js/datos.js` (ejemplo: una **serpiente** o un **yeti**).
- [ ] Crear una cuarta zona (un bosque helado, por ejemplo) con su fondo en `js/pantalla.js`.
- [ ] Añadir un arma o una reliquia nueva.
- [ ] Añadir una cuarta doncella con otra ayuda (por ejemplo, una que dé escudo).
- [ ] Dibujar un sprite nuevo con letras en `js/sprites.js`.
- [ ] Componer una pista de música nueva en `js/sonido.js` para la sala del guardián.
- [ ] Añadir una tienda donde gastar el oro (ahora solo cuenta como puntuación).
- [ ] Hacer el juego más fácil o difícil cambiando `mult` de las zonas o la vida del dragón en `js/datos.js`.

Cada idea es una buena excusa para practicar el ciclo de GitHub: **rama → cambios → commit → pull request**. Y como cada archivo hace una cosa distinta, dos personas pueden trabajar a la vez sin pisarse.

## 🤝 Contribuir

1. Crea una rama: `git switch -c mi-mejora`
2. Haz tus cambios y pruébalos.
3. `git add .` y `git commit -m "Describe qué has cambiado"`
4. `git push -u origin mi-mejora` y abre un *pull request* en GitHub.

## 📄 Créditos y licencia

- Proyecto de aprendizaje. Si quieres que otros puedan reutilizarlo, añade una licencia (por ejemplo MIT) desde GitHub: *Add file → Create new file → escribe `LICENSE` → Choose a license template*.
- Tipografía [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P), con licencia SIL Open Font License (ver `fonts/OFL-LICENSE.txt`).
