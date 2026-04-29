import axios from 'axios';
import { buildProduct, noThrow, safeDelete } from '../support/helpers';

describe('POST /products', () => {
  let createdId: string | undefined;
  afterAll(() => safeDelete(createdId));

  it('201 + returns id and timestamps on valid payload', async () => {
    const res = await axios.post('/products', buildProduct());
    expect(res.status).toBe(201);
    expect(res.data.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(res.data.created_at).toBeDefined();
    expect(res.data.updated_at).toBeDefined();
    createdId = res.data.id;
  });

  it('400 when required field is missing', async () => {
    const { description, ...payload } = buildProduct();
    const res = await axios.post('/products', payload, noThrow);
    expect(res.status).toBe(400);
  });

  it('400 on extra field (forbidNonWhitelisted)', async () => {
    const res = await axios.post(
      '/products',
      { ...buildProduct(), isAdmin: true },
      noThrow,
    );
    expect(res.status).toBe(400);
  });

  it('400 on negative price', async () => {
    const res = await axios.post(
      '/products',
      buildProduct({ price: -1 }),
      noThrow,
    );
    expect(res.status).toBe(400);
  });

  it('400 on price with too many decimals', async () => {
    const res = await axios.post(
      '/products',
      buildProduct({ price: 9.999 }),
      noThrow,
    );
    expect(res.status).toBe(400);
  });
});
