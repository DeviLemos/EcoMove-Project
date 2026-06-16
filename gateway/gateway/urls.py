from django.contrib import admin
from django.urls import path, include

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView
)

from .proxy_views import (
    ScooterListProxy,
    ScooterDetailProxy,
    OrderProxy,
    OrderDetailProxy,
    PaymentProxy
)

urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/", include("accounts.urls")),

    path("api/scooters/", ScooterListProxy.as_view()),
    path("api/scooters/<int:scooter_id>/", ScooterDetailProxy.as_view()),

    path("api/orders/", OrderProxy.as_view()),
    path("api/orders/<int:order_id>/", OrderDetailProxy.as_view()),

    path("api/payments/", PaymentProxy.as_view()),

    path("api/token/", TokenObtainPairView.as_view()),
    path("api/token/refresh/", TokenRefreshView.as_view()),
]