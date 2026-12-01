from django.db import models


class Service(models.Model):
    title = models.CharField(max_length=120)
    icon = models.CharField(max_length=40, blank=True, default="megaphone")
    description = models.TextField()
    deliverables = models.TextField(blank=True, help_text="One deliverable per line")
    starting_price = models.CharField(max_length=80, blank=True)
    is_enabled = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.title
