from django.conf import settings
from rest_framework.exceptions import ValidationError


def validate_upload(file):
    max_bytes = settings.MAX_UPLOAD_MB * 1024 * 1024
    if file.size > max_bytes:
        raise ValidationError(f"File exceeds {settings.MAX_UPLOAD_MB}MB limit.")
    content_type = getattr(file, "content_type", "") or ""
    allowed = settings.ALLOWED_IMAGE_TYPES | settings.ALLOWED_VIDEO_TYPES | settings.ALLOWED_DOC_TYPES
    if content_type and content_type not in allowed:
        raise ValidationError("Unsupported file type.")
    return file
