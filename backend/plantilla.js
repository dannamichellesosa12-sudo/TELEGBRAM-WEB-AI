// PROTEGER EL CONTENIDO GENERADO
function escapar(valor) {

    return String(valor ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

}

// VALIDAR COLORES
function color(valor, defecto) {

    return /^#[0-9a-f]{6}$/i.test(valor)
        ? valor
        : defecto;

}

// GENERAR PLANTILLA
function crearPlantilla(datos) {

    const titulo = escapar(datos.titulo);

    const descripcion = escapar(datos.descripcion);

    const principal = color(
        datos.colorPrincipal,
        "#795548"
    );

    const secundario = color(
        datos.colorSecundario,
        "#D7CCC8"
    );

    const fondo = color(
        datos.colorFondo,
        "#FFF8F0"
    );

    const productos = Array.isArray(datos.productos)
        ? datos.productos.slice(0, 12)
        : [];

    // GENERAR TARJETAS
    const tarjetas = productos.map((p, i) => `

        <div class="col-md-4 producto">

            <div class="card h-100 shadow-sm">

                <div class="icono-producto">
                    ${escapar(p.icono || "✨")}
                </div>

                <div class="card-body">

                    <h4 class="card-title">
                        ${escapar(p.nombre)}
                    </h4>

                    <p>
                        ${escapar(p.descripcion)}
                    </p>

                    <h5 class="precio">
                        ${escapar(p.precio)}
                    </h5>

                    <button
                        class="btn btn-personalizado"
                        data-bs-toggle="modal"
                        data-bs-target="#modal${i}">

                        Ver más

                    </button>

                </div>

            </div>

        </div>

    `).join("");

    // GENERAR MODALES
    const modales = productos.map((p, i) => `

        <div class="modal fade"
            id="modal${i}"
            tabindex="-1">

            <div class="modal-dialog modal-dialog-centered">

                <div class="modal-content">

                    <div class="modal-header">

                        <h5 class="modal-title">
                            ${escapar(p.nombre)}
                        </h5>

                        <button
                            class="btn-close"
                            data-bs-dismiss="modal">
                        </button>

                    </div>

                    <div class="modal-body text-center">

                        <div class="icono-producto">
                            ${escapar(p.icono || "✨")}
                        </div>

                        <p>
                            ${escapar(p.detalles || p.descripcion)}
                        </p>

                        <h4>
                            ${escapar(p.precio)}
                        </h4>

                    </div>

                    <div class="modal-footer">

                        <button
                            class="btn btn-personalizado"
                            data-bs-dismiss="modal">

                            Cerrar

                        </button>

                    </div>

                </div>

            </div>

        </div>

    `).join("");

    // ARCHIVO HTML
    const html = `<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
        content="width=device-width, initial-scale=1.0">

    <title>${titulo}</title>

    <link rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">

    <link rel="stylesheet"
        href="css/estilos.css">

</head>

<body>

    <nav class="navbar navbar-expand-lg navbar-dark">

        <div class="container">

            <a class="navbar-brand" href="#inicio">
                ${titulo}
            </a>

            <button
                class="navbar-toggler"
                data-bs-toggle="collapse"
                data-bs-target="#menuNavbar">

                <span class="navbar-toggler-icon"></span>

            </button>

            <div class="collapse navbar-collapse"
                id="menuNavbar">

                <ul class="navbar-nav ms-auto">

                    <li class="nav-item">
                        <a class="nav-link" href="#inicio">
                            Inicio
                        </a>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link" href="#productos">
                            Productos
                        </a>
                    </li>

                    <li class="nav-item">
                        <a class="nav-link" href="#contacto">
                            Contacto
                        </a>
                    </li>

                </ul>

            </div>

        </div>

    </nav>

    <header class="portada" id="inicio">

        <div class="container text-center">

            <div class="icono-portada">
                ${escapar(datos.icono || "✨")}
            </div>

            <h1>${titulo}</h1>

            <p>${descripcion}</p>

            <a href="#productos"
                class="btn btn-personalizado">

                Explorar

            </a>

        </div>

    </header>

    <main class="container py-5">

        <section id="productos">

            <h2 class="text-center mb-4">
                Nuestros productos
            </h2>

            <input type="search"
                id="buscar"
                class="form-control mb-4"
                placeholder="Buscar productos...">

            <div class="row g-4">

                ${tarjetas}

            </div>

            <p id="sinResultados"
                class="text-center mt-4 d-none">

                No se encontraron productos.

            </p>

        </section>

        <section id="contacto" class="py-5">

            <h2 class="text-center mb-4">
                Contacto
            </h2>

            <form id="formContacto"
                class="formulario shadow-sm">

                <input type="text"
                    class="form-control mb-3"
                    placeholder="Nombre"
                    required>

                <input type="email"
                    class="form-control mb-3"
                    placeholder="Correo electrónico"
                    required>

                <textarea
                    class="form-control mb-3"
                    placeholder="Mensaje"
                    rows="4"
                    required></textarea>

                <button class="btn btn-personalizado">
                    Enviar
                </button>

            </form>

        </section>

    </main>

    ${modales}

    <footer class="text-center py-4">

        <p class="mb-0">
            © ${new Date().getFullYear()} ${titulo}
        </p>

    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

    <script src="js/app.js"></script>

</body>

</html>`;

    // ARCHIVO CSS
    const css = `

:root {

    --principal: ${principal};
    --secundario: ${secundario};
    --fondo: ${fondo};

}

html {

    scroll-behavior: smooth;

}

body {

    background: var(--fondo);
    font-family: Arial, sans-serif;

}

.navbar {

    background: var(--principal);
    padding: 18px;

}

.navbar-brand {

    font-weight: bold;

}

.portada {

    background: var(--secundario);
    padding: 80px 20px;

}

.portada h1 {

    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: bold;

}

.portada p {

    font-size: 20px;

}

.icono-portada {

    font-size: 75px;

}

.icono-producto {

    background: var(--secundario);
    font-size: 70px;
    padding: 35px;
    text-align: center;

}

.card {

    border: none;
    border-radius: 18px;
    overflow: hidden;
    transition: transform 0.3s;

}

.card:hover {

    transform: translateY(-5px);

}

.card-body {

    padding: 25px;

}

.precio {

    font-weight: bold;
    margin-bottom: 20px;

}

.btn-personalizado {

    background: var(--principal);
    color: white;
    border: none;
    padding: 12px 22px;
    border-radius: 10px;

}

.btn-personalizado:hover {

    background: var(--principal);
    color: white;
    filter: brightness(0.85);

}

.formulario {

    max-width: 650px;
    margin: auto;
    background: white;
    padding: 30px;
    border-radius: 18px;

}

footer {

    background: var(--principal);
    color: white;

}

`;

    // ARCHIVO JAVASCRIPT
    const js = `

const buscar = document.getElementById("buscar");

const productos = document.querySelectorAll(".producto");

const sinResultados = document.getElementById("sinResultados");

buscar.addEventListener("input", function () {

    const texto = buscar.value.toLowerCase();

    let visibles = 0;

    productos.forEach(function (producto) {

        const contenido = producto.textContent.toLowerCase();

        const coincide = contenido.includes(texto);

        producto.classList.toggle("d-none", !coincide);

        if (coincide) {

            visibles++;

        }

    });

    sinResultados.classList.toggle(
        "d-none",
        visibles !== 0
    );

});

const formulario = document.getElementById("formContacto");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    Swal.fire({

        title: "Formulario completado",

        text: "Demostración local. No se enviaron datos a un servidor.",

        icon: "success",

        confirmButtonText: "Aceptar"

    });

    formulario.reset();

});

`;

    return { html, css, js };

}

module.exports = { crearPlantilla };