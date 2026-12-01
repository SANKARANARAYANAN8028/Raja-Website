from django.db import models


class MediaAsset(models.Model):
    title = models.CharField(max_length=160)
    file = models.FileField(upload_to="library/")
    kind = models.CharField(max_length=20, default="file")
    alt_text = models.CharField(max_length=160, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
