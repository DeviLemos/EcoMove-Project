from django.urls import path
from .views import RegisterView, create_admin_user

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("setup-admin/", create_admin_user, name="setup-admin"),
]