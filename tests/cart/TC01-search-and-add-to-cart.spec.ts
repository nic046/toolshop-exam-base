import { formatUsd, pliers } from '../../src/data/toolshop/catalog-data';
import { expect, test } from '../fixtures/toolshop';

// AI-ADJUSTMENT: The live detail span contains the numeric price. Compare currency-formatted values in the cart.
// Student review: add any manual adjustment you personally made before submission.
test('TC01 - search for Pliers and verify the cart', async ({ page, storefront, checkout, product }) => {
  const unitPrice = formatUsd(product.price);

  await test.step('Find the exact catalog product through search', async () => {
    await storefront.open();
    await expect(storefront.searchInput).toBeVisible();
    await storefront.searchFor(pliers.query);
    await expect(storefront.searchCaption).toHaveText(`Searched for: ${pliers.query}`);

    const productLink = storefront.productLink(product.name);
    await expect(productLink).toHaveCount(1);
    await productLink.click();
    await expect(page).toHaveURL(new RegExp(`/product/${product.id}$`));
    await expect(storefront.productName).toHaveText(product.name);
    await expect(storefront.unitPrice).toHaveText(unitPrice.slice(1));
    await expect(storefront.quantity).toHaveValue(String(pliers.quantity));
  });

  await test.step('Add it and verify item, quantity, price, and totals', async () => {
    const cartResponse = await storefront.addToCart();
    expect(cartResponse.ok(), `Toolshop cart write returned HTTP ${cartResponse.status()}`).toBe(true);
    await expect(storefront.cartQuantity).toHaveText(String(pliers.quantity));
    await storefront.openCart();

    await expect(page).toHaveURL(/\/checkout$/);
    await expect(checkout.productTitles).toHaveCount(1);

    const row = checkout.productRow(product.name);
    const total = formatUsd(product.price * pliers.quantity);

    await expect(row.getByTestId('product-title')).toHaveText(product.name);
    await expect(row.getByTestId('product-quantity')).toHaveValue(String(pliers.quantity));
    await expect(row.getByTestId('product-price')).toHaveText(unitPrice);
    await expect(row.getByTestId('line-price')).toHaveText(total);
    await expect(checkout.cartTotal).toHaveText(total);
  });
});
