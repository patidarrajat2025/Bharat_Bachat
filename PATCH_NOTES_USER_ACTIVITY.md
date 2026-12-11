# User Activity Tracking Patch

## Backend
- Added `login_activities` collection indexes: unique `userId` and descending `lastLoginAt`.
- After a successful, active-user authentication only, schedules a best-effort background upsert. Repeated logins update the same user's row; failed/inactive logins are not tracked.
- Stores `userId`, latest `name`/`role`, UTC `lastLoginAt`, `createdAt`, and `updatedAt`.
- Audit failures are swallowed and cannot fail the login response.
- Added `GET /api/super-admin/user-activity`, protected by the existing `require_roles("super_admin")` dependency and sorted newest-first. Response exposes only `userId`, `name`, and `lastLoginAt`.

## Frontend
- Added `User Activity` to the existing mobile More (three-dot) sheet for `super_admin` only.
- Added a separately guarded `/user-activity` route.
- Added a responsive list with name search, loading/error/empty states, refresh, and IST formatting `DD MMM YYYY hh:mm A`.
- No existing login response contract, role policy, or financial/EMI/Kist calculation was changed.

## Validation
- `python -m compileall -q backend/app`: passed.
- `PYTHONPATH=backend python -m pytest backend/tests/test_accounting_engine.py -q`: 28 passed.
- Frontend production build could not be completed in this environment: npm dependency installation timed out and left incomplete type packages. Run `npm ci && npm run build` in the frontend directory before deployment.
- Added focused upsert/failure-isolation tests in `backend/tests/test_login_activity.py`; they require the backend's Motor dependency, which is not installed in this execution environment, so those two tests were not run here.
- The endpoint serializes stored BSON datetimes with an explicit UTC `Z` suffix (including Motor's default naive-UTC decode behavior), so the browser reliably converts the instant to Asia/Kolkata rather than treating it as device-local time.
