# Dashboard Feature Specification

## Goal
Build the admin dashboard container (`DashboardComponent`) wired to `ProductDataService` for managing `CaliforniaScentsProduct` records (list, create, update, delete) with mock data ready to swap for Firestore later.

## Architecture & Component Boundaries
- **Smart Container (`DashboardComponent`):**
  - Injects `ProductDataService` using `inject()`.
  - Consumes `products$` directly in the template via the `async` pipe (e.g., `@if (products$ | async; as products)`).
  - Handles dialog lifecycle and invokes `create()`, `update()`, and `delete()` on `ProductDataService`.
  - Cleans up any unavoidable action/dialog subscriptions with `takeUntilDestroyed()`.
  - Avoids nested `.subscribe()` calls and never copies emitted arrays into local properties.
- **Presentational Form (`ProductFormComponent`):**
  - Uses Signal Forms (`@angular/forms/signals`) per `AGENTS.md`.
  - Receives an optional product via `input()` when editing and emits a plain object payload (POJO) via `output()` on submit.
  - Does **not** call `ProductDataService` directly or duplicate Zod validation logic—runtime `safeParse` validation stays inside `ProductDataService`.
- **UI State (Signals Only):**
  - Keep local view state in Signals (`signal()` / `computed()`):
    - Dialog open/closed state
    - Active mode (`'create' | 'edit'`) and currently selected product
    - User-facing error message when a service call throws (e.g., duplicate ID, negative price, or mismatched `subCategory` / `specs.format`)
    - In-flight submitting state (disable submit button while pending)

## Data Fields to Display
For each `CaliforniaScentsProduct` row or card, display:
- `name` (e.g., Coronado Cherry)
- `subCategory` (format: `canister`, `vent_stick`, `hanging`, `spray`, `diffuser`, `pouch`, `plug_in`)
- `priceGbp`
- `stockQty` (and `inStock` indicator)
- `status` (`draft` | `published`)
- Row actions: **Edit**, **Delete**

## Error Handling
- Catch errors emitted by `ProductDataService` (`create`, `update`, `delete`) and surface a clear, accessible error banner (`role="alert"`).
- On failure, leave the displayed product list unchanged and keep the form open (when creating/editing) so the user can fix the input.

## Accessibility Requirements
- Ensure all form inputs have associated labels, error banners use `role="alert"`, and icon-only action buttons have explicit `aria-label` attributes.
- Manage keyboard focus when opening and closing the add/edit dialog.

## Behavioral Test Scenarios (Vitest)
Write behavioral component tests against the rendered UI (prefer querying by ARIA role/text where possible):

1. **Initial Load**
   - *Given* the seeded mock products exist in `ProductDataService`,
   - *When* the dashboard renders,
   - *Then* each product's `name`, `subCategory`, `priceGbp`, `stockQty`, and `status` are visible.
2. **Create Product (Success)**
   - *Given* the user opens the Add Product dialog and submits a valid `CaliforniaScentsProduct` payload,
   - *When* `productDataService.create()` succeeds,
   - *Then* the dialog closes and the new product appears in the list without a manual refresh.
3. **Update Product (Success)**
   - *Given* an existing product is displayed,
   - *When* the user clicks Edit, modifies a field, and submits a valid payload,
   - *Then* `productDataService.update()` is called with the updated POJO and the updated values render in the list.
4. **Validation Failure**
   - *Given* the user submits an invalid payload (e.g., negative `priceGbp` or mismatched `subCategory` and `specs.format`),
   - *When* `create()` or `update()` emits an error,
   - *Then* an accessible error alert is shown and the existing product list remains unchanged.
5. **Delete Product**
   - *Given* a product is displayed,
   - *When* the user clicks Delete,
   - *Then* `productDataService.delete(id)` is called and the item is removed from the list.

## Verification
After implementing the components and specs, run `ng test` and confirm all Vitest unit and integration specs pass.
