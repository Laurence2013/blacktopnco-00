# Storefront Feature Specification (Public Client Shell)

## Goal
Maintain an independent **Public Storefront** shell (`src/app/storefront/`) separate from the Admin Dashboard (`src/app/dashboard/`), optimized for both human customers and AI search/shopping agents (GEO/AEO) and hosting six top-level lazy-loaded storefront routes: `Shop`, `Compare`, `Guides`, `Subscriptions`, `Cart`, and `Account`.

## Architecture & Component Boundaries
- **Independent Public Shell:** Root `App` renders `<router-outlet />` only. `StorefrontComponent` owns `<app-header />`, `<div class="storefront-body"><router-outlet /></div>`, and `<app-footer />` — with **zero** links or imports from `src/app/dashboard/`.
- **Hybrid Rendering (`@angular/ssr`):** Configured per-route in `src/app/app.routes.server.ts`:
  - `path: ''` and public GEO/AEO routes (`/compare`, `/shop`, `/guides`, `/subscriptions`) use **`RenderMode.Server` (SSR)** so crawlers and AI agents receive complete semantic HTML.
  - User-private routes (`/cart`, `/account`) use **`RenderMode.Client` (CSR only)** so private session data is never server-rendered.
- **Crawler Hygiene & Indexing Policy:**
  - `public/robots.txt` disallows `/dashboard`, `/dashboard/`, `/cart`, and `/account`, while allowing `/`.
  - `App` syncs `<meta name="robots">` from route `data['robots']` on `NavigationEnd`: `/compare` stays fully indexable (no `robots` tag), while `/cart`, `/account`, and temporary coming-soon routes (`/shop`, `/guides`, `/subscriptions`) emit `noindex, nofollow`.
- **Standalone & Change Detection:** Standalone components only (omit `standalone: true` and `changeDetection: ChangeDetectionStrategy.OnPush` per `AGENTS.md` — both are Angular v22 defaults).
- **Reactivity & Services:** Use RxJS (`Observable` pipelines via `inject()`, `async` pipe, or `toSignal()`) for Firestore/API services (`NewsletterService` writing write-only signups to `newsletter-subscribers-00`, and future public product feeds) and Signals strictly for local UI state (Signal Forms, derived UI state, component inputs). All storefront services and components stay SSR-safe (`isPlatformBrowser` guards).
- **Lazy-loaded routing (`src/app/app.routes.ts`):**
  - `path: ''` → redirect to `'compare'` (`pathMatch: 'full'`) so MVP visitors land directly on the Comparison Matrix
  - `path: 'compare'` → `CompareComponent` (primary MVP GEO/AEO Comparison Matrix route)
  - `path: 'shop'` (`data: { robots: 'noindex, nofollow' }`) → `ShopComponent` (shared coming-soon landing page)
  - `path: 'guides'` (`data: { robots: 'noindex, nofollow' }`) → `GuidesComponent` (shared coming-soon landing page)
  - `path: 'subscriptions'` (`data: { robots: 'noindex, nofollow' }`) → `StorefrontSubscriptionsComponent` (shared coming-soon landing page)
  - `path: 'cart'` (`data: { robots: 'noindex, nofollow' }`) → `CartComponent` (shared coming-soon landing page)
  - `path: 'account'` (`data: { robots: 'noindex, nofollow' }`) → `AccountComponent` (shared coming-soon landing page)

## Layout & Content
- **Header & Navigation (`src/app/storefront/header/`):** Brand heading (`BlackTop & Co`) and top navigation links (`Shop`, `Compare`, `Guides`, `Subscriptions`, `Cart`, `Account`) with no admin links.
- **Shared Coming-Soon Landing Page (`src/app/storefront/shared/landing-page/`):** Reusable `StorefrontLandingPageComponent` mounted by `Shop`, `Guides`, `Subscriptions`, `Cart`, and `Account` with a Signal Forms newsletter signup (`NewsletterService.emailSub()` via declarative `Subject` + `exhaustMap` + `toSignal()`), Facebook/Instagram/TikTok social badges, and quick links to `/compare` and the official eBay store.
- **Comparison Matrix (`src/app/storefront/compare/`):** Dedicated MVP entry point for side-by-side semantic HTML product comparison tables and Schema.org JSON-LD (`Product`, `Offer`, `ItemList`).
- **Footer (`src/app/storefront/footer/`):** Public storefront footer.

## Sub-Domain Specifications & Contracts
- [Comparison Matrix Overview](./storefront/compare.md) (`src/app/storefront/compare/`)
- [Comparison Matrix EARS Contract](./spec-contracts/storefront/compare/comparison-matrix-00.md)
- [Shared Landing Page EARS Contract](./spec-contracts/storefront/shared/landing-page.md)

## Verification (Vitest & Build)
- `CI=true npm run build` passes with zero compiler or strict template errors, generating both browser and SSR server bundles.
- Smoke, routing, and AXE accessibility tests (`app.spec.ts`, `storefront.spec.ts`, `landing-page.spec.ts`, `newsletter.service.spec.ts`, and per-route specs) confirm:
  - Navigating to `/` redirects to `/compare` inside `StorefrontComponent`.
  - `/compare` emits no `meta[name="robots"]` tag, while `/shop`, `/guides`, `/subscriptions`, `/cart`, and `/account` emit `noindex, nofollow`.
  - Every storefront route renders with zero `axe-core` accessibility violations.
