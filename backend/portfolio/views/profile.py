from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from portfolio.models import Profile, SocialLink
from portfolio.permissions import IsAdminOrReadOnly
from portfolio.serializers import ProfileSerializer, SocialLinkSerializer
from portfolio.views.mixins import PublicReadStaffWriteViewSet


class ProfileViewSet(viewsets.ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    permission_classes = [IsAdminOrReadOnly]

    @action(detail=False, methods=["get"])
    def me(self, request):
        profile = Profile.objects.prefetch_related("social_links").first()
        if not profile:
            return Response({})
        return Response(self.get_serializer(profile).data)


class SocialLinkViewSet(PublicReadStaffWriteViewSet):
    queryset = SocialLink.objects.all()
    serializer_class = SocialLinkSerializer
