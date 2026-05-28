const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

router.post("/", async (req, res) => {
  const { userId, products, totalAmount } = req.body;

  const order = new Order({ userId, products, totalAmount });
  await order.save();

  res.json({ message: "Order placed" });
});

router.get("/:userId", async (req, res) => {
  const orders = await Order.find({ userId: req.params.userId });
  res.json(orders);
});

module.exports = router;   