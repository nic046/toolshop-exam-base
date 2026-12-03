import { expect, type Page } from '@playwright/test';

export class StorefrontPage {
  constructor(private readonly page: Page) {}

  get searchInput() { return this.page.getByTestId('search-query'); }
  get searchCaption() { return this.page.getByTestId('search-caption'); }
  get productName() { return this.page.getByTestId('product-name'); }
  get unitPrice() { return this.page.getByTestId('unit-price'); }
  get quantity() { return this.page.getByTestId('quantity'); }
  get cartQuantity() { return this.page.getByTestId('cart-quantity'); }

  async open() {
    await this.page.goto('/');
  }

  async searchFor(query: string) {
    await this.searchInput.fill(query);
    const [response] = await Promise.all([
      this.page.waitForResponse((candidate) =>
        new URL(candidate.url()).pathname === '/products/search' &&
        candidate.request().method() !== 'OPTIONS',
      ),
      this.page.getByTestId('search-submit').click(),
    ]);

    expect(response.ok(), `Toolshop search returned HTTP ${response.status()}`).toBe(true);
    const { total }: { total: number } = await response.json();
    await expect(this.page.getByText(`${total} products found for '${query}'`, { exact: true })).toBeVisible();
  }

  productLink(name: string) {
    return this.page.getByRole('link').filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  async addToCart() {
    const response = this.page.waitForResponse((candidate) => {
      const path = new URL(candidate.url()).pathname;
      const isCartWrite = candidate.request().method() === 'POST';
      const isItemAdd = /^\/carts\/[^/]+$/.test(path);
      return isCartWrite && (isItemAdd || (path === '/carts' && !candidate.ok()));
    });
    const [cartResponse] = await Promise.all([
      response,
      this.page.getByTestId('add-to-cart').click(),
    ]);
    return cartResponse;
  }

  async openCart() {
    await this.page.getByTestId('nav-cart').click();
  }
}
