import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../services/api";

function ProductDetail({ onCartUpdate }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  useEffect(() => {
    api.getProduct(id)
      .then((data) => setProduct(data.product))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    try {
      const data = await api.addToCart(product.id, quantity);
      onCartUpdate(data.totalItems);
      setToast("Added to cart!");
      setTimeout(() => setToast(""), 2000);
    } catch (err) {
      setToast(err.message);
      setTimeout(() => setToast(""), 2000);
    }
  };

  if (loading) return <div className="loading" data-testid="loading">Loading...</div>;
  if (!product) return <div className="no-results" data-testid="product-not-found">Product not found.</div>;

  return (
    <div data-testid="product-detail-page">
      <Link to="/" className="back-link" data-testid="back-link">← Back to Products</Link>

      <div className="product-detail">
        <img src={product.image} alt={product.name} data-testid="product-image" />
        <div>
          <span className="product-category" data-testid="product-category">{product.category}</span>
          <h1 data-testid="product-name">{product.name}</h1>
          <div className="product-rating" data-testid="product-rating">
            {"★".repeat(Math.floor(product.rating))}
            {"☆".repeat(5 - Math.floor(product.rating))} ({product.rating})
          </div>
          <div className="product-price" data-testid="product-price">${product.price.toFixed(2)}</div>
          <p className="product-description" data-testid="product-description">{product.description}</p>
          <div
            className={`stock-info ${product.stock < 10 ? "low-stock" : ""}`}
            data-testid="stock-info"
          >
            {product.stock < 10 ? `Only ${product.stock} left in stock!` : `${product.stock} in stock`}
          </div>

          <div className="quantity-selector" data-testid="quantity-selector">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              data-testid="quantity-decrease"
              disabled={quantity <= 1}
            >
              −
            </button>
            <span data-testid="quantity-value">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              data-testid="quantity-increase"
              disabled={quantity >= product.stock}
            >
              +
            </button>
          </div>

          <button
            className="btn btn-primary"
            onClick={handleAddToCart}
            data-testid="add-to-cart-btn"
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>

      {toast && <div className="toast" data-testid="toast-message">{toast}</div>}
    </div>
  );
}

export default ProductDetail;
