// =========================================================
// 1. BANNER TEMPORIZADO DE MÚSICA Y RELOJ (titulo.html)
// =========================================================
if (document.getElementById("banner")) {
    const diapositivas = [
        {
            titulo: "MÚSICA ROCK",
            subtitulo: "Guitarras eléctricas, energía y grandes leyendas del género",
            color: "#2d1e2f"
        },
        {
            titulo: "MÚSICA POP",
            subtitulo: "Melodías pegadizas, ritmo actual y éxitos mundiales",
            color: "#6b21a8"
        },
        {
            titulo: "MÚSICA REGGAETÓN",
            subtitulo: "Ritmo urbano, percusión latina y fiesta sin parar",
            color: "#9a3412"
        },
        {
            titulo: "MÚSICA CLÁSICA",
            subtitulo: "Armonía orquestal, piano y composiciones atemporales",
            color: "#1e3a5f"
        }
    ];

    let actual = 0;

    function rotarBanner() {
        actual = (actual + 1) % diapositivas.length;
        document.getElementById("tituloBanner").textContent = diapositivas[actual].titulo;
        document.getElementById("subtituloBanner").textContent = diapositivas[actual].subtitulo;
        document.getElementById("banner").style.backgroundColor = diapositivas[actual].color;
    }

    function actualizarReloj() {
        const ahora = new Date();
        document.getElementById("fecha").textContent = ahora.toLocaleDateString("es-CO");
        document.getElementById("hora").textContent = ahora.toLocaleTimeString("es-CO");
    }

    actualizarReloj();
    setInterval(actualizarReloj, 1000);
    setInterval(rotarBanner, 4000);
}

// =========================================================
// 2. CAJA DE TEXTO - INPUT (contenido.html)
// =========================================================
function mostrarNombre() {
    const nombre = document.getElementById("nombre").value.trim();
    const caja = document.getElementById("resNombre");
    caja.style.display = "block";
    caja.innerHTML = nombre
        ? `<strong>Hola, ${nombre}.</strong> Bienvenido a la sección de formularios.`
        : "Por favor escribe un nombre primero.";
}

// =========================================================
// 3. RADIO BUTTONS CON IMÁGENES, GIF Y YOUTUBE
// =========================================================
function mostrarRadio(valor) {
    const caja = document.getElementById("resRadio");
    caja.style.display = "block";

    let contenidoExtra = "";

    if (valor === "Rock") {
        contenidoExtra = `<img src="Rock.jpg" alt="Música Rock" class="img-genero">`;
    } else if (valor === "Pop") {
        contenidoExtra = `<img src="BTS.gif" alt="Música Pop - BTS" class="img-genero">`;
    } else if (valor === "Reggaetón") {
        contenidoExtra = `
            <div class="bloque-youtube">
                <a class="preview-youtube" href="https://youtu.be/B-mmOSi3K_k" target="_blank">
                    <img src="https://img.youtube.com/vi/B-mmOSi3K_k/hqdefault.jpg" alt="KAROL G - S91">
                    <span class="boton-play">▶</span>
                </a>
                <br>
                <a class="btn-video" href="https://youtu.be/B-mmOSi3K_k" target="_blank">
                    Ver video de Reggaetón en YouTube
                </a>
            </div>
        `;
    } else if (valor === "Clásica") {
        contenidoExtra = `<img src="clasica.jpg" alt="Música Clásica" class="img-genero">`;
    }

    caja.innerHTML = `Género seleccionado: <strong>${valor}</strong>${contenidoExtra}`;
}

// =========================================================
// 4. SELECT DINÁMICO CON VISTA PREVIA Y ENLACE A YOUTUBE
// =========================================================
const videos = {
    rock: {
        titulo: "Rock - Queen (Bohemian Rhapsody)",
        id: "fJ9rUzIMcZQ",
        url: "https://www.youtube.com/watch?v=fJ9rUzIMcZQ"
    },
    pop: {
        titulo: "Pop - BTS (Dynamite)",
        id: "gdZLi9oWNZg",
        url: "https://www.youtube.com/watch?v=gdZLi9oWNZg"
    },
    reggaeton: {
        titulo: "Reggaetón - KAROL G (S91)",
        id: "B-mmOSi3K_k",
        url: "https://youtu.be/B-mmOSi3K_k"
    },
    clasica: {
        titulo: "Clásica - Vivaldi (Las Cuatro Estaciones)",
        id: "GRxofEmo3HA",
        url: "https://www.youtube.com/watch?v=GRxofEmo3HA"
    }
};

function mostrarVideoMusica() {
    const opcion = document.getElementById("selectMusica").value;
    const caja = document.getElementById("resSelect");

    if (!opcion) {
        caja.style.display = "none";
        return;
    }

    const datos = videos[opcion];
    document.getElementById("textoMusica").innerHTML = `Seleccionaste: <strong>${datos.titulo}</strong>`;
    document.getElementById("imgVideoMusica").src = `https://img.youtube.com/vi/${datos.id}/hqdefault.jpg`;
    document.getElementById("imgVideoMusica").alt = datos.titulo;
    document.getElementById("linkMiniatura").href = datos.url;
    document.getElementById("linkMusica").href = datos.url;
    caja.style.display = "block";
}

// =========================================================
// 5. CREACIÓN DINÁMICA DE TABLAS
// =========================================================
function crearTabla() {
    const filas = parseInt(document.getElementById("filas").value);
    const columnas = parseInt(document.getElementById("columnas").value);
    const grosor = document.getElementById("grosorBorde").value;
    const estilo = document.getElementById("estiloBorde").value;
    const color = document.getElementById("colorBorde").value;

    const info = document.getElementById("resInfoTabla");
    info.style.display = "block";
    info.innerHTML = `<strong>Tabla generada:</strong> ${filas} filas × ${columnas} columnas | Borde: ${grosor}px ${estilo} (${color})`;

    const tabla = document.createElement("table");
    tabla.style.borderCollapse = "collapse";
    tabla.style.width = "100%";
    tabla.style.backgroundColor = "#ffffff";

    for (let f = 1; f <= filas; f++) {
        const tr = document.createElement("tr");
        for (let c = 1; c <= columnas; c++) {
            const celda = document.createElement(f === 1 ? "th" : "td");
            celda.textContent = f === 1 ? `Columna ${c}` : `Fila ${f}, Col ${c}`;
            celda.style.border = `${grosor}px ${estilo} ${color}`;
            celda.style.padding = "8px";
            celda.style.textAlign = "center";
            if (f === 1) {
                celda.style.backgroundColor = "#1e3a5f";
                celda.style.color = "#ffffff";
            }
            tr.appendChild(celda);
        }
        tabla.appendChild(tr);
    }

    const contenedor = document.getElementById("contenedorTabla");
    contenedor.innerHTML = "";
    contenedor.appendChild(tabla);
}

// =========================================================
// 6. CRUD MUSICAL CONECTADO A SQLITE (servidor.py)
// =========================================================
let listaCanciones = [];

function escaparHtml(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function mostrarMensajeCrud(texto, esError = false) {
    const caja = document.getElementById("mensajeCrud");
    if (!caja) return;
    caja.textContent = texto;
    caja.style.display = "block";
    caja.style.backgroundColor = esError ? "#fff5f5" : "#ebf8ff";
    caja.style.borderColor = esError ? "#fc8181" : "#90cdf4";
    caja.style.color = esError ? "#9b2c2c" : "#1e3a5f";
}

async function cargarCanciones() {
    const tbody = document.getElementById("cuerpoTablaBD");
    if (!tbody) return;

    try {
        const respuesta = await fetch("/api/canciones");
        if (!respuesta.ok) throw new Error("No se pudo leer la base de datos");

        listaCanciones = await respuesta.json();

        if (listaCanciones.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">No hay registros en la base de datos.</td></tr>`;
            return;
        }

        tbody.innerHTML = listaCanciones.map((c) => `
            <tr>
                <td>${escaparHtml(c.genero)}</td>
                <td>${escaparHtml(c.cancion)}</td>
                <td>${escaparHtml(c.autor)}</td>
                <td>${escaparHtml(c.compositores)}</td>
                <td class="celda-centro">${escaparHtml(c.fecha_lanzamiento)}</td>
                <td>${escaparHtml(c.album)}</td>
                <td class="celda-derecha">${escaparHtml(c.reproducciones)}</td>
                <td class="celda-acciones">
                    <button type="button" class="btn-editar" onclick="editarCancion(${c.id})">Editar</button>
                    <button type="button" class="btn-eliminar" onclick="eliminarCancion(${c.id})">Eliminar</button>
                </td>
            </tr>
        `).join("");
    } catch (error) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center; color:#9b2c2c;">
                    No se pudo conectar con SQLite. Inicia <strong>servidor.py</strong> y abre <strong>http://localhost:8000/frame.html</strong>.
                </td>
            </tr>
        `;
    }
}

async function guardarCancion(event) {
    event.preventDefault();

    const id = document.getElementById("cancionId").value;
    const payload = {
        genero: document.getElementById("crudGenero").value.trim(),
        cancion: document.getElementById("crudCancion").value.trim(),
        autor: document.getElementById("crudAutor").value.trim(),
        compositores: document.getElementById("crudCompositores").value.trim(),
        fecha_lanzamiento: document.getElementById("crudFecha").value.trim(),
        album: document.getElementById("crudAlbum").value.trim(),
        reproducciones: document.getElementById("crudReproducciones").value.trim()
    };

    const url = id ? `/api/canciones/${id}` : "/api/canciones";
    const metodo = id ? "PUT" : "POST";

    try {
        const respuesta = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const resultado = await respuesta.json();
        if (!respuesta.ok) {
            mostrarMensajeCrud(resultado.error || "Error al guardar el registro.", true);
            return;
        }

        cancelarEdicion();
        await cargarCanciones();
        mostrarMensajeCrud(
            id
                ? "Registro actualizado correctamente en musica.db."
                : "Nueva canción agregada correctamente a musica.db."
        );
    } catch (error) {
        mostrarMensajeCrud("Error de conexión con servidor.py.", true);
    }
}

function editarCancion(id) {
    const cancion = listaCanciones.find((c) => c.id === id);
    if (!cancion) return;

    document.getElementById("cancionId").value = cancion.id;
    document.getElementById("crudGenero").value = cancion.genero;
    document.getElementById("crudCancion").value = cancion.cancion;
    document.getElementById("crudAutor").value = cancion.autor;
    document.getElementById("crudCompositores").value = cancion.compositores;
    document.getElementById("crudFecha").value = cancion.fecha_lanzamiento;
    document.getElementById("crudAlbum").value = cancion.album;
    document.getElementById("crudReproducciones").value = cancion.reproducciones;

    document.getElementById("btnGuardarCrud").textContent = "Guardar cambios";
    document.getElementById("btnCancelarCrud").classList.remove("oculto");
    document.getElementById("seccionCrud").scrollIntoView({ behavior: "smooth" });
}

function cancelarEdicion() {
    document.getElementById("formCancion").reset();
    document.getElementById("cancionId").value = "";
    document.getElementById("btnGuardarCrud").textContent = "Agregar canción";
    document.getElementById("btnCancelarCrud").classList.add("oculto");
}

async function eliminarCancion(id) {
    const cancion = listaCanciones.find((c) => c.id === id);
    const nombre = cancion ? cancion.cancion : `ID ${id}`;

    if (!confirm(`¿Seguro que deseas eliminar "${nombre}" de la base de datos?`)) {
        return;
    }

    try {
        const respuesta = await fetch(`/api/canciones/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            mostrarMensajeCrud("No se pudo eliminar el registro.", true);
            return;
        }

        if (document.getElementById("cancionId").value === String(id)) {
            cancelarEdicion();
        }

        await cargarCanciones();
        mostrarMensajeCrud(`"${nombre}" se eliminó permanentemente de musica.db.`);
    } catch (error) {
        mostrarMensajeCrud("Error de conexión con servidor.py.", true);
    }
}

// Cargar la tabla automáticamente solo en contenido.html
if (document.getElementById("cuerpoTablaBD")) {
    cargarCanciones();
}