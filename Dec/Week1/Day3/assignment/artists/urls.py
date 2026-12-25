from django.urls import path
from . import views


urlpatterns = [

    path('create/', views.create_artist),

    path('all/', views.get_artists),

]