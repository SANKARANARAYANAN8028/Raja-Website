from rest_framework import serializers

from portfolio.models import CustomSection, CustomSectionItem


class CustomSectionItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomSectionItem
        fields = "__all__"


class CustomSectionSerializer(serializers.ModelSerializer):
    items = CustomSectionItemSerializer(many=True, read_only=True)

    class Meta:
        model = CustomSection
        fields = "__all__"
