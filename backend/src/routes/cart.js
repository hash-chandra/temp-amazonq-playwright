const express = require("express");
const router = express.Router();
const products = require("../data/products");

// In-memory cart store (keyed by session id from header)
const carts = new Map();

function getCart(sessionId) {
  if (!carts.has(sessionId)) carts.set(sessionId, []);
  return carts.get(sessionId);
}

// GET /api/cart
router.get("/", (req, res) => {
  const sessionId = req.headers["x-session-id"] || "default";
  const cart = getCart(sessionId);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.json({ items: cart, totalItems: cart.length, totalPrice: parseFloat(total.toFixed(2)) });
});

// POST /api/cart — add item
router.post("/", (req, res) => {
  const sessionId = req.headers["x-session-id"] || "default";
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return res.status(400).json({ error: "productId is required" });
  }

  if (quantity < 1 || !Number.isInteger(quantity)) {
    return res.status(400).json({ error: "quantity must be a positive integer" });
  }

  const product = products.find((p) => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const cart = getCart(sessionId);
  const existing = cart.find((item) => item.productId === productId);

  if (existing) {
    if (existing.quantity + quantity > product.stock) {
      return res.status(400).json({ error: "Exceeds available stock" });
    }
    existing.quantity += quantity;
  } else {
    if (quantity > product.stock) {
      return res.status(400).json({ error: "Exceeds available stock" });
    }
    cart.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    });
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.status(201).json({ items: cart, totalItems: cart.length, totalPrice: parseFloat(total.toFixed(2)) });
});

// PUT /api/cart/:productId — update quantity
router.put("/:productId", (req, res) => {
  const sessionId = req.headers["x-session-id"] || "default";
  const { quantity } = req.body;

  if (quantity === undefined || quantity < 0 || !Number.isInteger(quantity)) {
    return res.status(400).json({ error: "quantity must be a non-negative integer" });
  }

  const cart = getCart(sessionId);
  const index = cart.findIndex((item) => item.productId === req.params.productId);

  if (index === -1) {
    return res.status(404).json({ error: "Item not in cart" });
  }

  if (quantity === 0) {
    cart.splice(index, 1);
  } else {
    const product = products.find((p) => p.id === req.params.productId);
    if (quantity > product.stock) {
      return res.status(400).json({ error: "Exceeds available stock" });
    }
    cart[index].quantity = quantity;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.json({ items: cart, totalItems: cart.length, totalPrice: parseFloat(total.toFixed(2)) });
});

// DELETE /api/cart/:productId — remove item
router.delete("/:productId", (req, res) => {
  const sessionId = req.headers["x-session-id"] || "default";
  const cart = getCart(sessionId);
  const index = cart.findIndex((item) => item.productId === req.params.productId);

  if (index === -1) {
    return res.status(404).json({ error: "Item not in cart" });
  }

  cart.splice(index, 1);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.json({ items: cart, totalItems: cart.length, totalPrice: parseFloat(total.toFixed(2)) });
});

// DELETE /api/cart — clear cart
router.delete("/", (req, res) => {
  const sessionId = req.headers["x-session-id"] || "default";
  carts.set(sessionId, []);
  res.json({ items: [], totalItems: 0, totalPrice: 0 });
});

module.exports = router;
