from portfolio.models import Skill, SkillCategory
from portfolio.serializers import SkillCategorySerializer, SkillSerializer
from portfolio.views.mixins import PublicReadStaffWriteViewSet


class SkillCategoryViewSet(PublicReadStaffWriteViewSet):
    queryset = SkillCategory.objects.prefetch_related("skills")
    serializer_class = SkillCategorySerializer


class SkillViewSet(PublicReadStaffWriteViewSet):
    queryset = Skill.objects.select_related("category")
    serializer_class = SkillSerializer
