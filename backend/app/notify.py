import logging

import requests

from .config import NOTIFY_EMAIL, RESEND_API_KEY, RESEND_FROM

logger = logging.getLogger("uvicorn.error")


def send_contact_email(name: str, email: str, message: str) -> None:
    """Email a new contact message. Failures are logged because the message is already saved."""
    if not RESEND_API_KEY:
        logger.warning("Contact email not sent: RESEND_API_KEY is not set.")
        return
    try:
        response = requests.post(
            "https://api.resend.com/emails",
            headers={"Authorization": f"Bearer {RESEND_API_KEY}"},
            json={
                "from": RESEND_FROM,
                "to": [NOTIFY_EMAIL],
                "reply_to": email,
                "subject": f"Portfolio message from {' '.join(name.split())}",
                "text": f"Name: {name}\nEmail: {email}\n\n{message}",
            },
            timeout=15,
        )
        response.raise_for_status()
    except requests.RequestException as exc:
        logger.error("Contact email failed: %s", exc)
