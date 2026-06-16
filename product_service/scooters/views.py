from rest_framework import viewsets

from .models import Scooter
from .serializers import ScooterSerializer


class ScooterViewSet(viewsets.ModelViewSet):

    queryset = Scooter.objects.all()

    serializer_class = ScooterSerializer