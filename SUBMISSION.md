# Submission — Web Automation Final Exam

| Field | Value |
|---|---|
| Student | `<full name>` |
| Date | `<YYYY-MM-DD>` |
| Branch | `exam/<lastname>-<firstname>` |
| Pull Request | `<URL of the PR to anaelince/toolshop-exam-base>` |
| AI tool(s) used | `<none / Claude / Copilot / ChatGPT / Kiro …>` |
| Guide prompt used | `<none / Guide Prompt 1 / Guide Prompt 2 / both>` |

> Complete **every** section. Delete the `<...>` placeholder text.
> Anything not in this file or in the repository is not graded.

---

## Exercise 1 — Test analysis and design (45%)

### 1.1 Test case design (20%)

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

### 1.2 Initial script audit (25%)

| ID | Line(s) | Category | Problem found | Risk | Severity |
|---|---|---|---|---|---|
| P01 | 8 | Configuration | The absolute URL bypasses the configured baseURL. | The test can silently run against the public site when staging or a local environment is selected. | Medium |
| P02 | 8–9 | Synchronization | Navigation has no check that the storefront has initialized. | The document can load before Angular displays the search control, or it can show an error page. | Medium |
| P03 | 9 | Selector | `input.form-control` targets a generic styling class. | A new text field can make the locator ambiguous or receive the query instead. | Medium |
| P04 | 10 | Selector | `button.btn-secondary` resolves to both Filters and Search. | Playwright throws a strict mode violation before searching. Verified live. | High |
| P05 | 12 | Synchronization | A three-second sleep assumes search has finished. | Slow responses leave old products in view and fast runs waste time. | High |
| P06 | 14 | Selector | `.card.first()` relies on an arbitrary item and a generic class. | A changed sort order or a new card can select a different product and still satisfy the badge check. | High |
| P07 | 14–16 | Coverage | The script never identifies the opened product or its detail page. | A different product or a failed transition can go unnoticed until a later step. | High |
| P08 | 16 | Synchronization | A two-second sleep substitutes for product readiness. | Slow transitions outlast the sleep and fast transitions still incur the delay. | Medium |
| P09 | 17 | Selector | `#btn-add-to-cart` binds the test to a DOM implementation ID. | A rename can break the test while the feature remains available. | Medium |
| P10 | 18 | Synchronization | A fixed two-second sleep guesses how long the cart update takes. | A slow update can leave the badge empty or stale at the check. | High |
| P11 | 20 | Selector | `#lblCartCount` binds the assertion to a DOM implementation ID. | A markup refactor can break the locator even if the badge still works. | Medium |
| P12 | 20–21 | Assertion | `textContent()` captures a one-time value for a synchronous assertion. | The check can read stale text during an asynchronous update. | High |
| P13 | 17–21 | Coverage | The badge substitutes for validating the cart row and totals. | A wrong product, quantity, or charge can pass because the badge only reports a count. | High |
| P14 | 6–22 | Coverage | The script covers no authenticated checkout or invoice confirmation. | Login, address, payment, and ordering failures would go undetected. | High |
| P15 | 8–21 | Structure/Maintainability | Selectors, product input, and checks are embedded in a single recorded test without named steps. | When flows share UI, duplicated selectors and inputs can drift and failures are harder to locate. | Medium |
| P16 | 9, 21 | Structure/Maintainability | The scenario relies on a hardcoded text search and unexplained expected count, with no fixture checking an exact in-stock product. | Catalog changes may silently change the selected item or cause a late, misleading failure. | Medium |

**Result of running the initial script** (`npm run test:legacy`)

```text
Running 1 test using 1 worker
Error: locator.click: Error: strict mode violation: locator('button.btn-secondary') resolved to 2 elements
  1) Filters — data-test="filters"
  2) Search — data-test="search-submit"
Failure at tests/legacy/initial-script.spec.ts:10
1 failed
```

## Exercise 2 — Strategy and implementation (55%)

### 2.1 Solution proposal (20%)

One row per problem in table 1.2 (same ID).

| ID | Recommended technical solution | Playwright API / technique | Where it is applied (file:line) |
|---|---|---|---|
| P01 | `<how you solve it>` | `<e.g. getByPlaceholder, expect().toBeVisible(), waitForResponse>` | `<tests/cart/TC01-...spec.ts:NN>` |
| P02 | | | |
| P03 | | | |
| P04 | | | |
| P05 | | | |
| P06 | | | |
| P07 | | | |
| P08 | | | |

**Design decisions** (folder structure, Page Objects, fixtures, data and credential handling):

- `<decision and justification>`
- `<decision and justification>`

### 2.2 Functional implementation (35%)

| TC | Spec file | Status |
|---|---|---|
| TC01 | `tests/cart/TC01-search-and-add-to-cart.spec.ts` | `<passes / fails>` |
| TC02 | `tests/checkout/TC02-checkout-authenticated-user.spec.ts` | `<passes / fails>` |

**Implementation checklist** (mark with `x`):

- [ ] No `waitForTimeout` in my code
- [ ] `getByTestId` / `getByRole` / `getByLabel` / `getByPlaceholder` locators (CSS only when justified with a comment)
- [ ] Web-first assertions (`await expect(locator)...`) — no `expect(await ...textContent())`
- [ ] TC01 validates **product, quantity and price** in the cart
- [ ] TC02 reaches the **order confirmation** and validates it
- [ ] After every navigation I assert that the page loaded
- [ ] Credentials read from `.env` / `process.env`, not written in code
- [ ] Tests are independent (each one can run on its own)
- [ ] `npm run typecheck` with no errors

**Execution evidence** (`npx playwright test tests/cart tests/checkout`):

```text
<paste the full command output here — it must show the tests passing>
```

HTML report: screenshot in `evidence/report.png` — [ ] included

### AI usage — manual adjustments

In addition to the `// AI-ADJUSTMENT:` comment in each spec, summarize here:

| # | What the AI suggested | What was wrong / why it did not work | What you adjusted manually |
|---|---|---|---|
| 1 | `<...>` | `<...>` | `<...>` |
| 2 | | | |

<!-- If you did not use AI, write: "No AI was used." -->

---

## Theory section (complementary)

Answer in your own words, 2 to 5 lines per question. Where it applies, use an example from the
initial script or from your implementation.

**T1. Auto-waiting.** Which checks (*actionability checks*) does Playwright run before executing
a `click()`? Why does that make `waitForTimeout()` unnecessary?

> Answer:

**T2. Web-first assertions.** What is the difference between
`expect(await locator.textContent()).toBe('1')` and `await expect(locator).toHaveText('1')`?
Which one reduces flakiness, and why?

> Answer:

**T3. Locators.** Rank from most to least recommended and justify:
`locator('.card').first()` · `getByRole('button', { name: 'Add to cart' })` ·
`getByTestId('add-to-cart')` · `locator('//div[3]/button')`.
When is it acceptable to use CSS or XPath?

> Answer:

**T4. Strict mode.** What is a *strict mode violation* in Playwright? Explain why it happens when
running the initial script and how you fixed it.

> Answer:

**T5. Network vs. UI synchronization.** When would you use `page.waitForResponse()` and when a
UI assertion (`toBeVisible`, `toHaveURL`, `toHaveCount`)? Give an example in Toolshop.

> Answer:

**T6. Page Object Model.** What should a Page Object contain and what should it not contain (for
example, assertions)? What concrete benefit does it give if the cart UI changes?

> Answer:

**T7. Fixtures.** What advantage do Playwright *fixtures* have over `beforeEach`/`afterEach`?
Describe a fixture with *setup* and *teardown* that would be useful for these tests (for example,
for the cart).

> Answer:

**T8. Independence and test data.** Everyone uses the same `customer@…` account and tests run in
parallel (`fullyParallel: true`). What risk does this create for the cart and the checkout? Why
should the expected price and the credentials not be *hardcoded* in the test, and where would you
get the expected price from deterministically?

> Answer:

**T9. API for setup.** How would you use the Toolshop API (Swagger) to make TC02 faster and more
stable? Which part of the flow must still be validated through the UI?

> Answer:

**T10. Responsible AI usage.** Name two risks of accepting AI-generated automation code without
review, and how you detected or mitigated them in this exam.

> Answer:

---

## Final comments (optional)

`<known limitations, improvements you would make with more time, difficulties you faced>`
