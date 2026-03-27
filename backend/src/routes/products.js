const express = require("express");
const router = express.Router();
const products = require("../data/products");

// GET /api/products — list all, with optional search & category filter
router.get("/", (req, res) => {
  const { search, category, sort } = req.query;
  let result = [...products];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (category) {
    result = result.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (sort === "price_asc") result.sort((a, b) => a.price - b.price);
  if (sort === "price_desc") result.sort((a, b) => b.price - a.price);
  if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

  res.json({ products: result, total: result.length });
});

// GET /api/products/categories — list unique categories
router.get("/categories", (_req, res) => {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json({ categories });
});

// GET /api/products/:id — single product
router.get("/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json({ product });
});

module.exports = router;
