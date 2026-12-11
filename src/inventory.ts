import { pool } from "./database.js"; 
import type { Result, StockInput, Inventory } from "./types.js";

export async function addStock(input: StockInput): Promise <Result<Inventory>> {
    if (!Number.isInteger(input.quantity)) {
        return {
            success: false, 
            error: "O número deve ser inteiro!"
        }
    }

    if (input.quantity <= 0) {
        return {
            success: false,
            error: "A quantidade deve ser maior que 0!"
        }
    }
    
    try {
        const result = await pool.query<Inventory> (
        `INSERT INTO inventory (product_id, quantity)
         VALUES ($1, $2)
         ON CONFLICT (product_id)
         DO UPDATE SET
         quantity = inventory.quantity + EXCLUDED.quantity,
         updated_at = CURRENT_TIMESTAMP
         RETURNING *;`, 
        [input.product_id, input.quantity]
    ) 

    if (!result.rows[0]) {
    throw new Error("Estoque não retornado após atualização.");
    };

    return {
        success: true, 
        data: result.rows[0]
    };
}

    catch (error) {

    if (
    error instanceof Error
    && "code" in error 
    && error.code === "23503" ) {
        return {
            success: false, 
            error: "Produto não encontrado!"
        }
    }
        throw error;
    }
};