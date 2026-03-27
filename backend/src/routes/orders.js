const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");

const orders = new Map();

// POST /api/orders — place an order
router.post("/", (req, res) => {
  const { items, customer } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Order must contain at least one item" });
  }

  if (!customer || !customer.name || !customer.email || !customer.address) {
    return res.status(400).json({
      error: "Customer name, email, and address are required",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(customer.email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = {
    id: uuidv4(),
    items,
    customer,
    totalPrice: parseFloat(totalPrice.toFixed(2)),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  orders.set(order.id, order);
  res.status(201).json({ order });
});

// GET /api/orders/:id
router.get("/:id", (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json({ order });
});

module.exports = router;
