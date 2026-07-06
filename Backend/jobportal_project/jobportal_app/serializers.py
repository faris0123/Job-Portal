from rest_framework import serializers
from .models import (
    User,
    Category,
    Job,
    Application,
    Jobalert,
    SavedJob,
    Company,
    EmployerProfile
)
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class CustomTokenSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["role"] = user.role
        token["user_id"] = user.id
        token["username"] = user.username
        return token


class Registerserializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["username", "email", "password", "role"]
        extra_kwargs = {
            "password": {"write_only": True}
        }

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            role=validated_data["role"]
        )
        return user


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"


class EmployerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmployerProfile
        fields = "__all__"


class CompanySerializer(serializers.ModelSerializer):
    class Meta:
        model = Company
        fields = "__all__"


class JobSerializer(serializers.ModelSerializer):
    company_name = serializers.CharField(
        source="company.name",
        read_only=True
    )

    class Meta:
        model = Job
        fields = [
            "id",
            "title",
            "company",
            "company_name",
            "category",
            "job_type",
            "experience_level",
            "salary_min",
            "salary_max",
            "location",
            "description",
            "requirements",
            "posted_date",
            "is_active",
        ]


class ApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = "__all__"
        read_only_fields = ["seeker", "status"]


class Savedjobserializer(serializers.ModelSerializer):
    class Meta:
        model = SavedJob
        fields = "__all__"
        read_only_fields = ["seeker"]


class JobalertSerializer(serializers.ModelSerializer):
    class Meta:
        model = Jobalert
        fields = "__all__"
        read_only_fields = ["seeker"]