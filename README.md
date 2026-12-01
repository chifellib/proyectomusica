# 🎵 Proyecto Web de Música

## 📌 Descripción

Proyecto web interactivo desarrollado con HTML, CSS, JavaScript y Python, orientado a la exploración de diferentes géneros musicales y la gestión de un catálogo de canciones.

La aplicación permite conocer distintos géneros musicales, visualizar contenido multimedia, interactuar con formularios y administrar canciones mediante operaciones CRUD conectadas a una base de datos SQLite.

## 🚀 Funcionalidades principales

- **Navegación web:** estructura de páginas mediante `iframe`.
- **Géneros musicales:** secciones de Rock, Pop, Reggaetón y Música Clásica.
- **Contenido multimedia:** reproducción de audio, videos e imágenes.
- **Formularios interactivos:** campos de texto, botones de selección y listas desplegables.
- **Videos dinámicos:** visualización de enlaces y miniaturas de YouTube según el género seleccionado.
- **Banner dinámico:** presentación de información musical con cambio automático.
- **Reloj y fecha:** actualización automática de la hora y fecha.
- **Tablas dinámicas:** generación de tablas personalizadas según filas, columnas y estilos seleccionados.
- **Catálogo musical CRUD:** permite agregar, consultar, modificar y eliminar canciones.
- **Base de datos SQLite:** almacenamiento persistente de la información musical.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de las páginas web |
| CSS3 | Diseño y estilos visuales |
| JavaScript | Interactividad y funciones dinámicas |
| Python 3 | Servidor web y API |
| SQLite | Gestión de la base de datos |
| Git y GitHub | Control de versiones |

## 📂 Estructura del proyecto

```text
proyectomusica/
│
├── README.md
├── Rock.png
├── bts.gif
├── clasica.jpg
│
├── contenido.html
├── frame.html
├── menu.html
├── titulo.html
│
├── framecss.css
├── script.js
│
├── servidor.py
├── musica.db
│
├── datos.txt
└── datos_musica_generos.xlsx
```

### Descripción de los archivos

| Archivo | Descripción |
|---|---|
| `README.md` | Documentación general del proyecto |
| `Rock.png` | Imagen relacionada con el género Rock |
| `bts.gif` | Imagen animada relacionada con BTS |
| `clasica.jpg` | Imagen de música clásica |
| `contenido.html` | Página principal con formularios, multimedia y catálogo musical |
| `frame.html` | Estructura principal de navegación mediante frames |
| `menu.html` | Menú de navegación |
| `titulo.html` | Página del encabezado y banner |
| `framecss.css` | Estilos visuales de la aplicación |
| `script.js` | Funciones e interacciones del proyecto |
| `servidor.py` | Servidor web y API para gestionar las canciones |
| `musica.db` | Base de datos SQLite |
| `datos.txt` | Archivo de información complementaria |
| `datos_musica_generos.xlsx` | Archivo Excel con información de géneros musicales |

## ⚙️ Instalación y ejecución

### 1. Requisitos

- Python 3 instalado.
- Navegador web actualizado.
- Git (opcional, para clonar el repositorio).

### 2. Clonar el repositorio

```bash
git clone https://github.com/chifellib/proyectomusica.git
```

### 3. Ingresar a la carpeta

```bash
cd proyectomusica
```

### 4. Ejecutar el servidor

```bash
python servidor.py
```

El servidor inicializa la base de datos SQLite y queda disponible en el puerto 8000.

### 5. Abrir el proyecto

En el navegador ingresar a:

```text
http://localhost:8000
```

Para detener el servidor, presionar `Ctrl + C` en la terminal.

## 🗄️ Base de datos

El proyecto utiliza SQLite para almacenar la información de las canciones.

Cada registro contiene los siguientes datos:

- Género musical.
- Nombre de la canción u obra.
- Autor o intérprete.
- Compositores.
- Fecha de lanzamiento.
- Álbum u obra mayor.
- Número de reproducciones.

La aplicación permite realizar las operaciones CRUD mediante una API desarrollada en Python.

## 👨‍💻 Autoría

Proyecto académico de desarrollo web.

Repositorio: [proyectomusica](https://github.com/chifellib/proyectomusica)

---

**Proyecto Web de Música | HTML - CSS - JavaScript - Python - SQLite**
