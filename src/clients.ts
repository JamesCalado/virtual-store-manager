import { pool } from "./database.js"; 
import type { Client, ClientInput, ClientUpdateInput, Result } from "./types.js";

export async function createClient(input: ClientInput): 
Promise<Result<Client>> {
try {
    const result = await pool.query<Client>(
        'INSERT INTO clients (name, email) VALUES ($1, $2) RETURNING *',
        [input.name, input.email]
    );

    if (!result.rows[0]) {
    throw new Error("Cliente não retornado após cadastro.");
}

    return {
        success: true,
        data: result.rows[0]
    };
}
catch (error) {
   if (
    error instanceof Error
    && "code" in error 
    && error.code === "23505" 
) {
    return {
        success: false, 
        error: "E-mail já cadastrado!"
    };
   }
   throw error; 
}
}

export async function getClients(): Promise<Result<Client[]>> {
    try {
        const result = await pool.query<Client>(
            "SELECT * FROM clients" 
        );
  
    return {
        success: true,
        data: result.rows
    };
}

catch (error) {
    throw error;
}
}

export async function getClientById(id: number): Promise<Result<Client>> {
try {const result = await pool.query<Client>(
    "SELECT * FROM clients WHERE id = $1", [id]
)

if (!result.rows[0]) {
    return {
    success: false,
    error: "Cliente não encontrado!"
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

export async function updateClient(id: number, updateInput: ClientUpdateInput): Promise<Result<Client>>{
    if (updateInput.name === undefined && 
        updateInput.email === undefined) {
    return {
        success: false,
        error: "Informe pelo menos um campo para atualizar."
    };
}
    try { const result = await pool.query<Client>
    (`UPDATE clients SET name = 
        COALESCE($1, name), email = COALESCE($2, email) WHERE 
        id = $3 RETURNING *`, 
        [updateInput.name ?? null, updateInput.email ?? null, 
            id]);
    
    if (!result.rows[0]) {
        return {
            success: false,
            error: "Cliente não encontrado!"
        };
    }

    return {
        success: true,
        data: result.rows[0]
    }; }
    catch (error) {
        if (error instanceof Error &&
"code" in error &&
error.code === "23505") {
    return {
    success: false,
    error: "E-mail já cadastrado!" }
        }

        throw error; 

    }

}

export async function deleteClientById(id: number): Promise<Result<Client>> {
    try {const resultado = await pool.query<Client>
    (
        `DELETE FROM clients WHERE id = $1 RETURNING *`, [id]
    )

if (!resultado.rows[0]) {
    return {
            success: false,
            error: "Cliente não encontrado!"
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

}