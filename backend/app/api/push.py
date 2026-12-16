from datetime import datetime, timezone
from uuid import uuid4
from zoneinfo import ZoneInfo
import os
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from ..db import get_db
from ..deps import current_user, require_roles
from ..push_notifications import public_key, is_configured, send_member_push

router = APIRouter(prefix="/push", tags=["push-notifications"])

class SubscriptionBody(BaseModel):
    subscription: dict


class BCKistTestBody(BaseModel):
    member_id: str = Field(min_length=1)
    tenant_id: str = Field(min_length=1)

class PushSettingsBody(BaseModel):
    enabled: bool = True
    bc_enabled: bool = True
    loan_enabled: bool = True
    day3_enabled: bool = True
    day8_enabled: bool = True
    bc_payment_confirmation: bool = True
    loan_payment_confirmation: bool = True
    day3: int = Field(default=3, ge=1, le=31)
    day8: int = Field(default=8, ge=1, le=31)
    day3_time: str = Field(default="09:00", pattern=r"^(?:[01]\d|2[0-3]):[0-5]\d$")
    day8_time: str = Field(default="09:00", pattern=r"^(?:[01]\d|2[0-3]):[0-5]\d$")

@router.get("/public-key")
async def get_public_key():
    return {"public_key": public_key(), "configured": is_configured()}

@router.post("/subscribe")
async def subscribe(body: SubscriptionBody, user=Depends(current_user)):
    if not is_configured():
        raise HTTPException(503, "Push notifications are not configured yet")
    if not isinstance(body.subscription.get("endpoint"), str) or not body.subscription.get("keys"):
        raise HTTPException(400, "Invalid browser push subscription")
    db = get_db(); now = datetime.now(timezone.utc)
    await db.push_subscriptions.update_one({"endpoint": body.subscription["endpoint"]}, {"$set": {
        "endpoint": body.subscription["endpoint"], "subscription": body.subscription,
        "member_id": str(user.get("member_id") or user["_id"]),
        "user_id": str(user["_id"]), "tenant_id": str(user.get("tenant_id") or ""),
        "active": True, "updated_at": now
    }, "$setOnInsert": {"created_at": now}}, upsert=True)
    return {"ok": True}

@router.delete("/subscribe")
async def unsubscribe(body: SubscriptionBody, user=Depends(current_user)):
    await get_db().push_subscriptions.update_one({"endpoint": body.subscription.get("endpoint"), "user_id": str(user["_id"])}, {"$set": {"active": False, "updated_at": datetime.now(timezone.utc)}})
    return {"ok": True}

@router.get("/settings")
async def get_settings(user=Depends(require_roles("super_admin"))):
    row = await get_db().push_settings.find_one({"_id": "global"}) or {}
    defaults = {"enabled": True, "bc_enabled": True, "loan_enabled": True, "day3_enabled": True, "day8_enabled": True, "bc_payment_confirmation": True, "loan_payment_confirmation": True, "day3": 3, "day8": 8, "day3_time": "09:00", "day8_time": "09:00"}
    return {**defaults, **{k: row[k] for k in defaults if k in row}, "configured": is_configured()}

@router.put("/settings")
async def update_settings(body: PushSettingsBody, user=Depends(require_roles("super_admin"))):
    if body.day3 == body.day8:
        raise HTTPException(400, "First and second reminder dates must be different")
    values = body.model_dump(); values.update({"updated_at": datetime.now(timezone.utc), "updated_by": str(user["_id"])})
    await get_db().push_settings.update_one({"_id": "global"}, {"$set": values}, upsert=True)
    # Replace the pending one-shot jobs immediately after a Super Admin save.
    try:
        from ..push_scheduler import reschedule_push_reminders
        await reschedule_push_reminders()
    except Exception:
        import logging
        logging.getLogger(__name__).exception("Push settings saved, but scheduler rescheduling failed")
        raise HTTPException(503, "Settings saved, but scheduler could not be updated. Please retry or restart the backend.")
    return {"ok": True, **body.model_dump()}


@router.get("/logs")
async def get_push_logs(limit: int = 50, user=Depends(require_roles("super_admin"))):
    """Latest delivery outcome per member and notification family for Super Admin."""
    limit = max(1, min(int(limit), 200))
    cursor = get_db().push_delivery_logs.find({}, {"_id": 0, "event_key": 1, "member_id": 1, "tenant_id": 1,
        "status": 1, "reason": 1, "sent_count": 1, "failed_count": 1,
        "notification_kind": 1,
        "created_at": 1, "updated_at": 1, "completed_at": 1, "last_error": 1, "test": 1, "actual_remaining": 1, "simulated_amount": 1}).sort("updated_at", -1).limit(limit)
    rows = await cursor.to_list(limit)
    for row in rows:
        for key in ("created_at", "updated_at", "completed_at"):
            if isinstance(row.get(key), datetime):
                row[key] = row[key].isoformat()
    return {"items": rows}


@router.post("/test-bc-kist")
async def test_bc_kist_push(body: BCKistTestBody, user=Depends(require_roles("super_admin"))):
    """Send a clearly-labelled BC Kist reminder test to a selected member login device.

    This endpoint never writes or changes financial records. The recipient must
    already have an active subscription created while logged in as that member.
    """
    from bson import ObjectId
    db = get_db()
    try:
        member_oid = ObjectId(body.member_id)
        tenant_oid = ObjectId(body.tenant_id)
    except Exception:
        raise HTTPException(400, "Invalid member_id or tenant_id")

    tenant = await db.tenants.find_one({"_id": tenant_oid})
    member = await db.members.find_one({"_id": member_oid, "tenant_id": body.tenant_id, "active": {"$ne": False}})
    if not tenant or not member:
        raise HTTPException(404, "Active member or tenant not found")

    # Critical: the subscription must belong to the member login, not the
    # Super Admin login on the same physical phone.
    subscription = await db.push_subscriptions.find_one({
        "member_id": body.member_id, "tenant_id": body.tenant_id, "active": True
    }, {"_id": 1, "user_id": 1})
    if not subscription:
        raise HTTPException(409, "No active push subscription for this member login. Login as the member on the target mobile and enable notifications first.")

    now = datetime.now(ZoneInfo("Asia/Kolkata"))
    month_key = now.strftime("%Y-%m")
    month_text = now.strftime("%B")
    shares = await db.shares.count_documents({"tenant_id": body.tenant_id, "member_id": body.member_id, "status": "active"})
    expected = float(tenant.get("kist_per_share", 500) or 500) * shares
    start = datetime(now.year, now.month, 1, tzinfo=timezone.utc)
    end = datetime(now.year + (1 if now.month == 12 else 0), 1 if now.month == 12 else now.month + 1, 1, tzinfo=timezone.utc)
    txs = await db.transactions.find({"tenant_id": body.tenant_id, "member_id": body.member_id, "$and": [
        {"$or": [{"type": "contribution"}, {"type": "reversal", "original_type": "contribution"}]},
        {"$or": [{"payment_category": "monthly_kist"}, {"payment_category": None}, {"payment_category": {"$exists": False}}]},
        {"$or": [{"period": month_key}, {"$and": [{"period": None}, {"date": {"$gte": start, "$lt": end}}]}]}
    ]}, {"amount": 1, "amount_minor": 1}).to_list(1000)
    paid_minor = sum(int(x.get("amount_minor")) if x.get("amount_minor") is not None else round(float(x.get("amount", 0) or 0) * 100) for x in txs)
    actual_remaining = max(0, round((round(expected * 100) - paid_minor) / 100, 2))
    # If no real balance remains, use a clearly identified simulated amount
    # solely for the preview message; never represent it as an actual debt.
    simulated = actual_remaining <= 0.009
    display_amount = actual_remaining if not simulated else expected
    name = " ".join(x for x in [member.get("first_name", ""), member.get("last_name", "")] if x).strip() or "सदस्य"
    group_name = tenant.get("name", "BC Fund Group")
    body_text = (f"जय श्री सांवरिया सेठ जी की 🙏 नमस्ते {name} जी, आपके {group_name} की "
                  f"{month_text} माह की नियमित BC किस्त ₹{display_amount:,.2f} अभी जमा होना बाकी है। कृपया 10 तारीख से पहले किस्त जमा कर दें, ताकि विलंब शुल्क (Penalty) से बचा जा सके। धन्यवाद! 🙏")
    if simulated:
        body_text = "[TEST ONLY — यह वास्तविक बकाया नहीं है] " + body_text
    event_key = f"test:bc:{body.member_id}:{uuid4().hex}"
    result = await send_member_push(body.member_id, body.tenant_id, "[TEST] BC नियमित किस्त रिमाइंडर", body_text, event_key, notification_kind="reminder", log_slot="bc_kist")
    await db.push_delivery_logs.update_one({"member_id": body.member_id, "tenant_id": body.tenant_id, "notification_slot": "bc_kist"}, {"$set": {
        "test": True, "actual_remaining": actual_remaining, "simulated_amount": simulated,
        "recipient_user_id": subscription.get("user_id"), "triggered_by": str(user["_id"])
    }})
    return {"ok": result == "sent", "status": result, "test": True, "member_id": body.member_id,
            "actual_remaining": actual_remaining, "simulated_amount": simulated,
            "message": "Test push attempted. Check the member login device and Push Logs."}
