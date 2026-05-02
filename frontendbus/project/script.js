// Bus data structure
let buses = [
    { id: 1, route: "Route 1: Downtown Express", status: "On Time", location: 45, eta: 15 },
    { id: 2, route: "Route 2: Airport Shuttle", status: "Delayed", location: 30, eta: 25 },
    { id: 3, route: "Route 3: University Loop", status: "On Time", location: 75, eta: 8 },
    { id: 4, route: "Route 4: Shopping Mall Express", status: "On Time", location: 20, eta: 20 },
    { id: 5, route: "Route 5: Hospital Shuttle", status: "Delayed", location: 60, eta: 12 }
];

// DOM Elements
const busContainer = document.getElementById('busContainer');
const searchResult = document.getElementById('searchResult');
const searchResultContent = document.getElementById('searchResultContent');
const closeBtn = document.querySelector('.close');
const updateForm = document.getElementById('updateForm');

// Initialize the display
function initializeDisplay() {
    displayAllBuses();
    setupEventListeners();
}

// Display all buses
function displayAllBuses() {
    busContainer.innerHTML = '';
    buses.forEach(bus => {
        const busCard = createBusCard(bus);
        busContainer.appendChild(busCard);
    });
}

// Create a bus card element
function createBusCard(bus) {
    const card = document.createElement('div');
    card.className = 'bus-card';
    card.innerHTML = `
        <h3>Bus ${bus.id}</h3>
        <div class="bus-info">
            <p><strong>Route:</strong> ${bus.route}</p>
            <p><strong>Status:</strong> <span class="status-${bus.status.toLowerCase().replace(' ', '-')}">${bus.status}</span></p>
            <p><strong>Location:</strong> ${bus.location}%</p>
            <p><strong>ETA:</strong> ${bus.eta} minutes</p>
        </div>
    `;
    return card;
}

// Search for a bus
function searchBus() {
    const searchInput = document.getElementById('busSearch');
    const busId = parseInt(searchInput.value);
    
    if (isNaN(busId)) {
        alert('Please enter a valid bus ID');
        return;
    }

    const bus = buses.find(b => b.id === busId);
    if (bus) {
        showSearchResult(bus);
    } else {
        alert('Bus not found');
    }
}

// Show search result in modal
function showSearchResult(bus) {
    searchResultContent.innerHTML = `
        <p><strong>Bus ID:</strong> ${bus.id}</p>
        <p><strong>Route:</strong> ${bus.route}</p>
        <p><strong>Status:</strong> <span class="status-${bus.status.toLowerCase().replace(' ', '-')}">${bus.status}</span></p>
        <p><strong>Location:</strong> ${bus.location}%</p>
        <p><strong>ETA:</strong> ${bus.eta} minutes</p>
    `;
    searchResult.style.display = 'block';
}

// Update bus information
function updateBus(event) {
    event.preventDefault();
    
    const busId = parseInt(document.getElementById('updateBusId').value);
    const location = parseInt(document.getElementById('updateLocation').value);
    const eta = parseInt(document.getElementById('updateETA').value);
    const status = document.getElementById('updateStatus').value;

    if (location < 0 || location > 100) {
        alert('Location must be between 0 and 100');
        return;
    }

    const busIndex = buses.findIndex(b => b.id === busId);
    if (busIndex === -1) {
        alert('Bus not found');
        return;
    }

    buses[busIndex] = {
        ...buses[busIndex],
        location,
        eta,
        status
    };

    displayAllBuses();
    updateForm.reset();
    alert('Bus information updated successfully!');
}

// Setup event listeners
function setupEventListeners() {
    // Close modal when clicking the close button
    closeBtn.addEventListener('click', () => {
        searchResult.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === searchResult) {
            searchResult.style.display = 'none';
        }
    });

    // Handle form submission
    updateForm.addEventListener('submit', updateBus);
}

// Initialize the application
initializeDisplay(); 