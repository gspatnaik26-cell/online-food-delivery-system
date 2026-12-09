
// Store restaurant data
let restaurants = [];

// Function to load restaurants from JSON file
async function loadRestaurants() {

    const loadBtn = document.getElementById("loadBtn");
    const container = document.getElementById("restaurantContainer");
    const status = document.getElementById("statusMessage");

    try {

        // Show loading message
        loadBtn.disabled = true;
        loadBtn.innerText = "Loading...";
        status.innerText = "Fetching restaurant details...";

        // Fetch JSON data
        const response = await fetch("restaurants.json");

        // Check response
        if (!response.ok) {
            throw new Error("Unable to fetch restaurant data.");
        }

        // Convert response into JSON
        restaurants = await response.json();

        // Display restaurant details
        displayRestaurants(restaurants);

        // Update statistics
        updateStatistics();

        status.innerText = "Restaurants loaded successfully!";

    }
    catch (error) {

        // Handle errors
        container.innerHTML = `
            <div class="empty-message">
                <span>⚠️</span>
                <h3>Something went wrong!</h3>
                <p>${error.message}</p>
            </div>
        `;

        status.innerText = "Error loading restaurant details.";

        console.error("Error:", error);

    }
    finally {

        // Enable button again
        loadBtn.disabled = false;
        loadBtn.innerText = "⟳ Load Restaurants";

    }
}


// Function to display restaurant cards

function displayRestaurants(data) {

    const container = document.getElementById("restaurantContainer");

    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                <span>🔍</span>
                <h3>No Restaurants Found</h3>
                <p>Try another search or category.</p>
            </div>
        `;
        return;
    }

    // Restaurant images
    const restaurantImages = {
        "Spice Garden":
        "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700&auto=format&fit=crop",

        "Food Palace":
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&auto=format&fit=crop",

        "Pizza Corner":
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&auto=format&fit=crop",

        "Tasty Bites":
        "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700&auto=format&fit=crop",

        "Green Leaf":
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&auto=format&fit=crop"
    };

    data.forEach((restaurant) => {

        const card = document.createElement("div");
        card.className = "restaurant-card";

        // Restaurant image
        const imageBox = document.createElement("div");
        imageBox.className = "restaurant-image";

        const image = document.createElement("img");

        image.src = restaurantImages[restaurant.name] ||
            "https://images.unsplash.com/photo-1547592180-85f173990554?w=700&auto=format&fit=crop";

        image.alt = restaurant.name;
        image.loading = "lazy";

        imageBox.appendChild(image);

        // Restaurant information
        const details = document.createElement("div");
        details.className = "restaurant-details";

        const name = document.createElement("h3");
        name.textContent = restaurant.name;

        const category = document.createElement("span");
        category.className = "category-badge";
        category.textContent = restaurant.category;

        const location = document.createElement("p");
        location.className = "location";
        location.textContent = "📍 " + restaurant.location;

        const bottom = document.createElement("div");
        bottom.className = "card-bottom";

        const availability = document.createElement("span");
        availability.className = "available";
        availability.textContent = "● Available";

        const explore = document.createElement("span");
        explore.className = "explore-text";
        explore.textContent = "Explore →";

        bottom.appendChild(availability);
        bottom.appendChild(explore);

        details.appendChild(name);
        details.appendChild(category);
        details.appendChild(location);
        details.appendChild(bottom);

        card.appendChild(imageBox);
        card.appendChild(details);

        container.appendChild(card);

    });
}


// Function to update dashboard statistics
function updateStatistics() {

    const categories = new Set(
        restaurants.map(r => r.category)
    );

    const locations = new Set(
        restaurants.map(r => r.location)
    );

    document.getElementById("totalRestaurants").innerText =
        restaurants.length.toString().padStart(2, "0");

    document.getElementById("totalCategories").innerText =
        categories.size.toString().padStart(2, "0");

    document.getElementById("totalLocations").innerText =
        locations.size.toString().padStart(2, "0");

}


// Search restaurant functionality
document.getElementById("searchInput").addEventListener(
    "input",
    function () {

        const searchValue = this.value.toLowerCase();

        const filteredRestaurants = restaurants.filter(
            restaurant =>
                restaurant.name.toLowerCase().includes(searchValue) ||
                restaurant.location.toLowerCase().includes(searchValue)
        );

        applyCategoryFilter(filteredRestaurants);

    }
);


// Category filter functionality
document.getElementById("categoryFilter").addEventListener(
    "change",
    function () {

        applyCategoryFilter(restaurants);

    }
);


// Apply search and category filters together
function applyCategoryFilter(data) {

    const categoryValue =
        document.getElementById("categoryFilter").value;

    const searchValue =
        document.getElementById("searchInput").value.toLowerCase();

    const filteredData = data.filter(restaurant => {

        const matchesCategory =
            categoryValue === "all" ||
            restaurant.category === categoryValue;

        const matchesSearch =
            restaurant.name.toLowerCase().includes(searchValue) ||
            restaurant.location.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;

    });

    displayRestaurants(filteredData);

}
