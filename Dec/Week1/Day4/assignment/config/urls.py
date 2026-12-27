from django.http import HttpResponse
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('', lambda request: HttpResponse("Artist Management System API is Running")),
    path('admin/', admin.site.urls),
    path('api/artists/', include('artists.urls')),
]