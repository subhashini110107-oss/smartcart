function refreshAdminDashboard() {
    const totalOrders = orderHistory.length;

    const totalSales = orderHistory.reduce(
        (sum, order) => sum + Number(order.total || 0),
        0
    );

    const deliveredOrders = orderHistory.filter(
        order => order.status === "Delivered"
    ).length;

    const pendingOrders = totalOrders - deliveredOrders;

    document.getElementById("admin-total-orders").textContent =
        totalOrders;

    document.getElementById("admin-total-sales").textContent =
        "₹" + totalSales;

    document.getElementById("admin-pending-orders").textContent =
        pendingOrders;

    document.getElementById("admin-delivered-orders").textContent =
        deliveredOrders;
}

refreshAdminDashboard();
