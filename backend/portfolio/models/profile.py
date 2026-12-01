from django.db import models


class Profile(models.Model):
    full_name = models.CharField(max_length=120)
    greeting = models.CharField(max_length=80, default="Hello, I'm Raja.")
    designation = models.CharField(max_length=200)
    tagline = models.CharField(max_length=255, blank=True)
    short_intro = models.TextField(blank=True)
    biography = models.TextField(blank=True)
    career_objectives = models.TextField(blank=True)
    location = models.CharField(max_length=120, blank=True)
    years_of_experience = models.CharField(max_length=40, blank=True)
    achievements = models.TextField(blank=True)
    interests = models.TextField(blank=True)
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    photograph = models.ImageField(upload_to="profile/", blank=True, null=True)
    resume = models.FileField(upload_to="resume/", blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.full_name


class SocialLink(models.Model):
    profile = models.ForeignKey(Profile, related_name="social_links", on_delete=models.CASCADE)
    platform = models.CharField(max_length=40)
    url = models.URLField()
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]
