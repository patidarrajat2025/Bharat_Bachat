# Push Scheduler Update — 2026-12-15

## Changes
- Replaced the 60-second polling loop with two exact-time, one-shot monthly asyncio jobs (one per Super Admin reminder setting).
- Jobs use `Asia/Kolkata`; after firing, each schedules its next valid monthly date/time.
- Saving Super Admin Push Notification Settings cancels/replaces pending jobs immediately in the running backend process.
- On backend startup, pending jobs are reconstructed from the persisted `push_settings` document.
- Existing member eligibility checks, BC Kist/Loan EMI reminder delivery, payment confirmations, and idempotent scheduler run logs are preserved.
- If a configured day does not exist in a month (for example, day 31 in February), that month's occurrence is skipped and the next valid month is scheduled.
- If the backend is down at the configured date/time, it does not send a late catch-up; it schedules the next monthly occurrence after restart.

## Validation
- `python -m compileall -q backend/app`: passed.
- Scheduler date calculation checks (future occurrence, same-time restart boundary, and day 31 in a short month): passed.
- Frontend build: not run; frontend files were not changed.
- Live push delivery and MongoDB integration: not run; deployment credentials and a live browser subscription are required.

## Deployment note
Run this FastAPI application as a single backend worker/process so Super Admin settings updates can replace the in-memory pending jobs immediately. The existing unique scheduler event key remains the duplicate-delivery safeguard. If the deployment uses multiple independent workers/instances, use a shared distributed scheduler/leader-election mechanism before scaling workers.
