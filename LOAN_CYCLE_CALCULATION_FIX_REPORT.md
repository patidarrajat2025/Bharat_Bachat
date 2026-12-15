# Loan EMI Cycle and Penalty Calculation Fix

## Changes made

- Centralized read-only repayment-cycle reconstruction in `backend/app/accounting_engine.py`.
- Fixed the Accounting `active-loans` read model to attach the same read-only `emi_payment_coverage` used by the Loans and Group Loans endpoints. This was the missing path: the Active Loans UI calculates EMI due and penalty from that coverage, but its API previously omitted it, causing already-paid installments to appear unpaid.
- Explicit `emi_months_covered` entries remain authoritative.
- When a legacy/migrated transaction has a non-empty but unusable coverage array, the backend now falls back to `emi_month` and then `payment_month` instead of silently treating the payment as covering no installment.
- The same normalized coverage helper is used both when attaching repayment coverage to loan records (used by Active Loans UI due/penalty previews) and when calculating overdue penalties during a repayment.
- Renamed the loan-card label from `Interest Due` to `Total Interest Remaining`, because the displayed figure is the remaining contractual interest over the full tenure, not necessarily overdue interest.
- No transaction, loan, principal, interest, penalty, or other historical financial document was rewritten. Coverage is reconstructed at read/calculation time only.
- No EMI, BC Kist, User Activity, or unrelated module behavior was intentionally changed.

## Expected cycle behavior

- Loan origination month has no EMI due.
- The installment is assigned to its due month, not the month the cash was received.
- A payment dated on or before the configured due date is included in that due-cycle coverage.
- A fully covered due cycle contributes zero remaining EMI and zero cycle penalty.
- Penalty days begin after the configured due date (e.g. due date 10 => first overdue day 11).
- Loans whose start date is in a future month do not contribute to the current month's EMI.

## Validation

- `python -m py_compile backend/app/api/group.py backend/app/accounting_engine.py`: passed.
- `PYTHONPATH=backend python -m unittest backend.tests.test_accounting_engine backend.tests.test_journal backend.tests.test_tenant_relation_validation -v`: 44 tests passed, including the new Yogesh Soni November/December cycle regression test.
- Full test discovery attempted: 44 tests passed; 2 test modules could not import because this environment lacks backend dependencies `bson` and `motor` (not test assertion failures).
- Frontend `npm ci --no-audit --no-fund`: timed out in this environment.
- Frontend `npm run typecheck`: blocked by missing/incomplete installed type-definition packages (TS2688 for React, Node, Babel, D3, etc.).
- `npm run build`: not run because required dependencies could not be installed; production build is not certified.
- No live MongoDB/Render data integration test was run. The user-provided Yogesh Soni transaction records were used for the regression test, but the deployed API response and group-wide ₹34,800 total were not available for live verification.
