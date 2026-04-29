import axios, { AxiosRequestConfig } from 'axios';

export const noThrow: AxiosRequestConfig = { validateStatus: () => true };

export const MISSING_UUID = '00000000-0000-0000-0000-000000000000';

export function buildProduct(overrides: Record<string, unknown> = {}) {
  const stamp = `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  return {
    name: `Test Product ${stamp}`,
    description: `Created by e2e at ${stamp}`,
    price: 19.99,
    category: 'test',
    ...overrides,
  };
}

export async function safeDelete(id: string | undefined) {
  if (!id) return;
  try {
    await axios.delete(`/products/${id}`, noThrow);
  } catch {
    /* noop */
  }
}
