"""Small Web Push service for member reminders and payment confirmations."""
import asyncio
import json
import logging
import os
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

from .db import get_db

logger = logging.getLogger(__name__)
IST = ZoneInfo("Asia/Kolkata")


def public_key():
    return os.getenv("VAPID_PUBLIC_KEY", "").strip()


def is_configured():
    private_key = os.getenv("VAPID_PRIVATE_KEY", "").strip()
    return bool(public_key() and private_key and os.path.isfile(private_key))


def _send_one(subscription: dict, payload: dict):
    from pywebpush import webpush, WebPushException
    private_key = os.getenv("VAPID_PRIVATE_KEY", "").strip()
    subject = os.getenv("VAPID_SUBJECT", "mailto:admin@bharatbachat.in").strip()
    if not private_key:
        raise RuntimeError("VAPID_PRIVATE_KEY is not configured")
    try:
        webpush(subscription_info=subscription, data=json.dumps(payload, ensure_ascii=False),
                vapid_private_key=private_key, vapid_claims={"sub": subject}, ttl=3600)
    except WebPushException as exc:
        status = getattr(getattr(exc, "response", None), "status_code", None)
        if status in (404, 410):
            return "expired"
        raise
    return "sent"


def _push_log_slot(notification_kind: str, log_slot: str | None = None) -> str:
    """Keep one latest log per member notification family (BC or Loan)."""
    if log_slot in {"bc_kist", "loan_emi"}:
        return log_slot
    if notification_kind in {"bc_payment", "bc_kist"}:
        return "bc_kist"
    if notification_kind in {"loan_payment", "loan_emi"}:
        return "loan_emi"
    return "other"


async def _record_push_log(db, log_filter: dict, event_key: str, **fields):
    """Upsert the latest outcome into the member's single notification-family row."""
    now = datetime.now(timezone.utc)
    fields.pop("title", None)
    fields.pop("body", None)
    try:
        await db.push_delivery_logs.update_one(
            log_filter,
            {"$set": {**fields, "event_key": event_key, "updated_at": now},
             "$unset": {"test": "", "actual_remaining": "", "simulated_amount": "", "recipient_user_id": "", "triggered_by": "", "title": "", "body": ""},
             "$setOnInsert": {"created_at": now}},
            upsert=True,
        )
    except Exception:
        logger.exception("Unable to persist push log event=%s", event_key)


async def send_member_push(member_id: str, tenant_id: str, title: str, body: str, event_key: str,
                           notification_kind: str = "reminder", log_slot: str | None = None):
    """Best-effort push; stores only the latest status per member and BC/Loan family."""
    db = get_db()
    slot = _push_log_slot(notification_kind, log_slot)
    log_filter = {"member_id": member_id, "tenant_id": tenant_id, "notification_slot": slot}
    base = {"member_id": member_id, "tenant_id": tenant_id,
            "notification_kind": notification_kind, "notification_slot": slot}
    existing = await db.push_delivery_logs.find_one(log_filter, {"event_key": 1, "status": 1})
    if existing and existing.get("event_key") == event_key and existing.get("status") not in {"pending", None}:
        return "duplicate"
    if not is_configured():
        await _record_push_log(db, log_filter, event_key, **base, status="not_configured", reason="VAPID keys are not configured")
        return "not_configured"
    config = await db.push_settings.find_one({"_id": "global"}) or {}
    if not config.get("enabled", True):
        await _record_push_log(db, log_filter, event_key, **base, status="disabled", reason="Push notifications are disabled globally")
        return "disabled"
    if notification_kind == "bc_payment" and not config.get("bc_payment_confirmation", True):
        await _record_push_log(db, log_filter, event_key, **base, status="disabled", reason="BC payment confirmations are disabled")
        return "disabled"
    if notification_kind == "loan_payment" and not config.get("loan_payment_confirmation", True):
        await _record_push_log(db, log_filter, event_key, **base, status="disabled", reason="Loan payment confirmations are disabled")
        return "disabled"
    member = await db.members.find_one({"_id": _oid(member_id), "tenant_id": tenant_id}, {"_id": 1})
    if not member:
        await _record_push_log(db, log_filter, event_key, **base, status="member_not_found", reason="Member record did not match member_id and tenant_id")
        return "member_not_found"
    await _record_push_log(db, log_filter, event_key, **base, status="pending", reason=None)
    sent = 0
    failed = 0
    async for row in db.push_subscriptions.find({"member_id": member_id, "tenant_id": tenant_id, "active": True}):
        try:
            result = await asyncio.to_thread(_send_one, row["subscription"], {"title": title, "body": body, "url": "/dashboard"})
            if result == "expired":
                await db.push_subscriptions.update_one({"_id": row["_id"]}, {"$set": {"active": False, "updated_at": datetime.now(timezone.utc)}})
            else:
                sent += 1
        except Exception as exc:
            failed += 1
            logger.exception("Push delivery failed for member=%s", member_id)
            await _record_push_log(db, log_filter, event_key, last_error=type(exc).__name__)
    status = "sent" if sent else ("failed" if failed else "no_active_subscription")
    reason = None if sent else ("All subscription delivery attempts failed" if failed else "No active subscription matched member_id, tenant_id and active=true")
    await _record_push_log(db, log_filter, event_key, **base, status=status, sent_count=sent, failed_count=failed,
                           reason=reason, completed_at=datetime.now(timezone.utc))
    return status


def _oid(value):
    from bson import ObjectId
    try:
        return ObjectId(str(value))
    except Exception:
        return None


async def notify_payment(doc: dict):
    """Called after a financial transaction is successfully finalized."""
    typ = doc.get("type")
    category = doc.get("payment_category")
    if typ == "contribution" and category == "monthly_kist":
        kind = "BC नियमित किस्त"
    elif typ == "loan_repayment":
        kind = "Loan EMI"
    else:
        return
    db = get_db()
    member = await db.members.find_one({"_id": _oid(doc.get("member_id")), "tenant_id": doc.get("tenant_id")})
    if not member:
        return
    tenant = await db.tenants.find_one({"_id": _oid(doc.get("tenant_id"))})
    name = " ".join(x for x in [member.get("first_name", ""), member.get("last_name", "")] if x).strip() or "सदस्य"
    group = (tenant or {}).get("name") or "आपके BC Fund Group"
    amount = float(doc.get("amount", 0) or 0)
    dt = doc.get("date") or doc.get("created_at") or datetime.now(timezone.utc)
    if isinstance(dt, datetime):
        if dt.tzinfo is None: dt = dt.replace(tzinfo=timezone.utc)
        date_text = dt.astimezone(IST).strftime("%d %B %Y")
        month_text = dt.astimezone(IST).strftime("%B")
    else:
        date_text = str(dt)[:10]
        month_text = datetime.now(IST).strftime("%B")
    title = "भुगतान सफलतापूर्वक जमा हुआ"
    body = (f"जय श्री सांवरिया सेठ जी की 🙏 बधाई हो {name} जी! आपके {group} की {month_text} माह की "
            f"{kind} ₹{amount:,.2f} सफलतापूर्वक जमा हो चुकी है। भुगतान दिनांक: {date_text}. धन्यवाद! 🙏")
    notification_kind = "bc_payment" if typ == "contribution" else "loan_payment"
    await send_member_push(str(member["_id"]), str(doc.get("tenant_id")), title, body,
                           f"payment:{doc['_id']}", notification_kind=notification_kind,
                           log_slot="bc_kist" if typ == "contribution" else "loan_emi")


async def send_monthly_reminders(now=None, slot=None):
    """Send the selected monthly reminder to members with an unpaid balance."""
    now = now or datetime.now(IST)
    if not is_configured():
        return
    db = get_db()
    settings = await db.push_settings.find_one({"_id": "global"}) or {}
    if not settings.get("enabled", True): return
    day3 = int(settings.get("day3", 3) or 3)
    day8 = int(settings.get("day8", 8) or 8)
    if slot == "day3_enabled" and now.day == day3:
        day_flag = "day3_enabled"
        reminder_time = str(settings.get("day3_time", "09:00") or "09:00")
    elif slot == "day8_enabled" and now.day == day8:
        day_flag = "day8_enabled"
        reminder_time = str(settings.get("day8_time", "09:00") or "09:00")
    elif slot is None and now.day == day3:
        day_flag = "day3_enabled"
        reminder_time = str(settings.get("day3_time", "09:00") or "09:00")
    elif slot is None and now.day == day8:
        day_flag = "day8_enabled"
        reminder_time = str(settings.get("day8_time", "09:00") or "09:00")
    else:
        return
    if not settings.get(day_flag, True): return
    # Run at the configured IST time (or catch up after a brief service restart).
    current_hhmm = now.strftime("%H:%M")
    if current_hhmm != reminder_time: return
    run_key = f"scheduler:{now.strftime('%Y-%m-%d')}:{day_flag}"
    # Unique run marker prevents the minute scheduler from overwriting the first run.
    try:
        await db.push_scheduler_runs.insert_one({"event_key": run_key, "status": "running", "notification_kind": "scheduler",
            "scheduled_date": now.strftime("%Y-%m-%d"), "scheduled_time": reminder_time,
            "created_at": datetime.now(timezone.utc)})
    except Exception:
        prior = await db.push_scheduler_runs.find_one({"event_key": run_key})
        if prior:
            return
        logger.exception("Could not create push scheduler run log")
        return
    month_key = now.strftime("%Y-%m")
    month_text = now.strftime("%B")
    tenants = await db.tenants.find({"active": {"$ne": False}}).to_list(1000)
    eligible_count = 0
    for tenant in tenants:
        tid = str(tenant["_id"])
        if settings.get("bc_enabled", True):
            members = await db.members.find({"tenant_id": tid, "active": {"$ne": False}}).to_list(10000)
            for member in members:
                mid = str(member["_id"])
                shares = await db.shares.count_documents({"tenant_id": tid, "member_id": mid, "status": "active"})
                if not shares: continue
                expected = float(tenant.get("kist_per_share", 500) or 500) * shares
                start = datetime(now.year, now.month, 1, tzinfo=timezone.utc)
                end = datetime(now.year + (1 if now.month == 12 else 0), 1 if now.month == 12 else now.month + 1, 1, tzinfo=timezone.utc)
                txs = await db.transactions.find({"tenant_id": tid, "member_id": mid, "$and": [
                    {"$or": [{"type": "contribution"}, {"type": "reversal", "original_type": "contribution"}]},
                    {"$or": [{"payment_category": "monthly_kist"}, {"payment_category": None}, {"payment_category": {"$exists": False}}]},
                    {"$or": [{"period": month_key}, {"$and": [{"period": None}, {"date": {"$gte": start, "$lt": end}}]}]}
                ]}, {"amount": 1, "amount_minor": 1}).to_list(1000)
                paid_minor = sum(int(x.get("amount_minor")) if x.get("amount_minor") is not None else round(float(x.get("amount", 0) or 0) * 100) for x in txs)
                remaining = max(0, round((round(expected * 100) - paid_minor) / 100, 2))
                if remaining <= 0.009: continue
                name = " ".join(x for x in [member.get("first_name", ""), member.get("last_name", "")] if x).strip() or "सदस्य"
                body = (f"जय श्री सांवरिया सेठ जी की 🙏 नमस्ते {name} जी, आपके {tenant.get('name', 'BC Fund Group')} की "
                        f"{month_text} माह की नियमित BC किस्त ₹{remaining:,.2f} अभी जमा होना बाकी है। कृपया 10 तारीख से पहले किस्त जमा कर दें, ताकि विलंब शुल्क (Penalty) से बचा जा सके। धन्यवाद! 🙏")
                eligible_count += 1
                await send_member_push(mid, tid, "BC नियमित किस्त रिमाइंडर", body, f"reminder:bc:{tid}:{mid}:{month_key}:{now.day}", log_slot="bc_kist")
        if settings.get("loan_enabled", True):
            loans = await db.loans.find({"tenant_id": tid, "status": "active"}).to_list(10000)
            for loan in loans:
                mid = str(loan.get("member_id") or "")
                if not mid: continue
                start_value = loan.get("start_date") or loan.get("created_at")
                if isinstance(start_value, datetime):
                    start_month = start_value.astimezone(IST).strftime("%Y-%m") if start_value.tzinfo else start_value.strftime("%Y-%m")
                else:
                    start_month = str(start_value or "")[:7]
                if not start_month or month_key <= start_month: continue
                months = max(1, int(loan.get("months", 1) or 1))
                start_y, start_m = map(int, start_month.split("-"))
                current_cycle = (now.year - start_y) * 12 + (now.month - start_m)
                if current_cycle > months: continue
                principal = float(loan.get("principal", 0) or 0)
                expected_interest = float(loan.get("expected_interest", loan.get("interest_accrued", 0)) or 0)
                emi = round((principal + expected_interest) / months, 2)
                if emi <= 0: continue
                from .accounting_engine import repayment_due_cycle_allocations, to_minor
                repayments = await db.transactions.find({"tenant_id": tid, "loan_id": str(loan["_id"]), "type": "loan_repayment"},
                    {"principal_repaid": 1, "principal_repaid_minor": 1, "loan_interest_collected": 1, "loan_interest_minor": 1,
                     "emi_months_covered": 1, "emi_month": 1, "payment_month": 1, "date": 1, "created_at": 1}).to_list(5000)
                paid_for_month = 0
                for tx in repayments:
                    paid_minor = int(tx.get("principal_repaid_minor") if tx.get("principal_repaid_minor") is not None else to_minor(tx.get("principal_repaid", 0) or 0))
                    paid_minor += int(tx.get("loan_interest_minor") if tx.get("loan_interest_minor") is not None else to_minor(tx.get("loan_interest_collected", 0) or 0))
                    tx_date = tx.get("date") or tx.get("created_at")
                    tx_key = tx_date.date().isoformat() if isinstance(tx_date, datetime) else str(tx_date or "")[:10]
                    paid_for_month += sum(a["amount_minor"] for a in repayment_due_cycle_allocations(tx, paid_minor, tx_key) if a["due_month"] == month_key)
                remaining = max(0, round(emi - paid_for_month / 100, 2))
                if remaining <= 0.009: continue
                member = await db.members.find_one({"_id": _oid(mid), "tenant_id": tid})
                if not member: continue
                name = " ".join(x for x in [member.get("first_name", ""), member.get("last_name", "")] if x).strip() or "सदस्य"
                body = (f"जय श्री सांवरिया सेठ जी की 🙏 नमस्ते {name} जी, आपके {tenant.get('name', 'BC Fund Group')} की "
                        f"{month_text} माह की Loan EMI ₹{remaining:,.2f} अभी जमा होना बाकी है। कृपया 10 तारीख से पहले EMI जमा कर दें, ताकि विलंब शुल्क (Penalty) से बचा जा सके। धन्यवाद! 🙏")
                eligible_count += 1
                await send_member_push(mid, tid, "Loan EMI रिमाइंडर", body, f"reminder:loan:{tid}:{mid}:{month_key}:{now.day}", log_slot="loan_emi")

    await db.push_scheduler_runs.update_one({"event_key": run_key}, {"$set": {
        "status": "completed" if eligible_count else "no_eligible_members",
        "eligible_count": eligible_count,
        "reason": "Reminder scan completed; see recipient rows for individual delivery results" if eligible_count else "Scheduler ran at the configured IST time, but no member had an eligible unpaid BC Kist or Loan EMI",
        "completed_at": datetime.now(timezone.utc), "updated_at": datetime.now(timezone.utc)
    }})
