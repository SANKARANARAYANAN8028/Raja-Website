from portfolio.models import Service
from portfolio.serializers import ServiceSerializer
from portfolio.views.mixins import PublicReadStaffWriteViewSet


class ServiceViewSet(PublicReadStaffWriteViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        if not self.request.user.is_authenticated or not self.request.user.is_staff:
            qs = qs.filter(is_enabled=True)
        return qs
