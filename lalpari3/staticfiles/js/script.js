let map;
let markers = [];
let directionsService;
let directionsRenderer;

// Initialize the map
function initMap() {
    // Center on India by default
    const defaultCenter = { lat: 18.5204, lng: 73.8567 }; // Pune coordinates
    
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 8,
        center: defaultCenter,
    });
    
    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer({
        map: map,
        suppressMarkers: true // We'll add our own markers
    });
}

// Clear existing markers from the map
function clearMarkers() {
    markers.forEach(marker => marker.setMap(null));
    markers = [];
    if (directionsRenderer) {
        directionsRenderer.setMap(null);
    }
}

// Add a marker to the map
function addMarker(position, title, icon) {
    const marker = new google.maps.Marker({
        position,
        map,
        title,
        icon: icon || null
    });
    markers.push(marker);
    return marker;
}

// Update map with route information
function updateMap(routeData) {
    clearMarkers();
    
    if (!routeData || !routeData.length) return;
    
    const route = routeData[0];
    const stops = route.stops || [];
    
    // Add markers for each stop
    stops.forEach((stop, index) => {
        const position = {
            lat: parseFloat(stop.latitude),
            lng: parseFloat(stop.longitude)
        };
        
        let icon = null;
        if (index === 0) {
            icon = 'http://maps.google.com/mapfiles/ms/icons/green-dot.png'; // Start
        } else if (index === stops.length - 1) {
            icon = 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'; // End
        } else {
            icon = 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'; // Intermediate
        }
        
        addMarker(position, stop.name, icon);
    });
    
    // Draw route line between stops
    if (stops.length >= 2) {
        const origin = stops[0];
        const destination = stops[stops.length - 1];
        const waypoints = stops.slice(1, -1).map(stop => ({
            location: new google.maps.LatLng(stop.latitude, stop.longitude),
            stopover: true
        }));
        
        const request = {
            origin: new google.maps.LatLng(origin.latitude, origin.longitude),
            destination: new google.maps.LatLng(destination.latitude, destination.longitude),
            waypoints: waypoints,
            travelMode: google.maps.TravelMode.DRIVING
        };
        
        directionsService.route(request, (result, status) => {
            if (status === 'OK') {
                directionsRenderer.setMap(map);
                directionsRenderer.setDirections(result);
                
                // Fit map to show all markers
                const bounds = new google.maps.LatLngBounds();
                stops.forEach(stop => {
                    bounds.extend(new google.maps.LatLng(stop.latitude, stop.longitude));
                });
                map.fitBounds(bounds);
            }
        });
    }
}

// Show error message
function showError(message) {
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    
    const busDetails = document.querySelector('.bus-details');
    busDetails.insertBefore(errorDiv, busDetails.firstChild);
}

// Update bus details in the UI
function updateBusDetails(data) {
    if (!data) return;
    
    const busNo = document.getElementById('bus-no');
    const route = document.getElementById('route');
    const platformNo = document.getElementById('platform-no');
    const time = document.getElementById('time');
    
    if (data.bus) {
        busNo.textContent = data.bus.bus_number || 'N/A';
        route.textContent = `${data.bus.start_location} - ${data.bus.end_location}`;
    }
    
    platformNo.textContent = data.platform_number || 'N/A';
    
    if (data.timestamp) {
        const date = new Date(data.timestamp);
        time.textContent = date.toLocaleTimeString();
    }
    
    // Remove any existing error messages
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

// Fetch bus details from the API
async function fetchBusDetails(city, destination) {
    try {
        const response = await fetch(`/api/routes/search_routes/?start=${encodeURIComponent(city)}&end=${encodeURIComponent(destination)}`);
        const data = await response.json();
        
        if (!response.ok) {
            if (response.status === 404) {
                showError('No bus routes found for this journey');
            } else {
                showError(data.error || 'Failed to fetch route details');
            }
            return;
        }
        
        if (!data || data.length === 0) {
            showError('No bus routes found for this journey');
            return;
        }
        
        // Update the map with the route data
        updateMap(data);
        
        // Update bus details
        const route = data[0];
        updateBusDetails({
            bus: route.bus,
            platform_number: route.platform_number || 'N/A',
            timestamp: new Date().toISOString()
        });
        
    } catch (error) {
        console.error('Error:', error);
        showError('Failed to fetch bus details. Please try again later.');
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Google Map
    initMap();
    
    // Set up form submission
    const searchForm = document.querySelector('#searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const cityName = document.querySelector('#city_name').value;
            const destination = document.querySelector('#destination').value;
            fetchBusDetails(cityName, destination);
        });
    }
}); 