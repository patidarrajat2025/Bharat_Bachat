import asyncio
from datetime import datetime, timezone
from unittest.mock import patch

from app.api import auth


class FakeLoginActivities:
    def __init__(self):
        self.query = None
        self.update = None
        self.upsert = None

    async def update_one(self, query, update, upsert=False):
        self.query, self.update, self.upsert = query, update, upsert


class FakeDB:
    def __init__(self, collection):
        self.login_activities = collection


def test_login_activity_upserts_one_latest_record_per_user():
    collection = FakeLoginActivities()
    user = {"_id": "user-123", "name": "Test User", "role": "member"}

    with patch.object(auth, "get_db", return_value=FakeDB(collection)):
        asyncio.run(auth._record_login_activity(user))

    assert collection.query == {"userId": "user-123"}
    assert collection.upsert is True
    values = collection.update["$set"]
    assert values["userId"] == "user-123"
    assert values["name"] == "Test User"
    assert values["role"] == "member"
    assert isinstance(values["lastLoginAt"], datetime)
    assert values["lastLoginAt"].tzinfo == timezone.utc
    assert values["updatedAt"] == values["lastLoginAt"]
    assert collection.update["$setOnInsert"]["createdAt"] == values["lastLoginAt"]


def test_login_activity_failure_is_non_blocking():
    class BrokenDB:
        @property
        def login_activities(self):
            raise RuntimeError("database unavailable")

    with patch.object(auth, "get_db", return_value=BrokenDB()):
        # The helper deliberately swallows audit failures.
        asyncio.run(auth._record_login_activity({"_id": "user-123", "role": "member"}))
