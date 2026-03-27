import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";

function ProductList({ onCartUpdate }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  useEffect(() => {
    api.getCategories().then((data) => setCategories(data.categories));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;
    if (sort) params.sort = sort;

    const timer = setTimeout(() => {
      api.getProducts(params)
        .then((data) => setProducts(data.products))
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timer);
  }, [search, category, sort]);

  const handleAddToCart = async (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const data = await api.addToCart(productId);
      onCartUpdate(data.totalItems);
      setToast("Added to cart!");
      setTimeout(() => setToast(""), 2000);
    } catch (err) {
      setToast(err.message);
      setTimeout(() => setToast(""), 2000);
    }
  };

  return (
    <div data-testid="product-list-page">
      <h1 className="page-title" data-testid="page-title">Our Products</h1>

      <div className="filters" data-testid="filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-testid="search-input"
        />
        <select
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          data-testid="category-filter"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <select
          className="filter-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          data-testid="sort-select"
        >
          <option value="">Sort By</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {loading ? (
        <div className="loading" data-testid="loading">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="no-results" data-testid="no-results">
          No products found. Try adjusting your search or filters.
        </div>
      ) : (
        <div className="product-grid" data-testid="product-grid">
          {products.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className="product-card"
              data-testid={`product-card-${product.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <img src={product.image} alt={product.name} loading="lazy" />
              <div className="product-card-body">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <div className="product-price">${product.price.toFixed(2)}</div>
                <div className="product-rating">
                  {"★".repeat(Math.floor(product.rating))}
                  {"☆".repeat(5 - Math.floor(product.rating))} ({product.rating})
                </div>
                <button
                  className="btn btn-primary"
                  style={{ marginTop: "0.75rem", width: "100%" }}
                  onClick={(e) => handleAddToCart(e, product.id)}
                  data-testid={`add-to-cart-${product.id}`}
                >
                  Add to Cart
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}

      {toast && <div className="toast" data-testid="toast-message">{toast}</div>}
    </div>
  );
}

export default ProductList;
