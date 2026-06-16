from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from rest_framework import status


class AuthTests(APITestCase):

    def test_jwt_login(self):
        User.objects.create_user(
            username="teste",
            email="teste@email.com",
            password="123456"
        )

        data = {
            "username": "teste",
            "password": "123456"
        }

        response = self.client.post(
            "/api/token/",
            data,
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK
        )

        self.assertIn(
            "access",
            response.data
        )

        self.assertIn(
            "refresh",
            response.data
        )