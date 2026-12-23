"""Generate a Google Drive OAuth refresh token locally; never upload client secrets here."""
import argparse
from google_auth_oauthlib.flow import Flow

SCOPES = ["https://www.googleapis.com/auth/drive.file"]


def main():
    parser = argparse.ArgumentParser(description="Generate a Google Drive refresh token for Bharat Bachat backups")
    parser.add_argument("--client-secrets", required=True, help="Path to the OAuth client JSON downloaded from Google Cloud")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    flow = Flow.from_client_secrets_file(args.client_secrets, scopes=SCOPES)
    flow.redirect_uri = f"http://localhost:{args.port}/"
    credentials = flow.run_local_server(host="localhost", port=args.port, open_browser=True, authorization_prompt_message="Open this URL to authorize Bharat Bachat backup access: {url}")
    if not credentials.refresh_token:
        raise SystemExit("Google did not return a refresh token. Revoke the app access and run again with consent prompt.")
    print("\nCopy this value directly into Render as GOOGLE_DRIVE_REFRESH_TOKEN. Do not share it in chat.\n")
    print(credentials.refresh_token)


if __name__ == "__main__":
    main()
