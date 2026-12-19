/** Shape of a product as returned by the backend. */
export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  minStock: number;
}

/** Payload used when creating or updating a product (the server assigns the id). */
export type ProductInput = Omit<Product, 'id'>;
