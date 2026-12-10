import { pool } from "./database.js"
import type { Result, Product, ProductInput, ProductUpdateInput, Client } from "./types.js"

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

    if (
        updateInput.name !== undefined && 
        !updateInput.name.trim()
    ) {

    return {
        success: false, 
        error: "Não é possível colocar um nome vazio!"
        };
    }

    if (
        updateInput.price !== undefined && 
        !updateInput.price.trim()
    ) {
        return {
        success: false, 
        error: "Não é possível colocar um preço vazio!"
        };
    }

    if (
    updateInput.price !== undefined &&
    Number.isNaN(Number(updateInput.price))
    ) {
        return {
            success: false, 
            error: "O valor informado para o preço não é um número!"
        };
    }
    
    if (
        updateInput.price !== undefined &&
        Number(updateInput.price) < 0
    ) {
        return {
            success: false, 
            error: "O preço não pode ser negativo!"
        };
    }

    try { const result = await pool.query<Product>
    (`UPDATE products 
        SET 
        name = COALESCE($1, name), 
        description = CASE WHEN $3 = true THEN $2 
        ELSE description END,
        price = COALESCE($4, price) 
        WHERE id = $5
        RETURNING *`, 
        [
        updateInput.name ?? null, 
        updateInput.description ?? null,
        updateInput.description !== undefined, 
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
};

export async function deleteProductById(id: number): Promise<Result<Product>> {
    try {
        const resultado = await pool.query<Product>
    (
        `DELETE FROM products WHERE id = $1 RETURNING *`, [id]
    )

if (!resultado.rows[0]) {
    return {
            success: false,
            error: "Produto não encontrado!"
        }
}

return {
    success: true,
    data: resultado.rows[0]
};

}

    catch(error) {
        throw error; 
    }

};