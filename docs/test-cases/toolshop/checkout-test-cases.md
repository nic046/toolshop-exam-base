# Toolshop checkout test cases

#### TC02 — Complete checkout as a signed-in customer

| Field | Content |
|---|---|
| Requirement | REQ-2 Checkout |
| Objective | Verify that an authenticated customer can place an order and receive an invoice number. |
| Type | Positive |
| Preconditions | Fresh browser context, one in-stock Pliers product, and valid Toolshop demo customer credentials in `.env`. |
| Test data | One Pliers item, simulated US billing address from `src/data/toolshop/checkout-data.ts`, and Cash on Delivery. |
| Postconditions | Toolshop creates one demo invoice. The browser context is closed. The customer UI does not provide an invoice deletion action. |

| # | Step | Expected result |
|---|---|---|
| 1 | Add Pliers using the storefront and open the cart. | The checkout URL and one Pliers line are visible. |
| 2 | Proceed from the cart. | The customer sign-in form is visible. |
| 3 | Sign in using the configured account. | The wizard shows the signed-in message and enables the authenticated Continue button. |
| 4 | Proceed to the billing address. | The billing address form is visible. |
| 5 | Enter the simulated billing address. | The wizard enables Continue. |
| 6 | Proceed to payment. | The payment method selection is visible. |
| 7 | Select Cash on Delivery. | The payment action becomes available. |
| 8 | Submit and complete the payment step. | Toolshop shows the order thank-you message and a non-empty invoice number. |
