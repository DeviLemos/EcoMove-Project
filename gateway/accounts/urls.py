from django.urls import path
from .views import RegisterView, UserListCreateView, UserDetailView, CurrentUserView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),

    path("me/", CurrentUserView.as_view(), name="current-user"),

    path("users/", UserListCreateView.as_view(), name="users"),
    path("users/<int:pk>/", UserDetailView.as_view(), name="user-detail"),
]