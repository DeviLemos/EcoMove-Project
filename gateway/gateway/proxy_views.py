import requests
import os
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAdminUser

PRODUCT_SERVICE_URL = os.getenv(
    "PRODUCT_SERVICE_URL",
    "http://product-service:8001"
)

ORDER_SERVICE_URL = os.getenv(
    "ORDER_SERVICE_URL",
    "http://order-service:8002"
)

PAYMENT_SERVICE_URL = os.getenv(
    "PAYMENT_SERVICE_URL",
    "http://payment-service:8003"
)


class ScooterListProxy(APIView):

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAdminUser()]

        return [AllowAny()]


    def get(self, request):

        response = requests.get(
            f"{PRODUCT_SERVICE_URL}/api/scooters/"
        )

        return Response(
            response.json(),
            status=response.status_code
        )


    def post(self, request):

        response = requests.post(
            f"{PRODUCT_SERVICE_URL}/api/scooters/",
            json=request.data
        )

        return Response(
            response.json(),
            status=response.status_code
        )


class ScooterDetailProxy(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]

        return [IsAdminUser()]

    def get(self, request, scooter_id):
        response = requests.get(
            f"{PRODUCT_SERVICE_URL}/api/scooters/{scooter_id}/"
        )

        return Response(
            response.json(),
            status=response.status_code
        )

    def put(self, request, scooter_id):
        response = requests.put(
            f"{PRODUCT_SERVICE_URL}/api/scooters/{scooter_id}/",
            json=request.data
        )

        return Response(
            response.json(),
            status=response.status_code
        )

    def patch(self, request, scooter_id):
        response = requests.patch(
            f"{PRODUCT_SERVICE_URL}/api/scooters/{scooter_id}/",
            json=request.data
        )

        return Response(
            response.json(),
            status=response.status_code
        )

    def delete(self, request, scooter_id):
        response = requests.delete(
            f"{PRODUCT_SERVICE_URL}/api/scooters/{scooter_id}/"
        )

        if response.content:
            data = response.json()
        else:
            data = {
                "message": "Scooter removida com sucesso."
            }

        return Response(
            data,
            status=response.status_code
        )


class OrderProxy(APIView):

    def get(self, request):

        response = requests.get(
            f"{ORDER_SERVICE_URL}/api/orders/"
        )

        return Response(
            response.json(),
            status=response.status_code
        )


    def post(self, request):

        response = requests.post(
            f"{ORDER_SERVICE_URL}/api/orders/",
            json=request.data
        )

        return Response(
            response.json(),
            status=response.status_code
        )


class PaymentProxy(APIView):

    def get(self, request):

        response = requests.get(
            f"{PAYMENT_SERVICE_URL}/api/payments/"
        )

        return Response(
            response.json(),
            status=response.status_code
        )


    def post(self, request):

        response = requests.post(
            f"{PAYMENT_SERVICE_URL}/api/payments/",
            json=request.data
        )

        return Response(
            response.json(),
            status=response.status_code
        )
        
class OrderDetailProxy(APIView):

    def delete(self, request, order_id):

        response = requests.delete(
            f"{ORDER_SERVICE_URL}/api/orders/{order_id}/"
        )

        return Response(
            response.json(),
            status=response.status_code
        )