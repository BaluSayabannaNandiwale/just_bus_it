from rest_framework import serializers
from .models import Bus, BusStop, Route, BusLocation, BusSchedule

class BusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bus
        fields = '__all__'

class BusStopSerializer(serializers.ModelSerializer):
    class Meta:
        model = BusStop
        fields = '__all__'

class RouteSerializer(serializers.ModelSerializer):
    bus = BusSerializer(read_only=True)
    stop = BusStopSerializer(read_only=True)

    class Meta:
        model = Route
        fields = '__all__'

class BusLocationSerializer(serializers.ModelSerializer):
    bus = BusSerializer(read_only=True)
    current_stop = BusStopSerializer(read_only=True)
    next_stop = BusStopSerializer(read_only=True)

    class Meta:
        model = BusLocation
        fields = '__all__'

class BusScheduleSerializer(serializers.ModelSerializer):
    bus = BusSerializer(read_only=True)
    stop = BusStopSerializer(read_only=True)

    class Meta:
        model = BusSchedule
        fields = '__all__' 