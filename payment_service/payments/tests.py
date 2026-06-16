from rest_framework.test import APITestCase
from rest_framework import status

from .models import Payment
from .patterns.payment_factory import PaymentFactory


class PaymentTests(APITestCase):

    def test_payment_factory_pix(self):
        processor = PaymentFactory.create_payment("PIX")

        result = processor.process()

        self.assertEqual(
            result["metodo"],
            "PIX"
        )

        self.assertIn(
            "status",
            result
        )


    def test_create_payment(self):
        data = {
            "pedido_id": 1,
            "metodo": "PIX",
            "valor": "6149.90"
        }

        response = self.client.post(
            "/api/payments/",
            data,
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertEqual(
            Payment.objects.count(),
            1
        )

        self.assertEqual(
            Payment.objects.first().metodo,
            "PIX"
        )