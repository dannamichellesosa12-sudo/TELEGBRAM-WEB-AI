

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

