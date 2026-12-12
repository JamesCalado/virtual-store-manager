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

export async function removeStock(input: StockInput): Promise <Result<Inventory>> {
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
        `UPDATE inventory
         SET quantity = quantity - $2,
         updated_at = CURRENT_TIMESTAMP
         WHERE product_id = $1
         AND quantity >= $2
         RETURNING *;`, 
        [input.product_id, input.quantity]
    ) 

    if (!result.rows[0]) {
    return {
        success: false,
        error: "Estoque insuficiente ou não cadastrado!"
        };
    };

    return {
        success: true, 
        data: result.rows[0]
    };
}

    catch (error) {
        throw error;
    }
};

export async function getStockByProductId(id: number): 
Promise<Result<Inventory>> {
try {
    const result = await pool.query<Inventory>(
        `SELECT * FROM inventory WHERE product_id = $1`, [id]
    )

    if (!result.rows[0]) {
    return {
            success: false,
            error: "Estoque não encontrado para este produto!"
        }
    }

    return {
        success: true,
        data: result.rows[0]
    };

}

    catch(error) {
        throw error; 
    }

}



