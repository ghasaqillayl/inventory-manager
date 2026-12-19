/**
 * Thin wrapper around fetch for talking to the backend.
 *
 * The base URL can be overridden with VITE_API_BASE_URL (see .env.example).
 * Nothing here is used by the example Products page yet — it currently reads
 * from the in-memory mock in `products.ts`. See that file for how to switch
 * the page over to real endpoints.
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init.headers
    }
  });

  if (!response.ok) {
    throw new ApiError(response.status, `Request failed: ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}
