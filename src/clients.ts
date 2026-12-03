import { pool } from "./database.js"; 
import type { Client, ClientInput, Result } from "./types.js";

export async function createClient(input: ClientInput): 
Promise<Result<Client>> {
const result = await pool.query<Client>(
    'INSERT INTO clients (name, email) VALUES ($1, $2) RETURNING *', 
    [input.name, input.email])

    if (!result.rows[0]) {
    throw new Error("Cliente não retornado após cadastro.");
}
    return {
    success: true,
    data: result.rows[0]
}
}