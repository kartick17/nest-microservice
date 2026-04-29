import axios from 'axios';
import {
  buildProduct,
  noThrow,
  safeDelete,
  MISSING_UUID,
} from '../support/helpers';

describe('GET /products', () => {
  let id: string;
  let payload: ReturnType<typeof buildProduct>;

  beforeAll(async () => {
    payload = buildProduct();
    const res = await axios.post('/products', payload);
    id = res.data.id;
  });
  afterAll(() => safeDelete(id));

  it('GET / -> 200 with array containing created product', async () => {
    const res = await axios.get('/products');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
    expect(res.data.find((p: { id: string }) => p.id === id)).toBeDefined();
  });

  it('GET /:id -> 200 with the product', async () => {
    const res = await axios.get(`/products/${id}`);
    expect(res.status).toBe(200);
    expect(res.data.id).toBe(id);
    expect(res.data.name).toBe(payload.name);
  });

  it('GET /:id with unknown UUID -> 404', async () => {
    const res = await axios.get(`/products/${MISSING_UUID}`, noThrow);
    expect(res.status).toBe(404);
  });
});
