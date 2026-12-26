# Ledger Sub-Domain Specification

> **Parent spec:** [Dashboard Feature Specification](../dashboard.md) — inherits standalone, Angular v22 default `OnPush`, lazy routing (`dashboard/ledger`), and shell layout rules.

## Component (`LedgerComponent`) — Boilerplate
- **Location:** `src/app/dashboard/ledger/`
- **Heading:** `<h1>Ledger</h1>`
- **External link (`target="_blank" rel="noopener noreferrer"`):**
  - Label: `Open in Google Sheets`
  - URL: `https://docs.google.com/spreadsheets/d/1o15uwdAEsj-yQj6OJkh-A7DJNfXb7NBjb5AgSWqW-Z4/edit`
- **Placeholder sections for future tabs:**
  - `master-cashbook-00`
  - `supplier-invoices-00`
- **Integration hook:** `// TODO:` comment noting where the RxJS data service will connect later.

## Verification (Vitest)
- Renders the `Ledger` heading, both tab placeholders (`master-cashbook-00`, `supplier-invoices-00`), and the external Google Sheets link (`target="_blank"`, `rel="noopener noreferrer"`).
- Passes `axe-core` accessibility checks.
