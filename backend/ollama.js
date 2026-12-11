require("dotenv").config();

const axios = require("axios");

async function consultarIA(instruccion, formatoJSON = false) {

    console.log("Consultando Ollama...");
    console.log("Modelo:", process.env.OLLAMA_MODEL);

    try {

        const configuracion = {

            model: process.env.OLLAMA_MODEL,

            prompt: instruccion,

            stream: false,

            keep_alive: "5m",

            options: {

                temperature: 0.2,

                num_ctx: 4096,

                num_predict: formatoJSON ? 1200 : 2000

            }

        };

        if (formatoJSON) {

            configuracion.format = "json";

        }

        const respuesta = await axios.post(

            process.env.OLLAMA_URL,

            configuracion,

            {
                timeout: 180000
            }

        );

        if (!respuesta.data.response) {

            throw new Error("Respuesta vacia");

        }

        console.log("Respuesta recibida correctamente");

        return respuesta.data.response;

    } catch (error) {

        console.error("Error de Ollama:", error.message);

        throw error;

    }

}

module.exports = { consultarIA };