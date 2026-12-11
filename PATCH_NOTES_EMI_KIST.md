# EMI and BC Kist date-driven patch

## Changes

- EMI eligibility no longer advances to the next installment merely because the selected repayment date crosses the 10th. The selected month remains the same billing cycle for dates on both sides of the grace cutoff; the selected date affects penalty calculation only.
- Frontend EMI and accrued-interest previews now use the same month-based eligibility rule as the backend. The repayment breakdown labels the installment as the previous EMI rather than implying the upcoming month's EMI is due.
- Active-loan pending summaries continue to use `loanCurrentEmi()` and therefore no longer pull the next month's EMI forward on the 11th.
- BC Kist status responses now include already-posted BC penalty amounts per share/member and expose the tenant's configured due day and per-day penalty rate.
- Pending/partial BC Kist views preview penalties from the selected collection date; Collected shows penalties actually posted. Member rows and summary totals show installment base, penalty, and grand total.
- Existing BC Kist amount configuration (`kist_per_share`) and active-share accounting are preserved. No historical transaction or loan records are rewritten.
- Existing optional `date` API fields and their current-date fallback are unchanged.

## Validation

- `python -m py_compile backend/app/accounting_engine.py backend/app/api/group.py` passed.
- `PYTHONPATH=. pytest -q tests/test_accounting_engine.py` passed: 28 tests.
- Full backend test collection could not run because the environment lacks the `bson` dependency (`pymongo`/MongoDB driver).
- Frontend production build could not be run because frontend dependencies were not installed; `npm ci` timed out in this environment. The global TypeScript check also stopped at missing `@types` packages.

## Important compatibility note

The existing application models BC Kist as a configurable amount per active share (currently defaulting to ₹500/share), not as a separate fixed ₹2,000-per-member contribution product. This patch intentionally preserves that existing accounting model rather than silently changing member balances or historical expectations. The UI totals therefore aggregate the configured per-share installment amounts.
