from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives import serialization
import base64

# Generate a VAPID private key
private_key = ec.generate_private_key(ec.SECP256R1())

# Save private key in PEM format
with open("private_key.pem", "wb") as f:
    f.write(
        private_key.private_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PrivateFormat.PKCS8,
            encryption_algorithm=serialization.NoEncryption()
        )
    )

# Generate public key in PEM format
public_key = private_key.public_key()

with open("public_key.pem", "wb") as f:
    f.write(
        public_key.public_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PublicFormat.SubjectPublicKeyInfo
        )
    )

# Generate URL-safe Base64 public key for browser
public_numbers = public_key.public_numbers()

raw_public_key = (
    b"\x04"
    + public_numbers.x.to_bytes(32, "big")
    + public_numbers.y.to_bytes(32, "big")
)

public_key_base64 = base64.urlsafe_b64encode(
    raw_public_key
).rstrip(b"=").decode("utf-8")

print("VAPID keys generated successfully!")
print("\nVAPID_PUBLIC_KEY:")
print(public_key_base64)
print("\nPrivate key saved to private_key.pem")
print("Public key saved to public_key.pem")