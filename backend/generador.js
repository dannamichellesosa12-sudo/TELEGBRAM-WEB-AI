const fs = require("fs");
const path = require("path");

const { consultarIA } = require("./ollama");
const { crearPlantilla } = require("./plantilla");


// CARPETA DE PROYECTOS
const carpetaProyectos = path.resolve(
    __dirname,
    "../proyectos"
);


// GENERAR PROYECTO
async function generarProyecto(instruccion) {

    console.log("==============================");
    console.log("GENERADOR WEB VERSION 2.3");
    console.log("==============================");


    // INSTRUCCIONES PARA OLLAMA
    const prompt = `

Interpreta esta solicitud de una pagina web:

${instruccion}

No generes HTML, CSS ni JavaScript.

Devuelve solamente un objeto JSON con:

nombre: nombre corto del proyecto.
titulo: titulo de la pagina.
descripcion: descripcion atractiva.
icono: emoji relacionado con la tematica.
colorPrincipal: color hexadecimal.
colorSecundario: color hexadecimal.
colorFondo: color hexadecimal.
productos: arreglo de productos.

Cada producto debe contener:

nombre
descripcion
precio
icono
detalles

Respeta los colores solicitados.

Respeta la cantidad solicitada de productos,
con un maximo de 12.

Si no se indica cantidad, genera tres productos.

Todos los valores deben ser cadenas,
excepto productos, que es un arreglo.

`;


    // ETAPA 1
    console.log("ETAPA 1: Interpretando instruccion...");

    const respuesta = await consultarIA(
        prompt,
        true
    );

    const datos = JSON.parse(respuesta);


    // VALIDAR DATOS
    if (
        !datos ||
        typeof datos.titulo !== "string" ||
        !datos.titulo.trim() ||
        !Array.isArray(datos.productos) ||
        datos.productos.length === 0
    ) {

        throw new Error(
            "Configuracion incompleta de la IA"
        );

    }


    // ETAPA 2
    console.log("ETAPA 2: Construyendo pagina web...");

    const archivos = crearPlantilla(datos);


    // VALIDAR CONTENIDO
    for (const tipo of ["html", "css", "js"]) {

        if (
            typeof archivos?.[tipo] !== "string" ||
            archivos[tipo].trim() === ""
        ) {

            throw new Error(
                "Contenido vacio: " + tipo
            );

        }

    }


    // NOMBRE DEL PROYECTO
    const nombre = String(
        datos.nombre || datos.titulo
    )

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .toLowerCase()

        .replace(/[^a-z0-9-]/g, "-")

        .replace(/-+/g, "-")

        .replace(/^-|-$/g, "")

        .substring(0, 50) || "pagina-web";


    // ETAPA 3
    console.log("ETAPA 3: Creando carpetas...");

    fs.mkdirSync(
        carpetaProyectos,
        { recursive: true }
    );

    const carpeta = fs.mkdtempSync(

        path.join(carpetaProyectos, nombre + "-")

    );

    fs.mkdirSync(
        path.join(carpeta, "css"),
        { recursive: true }
    );

    fs.mkdirSync(
        path.join(carpeta, "js"),
        { recursive: true }
    );


    // RUTAS
    const rutaHTML = path.join(
        carpeta,
        "index.html"
    );

    const rutaCSS = path.join(
        carpeta,
        "css",
        "estilos.css"
    );

    const rutaJS = path.join(
        carpeta,
        "js",
        "app.js"
    );


    // ETAPA 4
    console.log("ETAPA 4: Guardando archivos...");

    fs.writeFileSync(
        rutaHTML,
        archivos.html,
        "utf8"
    );

    fs.writeFileSync(
        rutaCSS,
        archivos.css,
        "utf8"
    );

    fs.writeFileSync(
        rutaJS,
        archivos.js,
        "utf8"
    );


    // ETAPA 5
    console.log("ETAPA 5: Verificando archivos...");

    const rutas = [
        rutaHTML,
        rutaCSS,
        rutaJS
    ];


    // VERIFICAR ARCHIVOS
    for (const ruta of rutas) {

        if (!fs.existsSync(ruta)) {

            throw new Error(
                "Archivo no encontrado: " + ruta
            );

        }

        const informacion = fs.statSync(ruta);

        if (
            !informacion.isFile() ||
            informacion.size === 0
        ) {

            throw new Error(
                "Archivo invalido o vacio: " + ruta
            );

        }

        console.log(
            "VERIFICADO:",
            path.basename(ruta),
            informacion.size,
            "bytes"
        );

    }


    console.log("==============================");
    console.log("PROYECTO CREADO CORRECTAMENTE");
    console.log("Ubicacion:", carpeta);
    console.log("Archivos verificados: 3");
    console.log("==============================");


    // DEVOLVER INFORMACION AL BOT
    return {

        nombre: path.basename(carpeta),

        ruta: carpeta,

        archivos: rutas

    };

}


module.exports = { generarProyecto };