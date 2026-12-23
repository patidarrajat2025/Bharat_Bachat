"""Generate a URL-safe base64 AES-256 backup encryption key."""
import base64
import secrets
print(base64.urlsafe_b64encode(secrets.token_bytes(32)).decode("ascii"))
