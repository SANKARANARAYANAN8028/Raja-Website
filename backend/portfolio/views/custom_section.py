from portfolio.models import CustomSection, CustomSectionItem
from portfolio.serializers import CustomSectionItemSerializer, CustomSectionSerializer
from portfolio.views.mixins import PublicReadStaffWriteViewSet


class CustomSectionViewSet(PublicReadStaffWriteViewSet):
    queryset = CustomSection.objects.prefetch_related("items")
    serializer_class = CustomSectionSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        if not self.request.user.is_authenticated or not self.request.user.is_staff:
            qs = qs.filter(is_enabled=True)
        return qs


class CustomSectionItemViewSet(PublicReadStaffWriteViewSet):
    queryset = CustomSectionItem.objects.select_related("section")
    serializer_class = CustomSectionItemSerializer
