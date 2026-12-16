# 📘 Guía: aprender GitHub con «La Cueva del Dragón»

Guía para una sesión de unas 1,5–2 horas. Sirve para quien enseña (repasar) y para quien aprende (seguir los pasos).

**Plan de la sesión**

| Bloque | Tema                              | Tiempo aprox. |
|--------|-----------------------------------|---------------|
| 1      | Crear la cuenta de GitHub         | 10 min        |
| 2      | Qué es GitHub (por encima)        | 10 min        |
| 3      | Crear el repositorio y el README  | 10 min        |
| 4      | Probar el juego en Google Colab   | 15 min        |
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

## 4. Probar el juego en Google Colab

**Google Colab** es el «Jupyter» de Google: un cuaderno de Python que funciona en el navegador, sin instalar nada. Hace falta una cuenta de Google. Entra en <https://colab.research.google.com>.

Para abrir un notebook que ya está en GitHub tienes tres formas:

1. **Botón en el README:** el badge «Abrir en Colab» (ver `README.md`).
2. **Desde Colab:** *File → Open notebook → pestaña GitHub* y pega la URL del repo.
3. **Truco de URL:** en una URL de GitHub que apunta a un `.ipynb`, cambia `github.com` por `colab.research.google.com/github`:

```
https://colab.research.google.com/github/TU-USUARIO/cueva-del-dragon/blob/main/cueva_del_dragon.ipynb
```

> Ojo: un notebook abierto desde GitHub es una copia de trabajo. Los cambios **no se guardan solos** en GitHub: hay que hacer *File → Save a copy in GitHub* (ver la forma B de abajo).

---

## 5. Subir el proyecto a GitHub: 4 formas

El proyecto tiene estos archivos: `juego.py`, `cueva_del_dragon.ipynb`, `README.md`, `GUIA.md`, `.gitignore`. Para practicar, prueba cada forma con **un archivo distinto** o repite en repos de prueba.

### Forma A: arrastrar archivos en la web (la más fácil)

1. Entra en tu repo → **Add file → Upload files**.
2. Arrastra `juego.py` (y los demás archivos).
3. Abajo escribe un mensaje de commit (p. ej. `Añado el juego`) y pulsa **Commit changes**.

*Cuándo usarla:* subir algo rápido, sin instalar nada. *Límite:* no sirve para flujos de trabajo grandes.

### Forma B: desde Google Colab

1. Con el notebook abierto en Colab: **File → Save a copy in GitHub**.
2. La primera vez pide **autorizar** la conexión entre Colab y GitHub (solo una vez).
3. Elige el **repositorio**, la **rama** (`main`), la **ruta/nombre** del archivo y escribe el **mensaje de commit**.
4. Deja marcada la opción de incluir un enlace «Open in Colab» y pulsa **OK**.

*Cuándo usarla:* cuando trabajas en el notebook y quieres guardar versiones sin salir de Colab. Para esta práctica usa un repo **público**.

### Forma C: con la línea de comandos (git)

Es la forma «de verdad» que usan los profesionales. Hay que instalar [Git](https://git-scm.com/downloads).

**Configuración (solo la primera vez):**

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
```

**Opción 1: clonar el repo que ya creaste y añadir archivos**

```bash
git clone https://github.com/TU-USUARIO/cueva-del-dragon.git
cd cueva-del-dragon
# copia aquí juego.py, el notebook, etc.
git status                       # ¿qué ha cambiado?
git add .                        # prepara los cambios
git commit -m "Añado el juego"   # los guarda como un commit
git push                         # los sube a GitHub
```

**Opción 2: partir de una carpeta que ya tienes** (el repo de GitHub debe estar **vacío**, es decir, creado sin README)

```bash
cd cueva-del-dragon
git init -b main
git add .
git commit -m "Primer commit"
git remote add origin https://github.com/TU-USUARIO/cueva-del-dragon.git
git push -u origin main
```

**⚠️ La contraseña ya no vale para `git push`.** GitHub dejó de aceptar la contraseña de la cuenta para operaciones de Git en agosto de 2021. Tienes que autenticarte con uno de estos métodos:

- **GitHub CLI** (lo más cómodo): instala `gh` y ejecuta `gh auth login`. Te guía por el navegador.
- **Personal Access Token (PAT):** en *Settings → Developer settings → Personal access tokens* crea uno y úsalo **como contraseña** cuando Git la pida. GitHub recomienda los *fine-grained*.
- **Clave SSH:** usa la URL `git@github.com:TU-USUARIO/cueva-del-dragon.git`.
- En Windows y Mac, el **Git Credential Manager** que viene con Git suele abrir el navegador y resolverlo solo.

Si el repo ya tiene un README creado en la web y haces `git push` desde una carpeta nueva con otro historial, Git rechazará el push. Solución rápida para principiantes: usa la *Opción 1* (clonar primero).

### Forma D: con GitHub Desktop (interfaz visual)

1. Descarga [GitHub Desktop](https://desktop.github.com) e inicia sesión con tu cuenta.
2. **File → Clone repository** y elige `cueva-del-dragon` (o *Add local repository* si ya tienes la carpeta).
3. Copia tus archivos dentro de la carpeta clonada. Aparecen en la lista de cambios.
4. Abajo a la izquierda escribe un resumen del commit y pulsa **Commit to main**.
5. Arriba pulsa **Push origin**.

*Cuándo usarla:* para quien prefiere botones a comandos. Hace lo mismo que la forma C.

### Extra: editar sin instalar nada (github.dev)

En cualquier repo, pulsa la tecla **`.`** (punto) y se abre un editor tipo VS Code en el navegador. Editas, y en el panel de *Source Control* haces commit directamente. También existen los *Codespaces* (un entorno completo en la nube).

---

## 6. Practicar el flujo de trabajo real: rama y pull request

1. Crea una rama: en la web, desplegable de ramas → escribe `anade-tienda` → **Create branch**. (En terminal: `git switch -c anade-tienda`.)
2. Edita `juego.py` (por ejemplo, añade un monstruo nuevo) y haz commit **en esa rama**.
3. GitHub mostrará un aviso amarillo: **Compare & pull request**. Púlsalo, describe el cambio y crea el PR.
4. Revisa los cambios (pestaña **Files changed**) y pulsa **Merge pull request**.
5. De vuelta en tu ordenador: `git switch main` y `git pull` para traer lo fusionado.

Otras prácticas cortas:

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
