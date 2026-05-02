document.addEventListener("DOMContentLoaded", function () {
    const searchBtn = document.getElementById("search-btn");
    const cityNameInput = document.getElementById("city-name");
    const destinationInput = document.getElementById("destination");
    const busDetails = document.querySelector(".bus-details");
    
    // Add loading state styles
    const style = document.createElement('style');
    style.textContent = `
        .loading {
            opacity: 0.7;
            pointer-events: none;
        }
        .loading::after {
            content: "Loading...";
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: #007BFF;
            font-weight: bold;
        }
    `;
    document.head.appendChild(style);

    // Add input validation
    function validateInput(input) {
        return input.length >= 2 && /^[a-zA-Z\s]+$/.test(input);
    }

    // Add error message display
    function showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = 'red';
        errorDiv.style.marginTop = '10px';
        errorDiv.textContent = message;
        
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        searchBtn.parentNode.appendChild(errorDiv);
    }

    searchBtn.addEventListener("click", async function () {
        const city = cityNameInput.value.trim();
        const destination = destinationInput.value.trim();
        
        // Clear previous error messages
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Input validation
        if (city === "" || destination === "") {
            showError("Please enter both city and destination");
            return;
        }
        
        if (!validateInput(city) || !validateInput(destination)) {
            showError("Please enter valid city and destination names (letters only)");
            return;
        }
        
        // Add loading state
        busDetails.classList.add('loading');
        
        try {
            await fetchBusDetails(city, destination);
        } catch (error) {
            showError("Failed to fetch bus details. Please try again later.");
            console.error('Error:', error);
        } finally {
            busDetails.classList.remove('loading');
        }
    });

    // Add enter key support
    [cityNameInput, destinationInput].forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    });

    async function fetchBusDetails(city, destination) {
        // Simulating a fetch request (Replace this with an actual API call if needed)
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    // Simulate random bus details
                    const busNumbers = ['123A', '456B', '789C', '101D'];
                    const platforms = ['1', '2', '3', '4', '5'];
                    const times = ['10:30 AM', '11:15 AM', '2:45 PM', '4:20 PM'];
                    
                    document.getElementById("bus-no").textContent = busNumbers[Math.floor(Math.random() * busNumbers.length)];
                    document.getElementById("route").textContent = `${city} - ${destination}`;
                    document.getElementById("platform-no").textContent = platforms[Math.floor(Math.random() * platforms.length)];
                    document.getElementById("time").textContent = times[Math.floor(Math.random() * times.length)];
                    
                    resolve();
                } catch (error) {
                    reject(error);
                }
            }, 1000);
        });
    }
});
