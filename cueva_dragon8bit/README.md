# 🐉 La Cueva del Dragón

Un mini juego de texto en Python. Recorres 5 salas de una cueva, luchas contra monstruos, recoges tesoros y, al final, te enfrentas al dragón.

Este proyecto tiene dos objetivos:

1. **Jugar** (y trastear con el código de un juego sencillo).
2. **Aprender GitHub** practicando con un proyecto real y pequeño.

> **Nota:** los enlaces de abajo contienen `TU-USUARIO`. Cuando subas el proyecto a tu cuenta, sustituye `TU-USUARIO` por tu nombre de usuario de GitHub.

## ▶️ Jugar sin instalar nada (Google Colab)

[![Abrir en Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/TU-USUARIO/cueva-del-dragon/blob/main/cueva_del_dragon.ipynb)

1. Pulsa el botón de arriba (necesitas una cuenta de Google).
2. Ejecuta la primera celda de código con ▶ para cargar el juego.
3. Ejecuta la segunda celda (`jugar()`) y escribe tus respuestas en el cuadro de texto que aparece.

## ▶️ Jugar en tu ordenador

Necesitas [Python 3.8 o superior](https://www.python.org/downloads/).

```bash
git clone https://github.com/TU-USUARIO/cueva-del-dragon.git
cd cueva-del-dragon
python juego.py        # en Mac/Linux puede ser: python3 juego.py
```

## 🕹️ Versión 8 bits (en el navegador)

Una versión con gráficos de píxeles, combate por turnos con menús, efectos y sonido de consola antigua. Está en `index.html` (con la fuente pixelada en la carpeta `fonts/`).

**Controles**

| Tecla / ratón              | Acción                                  |
|----------------------------|-----------------------------------------|
| Flechas o `W A S D`        | Moverse por el menú                     |
| `Enter`, `Espacio` o `Z`   | Aceptar / pasar el mensaje              |
| Clic o toque en la pantalla | Lo mismo que Enter; clic en una opción la elige |
| `M`                        | Activar o quitar el sonido              |

**Acciones de combate:** `ATACAR` (3-8 de daño, con posible golpe crítico), `MAGIA` (bola de fuego, 7-12 de daño, cuesta 3 MP), `DEFENDER` (recibes la mitad del siguiente golpe y recuperas 1 MP), `POCIÓN` (+12 HP) y `HUIR`.

> 🔥 **Truco para el dragón:** cuando aparezca el aviso `¡PELIGRO!` y el mensaje de que respira hondo, el siguiente turno lanza una llamarada enorme. Es el momento de `DEFENDER`.

**Cómo abrirlo en Codespaces**

1. En la terminal del Codespace: `python3 -m http.server 8000`
2. Pulsa **Open in Browser** en el aviso que suele aparecer, o abre la pestaña **Puertos** (*Ports*) y haz clic en el icono del globo junto al puerto 8000.
3. Para parar el servidor: `Ctrl+C` en esa terminal.

**Cómo publicarlo para que cualquiera juegue con un enlace (GitHub Pages)**

1. En el repo: **Settings → Pages**.
2. En *Build and deployment* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
3. Espera un par de minutos. La web estará en `https://TU-USUARIO.github.io/cueva-del-dragon/`.

**Créditos:** la tipografía es [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P), con licencia SIL Open Font License (ver `fonts/OFL-LICENSE.txt`). Los dibujos están hechos con letras dentro de `index.html` (busca `const SPR`), así que puedes editarlos con cualquier editor de texto.

## 🎮 Cómo se juega (versión de texto, `juego.py`)

En cada combate puedes escribir:

| Comando   | Qué hace                                                  |
|-----------|-----------------------------------------------------------|
| `atacar`  | Tiras un dado (1-6) y le quitas esa vida al enemigo.      |
| `pocion`  | Recuperas 8 de vida (máximo 20). Empiezas con 2 pociones. |
| `huir`    | Escapas con un 50 % de probabilidad (dado de 4 o más).    |

En cada sala puede aparecer un monstruo, un cofre con oro y una poción, una trampa o un curandero. Si llegas vivo al final, te espera el dragón. Tu puntuación es el oro que consigas.

## 📁 Qué hay en este repositorio

| Archivo                    | Para qué sirve                                              |
|----------------------------|-------------------------------------------------------------|
| `index.html`               | La versión 8 bits para el navegador (todo el juego en un archivo). |
| `fonts/`                   | Fuente pixelada usada por `index.html` y su licencia.       |
| `juego.py`                 | La versión de texto (unas 110 líneas de Python, con comentarios). |
| `cueva_del_dragon.ipynb`   | El mismo juego como notebook, listo para abrir en Colab.    |
| `README.md`                | Este archivo: la «portada» del proyecto.                    |
| `GUIA.md`                  | Guía paso a paso de GitHub (cuenta, conceptos y 4 formas de subir un proyecto). |
| `.gitignore`               | Lista de archivos que Git debe ignorar (temporales, cachés). |

## 🧩 Cómo está hecho el código

- `tirar_dado()` genera números aleatorios.
- `pedir_opcion()` pregunta hasta recibir una respuesta válida.
- `combate()` gestiona la lucha por turnos.
- `evento_sala()` decide qué pasa en cada sala.
- `jugar()` es el bucle principal que une todo.

Si `juego.py` y el notebook cambian, conviene mantenerlos iguales: el notebook contiene el mismo código dentro de su primera celda de código.

## 💡 Ideas para ampliarlo (buenos primeros cambios)

- [ ] Añadir un monstruo nuevo en `evento_sala()`.
- [ ] Añadir una tienda donde gastar el oro en pociones.
- [ ] Pedir el nombre del jugador y usarlo en los mensajes.
- [ ] Guardar la mejor puntuación en un archivo.
- [ ] Añadir una clase de personaje (guerrero, mago…) con estadísticas distintas.

Cada idea es una buena excusa para practicar el ciclo de GitHub: **rama → cambios → commit → pull request**.

## 🤝 Contribuir

1. Crea una rama: `git switch -c mi-mejora`
2. Haz tus cambios y pruébalos.
3. `git add .` y `git commit -m "Describe qué has cambiado"`
4. `git push -u origin mi-mejora` y abre un *pull request* en GitHub.

## 📄 Licencia

Proyecto de aprendizaje. Si quieres que otros puedan reutilizarlo, añade una licencia (por ejemplo MIT) desde GitHub: *Add file → Create new file → escribe `LICENSE` → Choose a license template*.
