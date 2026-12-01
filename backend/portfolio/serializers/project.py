from rest_framework import serializers

from portfolio.models import Project, ProjectLink, ProjectMedia
from portfolio.validators import validate_upload


class ProjectMediaSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectMedia
        fields = "__all__"

    def validate_file(self, value):
        return validate_upload(value)


class ProjectLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectLink
        fields = "__all__"


class ProjectListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = (
            "id",
            "title",
            "slug",
            "short_description",
            "category",
            "tools",
            "completed_on",
            "cover_image",
            "is_featured",
            "is_published",
            "display_order",
        )


class ProjectDetailSerializer(serializers.ModelSerializer):
    media = ProjectMediaSerializer(many=True, read_only=True)
    links = ProjectLinkSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = "__all__"
