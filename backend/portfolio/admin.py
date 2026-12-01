from django.contrib import admin

from portfolio.models import (
    Certification,
    CustomSection,
    CustomSectionItem,
    Education,
    Enquiry,
    Experience,
    MediaAsset,
    Profile,
    Project,
    ProjectLink,
    ProjectMedia,
    Service,
    SiteSettings,
    Skill,
    SkillCategory,
    SocialLink,
)

admin.site.register(SiteSettings)
admin.site.register(Profile)
admin.site.register(SocialLink)
admin.site.register(SkillCategory)
admin.site.register(Skill)
admin.site.register(Project)
admin.site.register(ProjectMedia)
admin.site.register(ProjectLink)
admin.site.register(Service)
admin.site.register(Experience)
admin.site.register(Education)
admin.site.register(Certification)
admin.site.register(Enquiry)
admin.site.register(MediaAsset)
admin.site.register(CustomSection)
admin.site.register(CustomSectionItem)
