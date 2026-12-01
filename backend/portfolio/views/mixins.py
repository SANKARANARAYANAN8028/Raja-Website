from rest_framework import viewsets

from portfolio.permissions import IsAdminOrReadOnly, IsStaffUser


class PublicReadStaffWriteViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]


class StaffOnlyViewSet(viewsets.ModelViewSet):
    permission_classes = [IsStaffUser]
