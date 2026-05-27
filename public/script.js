// Base API URL
function loadProducts() {
    fetch("/products")
        .then(res => res.json())
        .then(data => {
            document.getElementById("products").innerHTML =
                data.map(p => `
                <p>
                    ${p.name} - ₹${p.price}
                    <button onclick="addToCart(${p.id})">Add to Cart</button>
                </p>
            `).join("");
        });
}

function addToCart(id) {
    fetch("/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id, quantity: 1 })
    })
        .then(res => res.json())
        .then(data => {
            alert("Item Added");
            loadCart();
        });
}

function loadCart() {
    fetch("/cart")
        .then(res => res.json())
        .then(data => {
            document.getElementById("cart").innerHTML =
                data.map(c => `<p>Product ID: ${c.productId}, Qty: ${c.quantity}</p>`).join("");
        });
}

function placeOrder() {
    fetch("/orders", { method: "POST" })
        .then(res => res.json())
        .then(data => {
            alert("Order Placed!");
            loadCart();
            loadOrders();
        });
}

function loadOrders() {
    fetch("/orders")
        .then(res => res.json())
        .then(data => {
            document.getElementById("orders").innerHTML =
                data.map(o => `
                    <p>Order #${o.id} - Total: ₹${o.totalAmount}</p>
                `).join("");
        });
}

// Load everything on page start
loadProducts();
loadCart();
loadOrders();