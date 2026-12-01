from portfolio.models import MediaAsset
from portfolio.serializers import MediaAssetSerializer
from portfolio.views.mixins import StaffOnlyViewSet


class MediaAssetViewSet(StaffOnlyViewSet):
    queryset = MediaAsset.objects.all()
    serializer_class = MediaAssetSerializer
