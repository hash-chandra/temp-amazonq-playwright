const express = require("express");
const cors = require("cors");
const productsRouter = require("./routes/products");
const cartRouter = require("./routes/cart");
const ordersRouter = require("./routes/orders");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.use("/api/products", productsRouter);
app.use("/api/cart", cartRouter);
app.use("/api/orders", ordersRouter);

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 E-Commerce API running at http://localhost:${PORT}`);
  console.log(`📦 Products:  http://localhost:${PORT}/api/products`);
  console.log(`🛒 Cart:      http://localhost:${PORT}/api/cart`);
  console.log(`📋 Orders:    http://localhost:${PORT}/api/orders`);
});

module.exports = app;
