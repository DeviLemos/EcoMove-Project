from django.urls import path
from .views import PaymentCreateView, PaymentRefundView

urlpatterns = [
    path(
        "",
        PaymentCreateView.as_view(),
        name="payments"
    ),

    path(
        "refund/<int:pedido_id>/",
        PaymentRefundView.as_view(),
        name="payment-refund"
    ),
]