from django.contrib.auth import get_user_model
from rest_framework.response import Response
from rest_framework.views import APIView

from portfolio.permissions import IsStaffUser
from portfolio.serializers import ChangePasswordSerializer

User = get_user_model()


class MeView(APIView):
    permission_classes = [IsStaffUser]

    def get(self, request):
        user = request.user
        return Response(
            {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "is_staff": user.is_staff,
            }
        )


class ChangePasswordView(APIView):
    permission_classes = [IsStaffUser]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        if not request.user.check_password(serializer.validated_data["current_password"]):
            return Response({"detail": "Current password is incorrect."}, status=400)
        request.user.set_password(serializer.validated_data["new_password"])
        request.user.save()
        return Response({"detail": "Password updated."})
