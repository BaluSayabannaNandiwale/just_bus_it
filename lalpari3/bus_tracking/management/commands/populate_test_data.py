from django.core.management.base import BaseCommand
from bus_tracking.models import Bus, BusStop, Route
from django.utils import timezone

class Command(BaseCommand):
    help = 'Populates the database with test data'

    def handle(self, *args, **kwargs):
        # Create buses
        buses = [
            Bus.objects.create(
                bus_number='B001',
                route_name='City Express',
                start_location='Downtown',
                end_location='Airport'
            ),
            Bus.objects.create(
                bus_number='B002',
                route_name='Metro Link',
                start_location='Central Station',
                end_location='Shopping Mall'
            ),
            Bus.objects.create(
                bus_number='B003',
                route_name='University Line',
                start_location='University',
                end_location='Tech Park'
            ),
            # Add Pune-Solapur buses
            Bus.objects.create(
                bus_number='MS01',
                route_name='Pune-Solapur Express',
                start_location='Pune',
                end_location='Solapur'
            ),
            Bus.objects.create(
                bus_number='MS02',
                route_name='Pune-Solapur Superfast',
                start_location='Pune',
                end_location='Solapur'
            ),
            Bus.objects.create(
                bus_number='MS03',
                route_name='Pune-Solapur AC Sleeper',
                start_location='Pune',
                end_location='Solapur'
            ),
        ]

        # Create bus stops
        stops = [
            BusStop.objects.create(
                name='Downtown Terminal',
                location='Downtown Central',
                latitude=40.7128,
                longitude=-74.0060
            ),
            BusStop.objects.create(
                name='Airport Terminal',
                location='International Airport',
                latitude=40.6413,
                longitude=-73.7781
            ),
            BusStop.objects.create(
                name='Central Station',
                location='City Center',
                latitude=40.7505,
                longitude=-73.9934
            ),
            BusStop.objects.create(
                name='Shopping Mall',
                location='Mall Complex',
                latitude=40.7589,
                longitude=-73.9851
            ),
            BusStop.objects.create(
                name='University Campus',
                location='University Area',
                latitude=40.7291,
                longitude=-73.9965
            ),
            BusStop.objects.create(
                name='Tech Park',
                location='Technology Park',
                latitude=40.7527,
                longitude=-73.9772
            ),
            # Add Pune-Solapur stops
            BusStop.objects.create(
                name='Pune Bus Station',
                location='Pune Central',
                latitude=18.5204,
                longitude=73.8567
            ),
            BusStop.objects.create(
                name='Hadapsar',
                location='Pune Hadapsar',
                latitude=18.5089,
                longitude=73.9259
            ),
            BusStop.objects.create(
                name='Solapur Bus Station',
                location='Solapur Central',
                latitude=17.6599,
                longitude=75.9064
            ),
        ]

        # Create routes
        routes = [
            # Existing routes
            Route.objects.create(bus=buses[0], stop=stops[0], order=1, estimated_time=0),
            Route.objects.create(bus=buses[0], stop=stops[1], order=2, estimated_time=30),
            Route.objects.create(bus=buses[1], stop=stops[2], order=1, estimated_time=0),
            Route.objects.create(bus=buses[1], stop=stops[3], order=2, estimated_time=20),
            Route.objects.create(bus=buses[2], stop=stops[4], order=1, estimated_time=0),
            Route.objects.create(bus=buses[2], stop=stops[5], order=2, estimated_time=25),

            # Pune-Solapur routes for MS01
            Route.objects.create(bus=buses[3], stop=stops[6], order=1, estimated_time=0),
            Route.objects.create(bus=buses[3], stop=stops[7], order=2, estimated_time=30),
            Route.objects.create(bus=buses[3], stop=stops[8], order=3, estimated_time=240),

            # Pune-Solapur routes for MS02
            Route.objects.create(bus=buses[4], stop=stops[6], order=1, estimated_time=0),
            Route.objects.create(bus=buses[4], stop=stops[7], order=2, estimated_time=25),
            Route.objects.create(bus=buses[4], stop=stops[8], order=3, estimated_time=220),

            # Pune-Solapur routes for MS03
            Route.objects.create(bus=buses[5], stop=stops[6], order=1, estimated_time=0),
            Route.objects.create(bus=buses[5], stop=stops[7], order=2, estimated_time=35),
            Route.objects.create(bus=buses[5], stop=stops[8], order=3, estimated_time=250),
        ]

        self.stdout.write(self.style.SUCCESS('Successfully populated test data')) 