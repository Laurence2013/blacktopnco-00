# Dashboard Feature Specification (Parent Shell)

## Goal
Build a bare-bone `Dashboard` navigation shell hosting four standalone child feature components: `LedgerComponent`, `ProFormasComponent`, `SuppliersComponent`, and `ProductsComponent`. Keep everything minimal boilerplate in this phase—no live API fetching, services, or data logic yet.

## Scope Guardrails
- **Included now:** `Dashboard` shell layout, lazy child routing, and bare-bone boilerplate components for `Ledger`, `Pro formas`, `Suppliers`, and `Products`.
- **Deferred:** Live Google Sheets / Firestore API fetching, RxJS data services, `HttpClient` calls, and Zod validation.

## Architecture & Component Boundaries
- **Standalone only:** Do not create or use `@NgModule` (omit `standalone: true` per `AGENTS.md`).
- **Change detection:** Relies on Angular v22's default `OnPush` change detection (do not set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly per `AGENTS.md`).
- **Lazy-loaded routing:** Use `loadComponent` for child routes under `dashboard`:
  - `path: ''` → redirect to `'ledger'` (`pathMatch: 'full'`)
  - `path: 'ledger'` → `LedgerComponent`
  - `path: 'pro-formas'` → `ProFormasComponent`
  - `path: 'suppliers'` → `SuppliersComponent`
  - `path: 'products'` → `ProductsComponent`

## Layout & Content
- **Centered shell container:** Center `.dashboard-shell` (`max-width: 72rem` with matching horizontal gutter padding) so it aligns with the centered footer.
- **Left navigation rail:** Internal links using `routerLink`, `routerLinkActive`, and `ariaCurrentWhenActive="page"`:
  - `Ledger` → `ledger`
  - `Pro formas` → `pro-formas`
  - `Suppliers` → `suppliers`
  - `Products` → `products`
- **Right main content area:** `<main>` containing `<router-outlet />` rendering the active child component.

## Sub-Domain Specifications
Each child feature owns its detailed UI, placeholders, data contracts, and component-level specs without repeating the shell rules above:
- [Ledger](./dashboard/ledger.md) (`src/app/dashboard/ledger/`)
- [Pro formas](./dashboard/pro-formas.md) (`src/app/dashboard/pro-formas/`)
- [Suppliers](./dashboard/suppliers.md) (`src/app/dashboard/suppliers/`)
- [Products](./dashboard/products.md) (`src/app/dashboard/products/`)

## Verification (Vitest)
- `ng build` passes with no compiler or strict template errors, producing separate lazy chunks for `dashboard` and each child feature.
- Smoke & AXE accessibility tests confirm:
  - `Dashboard` renders `Ledger`, `Pro formas`, `Suppliers`, and `Products` nav links and routes cleanly between all four child views (defaulting `/dashboard` → `/dashboard/ledger`).
  - Each child component satisfies its own verification checklist in `docs/dashboard/*.md` with no `axe-core` violations.
