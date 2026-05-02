from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('admin/', admin.site.urls),
    path('api/', include('bus_tracking.app_urls')),
    path('bus-stand-search/', views.bus_stand_search, name='bus_stand_search'),
    path('api/bus-stand/<str:bus_stand_name>/', views.get_bus_stand_buses, name='get_bus_stand_buses'),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT) 