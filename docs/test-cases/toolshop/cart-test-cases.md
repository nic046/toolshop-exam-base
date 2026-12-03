# Toolshop cart test cases

#### TC01 — Search for Pliers and verify the cart

| Field | Content |
|---|---|
| Requirement | REQ-1 Search and cart |
| Objective | Verify that the shopper finds the intended product and that the cart preserves its identity, quantity, and price. |
| Type | Positive |
| Preconditions | Fresh browser context with an empty cart. The catalog API returns one in-stock product named exactly Pliers. |
| Test data | Search term and exact name `Pliers`, quantity `1`, USD unit price read from `GET /products/search?q=Pliers` for that exact name. |
| Postconditions | No order is created. The browser context is closed, which discards the session's cart reference. |

| # | Step | Expected result |
|---|---|---|
| 1 | Open the store home page. | The search input is visible. |
| 2 | Search for `Pliers`. | The result caption identifies `Pliers` and there is one link for the exact catalog product. |
| 3 | Open the catalog product. | The product URL uses its catalog ID. The heading reads `Pliers`, the detail price matches the API, and the default quantity is `1`. |
| 4 | Add the product to the cart. | The cart badge reads `1`. |
| 5 | Open the cart. | The URL ends in `/checkout`. There is exactly one product row with title `Pliers`, quantity `1`, and the API-derived unit price. The line total and cart total equal that price. |
