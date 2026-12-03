import { test as base } from '@playwright/test';
import { findCatalogProduct } from '../../src/api/toolshop/catalog-api';
import { pliers } from '../../src/data/toolshop/catalog-data';
import { CheckoutPage } from '../../src/pages/toolshop/checkout-page';
import { StorefrontPage } from '../../src/pages/toolshop/storefront-page';

type ToolshopFixtures = {
  storefront: StorefrontPage;
  checkout: CheckoutPage;
  product: Awaited<ReturnType<typeof findCatalogProduct>>;
};

export const test = base.extend<ToolshopFixtures>({
  storefront: async ({ page }, use) => {
    await use(new StorefrontPage(page));
  },
  checkout: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  product: async ({ request }, use) => {
    await use(await findCatalogProduct(request, pliers.query, pliers.name));
  },
});

export { expect } from '@playwright/test';
