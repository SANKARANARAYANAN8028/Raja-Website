from rest_framework.response import Response
from rest_framework.views import APIView

from portfolio.models import (
    Certification,
    CustomSection,
    Education,
    Experience,
    Profile,
    Project,
    Service,
    SiteSettings,
    SkillCategory,
)
from portfolio.serializers import (
    CertificationSerializer,
    CustomSectionSerializer,
    EducationSerializer,
    ExperienceSerializer,
    ProfileSerializer,
    ProjectListSerializer,
    ServiceSerializer,
    SiteSettingsSerializer,
    SkillCategorySerializer,
)


class PublicSiteView(APIView):
    permission_classes = []

    def get(self, request):
        settings_obj, _ = SiteSettings.objects.get_or_create(id=1)
        profile = Profile.objects.prefetch_related("social_links").first()
        return Response(
            {
                "settings": SiteSettingsSerializer(settings_obj).data,
                "profile": ProfileSerializer(profile).data if profile else None,
                "skill_categories": SkillCategorySerializer(
                    SkillCategory.objects.prefetch_related("skills"), many=True
                ).data,
                "projects": ProjectListSerializer(Project.objects.filter(is_published=True), many=True).data,
                "services": ServiceSerializer(Service.objects.filter(is_enabled=True), many=True).data,
                "experience": ExperienceSerializer(Experience.objects.all(), many=True).data,
                "education": EducationSerializer(Education.objects.all(), many=True).data,
                "certifications": CertificationSerializer(Certification.objects.all(), many=True).data,
                "custom_sections": CustomSectionSerializer(
                    CustomSection.objects.filter(is_enabled=True).prefetch_related("items"),
                    many=True,
                ).data,
            }
        )
