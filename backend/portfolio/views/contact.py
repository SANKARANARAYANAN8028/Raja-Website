from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from portfolio.models import Enquiry
from portfolio.permissions import IsStaffUser
from portfolio.serializers import EnquirySerializer


class EnquiryViewSet(mixins.CreateModelMixin, mixins.ListModelMixin, mixins.RetrieveModelMixin, mixins.DestroyModelMixin, viewsets.GenericViewSet):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer

    def get_permissions(self):
        if self.action == "create":
            return []
        return [IsStaffUser()]

    @action(detail=True, methods=["post"])
    def mark_read(self, request, pk=None):
        enquiry = self.get_object()
        enquiry.is_read = True
        enquiry.save(update_fields=["is_read"])
        return Response(self.get_serializer(enquiry).data, status=status.HTTP_200_OK)
