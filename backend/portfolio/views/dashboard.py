from rest_framework.response import Response
from rest_framework.views import APIView

from portfolio.models import Certification, Education, Enquiry, Experience, Project, Service, Skill
from portfolio.permissions import IsStaffUser
from portfolio.serializers import DashboardSerializer


class DashboardView(APIView):
    permission_classes = [IsStaffUser]

    def get(self, request):
        data = {
            "projects": Project.objects.count(),
            "skills": Skill.objects.count(),
            "services": Service.objects.count(),
            "experience": Experience.objects.count(),
            "education": Education.objects.count(),
            "certifications": Certification.objects.count(),
            "enquiries": Enquiry.objects.count(),
            "unread_enquiries": Enquiry.objects.filter(is_read=False).count(),
        }
        return Response(DashboardSerializer(data).data)
