
from django.contrib.auth.models import User
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import UserProfile


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)

    role = serializers.ChoiceField(
        choices=[
            ('PATIENT', 'Patient'),
            ('DOCTOR', 'Doctor'),
            ('HOSPITAL_ADMIN', 'Hospital Admin'),
        ]
    )

    phone = serializers.CharField(
        max_length=15,
        required=False,
        allow_blank=True
    )

    class Meta:
        model = User
        fields = [
            'username',
            'first_name',
            'last_name',
            'email',
            'password',
            'confirm_password',
            'role',
            'phone'
        ]

    def validate(self, data):

        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({
                "password": "Passwords do not match."
            })

        if User.objects.filter(
            email=data['email']
        ).exists():
            raise serializers.ValidationError({
                "email": "Email already exists."
            })

        return data

    def create(self, validated_data):

        validated_data.pop('confirm_password')
        password = validated_data.pop('password')

        role = validated_data.pop('role')
        phone = validated_data.pop('phone', '')

        user = User.objects.create_user(
            password=password,
            **validated_data
        )

        UserProfile.objects.create(
            user=user,
            role=role,
            phone=phone,
            is_approved=(role == 'PATIENT')
        )

        return user


class CustomTokenObtainPairSerializer(
    TokenObtainPairSerializer
):

    role = serializers.ChoiceField(
        choices=UserProfile.ROLE_CHOICES,
        write_only=True
    )

    @classmethod
    def get_token(cls, user):

        token = super().get_token(user)

        profile, created = UserProfile.objects.get_or_create(
            user=user,
            defaults={
                'role': 'SUPER_ADMIN'
                if user.is_superuser else 'PATIENT'
            }
        )

        token['role'] = profile.role

        return token

    def validate(self, attrs):

        selected_role = attrs.get('role')

        data = super().validate(attrs)

        profile, created = UserProfile.objects.get_or_create(
            user=self.user,
            defaults={
                'role': 'SUPER_ADMIN'
                if self.user.is_superuser else 'PATIENT'
            }
        )

        # Django superuser is treated as Super Admin.
        if self.user.is_superuser and profile.role != 'SUPER_ADMIN':
            profile.role = 'SUPER_ADMIN'
            profile.save(update_fields=['role'])

        if profile.role != selected_role:
            raise serializers.ValidationError({
                "detail": "Selected account type does not match this account."
            })

        if not profile.is_approved:
            raise serializers.ValidationError({
                "detail": "Your account is waiting for admin approval."
            })

        data['user'] = {
            'id': self.user.id,
            'username': self.user.username,
            'email': self.user.email,
            'role': profile.role
        }

        return data
