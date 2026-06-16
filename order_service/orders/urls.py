from django.urls import path
from .views import OrderCreateView, OrderDetailView

urlpatterns = [
    path(
        "",
        OrderCreateView.as_view(),
        name="orders"
    ),

    path(
        "<int:order_id>/",
        OrderDetailView.as_view(),
        name="order-detail"
    ),
]