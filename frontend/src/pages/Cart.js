import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";

function Cart({ onCartUpdate, onCheckout }) {
  const [cart, setCart] = useState({ items: [], totalItems: 0, totalPrice: 0 });
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const data = await api.getCart();
      setCart(data);
      onCartUpdate(data.totalItems);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const handleUpdateQuantity = async (productId, quantity) => {
    const data = await api.updateCartItem(productId, quantity);
    setCart(data);
    onCartUpdate(data.totalItems);
  };

  const handleRemove = async (productId) => {
    const data = await api.removeFromCart(productId);
    setCart(data);
    onCartUpdate(data.totalItems);
  };

  const handleClearCart = async () => {
    const data = await api.clearCart();
    setCart(data);
    onCartUpdate(0);
  };

  if (loading) return <div className="loading" data-testid="loading">Loading cart...</div>;

  if (cart.items.length === 0) {
    return (
      <div className="cart-empty" data-testid="cart-empty">
        <h2>🛒 Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn btn-primary" style={{ display: "inline-block", marginTop: "1rem" }} data-testid="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div data-testid="cart-page">
      <h1 className="page-title" data-testid="cart-title">Shopping Cart</h1>

      <div className="cart-items" data-testid="cart-items">
        {cart.items.map((item) => (
          <div className="cart-item" key={item.productId} data-testid={`cart-item-${item.productId}`}>
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <div className="product-price">${item.price.toFixed(2)}</div>
            </div>
            <div className="cart-item-actions">
              <div className="quantity-selector">
                <button
                  onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                  data-testid={`decrease-${item.productId}`}
                  disabled={item.quantity <= 1}
                >
                  −
                </button>
                <span data-testid={`quantity-${item.productId}`}>{item.quantity}</span>
                <button
                  onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                  data-testid={`increase-${item.productId}`}
                >
                  +
                </button>
              </div>
              <button
                className="btn btn-danger"
                onClick={() => handleRemove(item.productId)}
                data-testid={`remove-${item.productId}`}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary" data-testid="cart-summary">
        <div>
          <span>{cart.totalItems} item(s)</span>
          <div className="cart-total" data-testid="cart-total">Total: ${cart.totalPrice.toFixed(2)}</div>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <button className="btn btn-secondary" onClick={handleClearCart} data-testid="clear-cart">
            Clear Cart
          </button>
          <button className="btn btn-primary" onClick={onCheckout} data-testid="checkout-btn">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
