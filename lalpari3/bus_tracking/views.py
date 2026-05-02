from django.shortcuts import render
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.utils import timezone
from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync
from .models import Bus, BusStop, Route, BusLocation, BusSchedule, BusStand
from .serializers import (
    BusSerializer, BusStopSerializer, RouteSerializer,
    BusLocationSerializer, BusScheduleSerializer
)
from django.http import JsonResponse
from django.db.models import Prefetch
from django.core.exceptions import ObjectDoesNotExist

def home(request):
    return render(request, 'home.html')

class BusViewSet(viewsets.ModelViewSet):
    queryset = Bus.objects.all()
    serializer_class = BusSerializer
    permission_classes = [AllowAny]

    @action(detail=True, methods=['get'])
    def current_location(self, request, pk=None):
        bus = self.get_object()
        try:
            location = bus.locations.first()
            serializer = BusLocationSerializer(location)
            return Response(serializer.data)
        except BusLocation.DoesNotExist:
            return Response({'error': 'No location data available'}, 
                          status=status.HTTP_404_NOT_FOUND)

    @action(detail=True, methods=['get'])
    def route_details(self, request, pk=None):
        bus = self.get_object()
        routes = bus.routes.all()
        serializer = RouteSerializer(routes, many=True)
        return Response(serializer.data)

class BusStopViewSet(viewsets.ModelViewSet):
    queryset = BusStop.objects.all()
    serializer_class = BusStopSerializer
    permission_classes = [AllowAny]

    @action(detail=True, methods=['get'])
    def upcoming_buses(self, request, pk=None):
        stop = self.get_object()
        current_time = timezone.now().time()
        schedules = BusSchedule.objects.filter(
            stop=stop,
            arrival_time__gte=current_time,
            is_active=True
        ).order_by('arrival_time')[:5]
        serializer = BusScheduleSerializer(schedules, many=True)
        return Response(serializer.data)

class BusLocationViewSet(viewsets.ModelViewSet):
    queryset = BusLocation.objects.all()
    serializer_class = BusLocationSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        
        # Send WebSocket notification
        channel_layer = get_channel_layer()
        async_to_sync(channel_layer.group_send)(
            "bus_updates",
            {
                "type": "bus_location_update",
                "message": serializer.data
            }
        )
        
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=['get'])
    def active_buses(self, request):
        active_locations = BusLocation.objects.filter(
            timestamp__gte=timezone.now() - timezone.timedelta(minutes=5)
        )
        serializer = self.get_serializer(active_locations, many=True)
        return Response(serializer.data)

class RouteViewSet(viewsets.ModelViewSet):
    queryset = Route.objects.all()
    serializer_class = RouteSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def search_routes(self, request):
        start_location = request.query_params.get('start')
        end_location = request.query_params.get('end')
        
        if not start_location or not end_location:
            return Response(
                {'error': 'Start and end locations are required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        buses = Bus.search_routes(start_location, end_location)
        
        if not buses.exists():
            return Response(
                {'message': 'No routes found for the given locations'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Get all routes for these buses
        routes_data = []
        for bus in buses:
            routes = Route.objects.filter(bus=bus).order_by('order')
            if routes.exists():
                route_data = {
                    'bus': BusSerializer(bus).data,
                    'stops': [],
                    'platform_number': routes.first().platform_number if hasattr(routes.first(), 'platform_number') else None
                }
                
                for route in routes:
                    stop_data = BusStopSerializer(route.stop).data
                    stop_data['estimated_time'] = route.estimated_time
                    route_data['stops'].append(stop_data)
                
                routes_data.append(route_data)
        
        return Response(routes_data)

class BusScheduleViewSet(viewsets.ModelViewSet):
    queryset = BusSchedule.objects.all()
    serializer_class = BusScheduleSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def today_schedule(self, request):
        bus_number = request.query_params.get('bus_number')
        if not bus_number:
            return Response(
                {'error': 'Bus number is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        schedules = BusSchedule.objects.filter(
            bus__bus_number=bus_number,
            is_active=True
        ).order_by('arrival_time')
        
        serializer = self.get_serializer(schedules, many=True)
        return Response(serializer.data)

def bus_stand_search(request):
    return render(request, 'bus_stand_search.html')

def get_bus_stand_buses(request, bus_stand_name):
    try:
        # Case-insensitive search for bus stand
        bus_stand = BusStand.objects.filter(name__icontains=bus_stand_name).first()
        
        if not bus_stand:
            print(f"Bus stand not found: {bus_stand_name}")
            return JsonResponse({'error': 'Bus stand not found'}, status=404)
            
        print(f"Found bus stand: {bus_stand.name}")
        
        # Get all buses for this bus stand
        buses = Bus.objects.filter(bus_stand=bus_stand)
        print(f"Found {buses.count()} buses at {bus_stand.name}")
        
        buses_data = [{
            'bus_number': bus.bus_number,
            'route_name': bus.route_name,
            'platform_number': bus.platform_number,
            'via_points': bus.via_points or 'Direct Route',
            'arrival_time': bus.arrival_time.strftime('%I:%M %p') if bus.arrival_time else 'N/A',
            'departure_time': bus.departure_time.strftime('%I:%M %p') if bus.departure_time else 'N/A',
            'start_location': bus.start_location,
            'end_location': bus.end_location
        } for bus in buses]
        
        return JsonResponse({'buses': buses_data})
    except Exception as e:
        print(f"Error in get_bus_stand_buses: {str(e)}")
        return JsonResponse({'error': 'An error occurred while fetching bus data'}, status=500) 