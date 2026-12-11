require("dotenv").config();

const TelegramBot = require("node-telegram-bot-api");

const fs = require("fs");

const { consultarIA } = require("./ollama");

const { generarProyecto } = require("./generador");


// CONEXION CON TELEGRAM
const bot = new TelegramBot(
    process.env.TELEGRAM_TOKEN,
    { polling: true }
);


// CONTROL DE SOLICITUDES
let ocupado = false;


// RECIBIR MENSAJES
bot.on("message", async (mensaje) => {

    const chatId = mensaje.chat.id;

    const usuarioId = String(mensaje.from?.id);

    const texto = mensaje.text?.trim();

    if (!texto || mensaje.chat.type !== "private") {

        return;

    }


    // CONSULTAR ID
    if (texto === "/id") {

        await bot.sendMessage(
            chatId,
            "Tu ID de Telegram es: " + usuarioId
        );

        return;

    }


    // VERIFICAR USUARIO AUTORIZADO
    if (
        !process.env.TELEGRAM_USER_ID ||
        usuarioId !== process.env.TELEGRAM_USER_ID
    ) {

        await bot.sendMessage(
            chatId,
            "Usuario no autorizado."
        );

        return;

    }


    // MENSAJE DE BIENVENIDA
    if (texto === "/start") {

        await bot.sendMessage(

            chatId,

            "🤖 TELEGRAM WEB IA\n" +
            "VERSION 2.3\n\n" +

            "Generador hibrido optimizado.\n\n" +

            "COMANDOS DISPONIBLES:\n\n" +

            "/crear - Generar pagina web\n" +
            "/estado - Consultar estado\n" +
            "/ayuda - Mostrar ayuda\n" +
            "/id - Consultar ID"

        );

        return;

    }


    // MOSTRAR AYUDA
    if (texto === "/ayuda") {

        await bot.sendMessage(

            chatId,

            "📚 COMANDOS DISPONIBLES\n\n" +

            "/crear descripcion de la pagina\n\n" +

            "Ejemplo:\n" +

            "/crear una tienda de videojuegos " +
            "con colores morados y tres productos.\n\n" +

            "Tambien puedes conversar con la IA."

        );

        return;

    }


    // CONSULTAR ESTADO
    if (texto === "/estado") {

        await bot.sendMessage(

            chatId,

            "📊 ESTADO DEL SERVIDOR\n\n" +

            "Version: 2.3\n" +

            "Modelo: " + process.env.OLLAMA_MODEL + "\n" +

            "Estado: " +

            (ocupado
                ? "Procesando una solicitud"
                : "Disponible")

        );

        return;

    }


    // EVITAR SOLICITUDES SIMULTANEAS
    if (ocupado) {

        await bot.sendMessage(

            chatId,

            "⏳ Espera, estoy procesando otra instruccion."

        );

        return;

    }


    ocupado = true;

    try {

        // CREAR PAGINA WEB
        if (
            texto === "/crear" ||
            texto.startsWith("/crear ")
        ) {

            const instruccion = texto
                .substring(6)
                .trim();

            if (!instruccion) {

                await bot.sendMessage(

                    chatId,

                    "Escribe una descripcion.\n\n" +

                    "Ejemplo:\n" +

                    "/crear una cafeteria moderna"

                );

                return;

            }


            console.log("==============================");
            console.log("NUEVA SOLICITUD");
            console.log(instruccion);
            console.log("==============================");


            await bot.sendMessage(

                chatId,

                "🤖 Generando tu pagina web...\n\n" +

                "Interpretando instrucciones y preparando el diseño."

            );


            // MEDIR TIEMPO
            const inicio = Date.now();


            // GENERAR PROYECTO
            const proyecto = await generarProyecto(
                instruccion
            );


            // VERIFICAR ARCHIVOS
            if (
                !Array.isArray(proyecto.archivos) ||
                proyecto.archivos.length !== 3
            ) {

                throw new Error(
                    "El generador no devolvio los tres archivos"
                );

            }

            for (const archivo of proyecto.archivos) {

                if (!fs.existsSync(archivo)) {

                    throw new Error(
                        "Archivo no encontrado: " + archivo
                    );

                }

                const informacion = fs.statSync(archivo);

                if (
                    !informacion.isFile() ||
                    informacion.size === 0
                ) {

                    throw new Error(
                        "Archivo invalido o vacio: " + archivo
                    );

                }

            }


            const segundos = Math.round(
                (Date.now() - inicio) / 1000
            );


            // CONFIRMACION
            await bot.sendMessage(

                chatId,

                "✅ PROYECTO CREADO CORRECTAMENTE\n\n" +

                "📁 Nombre: " + proyecto.nombre + "\n\n" +

                "📄 Archivos generados y verificados:\n" +

                "• index.html\n" +
                "• css/estilos.css\n" +
                "• js/app.js\n\n" +

                "⏱ Tiempo: " + segundos + " segundos\n\n" +

                "💻 Ubicacion:\n" + proyecto.ruta + "\n\n" +

                "Revisa el proyecto en Visual Studio Code."

            );

        } else {

            // CONVERSACION CON IA
            await bot.sendMessage(

                chatId,

                "🤖 Consultando inteligencia artificial..."

            );

            const respuesta = await consultarIA(texto);

            for (
                let i = 0;
                i < respuesta.length;
                i += 3500
            ) {

                await bot.sendMessage(

                    chatId,

                    respuesta.substring(i, i + 3500)

                );

            }

        }

    } catch (error) {

        console.error("==============================");
        console.error("ERROR:", error.message);
        console.error("==============================");

        const detalle = error.code === "ECONNABORTED"
            ? "Ollama supero el tiempo de espera."
            : "Revisa los detalles en la terminal.";

        await bot.sendMessage(

            chatId,

            "❌ No se pudo completar la solicitud.\n\n" +

            "Motivo: " + detalle

        );

    } finally {

        ocupado = false;

    }

});


// ERRORES DE TELEGRAM
bot.on("polling_error", (error) => {

    console.error("==============================");

    console.error("ERROR DE TELEGRAM");

    console.error("Codigo:", error.code);

    console.error(
        "Descripcion:",
        error.response?.body?.description || "No disponible"
    );

    console.error("==============================");

});


// COMPROBAR CONEXION
bot.getMe()

    .then(info => {

        console.log("Bot de Telegram conectado");

        console.log("Usuario: @" + info.username);

    })

    .catch(() => {

        console.error("No se pudo conectar con Telegram.");

    });