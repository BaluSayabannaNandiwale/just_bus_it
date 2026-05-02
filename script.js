// Trip Planning
document.getElementById('planTripBtn').addEventListener('click', function() {
    const source = document.getElementById('sourceLocation').value;
    const destination = document.getElementById('destinationLocation').value;

    if (!source || !destination) {
        alert('Please enter both source and destination locations');
        return;
    }

    // Simulate AI trip planning
    const tripDetails = planTrip(source, destination);
    
    // Update UI with trip details
    document.getElementById('distance').textContent = tripDetails.distance;
    document.getElementById('estimatedTime').textContent = tripDetails.estimatedTime;
    document.getElementById('fare').textContent = tripDetails.fare;
    
    // Update stops list
    const stopsList = document.getElementById('stopsList');
    stopsList.innerHTML = '';
    tripDetails.route.forEach(stop => {
        const li = document.createElement('li');
        li.textContent = stop;
        stopsList.appendChild(li);
    });
});

function planTrip(source, destination) {
    // Simulated route data
    const routes = {
        'Central Station-North Terminal': {
            distance: '12 km',
            estimatedTime: '35 minutes',
            fare: '$2.00',
            route: ['Central Station', 'Market Square', 'City Park', 'North Terminal']
        },
        'Central Station-South Terminal': {
            distance: '15 km',
            estimatedTime: '45 minutes',
            fare: '$2.50',
            route: ['Central Station', 'Downtown', 'Business District', 'South Terminal']
        }
    };

    const key = `${source}-${destination}`;
    return routes[key] || {
        distance: '10 km',
        estimatedTime: '30 minutes',
        fare: '$1.50',
        route: [source, 'Intermediate Stop', destination]
    };
}

// Handle smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Handle contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function switchModal(closeModalId, openModalId) {
    closeModal(closeModalId);
    openModal(openModalId);
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        closeModal(event.target.id);
    }
}

// Form Submissions
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');
    
    // Validate email format
    if (!validateEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }

    // Validate password
    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }
    
    // Add your login logic here
    console.log('Login attempt:', { email, password, remember });
    
    // For demo purposes, show success message
    showSuccess('Login successful! Welcome back.');
    closeModal('loginModal');
});

document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const terms = formData.get('terms');
    
    // Validate name
    if (name.length < 2) {
        showError('Please enter your full name');
        return;
    }

    // Validate email format
    if (!validateEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }

    // Validate phone number
    if (!validatePhone(phone)) {
        showError('Please enter a valid phone number');
        return;
    }

    // Validate password
    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }

    // Validate password match
    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }

    // Check terms acceptance
    if (!terms) {
        showError('Please accept the Terms & Conditions');
        return;
    }
    
    // Add your signup logic here
    console.log('Signup attempt:', { name, email, phone, password });
    
    // For demo purposes, show success message
    showSuccess('Account created successfully! Welcome to Just Bus It.');
    closeModal('signupModal');
});

// Helper functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^\+?[\d\s-]{10,}$/;
    return re.test(phone);
}

function showError(message) {
    const toast = document.createElement('div');
    toast.className = 'toast error';
    toast.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    showToast(toast);
}

function showSuccess(message) {
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    showToast(toast);
}

function showToast(toast) {
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }, 100);
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.backgroundColor = 'white';
        navbar.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
    }
});

// Function to open and run lalpari3 file
function openLalpari3() {
    window.open('http://127.0.0.1:5504/', '_blank');
}

// Function to open and run bus tracking system
function openBusTrackingSystem() {
    window.open('http://127.0.0.1:8000/', '_blank');
}

// Function to open AI Trip Planner
function openAIPlanner() {
    window.open('http://localhost:8501/', '_blank');
} 