from django.db import models


class SiteSettings(models.Model):
    site_name = models.CharField(max_length=120, default="Esakki Raja")
    logo_text = models.CharField(max_length=40, default="ER")
    accent_color = models.CharField(max_length=20, default="#6d5efc")
    theme = models.CharField(max_length=20, default="dark")
    footer_note = models.CharField(max_length=255, blank=True, default="Available for internships, freelance and full-time digital marketing roles.")
    whatsapp_number = models.CharField(max_length=30, blank=True, default="+919787512406")
    seo_title = models.CharField(max_length=160, blank=True, default="Esakki Raja | Digital Marketing Portfolio")
    seo_description = models.TextField(blank=True, default="Portfolio of Esakki Raja, a digital marketing professional from Tirunelveli.")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Website settings"

    def __str__(self):
        return self.site_name
