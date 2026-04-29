import axios from 'axios';
import {
  buildProduct,
  noThrow,
  safeDelete,
  MISSING_UUID,
} from '../support/helpers';

describe('PATCH /products/:id', () => {
  let id: string;
  let original: {
    id: string;
    name: string;
    description: string;
    category: string;
    price: string | number;
    created_at: string;
    updated_at: string;
  };

  beforeAll(async () => {
    const res = await axios.post('/products', buildProduct());
    original = res.data;
    id = original.id;
  });
  afterAll(() => safeDelete(id));

  it('200, updates one field, leaves others untouched (param-swap canary)', async () => {
    const res = await axios.patch(`/products/${id}`, {
      description: 'changed',
    });
    expect(res.status).toBe(200);
    expect(res.data.description).toBe('changed');
    expect(res.data.name).toBe(original.name);
    expect(res.data.category).toBe(original.category);
    expect(Number(res.data.price)).toBe(Number(original.price));
  });

  it('200, updates multiple fields at once', async () => {
    const res = await axios.patch(`/products/${id}`, {
      name: 'new name',
      price: 42.5,
    });
    expect(res.status).toBe(200);
    expect(res.data.name).toBe('new name');
    expect(Number(res.data.price)).toBe(42.5);
  });

  it('updated_at advances past created_at after a PATCH', async () => {
    const res = await axios.patch(`/products/${id}`, { description: 'touch' });
    const created = new Date(res.data.created_at).getTime();
    const updated = new Date(res.data.updated_at).getTime();
    expect(updated).toBeGreaterThan(created);
  });

  it('400 on negative price (validators inherited via PartialType)', async () => {
    const res = await axios.patch(
      `/products/${id}`,
      { price: -5 },
      noThrow,
    );
    expect(res.status).toBe(400);
  });

  it('404 on PATCH with unknown UUID', async () => {
    const res = await axios.patch(
      `/products/${MISSING_UUID}`,
      { description: 'x' },
      noThrow,
    );
    expect(res.status).toBe(404);
  });
});
