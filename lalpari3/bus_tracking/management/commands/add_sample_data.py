from django.core.management.base import BaseCommand
from django.utils import timezone
from bus_tracking.models import BusStand, Bus
from datetime import time

class Command(BaseCommand):
    help = 'Adds sample data to the database'

    def handle(self, *args, **kwargs):
        # Create bus stands
        solapur_stand, created = BusStand.objects.get_or_create(
            name="Solapur Central Bus Stand",
            city="Solapur",
            state="Maharashtra"
        )
        self.stdout.write(self.style.SUCCESS(f'{"Created" if created else "Found"} bus stand: {solapur_stand.name}'))

        # Create buses
        buses_data = [
            {
                'bus_number': 'SOL-101',
                'route_name': 'Solapur - Pune Express',
                'platform_number': 'A1',
                'via_points': 'Barshi, Osmanabad, Ahmednagar',
                'arrival_time': time(7, 30),  # 7:30 AM
                'departure_time': time(8, 0),  # 8:00 AM
                'start_location': 'Solapur',
                'end_location': 'Pune'
            },
            {
                'bus_number': 'SOL-102',
                'route_name': 'Solapur - Mumbai Express',
                'platform_number': 'A2',
                'via_points': 'Pune, Lonavala, Thane',
                'arrival_time': time(8, 30),  # 8:30 AM
                'departure_time': time(9, 0),  # 9:00 AM
                'start_location': 'Solapur',
                'end_location': 'Mumbai'
            },
            {
                'bus_number': 'SOL-103',
                'route_name': 'Solapur - Bangalore Express',
                'platform_number': 'B1',
                'via_points': 'Gulbarga, Raichur, Bellary',
                'arrival_time': time(9, 30),  # 9:30 AM
                'departure_time': time(10, 0),  # 10:00 AM
                'start_location': 'Solapur',
                'end_location': 'Bangalore'
            },
            {
                'bus_number': 'SOL-104',
                'route_name': 'Solapur - Hyderabad Express',
                'platform_number': 'B2',
                'via_points': 'Gulbarga, Bidar, Medak',
                'arrival_time': time(10, 30),  # 10:30 AM
                'departure_time': time(11, 0),  # 11:00 AM
                'start_location': 'Solapur',
                'end_location': 'Hyderabad'
            },
            {
                'bus_number': 'SOL-105',
                'route_name': 'Solapur - Nagpur Express',
                'platform_number': 'C1',
                'via_points': 'Akola, Wardha, Butibori',
                'arrival_time': time(11, 30),  # 11:30 AM
                'departure_time': time(12, 0),  # 12:00 PM
                'start_location': 'Solapur',
                'end_location': 'Nagpur'
            },
            {
                'bus_number': 'SOL-106',
                'route_name': 'Solapur - Kolhapur Express',
                'platform_number': 'C2',
                'via_points': 'Sangli, Miraj, Ichalkaranji',
                'arrival_time': time(12, 30),  # 12:30 PM
                'departure_time': time(13, 0),  # 1:00 PM
                'start_location': 'Solapur',
                'end_location': 'Kolhapur'
            },
            {
                'bus_number': 'SOL-107',
                'route_name': 'Solapur - Aurangabad Express',
                'platform_number': 'D1',
                'via_points': 'Osmanabad, Beed, Paithan',
                'arrival_time': time(13, 30),  # 1:30 PM
                'departure_time': time(14, 0),  # 2:00 PM
                'start_location': 'Solapur',
                'end_location': 'Aurangabad'
            },
            {
                'bus_number': 'SOL-108',
                'route_name': 'Solapur - Nashik Express',
                'platform_number': 'D2',
                'via_points': 'Ahmednagar, Shirdi, Sinnar',
                'arrival_time': time(14, 30),  # 2:30 PM
                'departure_time': time(15, 0),  # 3:00 PM
                'start_location': 'Solapur',
                'end_location': 'Nashik'
            }
        ]

        for bus_data in buses_data:
            bus, created = Bus.objects.get_or_create(
                bus_number=bus_data['bus_number'],
                defaults={
                    'route_name': bus_data['route_name'],
                    'bus_stand': solapur_stand,
                    'platform_number': bus_data['platform_number'],
                    'via_points': bus_data['via_points'],
                    'arrival_time': bus_data['arrival_time'],
                    'departure_time': bus_data['departure_time'],
                    'start_location': bus_data['start_location'],
                    'end_location': bus_data['end_location']
                }
            )
            self.stdout.write(self.style.SUCCESS(f'{"Created" if created else "Found"} bus: {bus.bus_number}'))

        # Verify data
        total_buses = Bus.objects.count()
        self.stdout.write(self.style.SUCCESS(f'Total buses in database: {total_buses}')) 