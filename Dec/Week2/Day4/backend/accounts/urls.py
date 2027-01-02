
from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register, name='register'),

    path('login/', views.login, name='login'),

    path('profile/', views.profile, name='profile'),

    path(
        'user-profile/<int:user_id>/',
        views.update_user_profile,
        name='update_user_profile'
    ),

    path('logout/', views.logout, name='logout'),
]
