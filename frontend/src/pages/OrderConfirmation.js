import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../services/api";

function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getOrder(id)
      .then((data) => setOrder(data.order))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading" data-testid="loading">Loading order...</div>;
  if (!order) return <div className="no-results" data-testid="order-not-found">Order not found.</div>;

  return (
    <div className="order-confirmation" data-testid="order-confirmation-page">
      <div className="success-icon">✅</div>
      <h1 data-testid="confirmation-title">Order Confirmed!</h1>
      <p style={{ margin: "1rem 0", color: "#555" }}>
        Thank you, <strong data-testid="customer-name">{order.customer.name}</strong>!
        Your order has been placed successfully.
      </p>
      <p>
        Order ID: <span className="order-id" data-testid="order-id">{order.id}</span>
      </p>
      <p style={{ margin: "0.5rem 0" }}>
        Status: <strong data-testid="order-status">{order.status}</strong>
      </p>
      <p style={{ margin: "0.5rem 0" }}>
        Total: <strong data-testid="order-total">${order.totalPrice.toFixed(2)}</strong>
      </p>
      <p style={{ margin: "0.5rem 0", color: "#555" }}>
        Confirmation sent to: <span data-testid="customer-email">{order.customer.email}</span>
      </p>

      <div style={{ marginTop: "2rem" }}>
        <Link to="/" className="btn btn-primary" data-testid="continue-shopping">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderConfirmation;
