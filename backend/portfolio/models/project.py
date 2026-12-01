from django.db import models
from django.utils.text import slugify


class Project(models.Model):
    title = models.CharField(max_length=160)
    slug = models.SlugField(unique=True, blank=True)
    short_description = models.TextField()
    detailed_description = models.TextField(blank=True)
    objective = models.TextField(blank=True)
    client_name = models.CharField(max_length=120, blank=True)
    challenges = models.TextField(blank=True)
    strategy = models.TextField(blank=True)
    results = models.TextField(blank=True)
    category = models.CharField(max_length=80, blank=True)
    tools = models.CharField(max_length=255, blank=True)
    completed_on = models.DateField(blank=True, null=True)
    cover_image = models.ImageField(upload_to="projects/covers/", blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)[:50]
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class ProjectMedia(models.Model):
    IMAGE = "image"
    VIDEO = "video"
    DOCUMENT = "document"
    KIND_CHOICES = [(IMAGE, "Image"), (VIDEO, "Video"), (DOCUMENT, "Document")]

    project = models.ForeignKey(Project, related_name="media", on_delete=models.CASCADE)
    kind = models.CharField(max_length=20, choices=KIND_CHOICES)
    file = models.FileField(upload_to="projects/media/")
    caption = models.CharField(max_length=160, blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]


class ProjectLink(models.Model):
    project = models.ForeignKey(Project, related_name="links", on_delete=models.CASCADE)
    label = models.CharField(max_length=80)
    url = models.URLField()
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]
