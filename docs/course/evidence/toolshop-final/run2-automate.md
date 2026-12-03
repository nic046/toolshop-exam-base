# Run 2 — Automate Toolshop TC01 and TC02

| Stage | Decision or evidence |
|---|---|
| Baseline | The original script stopped at line 10 with a strict mode violation. `button.btn-secondary` matched Filters and Search. |
| Arrange | Each spec uses a fresh browser context and resolves the exact in-stock product from the catalog API. TC02 creates its own cart through the UI and signs in during checkout. |
| Locators | Chromium verified the search query, submit and caption, product detail, cart badge, cart row and checkout sign-in controls. The deployed confirmation renders the invoice number in visible text. |
| Synchronization | Assertions wait for the visible state at each stage. The cart action also waits for its matching POST response so an HTTP failure is visible. The checkout waits for Check payment to become Confirm before completing the order. |
| Execute | Chromium passed both exam specs in parallel with two workers. TypeScript passed. |

## Iterations

| Observation | Adjustment |
|---|---|
| Product detail shows the numeric price, and cart cells include the currency symbol. | Check both against the same API price formatted for the respective control. |
| The public shared customer was locked. The first disposable customer later disappeared, and registering the same identity again returned HTTP 201. | Use the approved demo customer from the ignored local environment. Toolshop data resets can invalidate this account. |
| Playwright's Node request client could not validate the managed Windows network certificate. | Used the Windows trust store with `NODE_USE_SYSTEM_CA=1` on Node 24 and cleared a stale `NODE_EXTRA_CA_CERTS` path for the run. TLS validation remained enabled. |
| The invoice span ID from source was absent in the deployed browser page. | Assert the visible thank-you sentence and its generated `INV-` number together. |

## Live screenshots

These images come from the public Toolshop demo in Chromium. Search, product, and cart were captured in a separate storefront session. Payment and confirmation come from the successful checkout retry. The two checkout images are cropped to omit the account header.

**Search.** Toolshop lists matching products for `Pliers`.

![Search results for Pliers in Toolshop](images/01-search.png)

**Product.** The selected Pliers detail page displays the unit price.

![Pliers product page in Toolshop](images/02-product.png)

**Cart.** The cart shows the exact item, quantity, unit price, and total.

![Pliers in the checkout cart with quantity and price](images/03-cart.png)

**Payment.** Toolshop validates Cash on Delivery and enables Confirm.

![Cash on Delivery payment validated in Toolshop](images/04-payment.png)

**Confirmation.** Toolshop displays the order acknowledgement and invoice number.

![Toolshop order confirmation with an invoice number](images/05-confirmation.png)

## Defects observed

On the first run with the updated customer, checkout stayed on the payment screen after Confirm. The invoice history contained no order from that attempt. Checkout passed on retry. [TS-01 — Checkout stays on Payment after Confirm](bug-report-checkout-confirmation.md)


In two searches for Pliers, the new heading briefly appeared with the previous catalog and count. The specs now wait for the search response and the matching result count. [TS-02 — Search briefly shows unfiltered products](bug-report-stale-search.md)

## Run evidence

- [Final Chromium output](raw/implementation.txt)
- [HTML report screenshot](../../../../evidence/report.png)
- [Legacy failure summary and solution mapping](../../../../SUBMISSION.md#12-initial-script-audit-25)

TC02 leaves an invoice in the demo account. Its test retries are disabled to avoid creating a second invoice if a confirmation assertion fails after the order is placed.
