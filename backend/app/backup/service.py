from __future__ import annotations

import asyncio
import csv
import gzip
import hashlib
import json
import logging
import os
import tempfile
import uuid
import zipfile
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

from bson import BSON, json_util
from bson.json_util import CANONICAL_JSON_OPTIONS
from pymongo import ReturnDocument
from pymongo.read_concern import ReadConcern
from pymongo.errors import DuplicateKeyError

from ..core.config import settings
from ..db import get_db

logger = logging.getLogger(__name__)


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _safe_name(name: str) -> str:
    return "".join(c if c.isalnum() or c in "-_" else "_" for c in name)[:100] or "collection"


async def _acquire_lock() -> str:
    db = get_db()
    token = str(uuid.uuid4())
    now = _utcnow()
    try:
        result = await db.backup_locks.find_one_and_update(
            {"_id": "full_database_backup", "$or": [{"expires_at": {"$lte": now}}, {"expires_at": {"$exists": False}}]},
            {"$set": {"token": token, "started_at": now, "expires_at": now + timedelta(hours=12)}},
            upsert=True,
            return_document=ReturnDocument.AFTER,
        )
    except DuplicateKeyError as exc:
        raise RuntimeError("Another database backup is already running. Please try again later.") from exc
    if not result or result.get("token") != token:
        raise RuntimeError("Another database backup is already running. Please try again later.")
    return token


async def _release_lock(token: str) -> None:
    await get_db().backup_locks.delete_one({"_id": "full_database_backup", "token": token})


def _write_csv_row(writer: csv.writer, document: dict[str, Any]) -> None:
    writer.writerow([str(document.get("_id", "")), json_util.dumps(document, json_options=CANONICAL_JSON_OPTIONS)])


async def build_backup_package(backup_id: str, backup_type: str, actor: dict[str, Any] | None = None, label: str = "manual") -> tuple[Path, dict[str, Any]]:
    """Create a portable full-database package: BSON, Extended JSONL, CSV and metadata.

    BSON is stored collection-by-collection (not mongodump's opaque archive format),
    so restore_backup.py can restore it without MongoDB Database Tools installed.
    """
    db = get_db()
    lock_token = await _acquire_lock()
    created_at = _utcnow()
    run_doc = {
        "_id": backup_id,
        "backup_type": backup_type,
        "backup_label": label,
        "destination": "google_drive" if backup_type == "automatic" else "local_download",
        "status": "running",
        "created_at": created_at,
        "created_by": str((actor or {}).get("_id", "system")),
        "created_by_role": (actor or {}).get("role", "system"),
        "created_by_phone": (actor or {}).get("phone"),
    }
    temp_root: Path | None = None
    try:
        await db.backup_runs.insert_one(run_doc)
        temp_root = Path(tempfile.mkdtemp(prefix="bharat-bachat-backup-"))
        package_path = temp_root / f"BharatBachat_Full_Backup_{created_at.strftime('%Y%m%d_%H%M%S_UTC')}.zip"
        # Capture all non-system collections and views, including collections
        # added after this feature is deployed. No hard-coded collection allowlist.
        # Motor's Database.list_collections() is awaitable and resolves to a
        # CommandCursor. Await it before consuming the cursor; chaining
        # .to_list() directly onto the coroutine raises AttributeError.
        collection_cursor = await db.list_collections()
        collection_infos = await collection_cursor.to_list(length=None)
        collection_infos = [x for x in collection_infos if not x.get("name", "").startswith("system.")]
        entries: list[dict[str, Any]] = []
        file_checksums: dict[str, str] = {}

        with zipfile.ZipFile(package_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6, allowZip64=True) as archive:
            archive.writestr("README_RESTORE.md", _restore_readme())
            for index, info in enumerate(collection_infos, start=1):
                name = info["name"]
                safe = f"{index:04d}_{_safe_name(name)}"
                options = info.get("options", {}) or {}
                entry: dict[str, Any] = {
                    "name": name,
                    "type": info.get("type", "collection"),
                    "options": json_util.loads(json_util.dumps(options)),
                    "indexes": [],
                    "document_count": 0,
                    "bson_member": None,
                    "extended_json_member": None,
                    "csv_member": None,
                }
                if entry["type"] == "view":
                    entry["document_count"] = await db[name].count_documents({})
                else:
                    for idx_name, idx in (await db[name].index_information()).items():
                        entry["indexes"].append({"name": idx_name, **json_util.loads(json_util.dumps(idx))})

                    bson_path = temp_root / f"{safe}.bson.gz"
                    jsonl_path = temp_root / f"{safe}.jsonl.gz"
                    csv_path = temp_root / f"{safe}.csv.gz"
                    with gzip.open(bson_path, "wb", compresslevel=6) as bson_out, \
                         gzip.open(jsonl_path, "wt", encoding="utf-8", compresslevel=6) as json_out, \
                         gzip.open(csv_path, "wt", encoding="utf-8", newline="", compresslevel=6) as csv_out:
                        writer = csv.writer(csv_out)
                        writer.writerow(["_id", "document_json"])
                        collection = db[name].with_options(read_concern=ReadConcern("majority"))
                        cursor = collection.find({}, no_cursor_timeout=True).batch_size(500)
                        try:
                            async for document in cursor:
                                bson_out.write(BSON.encode(document, codec_options=db[name].codec_options))
                                json_out.write(json_util.dumps(document, json_options=CANONICAL_JSON_OPTIONS) + "\n")
                                _write_csv_row(writer, document)
                                entry["document_count"] += 1
                        finally:
                            await cursor.close()
                    entry["bson_member"] = f"bson/{safe}.bson.gz"
                    entry["extended_json_member"] = f"extended_json/{safe}.jsonl.gz"
                    entry["csv_member"] = f"csv/{safe}.csv.gz"
                    for path, member in (
                        (bson_path, entry["bson_member"]),
                        (jsonl_path, entry["extended_json_member"]),
                        (csv_path, entry["csv_member"]),
                    ):
                        archive.write(path, member)
                        file_checksums[member] = _sha256(path)
                        path.unlink(missing_ok=True)
                entries.append(entry)

            manifest = {
                "application": "Bharat Bachat",
                "format_version": 1,
                "backup_id": backup_id,
                "backup_type": backup_type,
                "backup_label": label,
                "database_name": settings.mongodb_db,
                "created_at": created_at.isoformat(),
                "timezone": "UTC",
                "collection_count": len(entries),
                "collections": entries,
                "document_counts": {x["name"]: x["document_count"] for x in entries},
                "total_documents": sum(x["document_count"] for x in entries),
                "checksums_sha256": file_checksums,
                "notes": [
                    "All non-system collections and views visible to the configured MongoDB user are included.",
                    "BSON files are concatenated BSON documents compressed per collection; use restore_backup.py to restore them.",
                    "CSV files contain _id and canonical Extended JSON document columns to preserve nested BSON values.",
                    "The export uses majority-committed reads but is not a single point-in-time snapshot while writes continue.",
                ],
            }
            archive.writestr("manifest.json", json_util.dumps(manifest, json_options=CANONICAL_JSON_OPTIONS, indent=2))
            archive.writestr("SHA256SUMS.json", json.dumps(file_checksums, indent=2, sort_keys=True))

        package_size = package_path.stat().st_size
        checksum = _sha256(package_path)
        result = {
            "backup_id": backup_id,
            "file_name": package_path.name,
            "file_size_bytes": package_size,
            "sha256": checksum,
            "collection_count": len(entries),
            "total_documents": sum(x["document_count"] for x in entries),
            "document_counts": {x["name"]: x["document_count"] for x in entries},
            "created_at": created_at,
        }
        await db.backup_runs.update_one({"_id": backup_id}, {"$set": {**result, "status": "package_ready", "completed_at": _utcnow()}})
        return package_path, result
    except Exception as exc:
        await db.backup_runs.update_one({"_id": backup_id}, {"$set": {"status": "failed", "error": str(exc)[:1000], "completed_at": _utcnow()}})
        import shutil
        if temp_root is not None:
            shutil.rmtree(temp_root, ignore_errors=True)
        raise
    finally:
        await _release_lock(lock_token)


def _restore_readme() -> str:
    return """# Bharat Bachat full database backup\n\nThis package contains every non-system collection and view visible to the backup MongoDB user.\n\n- `bson/`: collection-by-collection BSON records (compressed).\n- `extended_json/`: canonical MongoDB Extended JSON Lines exports.\n- `csv/`: CSV files with `_id` and `document_json` columns.\n- `manifest.json`: collection options, indexes, counts and checksums.\n\nRestore to MongoDB with `python scripts/restore_backup.py --archive <file> --database <target_db>`.\nThe target database must be empty unless the explicit `--replace` flag is provided. Set `MONGODB_URI` to the target connection string.\n\nFor PostgreSQL migration, use `extended_json/` and `csv/` with a separately versioned schema/relationship mapping. MongoDB BSON is not directly restorable into PostgreSQL.\n\nSecurity: this local ZIP contains sensitive financial and personal data. Keep it in a protected location. Google Drive uploads are encrypted before upload.\n"""


def encrypt_package(source: Path) -> Path:
    key_text = settings.backup_encryption_key
    if not key_text:
        raise RuntimeError("BACKUP_ENCRYPTION_KEY is not configured")
    try:
        import base64
        from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
        key = base64.urlsafe_b64decode(key_text.encode("ascii"))
        if len(key) != 32:
            raise ValueError("key must decode to exactly 32 bytes")
    except Exception as exc:
        raise RuntimeError("BACKUP_ENCRYPTION_KEY must be a URL-safe base64 encoded 32-byte key") from exc
    nonce = os.urandom(12)
    encryptor = Cipher(algorithms.AES(key), modes.GCM(nonce)).encryptor()
    encryptor.authenticate_additional_data(b"BharatBachatBackupV1")
    encrypted = source.with_suffix(source.suffix + ".enc")
    with source.open("rb") as src, encrypted.open("wb") as dst:
        dst.write(b"BBENC1" + nonce)
        for chunk in iter(lambda: src.read(1024 * 1024), b""):
            dst.write(encryptor.update(chunk))
        dst.write(encryptor.finalize())
        dst.write(encryptor.tag)
    return encrypted


def decrypt_package(source: Path, destination: Path, key_text: str) -> Path:
    import base64
    from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
    key = base64.urlsafe_b64decode(key_text.encode("ascii"))
    if len(key) != 32:
        raise ValueError("Encryption key must decode to exactly 32 bytes")
    size = source.stat().st_size
    if size < 34:
        raise ValueError("Unsupported or invalid encrypted backup file")
    with source.open("rb") as src:
        header = src.read(18)
        if not header.startswith(b"BBENC1"):
            raise ValueError("Unsupported or invalid encrypted backup file")
        nonce = header[6:18]
        src.seek(-16, os.SEEK_END)
        tag = src.read(16)
        src.seek(18)
        remaining = size - 18 - 16
        decryptor = Cipher(algorithms.AES(key), modes.GCM(nonce, tag)).decryptor()
        decryptor.authenticate_additional_data(b"BharatBachatBackupV1")
        with destination.open("wb") as dst:
            while remaining:
                chunk = src.read(min(1024 * 1024, remaining))
                if not chunk:
                    raise ValueError("Encrypted backup ended unexpectedly")
                remaining -= len(chunk)
                dst.write(decryptor.update(chunk))
            dst.write(decryptor.finalize())
    return destination


def _md5(path: Path) -> str:
    digest = hashlib.md5()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _google_drive_service():
    missing = [name for name, value in (
        ("GOOGLE_DRIVE_CLIENT_ID", settings.google_drive_client_id),
        ("GOOGLE_DRIVE_CLIENT_SECRET", settings.google_drive_client_secret),
        ("GOOGLE_DRIVE_REFRESH_TOKEN", settings.google_drive_refresh_token),
    ) if not value]
    if missing:
        raise RuntimeError("Google Drive backup is not configured. Missing: " + ", ".join(missing))
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build
    credentials = Credentials(
        token=None,
        refresh_token=settings.google_drive_refresh_token,
        token_uri="https://oauth2.googleapis.com/token",
        client_id=settings.google_drive_client_id,
        client_secret=settings.google_drive_client_secret,
        scopes=["https://www.googleapis.com/auth/drive.file"],
    )
    return build("drive", "v3", credentials=credentials, cache_discovery=False)


def upload_to_google_drive(encrypted_path: Path, backup_id: str, result: dict[str, Any], folder_id: str, backup_class: str) -> dict[str, Any]:
    from googleapiclient.http import MediaFileUpload
    service = _google_drive_service()
    metadata = {
        "name": encrypted_path.name,
        "parents": [folder_id],
        "description": f"Bharat Bachat encrypted full backup; backup_id={backup_id}; sha256={result['sha256']}",
        "appProperties": {"bharatBachatBackup": "true", "backupId": backup_id, "sha256": result["sha256"], "backupClass": backup_class},
    }
    media = MediaFileUpload(str(encrypted_path), mimetype="application/octet-stream", resumable=True, chunksize=8 * 1024 * 1024)
    uploaded = service.files().create(body=metadata, media_body=media, fields="id,name,size,md5Checksum,createdTime,webViewLink").execute()
    local_md5 = _md5(encrypted_path)
    if int(uploaded.get("size", -1)) != encrypted_path.stat().st_size or uploaded.get("md5Checksum") != local_md5:
        raise RuntimeError("Google Drive upload verification failed: uploaded file size/checksum mismatch")
    return {"file_id": uploaded["id"], "file_name": uploaded.get("name"), "file_size_bytes": int(uploaded.get("size", encrypted_path.stat().st_size)), "web_view_link": uploaded.get("webViewLink"), "drive_md5": uploaded.get("md5Checksum")}


def _check_drive_folder(folder_id: str) -> bool:
    service = _google_drive_service()
    folder = service.files().get(fileId=folder_id, fields="id,mimeType").execute()
    return folder.get("mimeType") == "application/vnd.google-apps.folder"


def _create_drive_folder() -> str:
    service = _google_drive_service()
    folder = service.files().create(
        body={"name": "BharatBachat_Backups", "mimeType": "application/vnd.google-apps.folder"},
        fields="id,name",
    ).execute()
    return folder["id"]


async def ensure_drive_folder() -> str:
    db = get_db()
    await db.backup_settings.update_one(
        {"_id": "google_drive"},
        {"$setOnInsert": {"folder_id": None, "created_at": _utcnow()}},
        upsert=True,
    )
    configured = settings.google_drive_backup_folder_id
    stored = await db.backup_settings.find_one({"_id": "google_drive"})
    if configured:
        return configured
    folder_id = (stored or {}).get("folder_id")
    if folder_id:
        try:
            if await asyncio.to_thread(_check_drive_folder, folder_id):
                return folder_id
        except Exception:
            logger.warning("Previously configured Google Drive folder is no longer accessible; creating a new private folder")
    folder_id = await asyncio.to_thread(_create_drive_folder)
    await db.backup_settings.update_one(
        {"_id": "google_drive"}, {"$set": {"folder_id": folder_id, "updated_at": _utcnow()}}
    )
    return folder_id


def _backup_class(label: str, created_at: datetime) -> str:
    from zoneinfo import ZoneInfo
    local_created = created_at.astimezone(ZoneInfo("Asia/Kolkata"))
    if label == "cycle-close":
        return "cycle"
    if label == "monthly-verified" or local_created.day == 11:
        return "monthly"
    if local_created.weekday() == 6:
        return "weekly"
    return "daily"


async def execute_backup(backup_type: str, actor: dict[str, Any] | None = None, label: str = "manual") -> tuple[Path, dict[str, Any]]:
    backup_id = str(uuid.uuid4())
    package, result = await build_backup_package(backup_id, backup_type, actor, label)
    if backup_type == "automatic":
        try:
            folder_id = await ensure_drive_folder()
            backup_class = _backup_class(label, result["created_at"])
            encrypted = await asyncio.to_thread(encrypt_package, package)
            drive_result = await asyncio.to_thread(upload_to_google_drive, encrypted, backup_id, result, folder_id, backup_class)
            await get_db().backup_runs.update_one({"_id": backup_id}, {"$set": {
                "status": "verified", "destination": "google_drive", "drive_file_id": drive_result["file_id"],
                "drive_file_name": drive_result["file_name"], "drive_file_size_bytes": drive_result["file_size_bytes"],
                "drive_web_view_link": drive_result.get("web_view_link"), "encrypted": True,
                "uploaded_at": _utcnow(), "verified_at": _utcnow(), "backup_class": backup_class, "backup_label": label,
            }})
            try:
                deleted_file_ids = await asyncio.to_thread(prune_drive_backups, folder_id)
                if deleted_file_ids:
                    await get_db().backup_runs.update_many(
                        {"drive_file_id": {"$in": deleted_file_ids}},
                        {"$set": {"status": "expired", "retention_expired_at": _utcnow()}, "$unset": {"drive_file_id": ""}},
                    )
            except Exception:
                # Retention is housekeeping; a successfully uploaded and verified
                # backup must remain successful if pruning temporarily fails.
                logger.exception("Drive backup retention cleanup failed")
            return package, {**result, **drive_result, "status": "verified", "encrypted": True, "backup_class": backup_class}
        except Exception as exc:
            await get_db().backup_runs.update_one({"_id": backup_id}, {"$set": {"status": "failed", "error": str(exc)[:1000], "completed_at": _utcnow()}})
            raise
        finally:
            import shutil
            shutil.rmtree(package.parent, ignore_errors=True)
    await get_db().backup_runs.update_one({"_id": backup_id}, {"$set": {"status": "ready_for_download", "destination": "local_download"}})
    return package, {**result, "status": "ready_for_download", "encrypted": False}


def prune_drive_backups(folder_id: str) -> list[str]:
    """Apply retention only to this app's verified Drive backup files."""
    service = _google_drive_service()
    now = _utcnow()
    daily_days = max(7, int(settings.backup_retention_days))
    retention = {"daily": timedelta(days=daily_days), "weekly": timedelta(days=56), "monthly": timedelta(days=365), "cycle": timedelta(days=365)}
    query = f"'{folder_id}' in parents and trashed = false and appProperties has {{ key='bharatBachatBackup' and value='true' }}"
    files: list[dict[str, Any]] = []
    page_token = None
    while True:
        response = service.files().list(q=query, pageSize=100, pageToken=page_token, orderBy="createdTime desc", fields="nextPageToken,files(id,createdTime,appProperties)").execute()
        files.extend(response.get("files", []))
        page_token = response.get("nextPageToken")
        if not page_token:
            break
    newest_by_class: set[str] = set()
    deleted_ids: list[str] = []
    for item in files:
        backup_class = (item.get("appProperties") or {}).get("backupClass", "daily")
        if backup_class in newest_by_class:
            try:
                created = datetime.fromisoformat(item["createdTime"].replace("Z", "+00:00"))
                if now - created > retention.get(backup_class, retention["daily"]):
                    service.files().delete(fileId=item["id"]).execute()
                    deleted_ids.append(item["id"])
            except Exception:
                logger.exception("Could not prune an expired Drive backup file")
        else:
            newest_by_class.add(backup_class)
    return deleted_ids


async def backup_history(limit: int = 30) -> list[dict[str, Any]]:
    rows = await get_db().backup_runs.find({}, {"error": 0}).sort("created_at", -1).to_list(max(1, min(limit, 100)))
    for row in rows:
        row["_id"] = str(row["_id"])
        for key in ("created_at", "completed_at", "uploaded_at", "verified_at"):
            value = row.get(key)
            if isinstance(value, datetime):
                if value.tzinfo is None:
                    value = value.replace(tzinfo=timezone.utc)
                row[key] = value.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")
    return rows


def download_drive_backup(drive_file_id: str, destination: Path) -> Path:
    from googleapiclient.http import MediaIoBaseDownload
    service = _google_drive_service()
    request = service.files().get_media(fileId=drive_file_id)
    with destination.open("wb") as output:
        downloader = MediaIoBaseDownload(output, request, chunksize=8 * 1024 * 1024)
        done = False
        while not done:
            _, done = downloader.next_chunk()
    return destination
