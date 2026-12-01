from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from portfolio.models import SiteSettings
from portfolio.permissions import IsAdminOrReadOnly
from portfolio.serializers import SiteSettingsSerializer


class SiteSettingsViewSet(viewsets.ModelViewSet):
    queryset = SiteSettings.objects.all()
    serializer_class = SiteSettingsSerializer
    permission_classes = [IsAdminOrReadOnly]

    @action(detail=False, methods=["get"])
    def current(self, request):
        settings_obj, _ = SiteSettings.objects.get_or_create(id=1)
        return Response(self.get_serializer(settings_obj).data)
