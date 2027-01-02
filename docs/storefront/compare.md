# Comparison Matrix Sub-Domain Specification

> **Parent spec:** [Storefront Feature Specification](../storefront.md) — inherits standalone, Angular v22 default `OnPush`, `RenderMode.Server` (SSR), GEO/AEO indexing, and public shell layout rules.

## Component (`CompareComponent`) — MVP Entry Point
- **Location:** `src/app/storefront/compare/`
- **Route:** `/compare` (root `/` redirects here during MVP; fully indexable with no `noindex` robots tag).
- **Goal:** Present structured, side-by-side car detailing product comparison tables for human customers alongside semantic HTML and Schema.org JSON-LD (`Product`, `Offer`, `ItemList` with normalized `sku`, `gtin`, `mpn`) for AI shopping/search agents.
- **Normative EARS Contract:** [comparison-matrix-00.md](../spec-contracts/storefront/compare/comparison-matrix-00.md) and [comparison-matrix-pseudocode.md](../spec-contracts/storefront/compare/comparison-matrix-pseudocode.md).

## Verification (Vitest)
- Renders the `Compare` heading and accessible comparison table structure with zero `axe-core` violations.
- Verified end-to-end under SSR (`CI=true npm run build`) with indexable metadata.
