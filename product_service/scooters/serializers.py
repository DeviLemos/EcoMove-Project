from rest_framework import serializers
from .models import Scooter


class ScooterSerializer(serializers.ModelSerializer):

    class Meta:
        model = Scooter
        fields = '__all__'