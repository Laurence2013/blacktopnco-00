---
name: spec-driven-feature
description: >-
  Drafts, audits, and executes EARS specification contracts and optional
  companion pseudocode under docs/spec-contracts/ for BlackTop & Co features.
  Use when the user asks to draft a spec contract, review or validate EARS
  standards, create companion pseudocode, or execute a specific draft ID or
  contract file. Never execute a contract without explicit user instruction.
---

# Spec-Driven Feature Workflow (EARS)

Follow this procedure for all feature planning, contract audits, and contract
executions in `blacktopnco-01`. General Angular, RxJS, SSR, and Firebase rules
live in `AGENTS.md`—do not duplicate them here.

## 1. File Placement & Naming

- Mirror the `src/app/` feature hierarchy under `docs/spec-contracts/`:
  - Dashboard: `docs/spec-contracts/dashboard/<area>/<feature>-00.md`
  - Storefront: `docs/spec-contracts/storefront/<area>/<feature>-00.md`
- Ignore `docs/archive-00/` unless the user explicitly references a file there.
- **Sparse pseudocode rule:** Only add a companion `<feature>-pseudocode.md` in
  the same folder when the feature contains non-trivial logic (complex branching,
  state machines, calculations, security/validation rules, or multi-step RxJS
  pipelines). Do not create pseudocode for simple UI wiring or straightforward
  pass-through components.

## 2. EARS Specification Contract Format

Every contract file under `docs/spec-contracts/` starts with the guard header
and uses sequential `draft-XX` blocks:

```markdown
# Do not execute this .md file unless explicitly told to do so!
# ID is the draft ID
# Status is either completed or in-progress
# Implement is where to implement the EARS, which file
# Verify is how to confirm the implementation passes
# Contract defines dependencies, exposed API/state, and scope
# Requirements (EARS) define testable behavior using THE/WHEN/IF/WHILE ... SHALL ...

ID: draft-00
Status: in-progress
Implement: [
	src/app/<path/to/file.ts>
]
Verify: ng test --include=src/app/<path/to/file.spec.ts>
Contract:
- Depends on: <services, guards, schemas, Angular APIs>
- Exposes: <interfaces, methods, inputs/outputs, routes>
- Scope: <explicit boundaries and non-goals>

Requirements (EARS):
1. THE <system/component> SHALL <ubiquitous invariant>.
2. WHEN <trigger event>, THE <system/component> SHALL <observable response>.
3. IF <unwanted/conditional state>, THEN <system/component> SHALL <handled response>.
4. WHILE <active state>, THE <system/component> SHALL <continuous behavior>.
```

## 3. Drafting & Auditing Rules (No Code Yet)

1. **Drafting:** Write clear, atomic, testable `SHALL` requirements covering
   happy path, validation/error states, SSR behavior (when storefront/shared),
   security boundaries (auth/rules), and AXE/WCAG AA accessibility for UI drafts.
2. **Auditing:** When asked to review a draft against specification contract
   standards, check:
   - Exact header + `ID`, `Status`, `Implement`, `Verify`, `Contract`, and
     `Requirements (EARS)` fields.
   - Strict EARS phrasing (`THE`/`WHEN`/`IF`/`WHILE` + `SHALL`) with one
     verifiable behavior per requirement (no vague terms like "properly" or
     "handle nicely").
   - Exact file paths in `Implement` and runnable test/build commands in `Verify`.
   - Logical consistency with `AGENTS.md` (RxJS services + declarative pipelines,
     UI-only signals, SSR safety, no real PII/secrets in Git).
3. **Hard Gate:** Stop after drafting or auditing. **Never** write application
   code or modify `Status` until the user explicitly instructs you to execute
   the draft or contract file.

## 4. Executing an Approved Contract

When the user explicitly instructs you to execute a draft or contract file:

1. Read the target contract (and companion `*-pseudocode.md`, if present) in
   full, plus existing files listed in `Implement`.
2. Implement strictly within the declared `Implement` files and `Scope`.
   - If the draft introduces or changes Firestore collections, also read and
     follow `.agents/skills/firestore-rules-creation/SKILL.md` to update
     `firestore.rules`.
3. Add or update Vitest unit tests covering every EARS requirement, including
   `expectNoA11yViolations(...)` from `src/app/testing/axe.helper.ts` for all
   rendered components.
4. Run every verification check listed in `Verify`:
   - Prefix Angular CLI tests with `CI=true`:
     `CI=true npx ng test --watch=false --include=<spec-path>`
   - Run `CI=true npm run build` whenever routes, SSR config (`app.routes.server.ts`),
     public assets, or shared contracts change.
5. Only after all tests and builds pass with zero errors, update the executed
   draft's `Status:` from `in-progress` to `completed` in the contract file.
