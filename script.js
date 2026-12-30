/* ===== PRODUCT DATA ===== */

const products = [
    {
        id: 1,
        name: "Samsung Galaxy Smartphone",
        category: "mobiles",
        price: 15999,
        image: "https://placehold.co/400x300?text=Samsung+Mobile",
        description: "Powerful smartphone with an excellent display and camera."
    },
    {
        id: 2,
        name: "Apple iPhone",
        category: "mobiles",
        price: 49999,
        image: "https://placehold.co/400x300?text=iPhone",
        description: "Premium smartphone with powerful performance."
    },
    {
        id: 3,
        name: "HP Pavilion Laptop",
        category: "laptops",
        price: 54999,
        image: "https://placehold.co/400x300?text=HP+Laptop",
        description: "Laptop suitable for programming and productivity."
    },
    {
        id: 4,
        name: "Gaming Laptop",
        category: "laptops",
        price: 69999,
        image: "https://placehold.co/400x300?text=Gaming+Laptop",
        description: "Enjoy gaming and multitasking performance."
    },
    {
        id: 5,
        name: "Wireless Headphones",
        category: "accessories",
        price: 1999,
        image: "https://placehold.co/400x300?text=Headphones",
        description: "Comfortable wireless headphones with clear audio."
    },
    {
        id: 6,
        name: "Smart Watch",
        category: "accessories",
        price: 2499,
        image: "https://placehold.co/400x300?text=Smart+Watch",
        description: "Smart watch for everyday activities."
    },
    {
        id: 7,
        name: "Bluetooth Speaker",
        category: "accessories",
        price: 1499,
        image: "https://placehold.co/400x300?text=Speaker",
        description: "Portable speaker with powerful sound."
    },
    {
        id: 8,
        name: "Android Smartphone",
        category: "mobiles",
        price: 12999,
        image: "https://placehold.co/400x300?text=Android+Phone",
        description: "Affordable smartphone for daily use."
    }
];

/* ===== CART STORAGE ===== */

function getCart() {
    try {
        return JSON.parse(localStorage.getItem("sidduCart")) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("sidduCart", JSON.stringify(cart));
    updateCartCount();
}

/* ===== PRODUCT CARD ===== */

function createProductCard(product) {
    return `
        <div class="product-card">
            <a href="product-details.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
            </a>
            <p>${product.description}</p>
            <h3 class="price">₹${product.price.toLocaleString("en-IN")}</h3>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
}

/* ===== HOME PRODUCTS ===== */

const homeProducts = document.getElementById("homeProducts");

if (homeProducts) {
    homeProducts.innerHTML = products
        .slice(0, 4)
        .map(createProductCard)
        .join("");
}

/* ===== ALL PRODUCTS ===== */

function displayProducts(list) {
    const container = document.getElementById("productList");

    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    container.innerHTML = list.map(createProductCard).join("");
}

const productList = document.getElementById("productList");

if (productList) {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category") || "all";

    const filter = document.getElementById("categoryFilter");

    if (filter) filter.value = category;

    const filtered = category === "all"
        ? products
        : products.filter(p => p.category === category);

    displayProducts(filtered);
}

function filterProducts(category) {
    const filtered = category === "all"
        ? products
        : products.filter(p => p.category === category);

    displayProducts(filtered);
}

/* ===== SEARCH ===== */

function searchProducts(event) {
    event.preventDefault();

    const input = document.getElementById("searchInput");

    if (!input) return;

    const query = input.value.trim();

    window.location.href =
        "products.html?search=" + encodeURIComponent(query);
}

if (productList) {
    const params = new URLSearchParams(window.location.search);
    const query = params.get("search");

    if (query) {
        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase())
        );

        displayProducts(filtered);
        document.getElementById("categoryFilter").value = "all";
    }
}

/* ===== PRODUCT DETAILS ===== */

const detailsContainer = document.getElementById("productDetails");

if (detailsContainer) {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const product = products.find(p => p.id === id);

    if (product) {
        detailsContainer.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div>
                <h1>${product.name}</h1>
                <p>${product.description}</p>
                <h2 class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </h2>

                <p>Availability: In Stock</p>

                <button class="btn"
                    onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <p><a href="products.html">← Back to Products</a></p>
            </div>
        `;
    } else {
        detailsContainer.innerHTML = `
            <h2>Product not found.</h2>
            <a href="products.html">Browse Products</a>
        `;
    }
}

/* ===== ADD TO CART ===== */

function addToCart(id) {
    const cart = getCart();
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id: id, quantity: 1 });
    }

    saveCart(cart);
    alert("Product added to cart!");
}

/* ===== CART COUNT ===== */

function updateCartCount() {
    const count = document.getElementById("cartCount");

    if (!count) return;

    const total = getCart().reduce(
        (sum, item) => sum + item.quantity, 0
    );

    count.textContent = total;
}

/* ===== DISPLAY CART ===== */

function displayCart() {
    const container = document.getElementById("cartItems");

    if (!container) return;

    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty 🛒</h2>
                <p>Start shopping and add your favourite products.</p>
                <a class="btn" href="products.html">Shop Now</a>
            </div>
        `;

        document.getElementById("cartTotal").textContent = "₹0";
        return;
    }

    let total = 0;

    container.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        total += product.price * item.quantity;

        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">

                <div>
                    <h3>${product.name}</h3>
                    <p>₹${product.price.toLocaleString("en-IN")}</p>
                    <p>Quantity: ${item.quantity}</p>

                    <button onclick="changeQuantity(${item.id}, -1)">
                        −
                    </button>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button onclick="removeFromCart(${item.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    }).join("");

    document.getElementById("cartTotal").textContent =
        "₹" + total.toLocaleString("en-IN");
}

function changeQuantity(id, amount) {
    let cart = getCart();

    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity += amount;
    }

    cart = cart.filter(p => p.quantity > 0);

    saveCart(cart);
    displayCart();
}

function removeFromCart(id) {
    const cart = getCart().filter(item => item.id !== id);

    saveCart(cart);
    displayCart();
}

/* ===== CHECKOUT DEMO ===== */

function checkout() {
    if (getCart().length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Demo checkout only. No payment has been processed.");
}

/* ===== DEMO LOGIN ===== */

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;

    document.getElementById("loginMessage").textContent =
        "Demo login form submitted for " + email +
        ". Real authentication is not connected.";
}

function showRegister(event) {
    event.preventDefault();
    document.querySelector(".auth-card").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");
}

function showLogin(event) {
    event.preventDefault();
    document.getElementById("registerForm").classList.add("hidden");
    document.querySelector(".auth-container > .auth-card")
        .classList.remove("hidden");
}

function handleRegister(event) {
    event.preventDefault();

    document.getElementById("registerMessage").textContent =
        "Demo registration successful! No account was created.";
}

/* ===== CONTACT FORM ===== */

function sendMessage(event) {
    event.preventDefault();

    document.getElementById("contactMessage").textContent =
        "Thank you! This is a demo form. Your message was not sent.";
}

/* ===== INITIALIZE WEBSITE ===== */

updateCartCount();
displayCart();