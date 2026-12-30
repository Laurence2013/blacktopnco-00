# Finance — Pro Formas (`Inputs`, `Supplier Quotes` & `Unit Economics`) Specification

> **Parent spec:** [Dashboard Feature Specification](../dashboard.md) — inherits standalone, Angular v22 default `OnPush`, lazy routing (`dashboard/finance/pro-formas`), admin route guard, and shell layout rules.

## Container Component (`ProFormasComponent`)
- **Location:** `src/app/dashboard/finance/pro-formas/`
- **Route:** `/dashboard/finance/pro-formas`
- **External link (`target="_blank" rel="noopener noreferrer"`):**
  - Label: `Open in Google Sheets`
  - URL: loaded at runtime from admin-only Firestore document `settings-00/finance-links` (`proFormasSheetUrl`) via `FinanceLinksService`.
- **Layout:** Container importing `InputsComponent`, `SupplierQuotesComponent`, and `UnitEconomicsComponent`, with an accessible `role="tablist"` switcher (`activeTab = signal<'inputs' | 'supplier-quotes' | 'unit-economics'>('inputs')`).

## Data Service & Interfaces
- **Service:** `ProFormasService` (`src/app/dashboard/services/pro-formas/pro-formas.service.ts`) — SSR-safe RxJS service querying Firestore via `FirebaseService`:
  - `getInputs(): Observable<InputSectionDoc[]>` → `inputs-00`
  - `getSupplierQuotes(): Observable<SupplierQuoteDoc[]>` → `supplier-quotes-00`
  - `getUnitEconomics(): Observable<UnitEconomicsSectionDoc[]>` → `unit-economics-00`
- **Interfaces:** `src/app/dashboard/interfaces/pro-formas.interface.ts` (`InputVariable`, `InputSectionDoc`, `SupplierQuoteDoc`, `UnitEconomicsMetric`, `UnitEconomicsMetricsSectionDoc`, `WaterfallLineItem`, `UnitEconomicsWaterfallSectionDoc`, `UnitEconomicsSectionDoc`).

## Child Components
- **`InputsComponent`** (`src/app/dashboard/finance/pro-formas/inputs/`):
  - Loads `inputs-00` via `ProFormasService.getInputs()` (`takeUntilDestroyed`), stores in `inputSections` signal, derives `sortedInputSections` (by `sectionOrder`) and `sectionViews`, and renders one horizontally scrollable dark table per category (`Parameter / Variable`, `Baseline Value`, `Unit`, `Notes & Source Rule`) with `£` / `%` / `YES`/`NO` formatting.
- **`SupplierQuotesComponent`** (`src/app/dashboard/finance/pro-formas/supplier-quotes/`):
  - Loads `supplier-quotes-00` via `ProFormasService.getSupplierQuotes()` (`takeUntilDestroyed`), stores in `supplierQuotes` signal, and renders raw quote inputs (`Supplier`, `Unit Price (ex. VAT)`, `Units Ordered`, `Carriage / Pallet Fee`) with an empty-state fallback. *(VAT & landed-cost calculations deferred past MVP.)*
- **`UnitEconomicsComponent`** (`src/app/dashboard/finance/pro-formas/unit-economics/`):
  - Loads `unit-economics-00` via `ProFormasService.getUnitEconomics()` (`takeUntilDestroyed`) into `unitEconomics` signal; currently renders the bare-bone placeholder view *(full metrics & channel waterfall tables deferred past MVP)*.

## Verification (Vitest)
- `pro-formas.service.spec.ts`: confirms SSR-safety (`of([])` on server platform) for `getInputs()`, `getSupplierQuotes()`, and `getUnitEconomics()`.
- `pro-formas.spec.ts`: confirms default `Inputs` tab, switching across all 3 tabs, external Google Sheets link attributes, and zero `axe-core` violations.
- `inputs.spec.ts`, `supplier-quotes.spec.ts`, and `unit-economics.spec.ts`: verify signal state updates, empty states, automatic unsubscribe on destroy, rendered rows/placeholders, and zero `axe-core` violations.
