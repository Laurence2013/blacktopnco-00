# Products Sub-Domain Specification

> **Parent spec:** [Dashboard Feature Specification](../dashboard.md) — inherits standalone, Angular v22 default `OnPush`, lazy routing (`dashboard/operations/products`), and shell layout rules.

## Component (`ProductsComponent`) — Boilerplate
- **Location:** `src/app/dashboard/operations/products/` (with nested `california-scents/` route)
- **Heading:** `<h1>Products</h1>`
- **Placeholder content:** Minimal bare-bone placeholder section ready for future product catalogue management.
- **Integration hook:** Connects to `ProductService` (`src/app/dashboard/services/products/product.service.ts`), `product.interface.ts`, and Zod schemas.

## Verification (Vitest)
- Renders the `Products` heading and bare-bone placeholder section.
- Passes `axe-core` accessibility checks.
