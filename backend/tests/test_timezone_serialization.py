from datetime import date, datetime

from app.core.timezone import IST, _convert_datetime_strings, today_ist


def test_utc_datetime_strings_are_returned_with_ist_offset():
    payload = {
        "created_at": "2026-12-15T14:17:49.832Z",
        "updated_at": "2026-12-15T14:27:20.491",
        "business_date": "2026-12-15",
    }
    result = _convert_datetime_strings(payload)
    assert result["created_at"] == "2026-12-15T19:47:49.832000+05:30"
    assert result["updated_at"] == "2026-12-15T19:57:20.491000+05:30"
    assert result["business_date"] == "2026-12-15"


def test_ist_timezone_is_fixed_at_plus_five_thirty():
    assert datetime(2026, 12, 15, tzinfo=IST).utcoffset().total_seconds() == 19800


def test_today_ist_returns_a_date():
    assert isinstance(today_ist(), date)
