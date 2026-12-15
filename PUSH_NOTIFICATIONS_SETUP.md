# Bharat Bachat Web Push setup

The implementation uses browser-standard Web Push (VAPID). It does not require PWA installation and does not use WhatsApp/SMS. The website must be served over HTTPS (localhost is allowed for development).

## One-time VAPID setup

1. Deploy/install backend requirements (`pywebpush` is included in `backend/requirements.txt`).
2. On a secure machine run `vapid --gen` to create `private_key.pem` and `public_key.pem`.
3. Run `vapid --applicationServerKey` and copy the URL-safe base64 public key output.
4. Keep `private_key.pem` secret. Configure the backend environment:
   - `VAPID_PUBLIC_KEY` = output of `vapid --applicationServerKey`
   - `VAPID_PRIVATE_KEY` = path to the protected `private_key.pem` file (for example a Render secret-file path)
   - `VAPID_SUBJECT` = `mailto:your-admin-email@example.com`
5. Restart the backend. Super Admin → Push Notifications should show **Push configured**.

Do not commit the private key or place it in frontend source code. Generate one key pair per production environment and keep it stable; rotating it requires members to subscribe again.

## Behaviour

- Member is offered notification permission after successful login. If permission was granted and subscription saved, the prompt is not shown again on that browser. If skipped, it can be offered on a later login.
- Browser permission and subscription are per browser/device. PWA installation is not required. A supported browser, HTTPS and a granted notification permission are required.
- Scheduler checks configured reminder dates (defaults 3 and 8) from 09:00 India time. It sends BC Kist and Loan EMI reminders only when a balance remains due for the current month.
- Payment confirmation is queued after a successful BC Kist batch or Loan EMI posting. Push delivery runs best-effort and does not alter/rollback financial records.
- Delivery event keys prevent duplicate sends for the same reminder/payment event. Expired browser subscriptions are deactivated.
- Super Admin can globally enable/disable notifications, BC/Loan reminders, each reminder date, and each payment confirmation.
