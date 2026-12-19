import type { Product, ProductInput } from '../types';

/**
 * Products service used by the example page.
 *
 * Right now the data lives in memory so the page works before the backend
 * exists. Each function mirrors a required backend endpoint. Once the API is
 * ready, replace the body of a function with a single `apiFetch` call, e.g.:
 *
 *   import { apiFetch } from './client';
 *   export const listProducts = () => apiFetch<Product[]>('/products');
 *
 * Because the page only calls these functions, no component changes are needed.
 */

const seed: Product[] = [
  {
    id: 'p-1001',
    name: 'Wireless Mouse',
    sku: 'MOUSE-WL-01',
    category: 'Electronics',
    description: 'Ergonomic 2.4 GHz wireless mouse with USB receiver.',
    price: 24.99,
    stock: 42,
    minStock: 10
  },
  {
    id: 'p-1002',
    name: 'Mechanical Keyboard',
    sku: 'KEYB-MECH-87',
    category: 'Electronics',
    description: '87-key tenkeyless keyboard with tactile switches.',
    price: 89.5,
    stock: 8,
    minStock: 12
  },
  {
    id: 'p-1003',
    name: 'Ceramic Coffee Mug',
    sku: 'MUG-CER-350',
    category: 'Home',
    description: '350 ml stoneware mug, dishwasher safe.',
    price: 12,
    stock: 120,
    minStock: 24
  },
  {
    id: 'p-1004',
    name: 'USB-C Hub',
    sku: 'HUB-USBC-07',
    category: 'Electronics',
    description: '7-in-1 USB-C hub with HDMI and card reader.',
    price: 45.75,
    stock: 0,
    minStock: 15
  }
];

let products: Product[] = seed.map((p) => ({ ...p }));

/** Simulates a little network latency so loading states behave realistically. */
const tick = () => new Promise((resolve) => setTimeout(resolve, 120));

export async function listProducts(): Promise<Product[]> {
  await tick();
  return products.map((p) => ({ ...p }));
}

export async function searchProducts(name: string): Promise<Product[]> {
  await tick();
  const needle = name.trim().toLowerCase();
  return products
    .filter((p) => p.name.toLowerCase().includes(needle))
    .map((p) => ({ ...p }));
}

export async function getProduct(id: string): Promise<Product | undefined> {
  await tick();
  const found = products.find((p) => p.id === id);
  return found ? { ...found } : undefined;
}

export async function createProduct(input: ProductInput): Promise<Product> {
  await tick();
  const product: Product = {
    ...input,
    id: `p-${Date.now()}`
  };
  products = [product, ...products];
  return { ...product };
}

export async function updateProduct(
  id: string,
  patch: Partial<ProductInput>
): Promise<Product | undefined> {
  await tick();
  let updated: Product | undefined;
  products = products.map((p) => {
    if (p.id !== id) return p;
    updated = { ...p, ...patch };
    return updated;
  });
  return updated ? { ...updated } : undefined;
}

export async function deleteProduct(id: string): Promise<void> {
  await tick();
  products = products.filter((p) => p.id !== id);
}
