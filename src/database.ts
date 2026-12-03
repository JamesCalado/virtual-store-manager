import pg from "pg";
import dotenv from "dotenv";

const { Pool } = pg;

dotenv.config();

export const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionTimeoutMillis: 5000,
});

export async function testConnection(): Promise<void> {
        const result = await pool.query("SELECT NOW()");
        console.log("Conexão estabelecida:", result.rows[0]);
}