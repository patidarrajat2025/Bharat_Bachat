"""Restore a Bharat Bachat portable backup ZIP into MongoDB.

Set MONGODB_URI and MONGODB_DB (or pass --database). The target must be empty
unless --replace is explicitly supplied. For encrypted Drive files, pass
--encrypted and set BACKUP_ENCRYPTION_KEY.
"""
import argparse
import shutil
import gzip
import hashlib
import json
import os
import sys
import tempfile
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from bson import BSON, json_util
from pymongo import MongoClient
from app.core.config import settings


def decode_bson_gzip(path: Path):
    with gzip.open(path, "rb") as source:
        while True:
            header = source.read(4)
            if not header:
                break
            if len(header) != 4:
                raise ValueError(f"Truncated BSON length header in {path.name}")
            length = int.from_bytes(header, "little")
            if length < 5:
                raise ValueError(f"Invalid BSON document length in {path.name}")
            rest = source.read(length - 4)
            if len(rest) != length - 4:
                raise ValueError(f"Truncated BSON document in {path.name}")
            yield BSON(header + rest).decode()


def restore(archive_path: Path, database_name: str, replace: bool):
    # Validate archive structure and all checksums BEFORE connecting to or
    # dropping the destination database.
    with zipfile.ZipFile(archive_path, "r") as verify_package:
        corrupt_member = verify_package.testzip()
        if corrupt_member:
            raise SystemExit(f"ZIP integrity check failed: {corrupt_member}")
        manifest = json_util.loads(verify_package.read("manifest.json").decode("utf-8"))
        if manifest.get("application") != "Bharat Bachat" or manifest.get("format_version") != 1:
            raise SystemExit("This is not a supported Bharat Bachat backup package")
        for member, expected in (manifest.get("checksums_sha256") or {}).items():
            digest = hashlib.sha256()
            with verify_package.open(member) as source:
                for chunk in iter(lambda: source.read(1024 * 1024), b""):
                    digest.update(chunk)
            if digest.hexdigest() != expected:
                raise SystemExit(f"Backup checksum mismatch: {member}")

    uri = (os.getenv("MONGODB_URI", "").strip() or settings.mongodb_uri)
    if not uri:
        raise SystemExit("MONGODB_URI environment variable is required")
    client = MongoClient(uri, serverSelectionTimeoutMS=10000)
    client.admin.command("ping")
    db = client[database_name]
    existing = db.list_collection_names()
    if existing and not replace:
        raise SystemExit(f"Target database '{database_name}' is not empty. Use --replace only if you intend to drop it.")
    if replace and existing:
        client.drop_database(database_name)
        db = client[database_name]

    with zipfile.ZipFile(archive_path, "r") as package:
        manifest = json_util.loads(package.read("manifest.json").decode("utf-8"))
        collections = manifest.get("collections", [])
        # Restore ordinary collections first so views can be created afterwards.
        for item in collections:
            if item.get("type") == "view":
                continue
            name = item["name"]
            options = item.get("options") or {}
            if name not in db.list_collection_names():
                allowed = {k: v for k, v in options.items() if k not in {"uuid", "idIndex"}}
                try:
                    db.create_collection(name, **allowed)
                except Exception:
                    # Mongo may have created a collection as a side effect of an
                    # earlier command; fail only if it still does not exist.
                    if name not in db.list_collection_names():
                        raise
            collection = db[name]
            member = item.get("bson_member")
            if member and member in package.namelist():
                with tempfile.NamedTemporaryFile(suffix=".bson.gz", delete=False) as tmp:
                    temp_path = Path(tmp.name)
                    with package.open(member) as source:
                        shutil.copyfileobj(source, tmp, length=1024 * 1024)
                try:
                    batch = []
                    for document in decode_bson_gzip(temp_path):
                        batch.append(document)
                        if len(batch) >= 500:
                            collection.insert_many(batch, ordered=False)
                            batch.clear()
                    if batch:
                        collection.insert_many(batch, ordered=False)
                finally:
                    temp_path.unlink(missing_ok=True)
            for index_info in item.get("indexes", []):
                index_name = index_info.get("name")
                if not index_name or index_name == "_id_":
                    continue
                keys = index_info.get("key") or []
                options = {k: v for k, v in index_info.items() if k not in {"name", "key", "v", "ns", "background"}}
                collection.create_index(keys, name=index_name, **options)

        for item in collections:
            if item.get("type") != "view":
                continue
            options = item.get("options") or {}
            db.create_collection(item["name"], viewOn=options["viewOn"], pipeline=options.get("pipeline", []), **{k: v for k, v in options.items() if k not in {"viewOn", "pipeline"}})

    actual_counts = {name: db[name].count_documents({}) for name in db.list_collection_names() if name not in {"system.views"}}
    expected_counts = manifest.get("document_counts", {})
    mismatches = {name: {"expected": expected_counts.get(name, 0), "actual": actual_counts.get(name, 0)} for name in expected_counts if expected_counts.get(name, 0) != actual_counts.get(name, 0)}
    if mismatches:
        raise RuntimeError(f"Restore completed but document count verification failed: {mismatches}")
    # The backup lock is process/runtime state, not business data. Never carry
    # a stale active lock into the restored environment.
    if "backup_locks" in db.list_collection_names():
        db.backup_locks.delete_many({})
    print(json.dumps({"restored": True, "database": database_name, "collections": len(collections), "documents": manifest.get("total_documents", 0), "verified": True}, indent=2))
    client.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--archive", required=True, help="Backup ZIP or encrypted ZIP.ENC")
    parser.add_argument("--database", default=os.getenv("MONGODB_DB", settings.mongodb_db))
    parser.add_argument("--replace", action="store_true", help="Drop existing target database before restore")
    parser.add_argument("--encrypted", action="store_true", help="Decrypt an AES-256-GCM .enc backup first")
    args = parser.parse_args()
    archive_path = Path(args.archive)
    if args.encrypted:
        key = os.getenv("BACKUP_ENCRYPTION_KEY", "") or settings.backup_encryption_key
        if not key:
            raise SystemExit("BACKUP_ENCRYPTION_KEY is required for encrypted backups")
        from app.backup.service import decrypt_package
        with tempfile.TemporaryDirectory(prefix="bb-restore-") as temp:
            plain = Path(temp) / "backup.zip"
            decrypt_package(archive_path, plain, key)
            restore(plain, args.database, args.replace)
    else:
        restore(archive_path, args.database, args.replace)


if __name__ == "__main__":
    main()
