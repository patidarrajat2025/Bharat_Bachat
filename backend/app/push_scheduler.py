"""Exact-time monthly push reminder scheduler (Asia/Kolkata).

Only two one-shot asyncio jobs are active: one for each configured reminder.
After a job fires it schedules its next valid monthly occurrence. Settings saves
replace the pending jobs immediately; startup reconstructs them from MongoDB.
"""
import asyncio
import calendar
import logging
from datetime import datetime
from zoneinfo import ZoneInfo

from .db import get_db

logger = logging.getLogger(__name__)
IST = ZoneInfo("Asia/Kolkata")
SLOTS = {
    "day3_enabled": ("day3", "day3_time"),
    "day8_enabled": ("day8", "day8_time"),
}
_jobs: dict[str, asyncio.Task] = {}


def _next_run(day: int, hhmm: str, now: datetime) -> datetime:
    hour, minute = map(int, hhmm.split(":"))
    year, month = now.year, now.month
    while True:
        last_day = calendar.monthrange(year, month)[1]
        if day <= last_day:
            candidate = datetime(year, month, day, hour, minute, tzinfo=IST)
            if candidate > now:
                return candidate
        if month == 12:
            year, month = year + 1, 1
        else:
            month += 1


async def _get_settings():
    return await get_db().push_settings.find_one({"_id": "global"}) or {}


async def _run_slot(slot: str, day: int, hhmm: str, scheduled_for: datetime):
    """Wait for one exact occurrence, verify current settings, then execute."""
    try:
        delay = max(0.0, (scheduled_for - datetime.now(IST)).total_seconds())
        await asyncio.sleep(delay)
        settings = await _get_settings()
        configured_day, configured_time = SLOTS[slot]
        if not settings.get("enabled", True) or not settings.get(slot, True):
            return
        if int(settings.get(configured_day, day) or day) != day:
            return
        if str(settings.get(configured_time, hhmm) or hhmm) != hhmm:
            return

        from .push_notifications import send_monthly_reminders
        await send_monthly_reminders(scheduled_for, slot=slot)
    except asyncio.CancelledError:
        raise
    except Exception:
        logger.exception("Scheduled push reminder failed for slot=%s", slot)
    finally:
        # Only the currently registered task may replace itself.
        current = asyncio.current_task()
        if _jobs.get(slot) is current:
            _schedule_next_slot(slot, day, hhmm, datetime.now(IST))


def _schedule_next_slot(slot: str, day: int, hhmm: str, now: datetime):
    run_at = _next_run(day, hhmm, now)
    _jobs[slot] = asyncio.create_task(_run_slot(slot, day, hhmm, run_at), name=f"push-{slot}-{run_at.isoformat()}")
    logger.info("Push reminder job scheduled: slot=%s run_at=%s", slot, run_at.isoformat())


async def reschedule_push_reminders():
    """Replace both pending one-shot jobs using the latest Super Admin settings."""
    for task in list(_jobs.values()):
        task.cancel()
    _jobs.clear()
    settings = await _get_settings()
    if not settings.get("enabled", True):
        logger.info("Push reminder scheduler disabled in settings")
        return
    now = datetime.now(IST)
    for slot, (day_key, time_key) in SLOTS.items():
        if not settings.get(slot, True):
            continue
        day = int(settings.get(day_key, 3 if slot == "day3_enabled" else 8) or (3 if slot == "day3_enabled" else 8))
        hhmm = str(settings.get(time_key, "09:00") or "09:00")
        _schedule_next_slot(slot, day, hhmm, now)


async def shutdown_push_scheduler():
    for task in list(_jobs.values()):
        task.cancel()
    if _jobs:
        await asyncio.gather(*_jobs.values(), return_exceptions=True)
    _jobs.clear()
