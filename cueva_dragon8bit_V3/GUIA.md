# 📘 Guía: aprender GitHub con «La Cueva del Dragón»

Guía para una sesión de unas 1,5–2 horas. Sirve para quien enseña (repasar) y para quien aprende (seguir los pasos).

**Plan de la sesión**

| Bloque | Tema                              | Tiempo aprox. |
|--------|-----------------------------------|---------------|
| 1      | Crear la cuenta de GitHub         | 10 min        |
| 2      | Qué es GitHub (por encima)        | 10 min        |
| 3      | Crear el repositorio y el README  | 10 min        |
| 4      | Jugar el juego en Codespaces      | 15 min        |
| 5      | Subir el proyecto de 4 formas     | 45 min        |
| 6      | Practicar: rama y pull request    | 15 min        |

---

## 1. Crear la cuenta de GitHub

1. Entra en <https://github.com/signup> (o en <https://github.com> y pulsa **Sign up**).
2. Escribe tu **correo**, una **contraseña** y un **nombre de usuario**. También puedes elegir *Continuar con Google*.
3. Resuelve el rompecabezas de verificación (es para comprobar que no eres un robot).
4. GitHub te envía un **código de verificación** al correo. Escríbelo en la web.
5. Elige el plan **Free** (gratis). Puedes saltarte las preguntas de personalización.
6. **Verifica tu correo**: sin correo verificado no se pueden hacer cosas básicas, como crear repositorios.

**Consejos**

- El nombre de usuario aparece en todas las URLs (`github.com/tu-usuario`) y es visible para todos. Elige algo que no te dé vergüenza ver en un currículum.
- Activa la **verificación en dos pasos (2FA)** en *Settings → Password and authentication*. Mejor con una app de autenticación o una *passkey* que con SMS.
- Si no quieres que tu correo personal salga en los commits, en *Settings → Emails* marca **Keep my email address private**.

---

## 2. Qué es GitHub (por encima)

**Git** es un programa que guarda el historial de tu proyecto, como un «control de cambios» muy potente. **GitHub** es la web donde se guarda una copia de ese historial en la nube para compartirlo y colaborar.

Analogía: Git es el cuaderno donde apuntas cada versión; GitHub es la estantería pública (o privada) donde lo dejas.

| Palabra        | Significa                                                                  |
|----------------|----------------------------------------------------------------------------|
| **Repositorio (repo)** | La carpeta del proyecto con todo su historial.                     |
| **Commit**     | Una «foto» guardada del proyecto, con un mensaje que explica qué cambió.   |
| **Push**       | Enviar tus commits desde tu ordenador a GitHub.                            |
| **Pull**       | Traer a tu ordenador los cambios que hay en GitHub.                        |
| **Clone**      | Descargar un repo entero por primera vez.                                  |
| **Branch (rama)** | Una línea de trabajo paralela para probar cambios sin romper la principal (`main`). |
| **Pull request (PR)** | Una propuesta: «he hecho estos cambios en mi rama, ¿los incorporamos a `main`?». |
| **Fork**       | Tu copia personal del repo de otra persona.                                |
| **Issue**      | Una tarea, idea o error que se anota en el repo.                           |
| **README**     | La portada del proyecto: lo primero que ve quien entra.                    |

Recorrido por un repo en la web: pestañas **Code** (archivos), **Issues**, **Pull requests**, **Actions** (automatizaciones) y **Settings**. Botón verde **Code** para clonar o descargar.

---

## 3. Crear el repositorio (desde la web)

1. Arriba a la derecha pulsa **+ → New repository**.
2. **Repository name:** `cueva-del-dragon`
3. **Description:** `Mini juego de texto en Python para aprender GitHub`
4. Elige **Public**.
5. Marca **Add a README file** (crea un README inicial). No marques nada más: el proyecto ya incluye su propio `.gitignore`.
6. Pulsa **Create repository**.

**Primer ejercicio:** abre `README.md`, pulsa el lápiz ✏️, cambia algo y pulsa **Commit changes**. Ese es tu primer commit. Mira el historial (**History**) para ver cómo queda registrado.

> Truco: si creas el repo con README, luego el README de este proyecto lo sobrescribirá al subirlo. Es normal; es parte del aprendizaje.

---

## 4. Jugar el juego en Codespaces

Un **Codespace** es un ordenador en la nube con un VS Code dentro del navegador. Ya trae Python y Git instalados, y ya está conectado a tu cuenta de GitHub, así que no hay que configurar nada.

**Abrirlo:** en el repo, botón verde **Code → pestaña Codespaces → Create codespace on main**. La primera vez tarda un minuto. Más adelante, ábrelo desde la misma pestaña (o desde <https://github.com/codespaces>) en vez de crear otro.

**Meter los archivos:** arrastra `juego.py`, `index.html` y las carpetas `js` y `fonts` desde tu ordenador al panel de archivos de la izquierda.

**Jugar la versión de texto (Python)**, en la terminal de abajo:

```bash
python3 juego.py
```

Ojo: **hay un espacio** entre `python3` y `juego.py`. Si lo escribes pegado, bash dice `command not found`. Truco: escribe `python3 j` y pulsa **Tab** para que la terminal complete el nombre. Si `python3` no funciona, prueba `python`.

**Jugar la versión 8 bits (navegador):**

```bash
python3 -m http.server 8000
```

Después pulsa **Open in Browser** en el aviso que aparece abajo a la derecha. Si no sale, abre la pestaña **Puertos** (*Ports*) y haz clic en el globo 🌐 junto al puerto 8000. Para parar el servidor, haz clic en la terminal y pulsa `Ctrl+C`.

**Copiar y pegar en la terminal:** `Ctrl+C` con texto seleccionado copia; sin nada seleccionado **interrumpe** el programa. Para pegar, prueba `Ctrl+V`, `Ctrl+Shift+V` o `Shift+Insert`. Si el navegador lo bloquea, concede el permiso de portapapeles desde el candado junto a la URL.

**Cuidado con el cupo:** Codespaces tiene un uso mensual gratuito limitado. Cuando termines, borra los Codespaces que no uses en <https://github.com/codespaces>.

*(Alternativa opcional: abrir `cueva_del_dragon.ipynb` en Google Colab con el botón del README. Solo funciona si has subido el notebook.)*

---

## 5. Subir el proyecto a GitHub: 4 formas

El proyecto tiene estos archivos: `juego.py`, `index.html`, las carpetas `js/` y `fonts/`, `README.md`, `GUIA.md` y `.gitignore`. Para practicar, haz **un commit con cada forma**, con archivos distintos.

### Forma A: arrastrar archivos en la web (la más fácil)

1. Entra en tu repo en github.com → **Add file → Upload files**.
2. Arrastra el archivo (por ejemplo `juego.py`).
3. Abajo escribe un mensaje de commit (p. ej. `Añado el juego de texto`) y pulsa **Commit changes**.
4. Si tienes un Codespace abierto, en su terminal ejecuta `git pull` para traer el archivo nuevo.

*Cuándo usarla:* subir algo rápido, sin instalar nada.

### Forma B: panel Source Control del Codespace (con botones)

1. Pulsa el icono de las ramas en la barra izquierda: verás los archivos cambiados.
2. Escribe un mensaje de commit en el cuadro de texto (p. ej. `Añado la versión 8 bits`).
3. Pulsa **Commit** y luego **Sync Changes** (eso hace el push).

*Cuándo usarla:* para empezar. Es lo mismo que la forma C, pero con botones.

### Forma C: terminal con git

En el Codespace, desde la terminal:

```bash
git status                           # ¿qué ha cambiado?
git add .                            # prepara todos los cambios
git commit -m "Añado la guía"        # guarda el commit
git push                             # lo sube a GitHub
```

Dentro de Codespaces **no hace falta configurar nada más**: ya estás identificado con tu cuenta.

**Si lo haces en tu propio ordenador:**

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
git clone https://github.com/TU-USUARIO/cueva-del-dragon.git
cd cueva-del-dragon
# copia aquí tus archivos, y luego: git add . / git commit / git push
```

**⚠️ En tu ordenador, la contraseña ya no vale para `git push`.** GitHub dejó de aceptar la contraseña de la cuenta para operaciones de Git en agosto de 2021. Usa uno de estos métodos:

- **GitHub CLI** (lo más cómodo): instala `gh` y ejecuta `gh auth login`.
- **Personal Access Token (PAT):** en *Settings → Developer settings → Personal access tokens*; se usa **como contraseña** cuando Git la pide.
- **Clave SSH:** con la URL `git@github.com:TU-USUARIO/cueva-del-dragon.git`.
- El **Git Credential Manager** que viene con Git en Windows y Mac suele abrir el navegador y resolverlo solo.

### Forma D: con GitHub Desktop (en tu ordenador, con botones)

1. Descarga [GitHub Desktop](https://desktop.github.com) e inicia sesión.
2. **File → Clone repository** y elige `cueva-del-dragon`.
3. Copia tus archivos dentro de la carpeta clonada: aparecen en la lista de cambios.
4. Abajo a la izquierda escribe un resumen y pulsa **Commit to main**.
5. Arriba pulsa **Push origin**.

### Extras

- **Editar sin instalar nada:** en cualquier repo pulsa la tecla **`.`** (punto) y se abre un editor en el navegador (github.dev).
- **Desde Google Colab (opcional):** con el notebook abierto, *File → Save a copy in GitHub*. La primera vez pide autorizar la conexión.
- **Publicar el juego con un enlace:** *Settings → Pages → Deploy from a branch → main / (root)*. El 8 bits quedará en `https://TU-USUARIO.github.io/cueva-del-dragon/`.

---

## 6. Practicar el flujo de trabajo real: rama y pull request

1. Crea una rama: en la web, desplegable de ramas → escribe `anade-tienda` → **Create branch**. (En terminal: `git switch -c anade-tienda`.)
2. Edita `js/datos.js`: copia una línea de `ENEMIGOS`, ponle otro nombre y otros números (por ejemplo, un YETI; `desde` y `hasta` son las salas del 1 al 27 donde aparece) y haz commit **en esa rama**. Para elegir su dibujo, repinta uno que ya exista (`base: "lobo", repinta: { E: "w" }`). Prueba el juego antes de subirlo.
3. GitHub mostrará un aviso amarillo: **Compare & pull request**. Púlsalo, describe el cambio y crea el PR.
4. Revisa los cambios (pestaña **Files changed**) y pulsa **Merge pull request**.
5. De vuelta en tu ordenador: `git switch main` y `git pull` para traer lo fusionado.

Otras prácticas cortas:

- **Trabajar a la vez sin pisaros:** uno añade un enemigo en `js/datos.js` y el otro dibuja un sprite en `js/sprites.js`, cada uno en su rama. Luego fusionad las dos con *pull request*.
- Crear un **issue** (p. ej. «Añadir tienda de pociones») y cerrarlo con un commit que diga `Closes #1`.
- Hacer **fork** del repo de otra persona y proponerle un cambio.
- Poner **estrella ⭐** a un repo y seguir a otro usuario.

---

## 7. Chuleta de comandos

| Comando                                  | Para qué                                  |
|------------------------------------------|-------------------------------------------|
| `git clone URL`                          | Descargar un repo                         |
| `git status`                             | Ver qué ha cambiado                       |
| `git add archivo` / `git add .`          | Preparar cambios para el commit           |
| `git commit -m "mensaje"`                | Guardar un commit                         |
| `git push`                               | Subir commits a GitHub                    |
| `git pull`                               | Traer cambios de GitHub                   |
| `git log --oneline`                      | Ver el historial resumido                 |
| `git switch -c nombre-rama`              | Crear y cambiar a una rama nueva          |
| `git switch main`                        | Volver a la rama principal                |
| `git diff`                               | Ver los cambios línea a línea             |

**Ciclo diario:** `git pull` → trabajar → `git add .` → `git commit -m "..."` → `git push`.

**Mensajes de commit:** cortos, en presente y que digan *qué* y *por qué* (`Añade tienda de pociones`, no `cambios`).

---

## 8. Errores típicos (y qué hacer)

| Error o síntoma                                         | Causa y solución                                                              |
|---------------------------------------------------------|-------------------------------------------------------------------------------|
| `Authentication failed` / «password authentication was removed» | Estás usando la contraseña de la cuenta. Usa `gh auth login`, un token o SSH. |
| `rejected ... fetch first` / `non-fast-forward`         | Hay cambios en GitHub que no tienes. Haz `git pull` y vuelve a `git push`.    |
| `fatal: not a git repository`                           | No estás dentro de la carpeta del repo. Usa `cd` o `git init`.                |
| `nothing to commit`                                     | No hay cambios, o te falta el `git add`.                                      |
| No puedo crear el repo                                  | Falta verificar el correo (ver apartado 1).                                   |
| El notebook de Colab no guarda en GitHub                | Usa *File → Save a copy in GitHub*; abrirlo desde GitHub no sincroniza solo.  |
| Subí algo que no debía (contraseñas, claves)            | Considera esa clave comprometida: cámbiala. Borrar el archivo después no elimina el historial. |

**Regla de oro:** nunca subas contraseñas, tokens ni claves privadas a un repo, y menos a uno público.

---

## 9. Para seguir aprendiendo

- Documentación oficial: <https://docs.github.com/es>
- Libro gratuito *Pro Git* (en español): <https://git-scm.com/book/es/v2>
- GitHub Skills (cursos interactivos dentro de GitHub): <https://skills.github.com>
