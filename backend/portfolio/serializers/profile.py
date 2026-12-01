from rest_framework import serializers

from portfolio.models import Profile, SocialLink


class SocialLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialLink
        fields = "__all__"


class ProfileSerializer(serializers.ModelSerializer):
    social_links = SocialLinkSerializer(many=True, read_only=True)
    clear_photograph = serializers.BooleanField(write_only=True, required=False)
    clear_resume = serializers.BooleanField(write_only=True, required=False)

    class Meta:
        model = Profile
        fields = "__all__"

    def update(self, instance, validated_data):
        if validated_data.pop("clear_photograph", False) and instance.photograph:
            instance.photograph.delete(save=False)
            instance.photograph = None
        if validated_data.pop("clear_resume", False) and instance.resume:
            instance.resume.delete(save=False)
            instance.resume = None
        return super().update(instance, validated_data)
