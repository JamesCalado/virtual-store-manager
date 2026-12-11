
export type Result<Type> =
    | { success: true; data: Type }
    | { success: false; error: string };
export interface Client {
    readonly id: number;
    name: string;
    email: string;
    readonly created_at: Date;
}

export interface ClientInput {
    name: string;
    email: string;
}

export interface ClientUpdateInput {
    name?: string;
    email?: string;
}
export interface Product {
    readonly id: number;
    name: string;
    description: string | null;
    price: string;
    readonly created_at: Date;
}

export interface ProductInput {
    name: string;
    description: string | null;
    price: string;
}

export interface ProductUpdateInput {
    name?: string;
    description?: string | null;
    price?: string;
}
export interface Inventory {
    product_id: number;
    quantity: number;
    readonly updated_at: Date;
}

export interface StockInput {
    product_id: number;
    quantity: number;
}
