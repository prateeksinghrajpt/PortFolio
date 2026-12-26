import os
from dotenv import load_dotenv

load_dotenv()


def get_origins() -> list[str]:
    raw = os.getenv("FRONTEND_ORIGINS", "http://localhost:5173")
    return [origin.strip().rstrip("/") for origin in raw.split(",") if origin.strip()]


DATABASE_URL = os.getenv("DATABASE_URL", "").strip()
FRONTEND_ORIGINS = get_origins()
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", "").strip()
ADMIN_EMAIL = os.getenv("ADMIN_EMAIL", "rajputprateeksingh075@gmail.com").strip().lower()
ADMIN_TOKEN_SECRET = os.getenv("ADMIN_TOKEN_SECRET", "").strip()
RESEND_API_KEY = os.getenv("RESEND_API_KEY", "").strip()
RESEND_FROM = os.getenv("RESEND_FROM", "").strip() or "Portfolio <onboarding@resend.dev>"
NOTIFY_EMAIL = os.getenv("NOTIFY_EMAIL", "").strip() or ADMIN_EMAIL
