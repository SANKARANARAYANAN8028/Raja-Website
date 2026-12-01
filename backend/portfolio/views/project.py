from rest_framework.decorators import action
from rest_framework.response import Response

from portfolio.models import Project, ProjectLink, ProjectMedia
from portfolio.serializers import (
    ProjectDetailSerializer,
    ProjectLinkSerializer,
    ProjectListSerializer,
    ProjectMediaSerializer,
)
from portfolio.views.mixins import PublicReadStaffWriteViewSet


class ProjectViewSet(PublicReadStaffWriteViewSet):
    queryset = Project.objects.prefetch_related("media", "links")
    lookup_field = "slug"

    def get_queryset(self):
        qs = super().get_queryset()
        if not self.request.user.is_authenticated or not self.request.user.is_staff:
            qs = qs.filter(is_published=True)
        return qs

    def get_serializer_class(self):
        if self.action == "list":
            return ProjectListSerializer
        return ProjectDetailSerializer


class ProjectMediaViewSet(PublicReadStaffWriteViewSet):
    queryset = ProjectMedia.objects.select_related("project")
    serializer_class = ProjectMediaSerializer

    @action(detail=False, methods=["get"])
    def by_project(self, request):
        project_id = request.query_params.get("project")
        qs = self.get_queryset().filter(project_id=project_id) if project_id else self.get_queryset()
        return Response(self.get_serializer(qs, many=True).data)


class ProjectLinkViewSet(PublicReadStaffWriteViewSet):
    queryset = ProjectLink.objects.select_related("project")
    serializer_class = ProjectLinkSerializer
