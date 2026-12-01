from django.db import models


class CustomSection(models.Model):
    title = models.CharField(max_length=120)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    is_enabled = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.title


class CustomSectionItem(models.Model):
    section = models.ForeignKey(CustomSection, related_name="items", on_delete=models.CASCADE)
    title = models.CharField(max_length=160)
    content = models.TextField(blank=True)
    image = models.ImageField(upload_to="custom/", blank=True, null=True)
    video_url = models.URLField(blank=True)
    link_url = models.URLField(blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]
