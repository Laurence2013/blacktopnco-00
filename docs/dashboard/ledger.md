# Finance — Bookkeeping (`Ledger` & `Supplier Invoices`) Specification

> **Parent spec:** [Dashboard Feature Specification](../dashboard.md) — inherits standalone, Angular v22 default `OnPush`, lazy routing (`dashboard/finance/bookkeeping`), admin route guard, and shell layout rules.

## Container Component (`BookkeepingComponent`)
- **Location:** `src/app/dashboard/finance/bookkeeping/`
- **Route:** `/dashboard/finance/bookkeeping` (default child route of `FinanceComponent`; `/dashboard/finance/ledger` redirects here).
- **Layout:** Bare-bone container importing `LedgerComponent` and `SupplierInvoiceComponent`, with an accessible `role="tablist"` switcher (`activeTab = signal<'ledger' | 'supplier-invoice'>('ledger')`) toggling between **Ledger** and **Supplier Invoices**.

## Ledger Component (`LedgerComponent`)
- **Location:** `src/app/dashboard/finance/bookkeeping/ledger/`
- **Service:** `BookkeepingService` (`src/app/dashboard/services/bookkeeping/bookkeeping.service.ts`) — SSR-safe RxJS service querying Firestore collections `master-cashbook-00` and `supplier-invoices-00` via `FirebaseService`.
- **UI State:** `ledgerDetails` signal populated via `getLedgerDetails()` (`takeUntilDestroyed`), with `sortedLedgerDetails = computed(...)` ordering rows chronologically by `date` (tie-breaking by `id`).
- **Template:** Responsive horizontally scrollable `<table>` (`@for ... @empty`) showing `ID`, `Date`, `Counterparty`, `Description`, `Category`, `Type` (`in`/`out` badge), `Source`, `Net`, `VAT`, `Gross`, `Bank Bal`, `DLA Bal`, and `Receipt` link, plus the external **Open in Google Sheets** link (`target="_blank" rel="noopener noreferrer"`).

## Supplier Invoices Component (`SupplierInvoiceComponent`)
- **Location:** `src/app/dashboard/finance/bookkeeping/supplier-invoice/`
- **Layout:** Matches the exact table-row HTML & CSS structure of `LedgerComponent` for `supplier-invoices-00` (`ID`, `Invoice Date`, `Invoice #`, `Supplier`, `Tier`, `Net Goods`, `Carriage`, `VAT`, `Gross Paid`, `Payment`, `Status`, `Variance`, `PDF`), backed by a `supplierInvoices` signal and `sortedSupplierInvoices` computed signal connected to `BookkeepingService.getSupplierInvoiceDocs()`.

## Verification (Vitest)
- `BookkeepingComponent` defaults to `LedgerComponent`, switches cleanly to `SupplierInvoiceComponent`, and passes `axe-core` checks.
- `LedgerComponent` renders the empty-state row when empty, renders rows sorted chronologically by `date` when populated, preserves the external Google Sheets link attributes, and passes `axe-core` checks.
- `SupplierInvoiceComponent` renders the matching table layout and empty-state row, and passes `axe-core` checks.
