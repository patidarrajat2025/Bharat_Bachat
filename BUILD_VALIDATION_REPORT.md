# Build and Validation Report — Loan Cycle Fix

## Implemented
- Fixed the Date arithmetic TypeScript issue in `frontend/src/App.tsx` in the supplied baseline (Date subtraction uses `.getTime()`).
- Corrected read-only repayment coverage reconstruction so a legacy/migrated transaction with a non-empty but unusable `emi_months_covered` array falls back to its `emi_month`, then `payment_month` metadata.
- Reused the same cycle normalization in loan overview coverage attachment and backend penalty calculation.
- Fixed the Accounting `active-loans` endpoint to attach read-only repayment-cycle coverage; previously that endpoint omitted it, so its frontend EMI/penalty calculations treated already-paid cycles as unpaid.
- Clarified the loan-card label to `Total Interest Remaining`; this figure is total contractual interest not yet collected, not necessarily overdue interest.
- No historical financial documents were modified or migrated.

## Validation results
- Python compile: PASS (`backend/app/api/group.py`, `backend/app/accounting_engine.py`).
- Backend tests: PASS — 44 tests across accounting engine, journal, and tenant relation validation, including a Yogesh Soni November/December allocation regression test. Full discovery was attempted: 2 additional test modules could not import because `bson` and `motor` are not installed in this environment.
- Frontend dependency install (`npm ci --no-audit --no-fund`): BLOCKED — timed out.
- Frontend TypeScript (`npm run typecheck`): BLOCKED — missing/incomplete type definitions (TS2688: React, Node, Babel, D3, and other packages).
- Frontend production build (`npm run build`): BLOCKED at `tsc -b` by the same dependency/type-definition errors; Vite build stage did not run.
- Live database / deployed Render validation: NOT RUN. Production transaction rows were not included in the ZIP, so the screenshot totals cannot be verified against live loan records in this environment.

## Scope / data safety
- No EMI, BC Kist, User Activity, or unrelated modules were intentionally changed.
- No loan, repayment, principal, interest, penalty, or other historical financial records were edited, deleted, or re-posted.
- Repayment-cycle coverage is reconstructed in memory from existing transaction metadata only.


## Follow-up changes — Active Loans outstanding display and startup duration (2026-12-15)

### Implemented
- Active Loans accounting summary now shows Principal Outstanding, Remaining Interest, Total Outstanding, Total Loans, and current Due Kist as separate figures.
- Principal Outstanding uses `principal - principal_paid` (floored at zero).
- Remaining Interest uses contractual `expected_interest - interest_paid` (floored at zero), matching the existing per-loan interest recovery calculation. This is remaining scheduled/contractual interest, not a claim that all of it has accrued today.
- Total Outstanding is the sum of Principal Outstanding and Remaining Interest, preserving the existing `loanFullOutstanding` calculation. The figures therefore reduce as principal and interest allocations are recorded on successful repayments.
- Startup splash duration changed from 5,000 ms to 2,500 ms.
- Hindi labels added for the two new summary metrics.

### Scope
- Only `frontend/src/App.tsx`, `frontend/src/i18n.ts`, and `frontend/src/styles.css` were changed.
- No backend code, database records, historical transactions, repayment/penalty logic, or unrelated screens were modified.

### Validation
- Source comparison against the supplied v2 ZIP confirms exactly the three files listed above changed.
- Formula scenario check: 6 loans × ₹50,000 = ₹3,00,000 principal; ₹30,000 principal received; ₹30,000 total contractual interest; ₹3,000 interest received. Expected display: Principal Outstanding ₹2,70,000 + Remaining Interest ₹27,000 = Total Outstanding ₹2,97,000.
- Startup timer source check: 2,500 ms (2.5 seconds).
- Frontend production build / TypeScript check: NOT RUN — `frontend/node_modules` is absent. Offline dependency install was attempted but blocked because required packages are not present in the local npm cache.
- Live application / production database validation: NOT RUN.
