from portfolio.models import Certification, Education
from portfolio.serializers import CertificationSerializer, EducationSerializer
from portfolio.views.mixins import PublicReadStaffWriteViewSet


class EducationViewSet(PublicReadStaffWriteViewSet):
    queryset = Education.objects.all()
    serializer_class = EducationSerializer


class CertificationViewSet(PublicReadStaffWriteViewSet):
    queryset = Certification.objects.all()
    serializer_class = CertificationSerializer
