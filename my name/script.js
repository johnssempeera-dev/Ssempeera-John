/* =====================================
   NEPOWATCHES WEBSITE
   JavaScript functionality
===================================== */

// Product information from the original business catalogue.
const products = [
    {
        id: 1,
        name: "Omega Watch",
        category: "Watches",
        price: 130000,
        image: "pics/3eba562a4cf440739d80d2a7990b2eab(1).jpg"
    },
    {
        id: 2,
        name: "Patek Philippe Watch",
        category: "Watches",
        price: 150000,
        image: "pics/0f39723c75114cfa8b8b1906fcbbb0b8.jpg"
    },
    {
        id: 3,
        name: "Richard Mille Watch",
        category: "Watches",
        price: 135000,
        image: "pics/3fda7e584210441ea3f2aa0538e646b4.jpg"
    },
    {
        id: 4,
        name: "Grand Carrera Watch",
        category: "Watches",
        price: 180000,
        image: "pics/0f872027e20e4ddba6b2e0ec53671999.jpg"
    },
    {
        id: 5,
        name: "Danielle Wallington Watch",
        category: "Watches",
        price: 120000,
        image: "pics/3d36d405ae044ca9b93f88d7343d6d9d.jpg"
    },
    {
        id: 6,
        name: "Hannah Martin Watch",
        category: "Watches",
        price: 10000,
        image: "pics/IMG-20261111-WA0001.jpg"
    },
    {
        id: 7,
        name: "Poedagar Watch",
        category: "Watches",
        price: 100000,
        image: "pics/IMG-20261111-WA0002.jpg"
    },
    {
        id: 8,
        name: "Quartz Watch",
        category: "Watches",
        price: 105000,
        image: "pics/IMG-20261111-WA0013.jpg"
    },
    {
        id: 9,
        name: "Montblanc Package",
        category: "Packages",
        price: 165000,
        image: "pics/IMG-20261111-WA0023.jpg"
    },
    {
        id: 10,
        name: "Hublot Package",
        category: "Packages",
        price: 155000,
        image: "pics/IMG-20261111-WA0020.jpg"
    },
    {
        id: 11,
        name: "Poedagar Package",
        category: "Packages",
        price: 145000,
        image: "pics/IMG-20261111-WA0025.jpg"
    },
    {
        id: 12,
        name: "CRRJU Package",
        category: "Packages",
        price: 135000,
        image: "pics/IMG-20261111-WA0027.jpg"
    },
    {
        id: 13,
        name: "Chains and Bracelets",
        category: "Bracelets",
        price: 70000,
        image: "pics/IMG-20261111-WA0061.jpg"
    },
    {
        id: 14,
        name: "Fashion Chain",
        category: "Chains",
        price: 70000,
        image: "pics/IMG-20261111-WA0068.jpg"
    },
    {
        id: 15,
        name: "Fashion Accessories",
        category: "Bracelets",
        price: 70000,
        image: "pics/IMG-20261111-WA0058.jpg"
    },
    {
        id: 16,
        name: "Fashion Chain",
        category: "Chains",
        price: 125000,
        image: "pics/IMG-20261111-WA0059.jpg"
    }
    
];

// Website variables.
let selectedCategory = "All";
let searchText = "";

// Format prices in Uganda Shillings.
function formatMoney(amount) {
    return "UGX " + Number(amount).toLocaleString("en-UG");
}

// Determine which products belong on the current page.
function getPageProducts() {
    const page = window.location.pathname.toLowerCase();

    if (page.includes("watches.html")) {
        return products.filter(function(product) {
            return product.category === "Watches" ||
                   product.category === "Packages";
        });
    } else if (page.includes("accessories.html")) {
        return products.filter(function(product) {
            return product.category === "Bracelets" ||
                   product.category === "Chains";
        });
    } else {
        return [];
    }
}

// Display products on the webpage.
function displayProducts() {
    const productGrid = document.getElementById("productGrid");
    const emptyState = document.getElementById("emptyState");

    if (!productGrid) {
        return;
    }

    const pageProducts = getPageProducts();

    const filteredProducts = pageProducts.filter(function(product) {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");

        filteredProducts.forEach(function(product) {
            const card = document.createElement("article");

            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.image}"
                     alt="${product.name}">

                <div class="product-info">
                    <h3>${product.name}</h3>

                    <p>Category: ${product.category}</p>

                    <p class="price">
                        ${formatMoney(product.price)}
                    </p>

                    <button class="btn enquiry-button"
                            type="button"
                            data-id="${product.id}">
                        Enquire Now
                    </button>
                </div>
            `;

            productGrid.appendChild(card);
        });
    }
}

// FEATURE ONE: Search products.
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        searchText = searchInput.value.trim();
        displayProducts();
    });
}

// FEATURE TWO: Filter products by category.
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        filterButtons.forEach(function(item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        displayProducts();
    });
});

// Product enquiry through WhatsApp.
document.addEventListener("click", function(event) {

    if (event.target.classList.contains("enquiry-button")) {

        const productId = Number(event.target.dataset.id);

        const selectedProduct = products.find(function(product) {
            return product.id === productId;
        });

        if (selectedProduct) {

            const message =
                "Hello NEPOWATCHES, I am interested in " +
                selectedProduct.name +
                ". Its displayed price is " +
                formatMoney(selectedProduct.price) +
                ". Please provide more information.";

            const whatsappURL =
                "https://wa.me/256745935143?text=" +
                encodeURIComponent(message);

            window.open(whatsappURL, "_blank");
        } else {
            alert("Product not found. Please try again.");
        }
    }
});

// Contact form validation and WhatsApp messaging.
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("contactName").value.trim();

        const phone =
            document.getElementById("contactPhone").value.trim();

        const message =
            document.getElementById("contactMessage").value.trim();

        const feedback =
            document.getElementById("contactFeedback");

        if (name === "" || phone === "" || message === "") {

            feedback.textContent =
                "Please complete all the fields.";

        } else if (!/^[0-9+\s()-]{7,20}$/.test(phone)) {

            feedback.textContent =
                "Please enter a valid phone number.";

        } else {

            const whatsappMessage =
                "NEPOWATCHES CUSTOMER MESSAGE\n" +
                "Name: " + name + "\n" +
                "Phone: " + phone + "\n" +
                "Message: " + message;

            const whatsappURL =
                "https://wa.me/256745935143?text=" +
                encodeURIComponent(whatsappMessage);

            feedback.textContent =
                "WhatsApp is opening. Press Send to deliver your message.";

            window.open(whatsappURL, "_blank");

            contactForm.reset();
        }
    });
}

// Automatically update the copyright year.
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Start the website product display.
displayProducts();

console.log("NEPOWATCHES website is running successfully.");