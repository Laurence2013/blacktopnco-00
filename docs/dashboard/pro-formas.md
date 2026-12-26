# Pro Formas Sub-Domain Specification

> **Parent spec:** [Dashboard Feature Specification](../dashboard.md) — inherits standalone, Angular v22 default `OnPush`, lazy routing (`dashboard/pro-formas`), and shell layout rules.

## Component (`ProFormasComponent`) — Boilerplate
- **Location:** `src/app/dashboard/pro-formas/`
- **Heading:** `<h1>Pro formas</h1>`
- **External link (`target="_blank" rel="noopener noreferrer"`):**
  - Label: `Open in Google Sheets`
  - URL: `https://docs.google.com/spreadsheets/d/1HqWIrwa-EwRtBch1pUgKWaMsZUiRvVOy9WqSrdtnbhM/edit?gid=0#gid=0`
- **Placeholder sections for future tabs:**
  - `Inputs`
  - `Unit Economics`
- **Integration hook:** `// TODO:` comment noting where the RxJS data service will connect later.

## Verification (Vitest)
- Renders the `Pro formas` heading, both tab placeholders (`Inputs`, `Unit Economics`), and the external Google Sheets link (`target="_blank"`, `rel="noopener noreferrer"`).
- Passes `axe-core` accessibility checks.
