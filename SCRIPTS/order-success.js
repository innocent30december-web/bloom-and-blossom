
/* =====================================
   BLOOM & BLOSSOM
   ORDER SUCCESS PAGE
===================================== */


/* =====================================
   1. RETRIEVE SAVED ORDER
===================================== */

const order = JSON.parse(localStorage.getItem("order"));

// Check whether an order exists

if (!order) {
    console.error("No order found in localStorage.");
}


/* =====================================
   2. DISPLAY ORDER INFORMATION
===================================== */

if (order) {

    document.getElementById("order-number").textContent =
        order.orderId;

    document.getElementById("order-status").textContent =
        order.status;

    document.getElementById("order-date").textContent =
        new Date(order.createdAt).toLocaleDateString();

}


/* =====================================
   3. DISPLAY PURCHASED FLOWERS
===================================== */

if (order) {

    const orderedItems = document.getElementById("ordered-items");

    orderedItems.innerHTML = order.items.map((flower) => {

        return `
            <p>
                <span>${flower.name} x ${flower.quantity}</span>
                <span>UGX ${(flower.price * flower.quantity).toLocaleString()}</span>
            </p>
        `;

    }).join("");

}


/* =====================================
   4. DISPLAY ORDER GRAND TOTAL
===================================== */

if (order) {

    const orderTotal = document.getElementById("order-total");

    orderTotal.textContent = `UGX ${order.total.toLocaleString()}`;

}

console.log("Complete order:", order);
console.log("Order items:", order?.items);
console.log("Number of items:", order?.items?.length);