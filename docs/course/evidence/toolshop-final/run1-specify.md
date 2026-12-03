# Run 1 — Specify Toolshop TC01 and TC02

| Stage | Input | Decision |
|---|---|---|
| Draft | Exam requirements and starter specs | Define one positive case per requirement, with observable results at each step. |
| Assess | Catalog API, legacy execution, Chromium locator inspection | The exact Pliers product was in stock and priced at USD 12.01 during inspection. The API supplies the expected price at runtime. The legacy script failed before searching because the class locator matched two buttons. |
| Handoff | Test cases and the payment workflow in Toolshop | Keep search, cart and checkout user actions in the UI. Read catalog data independently through the API. Supply demo credentials through the local environment. |

## Test cases

- [TC01 — Search for Pliers and verify the cart](../../../test-cases/toolshop/cart-test-cases.md)
- [TC02 — Complete checkout as a signed-in customer](../../../test-cases/toolshop/checkout-test-cases.md)

## Automation handoff

| Test | Preconditions | Assertions | Postconditions |
|---|---|---|---|
| TC01 | Fresh browser context, exact in-stock catalog product | Search caption, product route and name, cart badge, exact item, quantity, unit price, line total and cart total | Discard the browser session with its cart reference. No order is created. |
| TC02 | Fresh browser context, exact in-stock product, working demo credentials | Cart line, authenticated continuation, billing and payment controls, visible invoice number | Close the browser context. The demo invoice persists. |

The legacy audit and matching technical proposals are in [SUBMISSION.md](../../../../SUBMISSION.md).
