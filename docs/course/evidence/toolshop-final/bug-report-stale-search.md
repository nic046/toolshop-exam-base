# TS-02 — Search briefly shows unfiltered products for the new query

| Field | Detail |
|---|---|
| Environment | Public Toolshop demo v2.5, Chromium |
| Observed | 2026-12-03 |
| Severity | Low. Results correct themselves, but the user can see and select an unrelated item while waiting. |
| Reproduction | Observed in two consecutive attempts from fresh browser contexts. |

## Steps to reproduce

1. Open the storefront and wait for the initial catalog to load.
2. Enter `Pliers` and click **Search**.
3. Watch the result count and cards immediately after submitting.

## Expected result

The storefront shows a loading state or keeps the previous catalog under its original heading until the filtered results are ready.

## Actual result

Under **Searched for: Pliers**, Toolshop temporarily reports 45 products and still shows unrelated cards such as **Bolt Cutters**. After roughly 2–3 seconds in the two observed attempts, it displays the four matching products.

![Toolshop displaying 45 stale results for Pliers, including Bolt Cutters](images/ts02-stale-search.png)

[Correct results after loading](images/01-search.png)

The automation now waits for the search response and the matching UI result count before clicking the product. This keeps the exam test from selecting an item from the stale catalog.
