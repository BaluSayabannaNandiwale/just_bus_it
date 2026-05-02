from django.urls import re_path
from . import consumers

websocket_urlpatterns = [
    re_path(r'ws/bus-tracking/$', consumers.BusTrackingConsumer.as_asgi()),
] 