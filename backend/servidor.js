require("dotenv").config();

console.log("================================");
console.log("       TELEGRAM WEB IA");
console.log("         VERSION 2.3");
console.log("================================");

console.log("INTELIGENCIA ARTIFICIAL LOCAL");

console.log("MODELO:", process.env.OLLAMA_MODEL);

console.log("================================");

console.log("Iniciando bot de Telegram...");

require("./bot");