import { getCustomerCredentials } from '../../src/config/toolshop-env';
import { pliers } from '../../src/data/toolshop/catalog-data';
import { billingAddress, paymentMethod } from '../../src/data/toolshop/checkout-data';
import { expect, test } from '../fixtures/toolshop';

// Retrying a failed post-confirmation assertion could create another invoice.
test.describe.configure({ retries: 0 });

// AI-ADJUSTMENT: The deployed confirmation exposes the invoice in its text, so verify that text directly.
// Student review: add any manual adjustment you personally made before submission.
test('TC02 - signed-in customer can complete checkout', async ({ page, storefront, checkout, product }) => {
  const credentials = getCustomerCredentials();

  await test.step('Create this browser session’s cart', async () => {
    await storefront.open();
    await expect(storefront.searchInput).toBeVisible();
    await storefront.searchFor(pliers.query);
    await expect(storefront.searchCaption).toHaveText(`Searched for: ${pliers.query}`);
    await storefront.productLink(product.name).click();
    await expect(storefront.productName).toHaveText(product.name);
    await expect(storefront.quantity).toHaveValue(String(pliers.quantity));
    const cartResponse = await storefront.addToCart();
    expect(cartResponse.ok(), `Toolshop cart write returned HTTP ${cartResponse.status()}`).toBe(true);
    await expect(storefront.cartQuantity).toHaveText(String(pliers.quantity));
    await storefront.openCart();
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(checkout.productTitles).toHaveText(product.name);
  });

  await test.step('Sign in and complete the billing address', async () => {
    await checkout.continueFromCart.click();
    await expect(checkout.email).toBeVisible();
    await checkout.signIn(credentials);
    await expect(checkout.continueAfterSignIn.or(checkout.signInError)).toBeVisible();
    await expect(checkout.signInError, 'Toolshop must accept the configured customer account').toBeHidden();
    await expect(checkout.signedInMessage).toBeVisible();
    await expect(checkout.continueAfterSignIn).toBeEnabled();
    await checkout.continueAfterSignIn.click();
    await expect(checkout.country).toBeVisible();
    await checkout.enterBillingAddress(billingAddress);
    await expect(checkout.continueAfterBilling).toBeEnabled();
    await checkout.continueAfterBilling.click();
  });

  await test.step('Pay by cash on delivery and check the invoice confirmation', async () => {
    await expect(checkout.paymentMethod).toBeVisible();
    await checkout.paymentMethod.selectOption(paymentMethod);
    await expect(checkout.finish).toHaveText('Check payment');
    await checkout.finish.click();
    await expect(checkout.finish).toHaveText('Confirm');
    await checkout.finish.click();
    await expect(checkout.confirmation).toBeVisible();
    await expect(checkout.confirmation).toHaveText(/^Thanks for your order! Your invoice number is INV-\d+\.$/);
  });
});
