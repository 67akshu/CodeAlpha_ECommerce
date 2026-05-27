const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static("public"));

// ----- IN MEMORY DATA -----
let products = [
    { id: 1, name: "Laptop", price: 45000 },
    { id: 2, name: "Mobile", price: 15000 },
    { id: 3, name: "Shoes", price: 2000 }
];

let cart = [];
let orders = [];
let users = [];

// ----- USERS -----
app.post("/users", (req, res) => {
    const user = { id: users.length + 1, name: req.body.name };
    users.push(user);
    res.json(user);
});

// ----- PRODUCTS -----
app.get("/products", (req, res) => {
    res.json(products);
});

// ----- ADD TO CART -----
app.post("/cart", (req, res) => {
    const item = {
        id: cart.length + 1,
        productId: req.body.productId,
        quantity: req.body.quantity
    };
    cart.push(item);
    res.json({ message: "Added to cart", item });
});

// ----- VIEW CART -----
app.get("/cart", (req, res) => {
    res.json(cart);
});

// ----- PLACE ORDER -----
app.post("/orders", (req, res) => {
    const newOrder = {
        id: orders.length + 1,
        items: cart,
        totalAmount: cart.reduce((sum, c) => {
            const p = products.find(pr => pr.id === c.productId);
            return sum + p.price * c.quantity;
        }, 0)
    };

    orders.push(newOrder);
    cart = []; // empty cart after order

    res.json({ message: "Order placed", newOrder });
});

// ----- VIEW ORDERS -----
app.get("/orders", (req, res) => {
    res.json(orders);
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});