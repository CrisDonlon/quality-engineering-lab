# Playwright testing strategy

Playwright tests use native `tag` options to identify execution priority and
the application features they exercise. Every test must have exactly one
priority tag and at least one feature-area tag.

## Priority tags

| Tag | Definition | Intended CI use |
| --- | --- | --- |
| `@smoke` | A small, fast build-stability gate that checks essential basics such as login, key pages loading, and access to the next step of a core flow before deeper testing. | Run first on every pull request or new build; a failure blocks deeper validation and sends the build back for investigation. |
| `@critical` | Important, high-use user journeys and business outcomes that are essential to product success. This includes core feature paths as well as full end-to-end workflows, and legally or compliance-critical behavior where applicable. | Run regularly, including on the main branch and before releases; make failures release-blocking for core journeys and business outcomes. |
| `@regression` | The broader set of other end-to-end functional tests, including less frequently used areas, alternate behavior, edge cases, and negative paths. | Run on a schedule and before releases, with targeted runs when related areas change. |

These are mutually exclusive priorities: do not give a test multiple priority
tags. Keep smoke small and representative rather than tagging every fast test.
Smoke establishes that the build is stable enough to test further. Critical
covers the main paths and outcomes users and the business rely on, while
regression covers broader and lower-priority behavior.

## Feature-area tags

| Tag | Definition |
| --- | --- |
| `@login` | Authentication, login outcomes, and login validation. |
| `@products` | Product catalog interactions, including product-to-cart actions initiated from the catalog. |
| `@cart` | Cart contents, item changes, and navigation to or from the cart. |
| `@checkout` | Checkout information, order review/completion, confirmation, and order documents. |
| `@product-details` | Product detail content and actions performed on the product details page. |

A test may have more than one feature tag when its behavior crosses feature
boundaries. Tag the behavior being asserted, not merely the fixture setup or
the spec filename. For example, adding from a product details page and checking
the cart badge exercises both product details and cart.

## Assignment rules

1. Assign exactly one priority tag (`@smoke`, `@critical`, or `@regression`)
   to every test.
2. Assign one or more feature tags from the defined feature areas to every test.
3. Use `@smoke` for the fastest representative checks that establish build
   stability and confirm key pages or flow entry points are available. Use
   `@critical` for core user paths and business outcomes, whether they cover a
   focused feature journey or the full end-to-end workflow. Use `@regression`
   for broader or lower-priority behavior, alternate paths, edge cases, and
   negative paths.
4. Choose feature tags from the assertions and user behavior under test. Add
   multiple feature tags only when the test genuinely covers those features.
5. Add tags with Playwright's native test options, for example:

   ```ts
   test("User can log in and see the product page", {
     tag: ["@smoke", "@login"],
   }, async ({ loginPage }) => {
     // Test behavior
   });
   ```

6. Assign priority based on user and business risk, test scope, and intended
   execution cadence—not the spec filename or execution speed alone.

## CI filtering examples

Playwright supports filtering by a tag and combining tags with `--grep` regular
expressions. These commands are examples for future workflows; this change does
not add or modify any workflow:

```sh
npm run test:web -- --grep @smoke
npm run test:web -- --grep @critical
npm run test:web -- --grep @regression
npm run test:web -- --grep @login
npm run test:web -- --grep @products
npm run test:web -- --grep @cart
npm run test:web -- --grep @checkout
npm run test:web -- --grep @product-details
npm run test:web -- --grep '(?=.*@critical)(?=.*@checkout)'
```

In the final example, the lookaheads require a test to have both the critical
priority and checkout feature tags. Workflows can use the same filters to keep
pull-request validation focused while scheduling broader regression coverage.
