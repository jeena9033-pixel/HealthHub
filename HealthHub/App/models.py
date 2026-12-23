
from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):

    ROLE_CHOICES = [
        ('PATIENT', 'Patient'),
        ('DOCTOR', 'Doctor'),
        ('HOSPITAL_ADMIN', 'Hospital Admin'),
        ('SUPER_ADMIN', 'Super Admin'),
    ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default='PATIENT'
    )

    phone = models.CharField(
        max_length=15,
        blank=True,
        null=True
    )

    is_approved = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.user.username} - {self.role}"
