"""Low-overhead API and MongoDB command profiling for production diagnostics."""
from __future__ import annotations

import contextvars
import logging
import os
import secrets
import time
from dataclasses import dataclass, field
from threading import Lock
from typing import Any

from pymongo import monitoring

logger = logging.getLogger("bharat_bachat.performance")


def _env_int(name: str, default: int) -> int:
    try:
        return max(1, int(os.getenv(name, str(default))))
    except (TypeError, ValueError):
        return default


PROFILING_ENABLED = os.getenv("API_PROFILING_ENABLED", "true").strip().lower() in {"1", "true", "yes", "on"}
WARN_MS = _env_int("API_PROFILE_WARN_MS", 200)
SLOW_MS = _env_int("API_PROFILE_SLOW_MS", 500)
CRITICAL_MS = _env_int("API_PROFILE_CRITICAL_MS", 1000)
SLOW_QUERY_MS = _env_int("DB_PROFILE_SLOW_QUERY_MS", 100)


@dataclass
class RequestProfile:
    request_id: str
    method: str
    path: str
    started_at: float = field(default_factory=time.perf_counter)
    db_ms: float = 0.0
    db_queries: int = 0


_current_profile: contextvars.ContextVar[RequestProfile | None] = contextvars.ContextVar(
    "bb_request_profile", default=None
)


def current_request_profile() -> RequestProfile | None:
    return _current_profile.get()


class MongoCommandProfiler(monitoring.CommandListener):
    """Logs command timings without logging query values or document contents."""

    def __init__(self) -> None:
        self._started: dict[tuple[str, int], tuple[float, str, str, str | None]] = {}
        self._lock = Lock()

    @staticmethod
    def _collection_name(command: Any) -> str:
        if not isinstance(command, dict):
            return "unknown"
        for key in ("find", "aggregate", "count", "distinct", "insert", "update", "delete",
                    "findAndModify", "createIndexes", "drop", "bulkWrite"):
            value = command.get(key)
            if isinstance(value, str):
                return value[:80]
        return "command"

    def started(self, event: Any) -> None:
        profile = current_request_profile()
        request_id = profile.request_id if profile else "unattributed"
        key = (event.connection_id.__str__(), event.request_id)
        with self._lock:
            self._started[key] = (
                time.perf_counter(), event.command_name, event.database_name,
                self._collection_name(event.command),
            )

    def succeeded(self, event: Any) -> None:
        key = (event.connection_id.__str__(), event.request_id)
        with self._lock:
            item = self._started.pop(key, None)
        if item is None:
            return
        started, command_name, database_name, collection = item
        elapsed_ms = (time.perf_counter() - started) * 1000
        profile = current_request_profile()
        request_id = profile.request_id if profile else "unattributed"
        if profile is not None:
            profile.db_ms += elapsed_ms
            profile.db_queries += 1
        if elapsed_ms >= SLOW_QUERY_MS:
            logger.warning(
                "DB_PROFILE request_id=%s operation=%s database=%s collection=%s duration_ms=%.1f",
                request_id, command_name, database_name, collection, elapsed_ms,
            )

    def failed(self, event: Any) -> None:
        key = (event.connection_id.__str__(), event.request_id)
        with self._lock:
            item = self._started.pop(key, None)
        if item is None:
            return
        started, command_name, database_name, collection = item
        elapsed_ms = (time.perf_counter() - started) * 1000
        profile = current_request_profile()
        request_id = profile.request_id if profile else "unattributed"
        if profile is not None:
            profile.db_ms += elapsed_ms
            profile.db_queries += 1
        logger.warning(
            "DB_PROFILE_FAILED request_id=%s operation=%s database=%s collection=%s duration_ms=%.1f",
            request_id, command_name, database_name, collection, elapsed_ms,
        )


class ApiPerformanceMiddleware:
    """Pure ASGI middleware; measures through the final response body send."""

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if not PROFILING_ENABLED or scope.get("type") != "http" or not scope.get("path", "").startswith("/api/"):
            await self.app(scope, receive, send)
            return

        request_id = secrets.token_hex(8)
        profile = RequestProfile(request_id, scope.get("method", "GET"), scope.get("path", ""))
        token = _current_profile.set(profile)
        status_code = 500
        response_started = False

        async def profiled_send(message):
            nonlocal status_code, response_started
            if message["type"] == "http.response.start":
                response_started = True
                status_code = message["status"]
                headers = list(message.get("headers", []))
                headers.extend([
                    (b"x-request-id", request_id.encode("ascii")),
                ])
                message = {**message, "headers": headers}
            await send(message)
            if message["type"] == "http.response.body" and not message.get("more_body", False):
                elapsed_ms = (time.perf_counter() - profile.started_at) * 1000
                level = logging.ERROR if elapsed_ms >= CRITICAL_MS else (
                    logging.WARNING if elapsed_ms >= WARN_MS else logging.INFO
                )
                severity = ("critical" if elapsed_ms >= CRITICAL_MS else
                            "slow" if elapsed_ms >= SLOW_MS else
                            "warning" if elapsed_ms >= WARN_MS else "normal")
                logger.log(
                    level,
                    "API_PROFILE severity=%s request_id=%s method=%s path=%s status=%s total_ms=%.1f db_ms_best_effort=%.1f db_queries_best_effort=%s",
                    severity, request_id, profile.method, profile.path, status_code, elapsed_ms,
                    profile.db_ms, profile.db_queries,
                )

        try:
            await self.app(scope, receive, profiled_send)
        except Exception:
            logger.exception("API_PROFILE_EXCEPTION request_id=%s method=%s path=%s", request_id, profile.method, profile.path)
            raise
        finally:
            _current_profile.reset(token)
