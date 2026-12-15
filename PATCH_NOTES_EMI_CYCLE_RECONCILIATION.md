# EMI Cycle Reconciliation Patch

## Scope
- Reconciles each loan's selected calendar-month EMI against persisted repayment cycle coverage (`emi_months_covered`).
- Exposes read-only repayment coverage in loan list responses; does not rewrite transactions or historical loan balances.
- A fully covered current-month EMI now previews as ₹0 on subsequent dates in the same month.
- Loans disbursed in the selected month have no EMI due until the following month.
- The next calendar month's EMI becomes eligible from day 1.
- Existing per-day penalty rate and half-rate rule for at-least-half-paid cycles are retained, with fully covered cycles excluded from new penalty previews.
- Repayment dialog defaults to ₹0 when the selected month's EMI and applicable penalty are already settled; Save is disabled until a positive amount is entered. Intentional full/early settlement remains available through the Full Amount action.

## Compatibility
- Existing API routes and response fields remain; `emi_payment_coverage` is an additive read-only field.
- Existing transaction records and stored penalties are not changed.
- Legacy repayment rows without `emi_months_covered` use `emi_month` / `payment_month` fallback mapping.

## Validation
- Backend `py_compile` passed for `backend/app/api/group.py`.
- Frontend production build could not be completed in this environment because `node_modules` is absent (React and other dependencies are unavailable). Run `npm ci && npm run build` before deployment.
