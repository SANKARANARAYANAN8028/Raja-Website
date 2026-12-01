from portfolio.models import Experience
from portfolio.serializers import ExperienceSerializer
from portfolio.views.mixins import PublicReadStaffWriteViewSet


class ExperienceViewSet(PublicReadStaffWriteViewSet):
    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer
