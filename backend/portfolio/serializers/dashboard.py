from rest_framework import serializers


class DashboardSerializer(serializers.Serializer):
    projects = serializers.IntegerField()
    skills = serializers.IntegerField()
    services = serializers.IntegerField()
    experience = serializers.IntegerField()
    education = serializers.IntegerField()
    certifications = serializers.IntegerField()
    enquiries = serializers.IntegerField()
    unread_enquiries = serializers.IntegerField()
