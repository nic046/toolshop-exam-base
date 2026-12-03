# TS-01 — Checkout stays on Payment after Confirm

| Field | Detail |
|---|---|
| Area | Authenticated checkout |
| Environment | Public Toolshop demo v2.5, Chromium, Cash on Delivery |
| Observed | 2026-12-03 |
| Severity | High. The customer could not complete the purchase on the observed attempt. |
| Frequency | Intermittent. The first attempt failed and the next passed. |

## Steps to reproduce

1. Add one Pliers item to the cart and proceed to checkout.
2. Sign in with a valid demo customer and complete the billing address.
3. Select **Cash on Delivery**, then click **Check payment**.
4. When Toolshop displays **Payment was successful**, click **Confirm**.

## Expected result

Toolshop shows the order confirmation with an invoice number. If it cannot place the order, it tells the customer what happened.

## Actual result

The Payment screen stayed visible with **Payment was successful** and **Confirm** still present. No order confirmation appeared within the 10-second assertion window. A read-only invoice lookup returned zero invoices for the customer before the retry.

## Evidence and status

The Playwright assertion waiting for **Thanks for your order!** failed after Confirm. Another run with the same customer completed checkout and displayed an invoice. The cause is unverified. The [payment and confirmation screenshots](run2-automate.md#live-screenshots) show the successful retry.
