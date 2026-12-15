"""Central timezone helpers for Bharat Bachat.

MongoDB BSON Date values remain UTC instants. API JSON datetime values are
serialized with an explicit +05:30 offset so clients can see the India time
without changing the underlying instant.
"""
from datetime import date, datetime, timezone
from zoneinfo import ZoneInfo
import re
from typing import Any
from fastapi.responses import JSONResponse

IST = ZoneInfo("Asia/Kolkata")
UTC = timezone.utc
_ISO_DATETIME = re.compile(r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?$")


def now_ist() -> datetime:
    return datetime.now(IST)


def now_utc() -> datetime:
    return datetime.now(UTC)


def today_ist() -> date:
    return now_ist().date()


def to_ist_datetime(value: datetime) -> datetime:
    """Interpret MongoDB's naive datetimes as UTC, then convert to IST."""
    if value.tzinfo is None:
        value = value.replace(tzinfo=UTC)
    return value.astimezone(IST)


def _convert_datetime_strings(value: Any) -> Any:
    if isinstance(value, dict):
        return {key: _convert_datetime_strings(item) for key, item in value.items()}
    if isinstance(value, list):
        return [_convert_datetime_strings(item) for item in value]
    if isinstance(value, tuple):
        return [_convert_datetime_strings(item) for item in value]
    if isinstance(value, str) and _ISO_DATETIME.fullmatch(value):
        try:
            parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
            if parsed.tzinfo is None:
                parsed = parsed.replace(tzinfo=UTC)
            return parsed.astimezone(IST).isoformat()
        except (ValueError, OverflowError):
            return value
    return value


class ISTJSONResponse(JSONResponse):
    """JSON response that emits all ISO datetime strings with explicit IST offset."""
    def render(self, content: Any) -> bytes:
        return super().render(_convert_datetime_strings(content))
