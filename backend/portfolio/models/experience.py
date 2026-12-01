from django.db import models


class Experience(models.Model):
    company_name = models.CharField(max_length=160)
    company_logo = models.ImageField(upload_to="experience/", blank=True, null=True)
    designation = models.CharField(max_length=160)
    employment_type = models.CharField(max_length=80, blank=True)
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    is_current = models.BooleanField(default=False)
    responsibilities = models.TextField(blank=True)
    achievements = models.TextField(blank=True)
    skills_used = models.CharField(max_length=255, blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "-start_date"]

    def __str__(self):
        return f"{self.designation} · {self.company_name}"
