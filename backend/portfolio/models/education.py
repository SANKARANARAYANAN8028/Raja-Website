from django.db import models


class Education(models.Model):
    institution_name = models.CharField(max_length=200)
    institution_logo = models.ImageField(upload_to="education/", blank=True, null=True)
    qualification = models.CharField(max_length=160)
    department = models.CharField(max_length=160, blank=True)
    start_year = models.CharField(max_length=10, blank=True)
    graduation_year = models.CharField(max_length=10, blank=True)
    grade = models.CharField(max_length=40, blank=True)
    achievements = models.TextField(blank=True)
    document = models.FileField(upload_to="education/docs/", blank=True, null=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.qualification


class Certification(models.Model):
    title = models.CharField(max_length=200)
    issuer = models.CharField(max_length=160, blank=True)
    year = models.CharField(max_length=10, blank=True)
    document = models.FileField(upload_to="certifications/", blank=True, null=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]

    def __str__(self):
        return self.title
