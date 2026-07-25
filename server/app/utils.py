# ============================================
# NagarSeva - Backend Utilities
# ============================================

from datetime import datetime


def generate_tracking_id() -> str:
    """Generate a unique tracking ID for complaints."""
    import uuid
    prefix = "NS"
    rand_part = uuid.uuid4().hex[:6].upper()
    return f"{prefix}-{rand_part}"


def format_datetime(dt: datetime) -> str:
    """Format datetime to ISO string."""
    return dt.isoformat()


def parse_cors_origins(origins: list[str]) -> list[str]:
    """Parse CORS origins from config."""
    return [origin for origin in origins if origin]
