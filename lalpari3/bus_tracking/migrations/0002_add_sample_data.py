from django.db import migrations

def add_sample_data(apps, schema_editor):
    Bus = apps.get_model('bus_tracking', 'Bus')
    BusStop = apps.get_model('bus_tracking', 'BusStop')
    BusLocation = apps.get_model('bus_tracking', 'BusLocation')

    # Create Solapur Bus Stand
    solapur_stand = BusStop.objects.create(
        name='Solapur Bus Stand',
        location='Solapur, Maharashtra',
        latitude=17.6595,
        longitude=75.9064
    )

    # Create sample buses
    buses = [
        {
            'bus_number': 'SOL-101',
            'route_name': 'Solapur - Pune Express',
            'start_location': 'Solapur',
            'end_location': 'Pune',
            'platform': 'A1'
        },
        {
            'bus_number': 'SOL-102',
            'route_name': 'Solapur - Mumbai Express',
            'start_location': 'Solapur',
            'end_location': 'Mumbai',
            'platform': 'A2'
        },
        {
            'bus_number': 'SOL-103',
            'route_name': 'Solapur - Bangalore Express',
            'start_location': 'Solapur',
            'end_location': 'Bangalore',
            'platform': 'B1'
        },
        {
            'bus_number': 'SOL-104',
            'route_name': 'Solapur - Hyderabad Express',
            'start_location': 'Solapur',
            'end_location': 'Hyderabad',
            'platform': 'B2'
        }
    ]

    for bus_data in buses:
        bus = Bus.objects.create(
            bus_number=bus_data['bus_number'],
            route_name=bus_data['route_name'],
            start_location=bus_data['start_location'],
            end_location=bus_data['end_location']
        )
        
        BusLocation.objects.create(
            bus=bus,
            current_stop=solapur_stand,
            is_arrived=True,
            platform_number=bus_data['platform']
        )

def remove_sample_data(apps, schema_editor):
    BusStop = apps.get_model('bus_tracking', 'BusStop')
    BusStop.objects.filter(name='Solapur Bus Stand').delete()

class Migration(migrations.Migration):
    dependencies = [
        ('bus_tracking', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(add_sample_data, remove_sample_data),
    ] 