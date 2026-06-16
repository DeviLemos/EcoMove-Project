from rest_framework.test import APITestCase
from rest_framework import status

from .models import Scooter


class ScooterTests(APITestCase):

    def test_create_scooter(self):
        data = {
            "nome": "EcoMove Test",
            "marca": "EcoMove",
            "preco": "4999.90",
            "bateria": 40,
            "velocidade": 25,
            "estoque": 5
        }

        response = self.client.post(
            "/api/scooters/",
            data,
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertEqual(
            Scooter.objects.count(),
            1
        )

        self.assertEqual(
            Scooter.objects.first().nome,
            "EcoMove Test"
        )


    def test_list_scooters(self):
        Scooter.objects.create(
            nome="EcoMove Urban",
            marca="EcoMove",
            preco="6149.90",
            bateria=45,
            velocidade=25,
            estoque=10
        )

        response = self.client.get(
            "/api/scooters/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK
        )

        self.assertEqual(
            len(response.data),
            1
        )