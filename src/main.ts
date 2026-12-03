import { testConnection } from "./database.js";

async function main(): Promise<void> {
    try {
        console.log("Iniciando aplicação...");

        await testConnection();

        console.log("Aplicação inicializada com sucesso.");
    } catch (error) {
        console.error("Falha ao iniciar a aplicação:", error);
    }
}

main();
