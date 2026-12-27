# Dashboard Feature Specification (Admin Shell)

## Goal
Maintain an independent **Admin Dashboard** shell (`src/app/dashboard/`) separate from the public Client Storefront (`src/app/storefront/`), hosting seven top-level lazy-loaded admin domains: `Overview`, `Finance`, `Operations`, `Community`, `Data & Growth`, `Subscriptions`, and `Settings`.

## Architecture & Component Boundaries
- **Independent Admin Shell:** Root `App` renders `<router-outlet />` only. `DashboardComponent` owns its own compact top admin bar (`BlackTop & Co · Admin` + `View Storefront` link to `/`), left navigation rail, and `<main><router-outlet /></main>` — with **no** public storefront header or footer.
- **Hybrid Rendering (`@angular/ssr`):** `/dashboard` and `/dashboard/**` are explicitly configured as **`RenderMode.Client` (CSR only)** in `src/app/app.routes.server.ts` so admin views are never server-rendered or exposed to search/AI crawlers.
- **Standalone & Change Detection:** Standalone components only (omit `standalone: true` and `changeDetection: ChangeDetectionStrategy.OnPush` per `AGENTS.md` — both are Angular v22 defaults).
- **Reactivity & Services:** Use RxJS (`Observable` pipelines via `inject()` + `async` pipe) for domain/KPI/product services (`OverviewService`, `ProductService`, `FirebaseService`) and Signals strictly for local UI state (timeframe toggles, annotation toggles, modals).
- **Lazy-loaded routing (`src/app/app.routes.ts`):**
  - `path: ''` → redirect to `'overview'` (`pathMatch: 'full'`)
  - `path: 'overview'` → `OverviewComponent` (KPI strip + `7d`/`30d` toggle)
  - `path: 'finance'` → `FinanceComponent` (`ledger` [default], `pro-formas`)
  - `path: 'operations'` → `OperationsComponent` (`suppliers` [default], `orders`, `customers`, `products` [with nested `california-scents`], `categories-attributes`)
  - `path: 'community'` → `CommunityComponent` (`review-ratings` [default], `comments`, `moderate-queue`, `users`)
  - `path: 'data-n-growth'` → `DataNGrowthComponent` (`comparison-matrices` [default], `promotions`, `content-guides`)
  - `path: 'subscriptions'` → `SubscriptionsComponent` (`b2c` [default], `b2b`, `pro-membership`)
  - `path: 'settings'` → `SettingsComponent`

## Layout & Content
- **Centered shell container:** Both `.admin-header-inner` and `.dashboard-shell` center using `--shell-max-width` (`calc(72rem + 50px)` in `src/styles.css`) with responsive horizontal gutter padding (`clamp(1.25rem, 4vw, 2.5rem)`).
- **Left navigation rail:** Internal links using `routerLink`, `routerLinkActive`, and `ariaCurrentWhenActive="page"`:
  - `Overview` → `overview`
  - `Finance` → `finance`
  - `Operations` → `operations`
  - `Community` → `community`
  - `Data & Growth` → `data-n-growth`
  - `Subscriptions` → `subscriptions`
  - `Settings` → `settings`
- **Section sub-navigation:** Parent domains with child views (`Finance`, `Operations`, `Community`, `Data & Growth`, `Subscriptions`) render a horizontal `.sub-nav` tab bar above their nested `<router-outlet />`.

## Sub-Domain Specifications
- [Ledger](./dashboard/ledger.md) (`src/app/dashboard/finance/ledger/`)
- [Pro formas](./dashboard/pro-formas.md) (`src/app/dashboard/finance/pro-formas/`)
- [Suppliers](./dashboard/suppliers.md) (`src/app/dashboard/operations/suppliers/`)
- [Products](./dashboard/products.md) (`src/app/dashboard/operations/products/`)

## Verification (Vitest)
- `ng build` passes with zero compiler, budget, or strict template errors, producing separate lazy browser & server chunks without server-rendering `/dashboard/**`.
- Smoke & AXE accessibility tests confirm:
  - `/dashboard` defaults to `/dashboard/overview` without `app-storefront`, `app-header`, or `app-footer`.
  - `DashboardComponent` renders all seven top-level rail links and routes cleanly across every nested child route with zero `axe-core` violations.
