# 🐉 La Cueva del Dragón

Un mini juego de aventuras por turnos: recorres 5 salas de una cueva, luchas contra monstruos, recoges tesoros y, al final, te enfrentas al dragón.

Está hecho en **dos versiones** del mismo juego:

| Versión                | Archivo      | Cómo es                                                        |
|------------------------|--------------|----------------------------------------------------------------|
| 🕹️ **8 bits**          | `index.html` + `js/` | Aventura completa con gráficos de píxeles, música, doncellas aliadas y armas mágicas. En el navegador. |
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
| `POCIÓN`   | Recuperas 12 HP.                                                          |
| `OBJETO`   | Bomba (11-16 de daño), elixir (MP al máximo) o antídoto (cura el veneno). |
| `HUIR`     | 50 % de probabilidad de escapar (imposible contra los jefes).             |

**La aventura:** 7 salas y la guarida del dragón. La sala 4 la protege un **GOLEM** (jefe intermedio que siempre deja un tesoro mágico). En la sala 2 o 3 rescatas a una **doncella** que te acompaña, y en la sala 7 una guardiana te cura y te bendice antes del dragón.

**Enemigos** (cada uno tiene su truco):

| Enemigo      | Truco                                                          |
|--------------|----------------------------------------------------------------|
| Slime, Murciélago, Goblin | Los básicos.                                      |
| Araña        | Su picadura te **envenena** (pierdes 2 HP por turno).          |
| Lobo         | Muerde **dos veces** por turno.                                |
| Esqueleto    | No-muerto: la ESPADA SANTA le hace el doble.                   |
| Fantasma     | **Esquiva** muchos golpes físicos, pero la magia siempre le da. |
| Orco         | Mucha vida y golpes muy fuertes.                               |
| Mago oscuro  | Te **roba MP**.                                                |
| Mímico       | ¡A veces un cofre es un mímico! Pero guarda un tesoro mágico.  |
| Golem        | Piel de piedra (ataques físicos hacen menos). Carga un puñetazo enorme. |
| Dragón       | Carga una llamarada enorme cada 3 turnos.                      |

**Doncellas aliadas** (una te acompaña en cada combate):

| Doncella | Ayuda                                              |
|----------|----------------------------------------------------|
| Lirael   | Sanadora: te cura cada turno y limpia el veneno.   |
| Selene   | Hechicera: lanza rayos o te presta MP.             |
| Aria     | Arquera: dispara una flecha cada turno.            |

**Armas mágicas:** Espada de Fuego (quema), Espada de Hielo (congela), Espada Santa (doble daño a no-muertos y te cura), Daga del Rayo (más críticos), Hacha Titán (mucho daño, a veces falla) y Báculo Arcano (magia más barata y más fuerte).
**Reliquias:** Anillo de Maná (+1 MP por turno), Escudo de Luz (−2 de daño recibido) y Amuleto de Vida (+10 de vida máxima).
**Niveles:** cada 2 victorias subes de nivel (+4 de vida máxima, +1 de MP máximo y +1 de daño).

> 🔥 **Truco para los jefes (golem y dragón):** cuando aparece `¡PELIGRO!`, su siguiente turno es un ataque enorme. Ese es el momento de `DEFENDER`.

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

- **Añadir un enemigo** (¡sin saber programar!): abre `js/datos.js`, copia una línea de `ENEMIGOS`, cámbiale el nombre y los números, y reutiliza el dibujo de otro (`sprite: "goblin"`).
- **Añadir un arma:** copia una línea de `ARMAS` y cambia sus colores con `pal`.
- **Dibujar un sprite:** en `js/sprites.js`, cada dibujo es una lista de letras (cada letra es un color de la paleta). Cambia una letra y recarga.
- **Cambiar la música:** en `js/sonido.js`, `PISTAS` contiene las canciones escritas con notas (`A4 . C5 E5`). Prueba a cambiar alguna nota.
- La lógica de `js/juego.js` se lee como una receta: `await say("...")` muestra un mensaje y espera a que pulses Enter.

## 💡 Ideas para ampliarlo (buenos primeros cambios)

- [ ] Añadir un enemigo nuevo en `js/datos.js` (ejemplo: un **troll** o una **serpiente**).
- [ ] Añadir un arma o una reliquia nueva.
- [ ] Añadir una cuarta doncella con otra ayuda (por ejemplo, una que dé escudo).
- [ ] Dibujar un sprite nuevo con letras en `js/sprites.js`.
- [ ] Componer una pista de música nueva en `js/sonido.js` para la sala del guardián.
- [ ] Añadir una tienda donde gastar el oro.
- [ ] Hacer el juego más fácil o difícil cambiando la vida del dragón en `js/datos.js`.

Cada idea es una buena excusa para practicar el ciclo de GitHub: **rama → cambios → commit → pull request**. Y como cada archivo hace una cosa distinta, dos personas pueden trabajar a la vez sin pisarse.

## 🤝 Contribuir

1. Crea una rama: `git switch -c mi-mejora`
2. Haz tus cambios y pruébalos.
3. `git add .` y `git commit -m "Describe qué has cambiado"`
4. `git push -u origin mi-mejora` y abre un *pull request* en GitHub.

## 📄 Créditos y licencia

- Proyecto de aprendizaje. Si quieres que otros puedan reutilizarlo, añade una licencia (por ejemplo MIT) desde GitHub: *Add file → Create new file → escribe `LICENSE` → Choose a license template*.
- Tipografía [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P), con licencia SIL Open Font License (ver `fonts/OFL-LICENSE.txt`).
