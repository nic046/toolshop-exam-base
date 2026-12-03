import { expect, type APIRequestContext } from '@playwright/test';
import { apiUrl } from '../../config/toolshop-env';

interface Product {
  id: string;
  name: string;
  price: number;
  in_stock: boolean;
}

export async function findCatalogProduct(request: APIRequestContext, query: string, name: string) {
  const response = await request.get(new URL('/products/search', apiUrl).href, {
    params: { q: query },
  });
  await expect(response).toBeOK();

  const { data }: { data: Product[] } = await response.json();
  const matches = data.filter((product) => product.name === name);
  expect(matches, `Catalog should contain one product named "${name}"`).toHaveLength(1);
  const [product] = matches;
  expect(product.id).toBeTruthy();
  expect(product.in_stock, `"${name}" should be in stock`).toBe(true);
  expect(product.price, `"${name}" should have a valid catalog price`).toBeGreaterThan(0);
  return product;
}
