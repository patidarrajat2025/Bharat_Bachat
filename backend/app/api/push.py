from datetime import datetime, timezone
import os
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from ..db import get_db
from ..deps import current_user, require_roles
from ..push_notifications import public_key, is_configured

router = APIRouter(prefix="/push", tags=["push-notifications"])

class SubscriptionBody(BaseModel):
    subscription: dict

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
    return {"ok": True, **body.model_dump()}


@router.get("/logs")
async def get_push_logs(limit: int = 50, user=Depends(require_roles("super_admin"))):
    """Recent scheduler and recipient delivery outcomes for Super Admin."""
    limit = max(1, min(int(limit), 200))
    cursor = get_db().push_delivery_logs.find({}, {"_id": 0, "event_key": 1, "member_id": 1, "tenant_id": 1,
        "title": 1, "status": 1, "reason": 1, "sent_count": 1, "failed_count": 1,
        "eligible_count": 1, "scheduled_date": 1, "scheduled_time": 1, "notification_kind": 1,
        "created_at": 1, "completed_at": 1, "last_error": 1}).sort("created_at", -1).limit(limit)
    rows = await cursor.to_list(limit)
    for row in rows:
        for key in ("created_at", "completed_at"):
            if isinstance(row.get(key), datetime):
                row[key] = row[key].isoformat()
    return {"items": rows}
