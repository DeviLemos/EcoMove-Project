import requests
import os

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Order
from .serializers import OrderSerializer

from .strategies.shipping_factory import ShippingFactory

from .observers.subject import Subject
from .observers.email_observer import EmailObserver
from .observers.log_observer import LogObserver
from .observers.stock_observer import StockObserver

PRODUCT_SERVICE_URL = os.getenv(
    "PRODUCT_SERVICE_URL",
    "http://product-service:8001"
)

PAYMENT_SERVICE_URL = os.getenv(
    "PAYMENT_SERVICE_URL",
    "http://payment-service:8003"
)

class OrderCreateView(APIView):
    
    def get(self, request):

        orders = Order.objects.all()

        serializer = OrderSerializer(
            orders,
            many=True
        )

        return Response(
            serializer.data
        )

    def post(self, request):

        scooter_id = request.data.get("scooter_id")
        quantidade = int(
            request.data.get("quantidade", 1)
        )

        tipo_frete = request.data.get(
            "tipo_frete"
        )

        metodo_pagamento = request.data.get(
            "metodo_pagamento"
        )

        # Strategy Pattern

        strategy = ShippingFactory.create(
            tipo_frete
        )

        valor_frete = strategy.calculate()
        
        try:

            response = requests.get(
                f"{PRODUCT_SERVICE_URL}/api/scooters/{scooter_id}/"
            )

            scooter = response.json()
            
            print("Scooter recebida:", scooter, flush=True)

            valor_produto = float(
                scooter["preco"]
            )

        except Exception as e:

            return Response(
                {
                    "erro": f"Erro ao consultar Product Service: {e}"
                },
                status=500
            )

        valor_total = (
            valor_produto * quantidade
        ) + valor_frete

        order = Order.objects.create(
            scooter_id=scooter_id,
            quantidade=quantidade,
            valor_produto=valor_produto,
            valor_frete=valor_frete,
            valor_total=valor_total,
            tipo_frete=tipo_frete,
        )

        # Chamada ao Payment Service

        try:

            requests.post(
                f"{PAYMENT_SERVICE_URL}/api/payments/",
                json={
                    "pedido_id": order.id,
                    "metodo": metodo_pagamento,
                    "valor": valor_total
                }
            )

        except Exception as e:

            print(
                "Erro ao comunicar com Payment Service:",
                e
            )

        # Observer Pattern

        print("ANTES DO SUBJECT", flush=True)

        subject = Subject()
        
        print("ANTES DO ATTACH", flush=True)

        subject.attach(
            EmailObserver()
        )

        subject.attach(
            LogObserver()
        )

        subject.attach(
            StockObserver()
        )
        
        print("ANTES DO NOTIFY", flush=True)

        subject.notify(order)
        
        print("DEPOIS DO NOTIFY", flush=True)

        serializer = OrderSerializer(
            order
        )

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

class OrderDetailView(APIView):

    def delete(self, request, order_id):

        try:
            order = Order.objects.get(id=order_id)

            order.status = "CANCELADO"
            order.save()

            refund_response = requests.patch(
                f"{PAYMENT_SERVICE_URL}/api/payments/refund/{order.id}/"
            )

            serializer = OrderSerializer(order)

            return Response(
                {
                    "message": "Pedido cancelado com sucesso.",
                    "order": serializer.data,
                    "payment_refund": refund_response.json()
                },
                status=status.HTTP_200_OK
            )

        except Order.DoesNotExist:

            return Response(
                {
                    "error": "Pedido não encontrado."
                },
                status=status.HTTP_404_NOT_FOUND
            )