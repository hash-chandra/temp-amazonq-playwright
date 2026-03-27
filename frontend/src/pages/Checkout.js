import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

function Checkout({ onCartUpdate }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    api.getCart().then((data) => {
      if (data.items.length === 0) navigate("/cart");
      setCart(data);
    });
  }, [navigate]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email format";
    if (!form.address.trim()) errs.address = "Address is required";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);
    try {
      const { order } = await api.placeOrder(cart.items, {
        name: form.name.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
      });
      await api.clearCart();
      onCartUpdate(0);
      navigate(`/order/${order.id}`);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="checkout-page">
      <h1 className="page-title" data-testid="checkout-title">Checkout</h1>

      <div className="checkout-form">
        <p style={{ marginBottom: "1.5rem", color: "#555" }}>
          Order Total: <strong data-testid="checkout-total">${cart.totalPrice.toFixed(2)}</strong> ({cart.items.length} item(s))
        </p>

        {apiError && <div className="form-error" data-testid="api-error">{apiError}</div>}

        <form onSubmit={handleSubmit} data-testid="checkout-form" noValidate>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? "error" : ""}
              data-testid="input-name"
              placeholder="Enter your full name"
            />
            {errors.name && <div className="error-message" data-testid="error-name">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
              data-testid="input-email"
              placeholder="Enter your email"
            />
            {errors.email && <div className="error-message" data-testid="error-email">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="address">Shipping Address</label>
            <textarea
              id="address"
              name="address"
              rows="3"
              value={form.address}
              onChange={handleChange}
              className={errors.address ? "error" : ""}
              data-testid="input-address"
              placeholder="Enter your shipping address"
            />
            {errors.address && <div className="error-message" data-testid="error-address">{errors.address}</div>}
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
            data-testid="place-order-btn"
            style={{ width: "100%" }}
          >
            {submitting ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
