import { testConnection } from "./database.js";
import { createClient, getClients, getClientById, updateClient, deleteClientById} from "./clients.js";
import { createProduct, getProducts, getProductById, updateProduct, deleteProductById } from "./products.js";

async function displayTestConnectionResult(): Promise<void> {
    try {
        console.log("Iniciando aplicação...");

        await testConnection();

        console.log("Aplicação inicializada com sucesso.");
    } catch (error) {
        console.error("Falha ao iniciar a aplicação:", error);
    }
}

displayTestConnectionResult();
