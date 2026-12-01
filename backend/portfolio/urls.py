from django.urls import include, path
from rest_framework.routers import DefaultRouter

from portfolio.views.auth import ChangePasswordView, MeView
from portfolio.views.contact import EnquiryViewSet
from portfolio.views.custom_section import CustomSectionItemViewSet, CustomSectionViewSet
from portfolio.views.dashboard import DashboardView
from portfolio.views.education import CertificationViewSet, EducationViewSet
from portfolio.views.experience import ExperienceViewSet
from portfolio.views.media_library import MediaAssetViewSet
from portfolio.views.profile import ProfileViewSet, SocialLinkViewSet
from portfolio.views.project import ProjectLinkViewSet, ProjectMediaViewSet, ProjectViewSet
from portfolio.views.public import PublicSiteView
from portfolio.views.service import ServiceViewSet
from portfolio.views.site_settings import SiteSettingsViewSet
from portfolio.views.skill import SkillCategoryViewSet, SkillViewSet

router = DefaultRouter()
router.register("settings", SiteSettingsViewSet)
router.register("profiles", ProfileViewSet)
router.register("social-links", SocialLinkViewSet)
router.register("skill-categories", SkillCategoryViewSet)
router.register("skills", SkillViewSet)
router.register("projects", ProjectViewSet)
router.register("project-media", ProjectMediaViewSet)
router.register("project-links", ProjectLinkViewSet)
router.register("services", ServiceViewSet)
router.register("experience", ExperienceViewSet)
router.register("education", EducationViewSet)
router.register("certifications", CertificationViewSet)
router.register("enquiries", EnquiryViewSet)
router.register("media", MediaAssetViewSet)
router.register("custom-sections", CustomSectionViewSet)
router.register("custom-section-items", CustomSectionItemViewSet)

urlpatterns = [
    path("public/site/", PublicSiteView.as_view(), name="public-site"),
    path("dashboard/", DashboardView.as_view(), name="dashboard"),
    path("auth/me/", MeView.as_view(), name="auth-me"),
    path("auth/change-password/", ChangePasswordView.as_view(), name="change-password"),
    path("", include(router.urls)),
]
