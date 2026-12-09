import { pool } from "./database.js"
import type { Result, Product, ProductInput, ProductUpdateInput } from "./types.js"

export async function createProduct(input: ProductInput): Promise<Result<Product>> {

    if (!input.name.trim()) {
        return {
            success: false, 
            error: "O nome do produto não pode estar vazio!"
        }
    }

    if (!input.price.trim()) {
        return {
            success: false, 
            error: "O preço do produto não pode estar vazio!"
        }
    }

    if (Number.isNaN(Number(input.price))) {
        return {
            success: false, 
            error: "O preço deve ser um número!"
        }
    }

    if (Number(input.price) < 0) {
        return {
            success: false,
            error: "O preço não pode ser negativo!"
        }
    }

    try { const result = await pool.query<Product>(
        `INSERT into products (name, description, price) 
        VALUES ($1, $2, $3) RETURNING *`, 
        [input.name, input.description, input.price]) 

    if (!result.rows[0]) {
        throw new Error("Produto não retornado após cadastro.");
    }

    return {
        success: true,
        data: result.rows[0]
    }; 

    }

    catch (error) {
       throw error;
    }
}

export async function getProducts(): Promise<Result<Product[]>> {
    try {
        const result = await pool.query<Product> (
            `SELECT * FROM products`
        );

    return {
        success: true, 
        data: result.rows
    }
    }
catch (error) {
    throw error;
}

}

export async function getProductById(id: number): 
Promise<Result<Product>> {
    try { const result = await pool.query<Product> (
    "SELECT * FROM products WHERE id = $1", [id]
    )

    if (!result.rows[0]) {
    return {
    success: false,
    error: "Produto não encontrado!"
        }
    }

    return {
    success: true, 
    data: result.rows[0]
    }

}
catch (error) {
    throw error;
    }
}

export async function updateProduct ( 
    id: number, 
    updateInput: ProductUpdateInput
    ): Promise<Result<Product>> {

    if (
        updateInput.name === undefined && 
        updateInput.description === undefined && 
        updateInput.price === undefined
    ) {
    return {
        success: false,
        error: "Informe pelo menos um campo para atualizar."
    };
}
    try { const result = await pool.query<Product>
    (`UPDATE products 
        SET 
        name = COALESCE($1, name), 
        description = COALESCE($2, description),
        price = COALESCE($3, price) 
        WHERE id = $4 
        RETURNING *`, 
        [
        updateInput.name ?? null, 
        updateInput.description ?? null, 
        updateInput.price ?? null, 
        id
        ]
    );
    
    if (!result.rows[0]) {
        return {
            success: false,
            error: "Produto não encontrado!"
        };
    }

    return {
        success: true,
        data: result.rows[0]
    }; 
}
    catch (error) {
        throw error; 
    }
}