import axios from 'axios';
import { buildProduct, noThrow, MISSING_UUID } from '../support/helpers';

describe('DELETE /products/:id', () => {
  it('204 + empty body, then 404 on subsequent GET', async () => {
    const created = await axios.post('/products', buildProduct());
    const id = created.data.id;

    const del = await axios.delete(`/products/${id}`);
    expect(del.status).toBe(204);
    expect(del.data).toBe('');

    const after = await axios.get(`/products/${id}`, noThrow);
    expect(after.status).toBe(404);
  });

  it('404 when DELETE target does not exist', async () => {
    const res = await axios.delete(`/products/${MISSING_UUID}`, noThrow);
    expect(res.status).toBe(404);
  });

  it('404 on DELETE of an already-deleted product (Camp A semantics)', async () => {
    const created = await axios.post('/products', buildProduct());
    const id = created.data.id;

    const first = await axios.delete(`/products/${id}`);
    expect(first.status).toBe(204);

    const second = await axios.delete(`/products/${id}`, noThrow);
    expect(second.status).toBe(404);
  });
});
