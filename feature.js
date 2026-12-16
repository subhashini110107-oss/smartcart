
const trackingSteps = ["Placed", "Packed", "Shipped", "Delivered"];

// CHECKOUT WITH ORDER TRACKING
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const previousOrders = orderHistory.reduce(
        (sum, order) => sum + Number(order.total), 0
    );

    if (budget > 0 && total + previousOrders > budget) {
        alert("This order will exceed your budget!");
        return;
    }

    const order = {
        date: new Date().toLocaleString(),
        items: cart.map(item => ({ ...item })),
        total: total,
        status: "Placed"
    };

    orderHistory.unshift(order);
    cart = [];

    saveData();

    if (typeof displayCart === "function") displayCart();
    if (typeof updateBudget === "function") updateBudget();

    displayOrderHistory();

    alert("Order placed successfully!");
}

// ORDER HISTORY
function displayOrderHistory() {
    const container = document.getElementById("order-history");

    if (!container) return;

    container.innerHTML = "";

    if (!Array.isArray(orderHistory) || orderHistory.length === 0) {
        container.innerHTML = "<p>No orders yet.</p>";
        return;
    }

    orderHistory.forEach((order, index) => {
        if (!order.status) order.status = "Placed";

        let itemsHTML = "";

        (order.items || []).forEach(item => {
            itemsHTML += `
                <p>
                    ${item.emoji || "🛒"}
                    ${item.name} × ${item.quantity}
                    = ₹${item.price * item.quantity}
                </p>
            `;
        });

        let currentStep = trackingSteps.indexOf(order.status);
        if (currentStep < 0) currentStep = 0;

        let trackingHTML = `
            <div class="tracking-steps">
        `;

        trackingSteps.forEach((step, stepIndex) => {
            trackingHTML += `
                <span class="${stepIndex <= currentStep ? "active-step" : ""}">
                    ${step}
                </span>
            `;
        });

        trackingHTML += `</div>`;

        const card = document.createElement("div");
        card.className = "order-card";

        card.innerHTML = `
            <h3>📦 Order #${index + 1}</h3>

            <p>📅 ${order.date || "Date unavailable"}</p>

            <h4>Products:</h4>
            ${itemsHTML}

            <h3>Total: ₹${Number(order.total).toFixed(2)}</h3>

            <h3>Order Status: ${order.status}</h3>

            <h4>🚚 Order Tracking</h4>
            ${trackingHTML}

            <button class="update-tracking">
                🚚 Update Tracking
            </button>

            <button class="view-bill">
                🧾 View Bill
            </button>

            <button class="print-bill">
                🖨️ Print Bill
            </button>
        `;

        const updateButton = card.querySelector(".update-tracking");
        const viewButton = card.querySelector(".view-bill");
        const printButton = card.querySelector(".print-bill");

        if (currentStep >= trackingSteps.length - 1) {
            updateButton.disabled = true;
            updateButton.textContent = "✅ Delivered";
        }

        updateButton.addEventListener("click", () => {
            updateOrderStatus(index);
        });

        viewButton.addEventListener("click", () => {
            viewInvoice(index);
        });

        printButton.addEventListener("click", () => {
            printInvoice(index);
        });

        container.appendChild(card);
    });

    saveData();
}

// UPDATE TRACKING
function updateOrderStatus(index) {
    const order = orderHistory[index];

    if (!order) return;

    let currentStep = trackingSteps.indexOf(order.status);

    if (currentStep < trackingSteps.length - 1) {
        order.status = trackingSteps[currentStep + 1];
    }

    saveData();
    displayOrderHistory();
}

// INVOICE HTML
function getInvoiceHTML(order) {
    let rows = "";

    (order.items || []).forEach(item => {
        rows += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price}</td>
                <td>₹${item.price * item.quantity}</td>
            </tr>
        `;
    });

    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Smart Cart Invoice</title>
            <style>
                body {
                    font-family: Arial;
                    padding: 30px;
                    color: #222;
                }

                h1 {
                    color: #2563eb;
                    text-align: center;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 25px;
                }

                th, td {
                    border: 1px solid #ccc;
                    padding: 12px;
                    text-align: left;
                }

                th {
                    background: #eaf1ff;
                }

                .total {
                    text-align: right;
                    margin-top: 25px;
                }
            </style>
        </head>
        <body>
            <h1>🛒 Smart Cart</h1>
            <h2>Order Invoice</h2>

            <p><b>Order Date:</b> ${order.date}</p>
            <p><b>Order Status:</b> ${order.status}</p>

            <table>
                <tr>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                </tr>
                ${rows}
            </table>

            <h2 class="total">
                Total: ₹${Number(order.total).toFixed(2)}
            </h2>

            <p>Thank you for shopping with Smart Cart!</p>
        </body>
        </html>
    `;
}

// VIEW BILL
function viewInvoice(index) {
    const order = orderHistory[index];
    if (!order) return;

    const billWindow = window.open("", "_blank");

    if (!billWindow) {
        alert("Please allow pop-ups to view the bill.");
        return;
    }

    billWindow.document.open();
    billWindow.document.write(getInvoiceHTML(order));
    billWindow.document.close();
}

// PRINT BILL
function printInvoice(index) {
    const order = orderHistory[index];
    if (!order) return;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to print the bill.");
        return;
    }

    printWindow.document.open();
    printWindow.document.write(getInvoiceHTML(order));
    printWindow.document.close();

    printWindow.onload = function () {
        printWindow.print();
    };
}

// LOAD ORDER HISTORY
displayOrderHistory();
