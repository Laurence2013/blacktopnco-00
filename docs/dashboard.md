# Dashboard Feature Specification

## Goal
Build a bare-bone `Dashboard` navigation shell hosting two standalone child feature components: `LedgerComponent` and `ProFormasComponent`. Keep everything minimal boilerplate in this phase—no live API fetching, services, or data logic yet.

## Scope Guardrails
- **Included now:** `Dashboard` shell layout, child routing, bare-bone `LedgerComponent`, and bare-bone `ProFormasComponent`.
- **Excluded for now:** `Suppliers` and `Products` (no nav links, routes, or stub components).
- **Deferred:** Live Google Sheets API fetching, RxJS data services, `HttpClient` calls, and Zod validation.

## Architecture & Component Boundaries
- **Standalone only:** Do not create or use `@NgModule`.
- **Change detection:** Use `ChangeDetectionStrategy.OnPush`.
- **Lazy-loaded routing:** Use `loadComponent` for child routes under `dashboard`:
  - `path: ''` → redirect to `'ledger'` (`pathMatch: 'full'`)
  - `path: 'ledger'` → `LedgerComponent`
  - `path: 'pro-formas'` → `ProFormasComponent`

## Layout & Content
- **Left navigation rail:** Internal links using `routerLink` and `routerLinkActive`:
  - `Ledger` → `ledger`
  - `Pro formas` → `pro-formas`
- **Right main content area:** `<router-outlet>` rendering the active child component.
- **Updates: 26-12-26, 11:28
	- 1. Centerise the code snippet 'div class="dashboard-shell">...', so it aligns with the footer, which is in the middle

### `LedgerComponent` (Boilerplate)
- Heading: `Ledger`
- External link (`target="_blank" rel="noopener noreferrer"`): `Open in Google Sheets` → `https://docs.google.com/spreadsheets/d/1o15uwdAEsj-yQj6OJkh-A7DJNfXb7NBjb5AgSWqW-Z4/edit`
- Placeholder sections for future tabs: `master-cashbook-00` and `supplier-invoices-00`
- `// TODO:` comment noting where the RxJS data service will connect later.

### `ProFormasComponent` (Boilerplate)
- Heading: `Pro formas`
- External link (`target="_blank" rel="noopener noreferrer"`): `Open in Google Sheets` → `https://docs.google.com/spreadsheets/d/1HqWIrwa-EwRtBch1pUgKWaMsZUiRvVOy9WqSrdtnbhM/edit?gid=0#gid=0`
- Placeholder sections for future tabs: `Inputs` and `Unit Economics`
- `// TODO:` comment noting where the RxJS data service will connect later.

## Verification (Vitest)
- `ng build` passes with no compiler or strict template errors.
- Smoke tests confirm:
  - `Dashboard` renders `Ledger` and `Pro formas` nav links, and omits `Suppliers` and `Products`.
  - `LedgerComponent` renders its heading, both tab placeholders, and the correct Google Sheets URL.
  - `ProFormasComponent` renders its heading, both tab placeholders, and the correct Google Sheets URL.
```[cite: 2]

Once that file is saved in `./docs/dashboard.md`, your existing `AGENTS.md` pointer (*"For dashboard UI requirements, follow `docs/dashboard.md`."*) will automatically line up with the new bare-bone design[cite: 2].
