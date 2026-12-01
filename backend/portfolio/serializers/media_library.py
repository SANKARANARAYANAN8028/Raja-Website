from rest_framework import serializers

from portfolio.models import MediaAsset
from portfolio.validators import validate_upload


class MediaAssetSerializer(serializers.ModelSerializer):
    class Meta:
        model = MediaAsset
        fields = "__all__"

    def validate_file(self, value):
        return validate_upload(value)
