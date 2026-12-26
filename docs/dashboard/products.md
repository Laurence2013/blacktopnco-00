# Products Sub-Domain Specification

> **Parent spec:** [Dashboard Feature Specification](../dashboard.md) — inherits standalone, Angular v22 default `OnPush`, lazy routing (`dashboard/products`), and shell layout rules.

## Component (`ProductsComponent`) — Boilerplate
- **Location:** `src/app/dashboard/products/`
- **Heading:** `<h1>Products</h1>`
- **Placeholder content:** Minimal bare-bone placeholder section ready for future product catalogue management.
- **Integration hook:** `// TODO:` comment noting where the RxJS data service will connect later.

## Verification (Vitest)
- Renders the `Products` heading and bare-bone placeholder section.
- Passes `axe-core` accessibility checks.
