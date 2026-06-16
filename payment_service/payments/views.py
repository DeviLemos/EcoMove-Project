from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Payment
from .serializers import PaymentSerializer

from .patterns.payment_factory import PaymentFactory


class PaymentCreateView(APIView):
    
    def get(self, request):

        payments = Payment.objects.all()

        serializer = PaymentSerializer(
        payments,
        many=True
        )

        return Response(
            serializer.data
        )

    def post(self, request):

        metodo = request.data.get("metodo")
        valor = request.data.get("valor")
        pedido_id = request.data.get("pedido_id")

        processor = PaymentFactory.create_payment(
            metodo
        )

        result = processor.process()

        payment = Payment.objects.create(
            pedido_id=pedido_id,
            metodo=result["metodo"],
            valor=valor,
            status=result["status"]
        )

        serializer = PaymentSerializer(
            payment
        )

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )
        
class PaymentRefundView(APIView):

    def patch(self, request, pedido_id):

        try:
            payment = Payment.objects.filter(
                pedido_id=pedido_id
            ).last()

            if payment is None:
                return Response(
                    {
                        "error": "Pagamento não encontrado para este pedido."
                    },
                    status=status.HTTP_404_NOT_FOUND
                )

            payment.status = "ESTORNADO"
            payment.save()

            serializer = PaymentSerializer(payment)

            return Response(
                {
                    "message": "Pagamento estornado com sucesso.",
                    "payment": serializer.data
                },
                status=status.HTTP_200_OK
            )

        except Exception as error:

            return Response(
                {
                    "error": str(error)
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )