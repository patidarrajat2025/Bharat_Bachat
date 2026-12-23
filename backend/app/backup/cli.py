"""Render Cron entry point for scheduled encrypted Google Drive backups."""
import argparse
import asyncio
import json
import logging

from app.backup.service import execute_backup
from app.core.config import settings
from app.db import close_db, connect_db

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s %(message)s")


async def _run(label: str) -> None:
    if not settings.backup_enabled:
        raise RuntimeError("BACKUP_ENABLED is false; scheduled backup was not run")
    if not settings.mongodb_uri:
        raise RuntimeError("MONGODB_URI is required for scheduled backup")
    await connect_db(initialize_indexes=False)
    try:
        for attempt in range(13):
            try:
                _, result = await execute_backup("automatic", {"_id": "render-cron", "role": "system", "phone": None}, label=label)
                print(json.dumps({k: str(v) if k == "created_at" else v for k, v in result.items()}, default=str))
                break
            except RuntimeError as exc:
                if "already running" not in str(exc).lower() or attempt == 12:
                    raise
                logging.warning("Another backup is running; retrying scheduled backup in 5 minutes (%s/12)", attempt + 1)
                await asyncio.sleep(300)
    finally:
        await close_db()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--label", choices=["daily", "cycle-close", "monthly-verified"], default="daily")
    args = parser.parse_args()
    asyncio.run(_run(args.label))


if __name__ == "__main__":
    main()
