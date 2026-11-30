
/* ==========================================
   MARKETPULSE - DAILY MARKET RATES
   JavaScript Functionality
========================================== */

// MARKET PRODUCT DATA
// Sample prices for demonstration.
// Replace with verified market data before publishing.

let marketData = [
    {
        name: "Tomato",
        category: "Vegetables",
        location: "Coimbatore",
        unit: "1 Kg",
        price: 30,
        previousPrice: 28
    },
    {
        name: "Potato",
        category: "Vegetables",
        location: "Salem",
        unit: "1 Kg",
        price: 35,
        previousPrice: 38
    },
    {
        name: "Onion",
        category: "Vegetables",
        location: "Chennai",
        unit: "1 Kg",
        price: 40,
        previousPrice: 35
    },
    {
        name: "Carrot",
        category: "Vegetables",
        location: "Coimbatore",
        unit: "1 Kg",
        price: 45,
        previousPrice: 42
    },
    {
        name: "Apple",
        category: "Fruits",
        location: "Chennai",
        unit: "1 Kg",
        price: 160,
        previousPrice: 150
    },
    {
        name: "Banana",
        category: "Fruits",
        location: "Salem",
        unit: "1 Dozen",
        price: 50,
        previousPrice: 55
    },
    {
        name: "Orange",
        category: "Fruits",
        location: "Coimbatore",
        unit: "1 Kg",
        price: 90,
        previousPrice: 85
    },
    {
        name: "Rice",
        category: "Grains",
        location: "Chennai",
        unit: "1 Kg",
        price: 65,
        previousPrice: 62
    },
    {
        name: "Wheat",
        category: "Grains",
        location: "Salem",
        unit: "1 Kg",
        price: 45,
        previousPrice: 47
    },
    {
        name: "Green Gram",
        category: "Grains",
        location: "Coimbatore",
        unit: "1 Kg",
        price: 110,
        previousPrice: 105
    },
    {
        name: "Red Chilli",
        category: "Spices",
        location: "Salem",
        unit: "1 Kg",
        price: 180,
        previousPrice: 170
    },
    {
        name: "Turmeric",
        category: "Spices",
        location: "Erode",
        unit: "1 Kg",
        price: 140,
        previousPrice: 145
    }
];


// GET HTML ELEMENTS

const tableBody = document.getElementById("market-table-body");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const totalProducts = document.getElementById("total-products");
const lastUpdated = document.getElementById("last-updated");
const currentDate = document.getElementById("current-date");
const refreshButton = document.getElementById("refresh-btn");


// DISPLAY CURRENT DATE

function updateDate() {

    const today = new Date();

    currentDate.textContent = today.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}


// UPDATE LAST UPDATED TIME

function updateLastUpdated() {

    const now = new Date();

    lastUpdated.textContent = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
    });
}


// GET PRICE STATUS

function getPriceStatus(current, previous) {

    if (current > previous) {
        return `
            <span style="color:#e58b35;font-weight:700;">
                ↑ Increased
            </span>
        `;
    }

    if (current < previous) {
        return `
            <span style="color:#159767;font-weight:700;">
                ↓ Decreased
            </span>
        `;
    }

    return `
        <span style="color:#82918b;font-weight:700;">
            — No Change
        </span>
    `;
}


// DISPLAY MARKET PRODUCTS

function displayMarketData(data) {

    tableBody.innerHTML = "";

    if (data.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;padding:30px;">
                    No products found.
                </td>
            </tr>
        `;

        return;
    }

    data.forEach(product => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = product.name;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = product.category;

        const locationCell = document.createElement("td");
        locationCell.textContent = product.location;

        const unitCell = document.createElement("td");
        unitCell.textContent = product.unit;

        const priceCell = document.createElement("td");
        priceCell.textContent = "₹" + product.price;

        const statusCell = document.createElement("td");
        statusCell.innerHTML = getPriceStatus(
            product.price,
            product.previousPrice
        );

        row.append(
            nameCell,
            categoryCell,
            locationCell,
            unitCell,
            priceCell,
            statusCell
        );

        tableBody.appendChild(row);

    });
}


// UPDATE TOTAL PRODUCTS

function updateStatistics() {

    totalProducts.textContent = marketData.length;

}


// SEARCH AND FILTER PRODUCTS

function filterMarketData() {

    const searchValue = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredData = marketData.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.location.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayMarketData(filteredData);

}


// SEARCH EVENT

searchInput.addEventListener("input", filterMarketData);


// CATEGORY FILTER EVENT

categoryFilter.addEventListener("change", filterMarketData);


// CATEGORY CARD SELECTION

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        categoryFilter.value = category;

        filterMarketData();

        document.getElementById("market-rates").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// REFRESH MARKET DATA DISPLAY

refreshButton.addEventListener("click", () => {

    refreshButton.disabled = true;
    refreshButton.style.opacity = "0.6";

    const icon = refreshButton.querySelector("i");

    if (icon) {
        icon.style.animation = "spin 1s linear infinite";
    }

    setTimeout(() => {

        displayMarketData(marketData);
        updateStatistics();
        updateLastUpdated();

        searchInput.value = "";
        categoryFilter.value = "All";

        refreshButton.disabled = false;
        refreshButton.style.opacity = "1";

        if (icon) {
            icon.style.animation = "";
        }

    }, 500);

});


// INITIALIZE WEBSITE

function initializeWebsite() {

    updateDate();

    updateLastUpdated();

    updateStatistics();

    displayMarketData(marketData);

}


// START WEBSITE

initializeWebsite();
