import type { Page } from '@playwright/test';
import type { getCustomerCredentials } from '../../config/toolshop-env';
import type { billingAddress } from '../../data/toolshop/checkout-data';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  get productTitles() { return this.page.getByTestId('product-title'); }
  get cartTotal() { return this.page.getByTestId('cart-total'); }
  get continueFromCart() { return this.page.getByTestId('proceed-1'); }
  get email() { return this.page.getByTestId('email'); }
  get signInError() { return this.page.getByTestId('login-error'); }
  get signedInMessage() { return this.page.getByText(/you are already logged in/i); }
  get continueAfterSignIn() { return this.page.getByTestId('proceed-2'); }
  get country() { return this.page.getByTestId('country'); }
  get continueAfterBilling() { return this.page.getByTestId('proceed-3'); }
  get paymentMethod() { return this.page.getByTestId('payment-method'); }
  get finish() { return this.page.getByTestId('finish'); }
  get confirmation() { return this.page.getByText(/^Thanks for your order!/); }

  productRow(name: string) {
    return this.page.getByRole('row').filter({
      has: this.productTitles.and(this.page.getByText(name, { exact: true })),
    });
  }

  async signIn(credentials: ReturnType<typeof getCustomerCredentials>) {
    await this.email.fill(credentials.email);
    await this.page.getByTestId('password').fill(credentials.password);
    await this.page.getByTestId('login-submit').click();
  }

  async enterBillingAddress(address: typeof billingAddress) {
    await this.country.selectOption(address.country);
    await this.page.getByTestId('postal_code').fill(address.postalCode);
    await this.page.getByTestId('house_number').fill(address.houseNumber);
    await this.page.getByTestId('street').fill(address.street);
    await this.page.getByTestId('city').fill(address.city);
    await this.page.getByTestId('state').fill(address.state);
  }
}
