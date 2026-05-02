from django.db import models
from django.utils import timezone

class BusStand(models.Model):
    name = models.CharField(max_length=100)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    total_platforms = models.IntegerField(default=10)

    def __str__(self):
        return f"{self.name} ({self.city}, {self.state})"

class Bus(models.Model):
    bus_number = models.CharField(max_length=20, unique=True)
    route_name = models.CharField(max_length=200)
    bus_stand = models.ForeignKey(BusStand, on_delete=models.CASCADE, null=True, blank=True)
    platform_number = models.CharField(max_length=10, null=True, blank=True)
    via_points = models.TextField(blank=True)
    arrival_time = models.TimeField(null=True, blank=True)
    departure_time = models.TimeField(null=True, blank=True)
    start_location = models.CharField(max_length=100)
    end_location = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.bus_number}: {self.route_name}"

    @classmethod
    def search_routes(cls, start_location, end_location):
        return cls.objects.filter(
            start_location__icontains=start_location,
            end_location__icontains=end_location
        )

class BusStop(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=200)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Route(models.Model):
    bus = models.ForeignKey(Bus, on_delete=models.CASCADE, related_name='routes')
    stop = models.ForeignKey(BusStop, on_delete=models.CASCADE)
    order = models.IntegerField()
    estimated_time = models.IntegerField(help_text="Estimated time in minutes from start")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['bus', 'stop']
        ordering = ['order']

    def __str__(self):
        return f"{self.bus.bus_number} - {self.stop.name}"

class BusLocation(models.Model):
    bus = models.ForeignKey(Bus, on_delete=models.CASCADE, related_name='locations')
    current_stop = models.ForeignKey(BusStop, on_delete=models.CASCADE)
    is_arrived = models.BooleanField(default=False)
    timestamp = models.DateTimeField(default=timezone.now)
    platform_number = models.CharField(max_length=10, null=True, blank=True)
    next_stop = models.ForeignKey(BusStop, on_delete=models.CASCADE, related_name='next_stops', null=True, blank=True)
    estimated_arrival = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):
        return f"{self.bus.bus_number} at {self.current_stop.name}"

class BusSchedule(models.Model):
    bus = models.ForeignKey(Bus, on_delete=models.CASCADE, related_name='schedules')
    stop = models.ForeignKey(BusStop, on_delete=models.CASCADE)
    arrival_time = models.TimeField()
    departure_time = models.TimeField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['arrival_time']

    def __str__(self):
        return f"{self.bus.bus_number} - {self.stop.name} ({self.arrival_time})" 