#  La Cueva del Dragón

### Se pretende ensenar a un compañero sin nocionaes de Github las funciones basicas de Github y Codespaces 

Está hecho en **dos versiones** del mismo juego:
 
| Versión                | Archivo      | Cómo es                                                        |
|------------------------|--------------|----------------------------------------------------------------|
| 🕹️ **8 bits**          | `index.html` | Gráficos de píxeles, menús, efectos y sonido. Se juega en el navegador. |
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
| `M`                          | Activar o quitar el sonido                      |
 
Acciones de combate:
 
| Acción     | Qué hace                                                              |
|------------|-----------------------------------------------------------------------|
| `ATACAR`   | 3-8 de daño, con posibilidad de golpe crítico (el doble).             |
| `MAGIA`    | Bola de fuego: 7-12 de daño. Cuesta 3 MP.                             |
| `DEFENDER` | El siguiente golpe te hace la mitad de daño y recuperas 1 MP.         |
| `POCIÓN`   | Recuperas 12 HP. Empiezas con 2.                                      |
| `HUIR`     | 50 % de probabilidad de escapar (imposible contra el dragón).         |
 
> 🔥 **Truco para el dragón:** cuando aparece `¡PELIGRO!` y el mensaje de que respira hondo, su siguiente turno es una llamarada enorme. Ese es el momento de `DEFENDER`.
 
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
| `index.html`               | Versión 8 bits para el navegador (todo el juego en un archivo).  |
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
 
**`index.html`** (HTML + JavaScript):
- Los dibujos están hechos con letras: busca `const SPR` y cambia alguna letra para ver cómo cambia el sprite.
- Los enemigos se definen en `ENEMIGOS` y el dragón en `DRAGON` (vida, fuerza y daño de su llamarada). Cámbialos para hacerlo más fácil o difícil.
- La lógica va al final del archivo y se lee como una receta: `await say("...")` muestra un mensaje y espera a que pulses Enter.
 
## 💡 Ideas para ampliarlo (buenos primeros cambios)
 
- [ ] Añadir un monstruo nuevo (en `evento_sala()` de Python o en `ENEMIGOS` de `index.html`).
- [ ] Cambiar la vida o la fuerza del dragón.
- [ ] Dibujar un sprite nuevo con letras.
- [ ] Añadir una tienda donde gastar el oro en pociones.
- [ ] Pedir el nombre del jugador y usarlo en los mensajes.
 
Cada idea es una buena excusa para practicar el ciclo de GitHub: **rama → cambios → commit → pull request**.
 
## 🤝 Contribuir
 
1. Crea una rama: `git switch -c mi-mejora`
2. Haz tus cambios y pruébalos.
3. `git add .` y `git commit -m "Describe qué has cambiado"`
4. `git push -u origin mi-mejora` y abre un *pull request* en GitHub.
 
## 📄 Créditos y licencia
 
- Proyecto de aprendizaje. Si quieres que otros puedan reutilizarlo, añade una licencia (por ejemplo MIT) desde GitHub: *Add file → Create new file → escribe `LICENSE` → Choose a license template*.
- Tipografía [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P), con licencia SIL Open Font License (ver `fonts/OFL-LICENSE.txt`).
 