const products = [
    {id:1,name:"Apple",category:"Fruits",price:120,emoji:"🍎"},
    {id:2,name:"Banana",category:"Fruits",price:50,emoji:"🍌"},
    {id:3,name:"Orange",category:"Fruits",price:80,emoji:"🍊"},
    {id:4,name:"Mango",category:"Fruits",price:100,emoji:"🥭"},
    {id:5,name:"Grapes",category:"Fruits",price:90,emoji:"🍇"},
    {id:6,name:"Watermelon",category:"Fruits",price:60,emoji:"🍉"},
    {id:7,name:"Pineapple",category:"Fruits",price:70,emoji:"🍍"},
    {id:8,name:"Papaya",category:"Fruits",price:50,emoji:"🍈"},
    {id:9,name:"Strawberry",category:"Fruits",price:150,emoji:"🍓"},
    {id:10,name:"Guava",category:"Fruits",price:60,emoji:"🍐"},
    {id:11,name:"Pomegranate",category:"Fruits",price:140,emoji:"❤️"},
    {id:12,name:"Kiwi",category:"Fruits",price:180,emoji:"🥝"},
    {id:13,name:"Dragon Fruit",category:"Fruits",price:120,emoji:"🐉"},
    {id:14,name:"Lemon",category:"Fruits",price:40,emoji:"🍋"},
    {id:15,name:"Pear",category:"Fruits",price:100,emoji:"🍐"},
    {id:16,name:"Cherry",category:"Fruits",price:200,emoji:"🍒"},
    {id:17,name:"Coconut",category:"Fruits",price:45,emoji:"🥥"},

    {id:18,name:"Tomato",category:"Vegetables",price:30,emoji:"🍅"},
    {id:19,name:"Potato",category:"Vegetables",price:35,emoji:"🥔"},
    {id:20,name:"Onion",category:"Vegetables",price:40,emoji:"🧅"},
    {id:21,name:"Carrot",category:"Vegetables",price:45,emoji:"🥕"},
    {id:22,name:"Cabbage",category:"Vegetables",price:30,emoji:"🥬"},
    {id:23,name:"Cauliflower",category:"Vegetables",price:40,emoji:"🥦"},
    {id:24,name:"Brinjal",category:"Vegetables",price:35,emoji:"🍆"},
    {id:25,name:"Cucumber",category:"Vegetables",price:25,emoji:"🥒"},
    {id:26,name:"Broccoli",category:"Vegetables",price:90,emoji:"🥦"},
    {id:27,name:"Spinach",category:"Vegetables",price:20,emoji:"🥬"},
    {id:28,name:"Pumpkin",category:"Vegetables",price:35,emoji:"🎃"},
    {id:29,name:"Beetroot",category:"Vegetables",price:40,emoji:"🫜"},
    {id:30,name:"Radish",category:"Vegetables",price:30,emoji:"🥕"},
    {id:31,name:"Capsicum",category:"Vegetables",price:50,emoji:"🫑"},
    {id:32,name:"Green Peas",category:"Vegetables",price:60,emoji:"🫛"},
    {id:33,name:"Beans",category:"Vegetables",price:45,emoji:"🫘"},
    {id:34,name:"Ladies Finger",category:"Vegetables",price:35,emoji:"🥬"},
    {id:35,name:"Bitter Gourd",category:"Vegetables",price:40,emoji:"🥒"},
    {id:36,name:"Drumstick",category:"Vegetables",price:50,emoji:"🥬"},
    {id:37,name:"Sweet Potato",category:"Vegetables",price:45,emoji:"🍠"},
    {id:38,name:"Garlic",category:"Vegetables",price:80,emoji:"🧄"},
    {id:39,name:"Ginger",category:"Vegetables",price:70,emoji:"🫚"},
    {id:40,name:"Green Chilli",category:"Vegetables",price:30,emoji:"🌶️"},
    {id:41,name:"Mushroom",category:"Vegetables",price:90,emoji:"🍄"},
    {id:42,name:"Raw Banana",category:"Vegetables",price:35,emoji:"🍌"},

    {id:43,name:"Rice",category:"Groceries",price:60,emoji:"🍚"},
    {id:44,name:"Wheat Flour",category:"Groceries",price:45,emoji:"🌾"},
    {id:45,name:"Sugar",category:"Groceries",price:45,emoji:"🧂"},
    {id:46,name:"Salt",category:"Groceries",price:20,emoji:"🧂"},
    {id:47,name:"Cooking Oil",category:"Groceries",price:150,emoji:"🫗"},
    {id:48,name:"Milk",category:"Groceries",price:30,emoji:"🥛"},
    {id:49,name:"Bread",category:"Groceries",price:40,emoji:"🍞"},
    {id:50,name:"Eggs",category:"Groceries",price:70,emoji:"🥚"},
    {id:51,name:"Butter",category:"Groceries",price:55,emoji:"🧈"},
    {id:52,name:"Cheese",category:"Groceries",price:100,emoji:"🧀"},
    {id:53,name:"Tea Powder",category:"Groceries",price:120,emoji:"🍵"},
    {id:54,name:"Coffee Powder",category:"Groceries",price:150,emoji:"☕"},
    {id:55,name:"Dal",category:"Groceries",price:90,emoji:"🫘"},
    {id:56,name:"Toor Dal",category:"Groceries",price:110,emoji:"🫘"},
    {id:57,name:"Chickpeas",category:"Groceries",price:80,emoji:"🫘"},
    {id:58,name:"Oats",category:"Groceries",price:100,emoji:"🥣"},
    {id:59,name:"Corn Flakes",category:"Groceries",price:130,emoji:"🥣"},
    {id:60,name:"Biscuits",category:"Groceries",price:30,emoji:"🍪"},
    {id:61,name:"Noodles",category:"Groceries",price:25,emoji:"🍜"},
    {id:62,name:"Pasta",category:"Groceries",price:65,emoji:"🍝"},
    {id:63,name:"Tomato Sauce",category:"Groceries",price:75,emoji:"🍅"},
    {id:64,name:"Jam",category:"Groceries",price:90,emoji:"🍓"},
    {id:65,name:"Peanut Butter",category:"Groceries",price:140,emoji:"🥜"},
    {id:66,name:"Honey",category:"Groceries",price:160,emoji:"🍯"},
    {id:67,name:"Turmeric Powder",category:"Groceries",price:40,emoji:"🟡"},
    {id:68,name:"Chilli Powder",category:"Groceries",price:50,emoji:"🌶️"},
    {id:69,name:"Cumin Seeds",category:"Groceries",price:45,emoji:"🌿"},
    {id:70,name:"Coconut Oil",category:"Groceries",price:130,emoji:"🥥"},
    {id:71,name:"Detergent",category:"Groceries",price:90,emoji:"🧼"},
    {id:72,name:"Toothpaste",category:"Groceries",price:60,emoji:"🪥"}
];

// LOAD SAVED DATA
let cart = JSON.parse(localStorage.getItem("smartCart")) || [];
let budget = Number(localStorage.getItem("smartBudget")) || 0;
let orderHistory = JSON.parse(localStorage.getItem("smartOrders")) || [];
let wishlist = JSON.parse(localStorage.getItem("smartWishlist")) || [];
let productReviews = JSON.parse(localStorage.getItem("smartReviews")) || {};

let currentCategory = "All";
let searchText = "";

// SAVE DATA
function saveData() {
    localStorage.setItem("smartCart", JSON.stringify(cart));
    localStorage.setItem("smartBudget", budget);
    localStorage.setItem("smartOrders", JSON.stringify(orderHistory));
    localStorage.setItem("smartWishlist", JSON.stringify(wishlist));
    localStorage.setItem("smartReviews", JSON.stringify(productReviews));
}

// RATING SUMMARY
function getRatingInfo(id) {
    const reviews = productReviews[id] || [];

    if (reviews.length === 0) {
        return "No ratings yet";
    }

    const average = reviews.reduce(
        (sum, review) => sum + Number(review.rating), 0
    ) / reviews.length;

    return `⭐ ${average.toFixed(1)} / 5 (${reviews.length} reviews)`;
}

// DISPLAY PRODUCTS
function displayProducts() {
    const container = document.getElementById("products");
    if (!container) return;

    const filtered = products.filter(product => {
        const categoryMatch =
            currentCategory === "All" ||
            product.category === currentCategory;

        const searchMatch =
            product.name.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;
    });

    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    filtered.forEach(product => {
        const saved = wishlist.includes(product.id);

        container.innerHTML += `
            <div class="product-card">
                <div class="product-emoji">${product.emoji}</div>
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <h3>₹${product.price}</h3>

                <p class="rating-summary">
                    ${getRatingInfo(product.id)}
                </p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button onclick="toggleWishlist(${product.id})">
                    ${saved ? "❤️ Saved" : "♡ Wishlist"}
                </button>

                <div class="review-box">
                    <h4>⭐ Rate this Product</h4>

                    <select id="rating-${product.id}">
                        <option value="" selected disabled>Choose Rating</option>
                        <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                        <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                        <option value="3">⭐⭐⭐ 3 Stars</option>
                        <option value="2">⭐⭐ 2 Stars</option>
                        <option value="1">⭐ 1 Star</option>
                    </select>

                    <textarea
                        id="review-${product.id}"
                        placeholder="Write your review..."
                        rows="2"
                        maxlength="200"
                    ></textarea>

                    <button onclick="submitReview(${product.id})">
                        Submit Review
                    </button>

                    <div>
                        ${displayReviews(product.id)}
                    </div>
                </div>
            </div>
        `;
    });
}

// SUBMIT REVIEW
function submitReview(id) {
    const ratingInput = document.getElementById("rating-" + id);
    const reviewInput = document.getElementById("review-" + id);

    if (!ratingInput || !reviewInput) return;

    if (!ratingInput.value) {
        alert("Please select a star rating!");
        return;
    }

    const rating = Number(ratingInput.value);
    const comment = reviewInput.value.trim();

    if (!comment) {
        alert("Please write your review!");
        return;
    }

    if (!productReviews[id]) {
        productReviews[id] = [];
    }

    productReviews[id].push({
        rating: rating,
        comment: comment,
        date: new Date().toLocaleDateString()
    });

    saveData();
    displayProducts();

    alert("Thank you! Your review has been submitted.");
}

// DISPLAY REVIEWS
function displayReviews(id) {
    const reviews = productReviews[id] || [];

    if (reviews.length === 0) {
        return "<p>No reviews yet.</p>";
    }

    return reviews.map(review => `
        <div class="single-review">
            <p>${"⭐".repeat(Number(review.rating))}</p>
            <p>${escapeReviewText(review.comment)}</p>
            <small>${escapeReviewText(review.date)}</small>
        </div>
    `).join("");
}

// ESCAPE REVIEW TEXT
function escapeReviewText(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// CATEGORY FILTER
function filterCategory(category) {
    currentCategory = category;
    displayProducts();
}

// SEARCH
const searchInput = document.getElementById("search");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        searchText = this.value.toLowerCase().trim();
        displayProducts();
    });
}

// ADD TO CART
function addToCart(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    saveData();
    displayCart();
    updateBudget();
}

// CHANGE QUANTITY
function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveData();
    displayCart();
    updateBudget();
}

// DISPLAY CART
function displayCart() {
    const container = document.getElementById("cart-items");
    if (!container) return;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(item => {
        container.innerHTML += `
            <div class="cart-item">
                <p>${item.emoji} ${item.name}</p>
                <p>₹${item.price} × ${item.quantity}</p>

                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <p>Subtotal: ₹${item.price * item.quantity}</p>
            </div>
        `;
    });

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const countElement = document.getElementById("cart-count");
    const totalElement = document.getElementById("total-price");

    if (countElement) countElement.textContent = count;
    if (totalElement) totalElement.textContent = "Total: ₹" + total;
}

// SET BUDGET
function setBudget() {
    const inputElement = document.getElementById("budget-input");
    if (!inputElement) return;

    const input = Number(inputElement.value);

    if (!Number.isFinite(input) || input <= 0) {
        alert("Please enter a valid budget.");
        return;
    }

    budget = input;
    saveData();
    updateBudget();
}

// UPDATE BUDGET
function updateBudget() {
    const budgetAmount = document.getElementById("budget-amount");
    const spentAmount = document.getElementById("spent-amount");
    const remainingAmount = document.getElementById("remaining-amount");
    const progress = document.getElementById("budget-progress");
    const message = document.getElementById("budget-message");

    if (!budgetAmount || !spentAmount ||
        !remainingAmount || !progress || !message) return;

    const cartSpent = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const orderSpent = orderHistory.reduce(
        (sum, order) => sum + Number(order.total || 0), 0
    );

    const spent = cartSpent + orderSpent;
    const remaining = budget - spent;

    budgetAmount.textContent = "₹" + budget;
    spentAmount.textContent = "₹" + spent;
    remainingAmount.textContent = "₹" + remaining;

    const percentage = budget > 0
        ? Math.min((spent / budget) * 100, 100)
        : 0;

    progress.style.width = percentage + "%";

    if (budget === 0) {
        message.textContent = "Please set your budget.";
    } else if (remaining < 0) {
        message.textContent = "⚠️ You have exceeded your budget!";
    } else if (remaining === 0) {
        message.textContent = "Your budget is fully used.";
    } else {
        message.textContent = "You are within your budget!";
    }
}

// CHECKOUT
// Enhanced tracking checkout is in features.js.
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const previousOrders = orderHistory.reduce(
        (sum, order) => sum + Number(order.total || 0), 0
    );

    if (budget > 0 && total + previousOrders > budget) {
        alert("This order will exceed your budget!");
        return;
    }

    const order = {
        date: new Date().toLocaleString(),
        items: cart.map(item => ({...item})),
        total: total,
        status: "Placed"
    };

    orderHistory.unshift(order);
    cart = [];

    saveData();
    displayCart();
    displayOrderHistory();
    updateBudget();

    alert("Order placed successfully!");
}

// DISPLAY ORDER HISTORY
// features.js supplies the tracking version.
function displayOrderHistory() {
    const container = document.getElementById("order-history");
    if (!container) return;

    container.innerHTML = "";

    if (orderHistory.length === 0) {
        container.innerHTML = "<p>No orders yet.</p>";
        return;
    }

    orderHistory.forEach((order, index) => {
        let itemsHTML = "";

        order.items.forEach(item => {
            itemsHTML += `
                <p>${item.emoji} ${item.name} × ${item.quantity}</p>
            `;
        });

        container.innerHTML += `
            <div class="order-card">
                <h3>Order #${index + 1}</h3>
                <p>${order.date}</p>
                ${itemsHTML}
                <h3>Total: ₹${order.total}</h3>
            </div>
        `;
    });
}

// ADD / REMOVE WISHLIST
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    saveData();
    displayProducts();
    displayWishlist();
}

// DISPLAY WISHLIST
function displayWishlist() {
    const container = document.getElementById("wishlist-items");
    if (!container) return;

    container.innerHTML = "";

    if (wishlist.length === 0) {
        container.innerHTML = "<p>No favourite products yet.</p>";
        return;
    }

    wishlist.forEach(id => {
        const product = products.find(item => item.id === id);
        if (!product) return;

        container.innerHTML += `
            <div class="product-card">
                <div class="product-emoji">${product.emoji}</div>
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <h3>Price: ₹${product.price}</h3>

                <p class="rating-summary">
                    ${getRatingInfo(product.id)}
                </p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button onclick="toggleWishlist(${product.id})">
                    Remove ❤️
                </button>
            </div>
        `;
    });
}

// INITIAL DISPLAY
displayProducts();
displayCart();
displayOrderHistory();
displayWishlist();
updateBudget();