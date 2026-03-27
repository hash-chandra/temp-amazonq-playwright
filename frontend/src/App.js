import React, { useState, useCallback } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  const updateCartCount = useCallback((count) => setCartCount(count), []);

  return (
    <div className="app">
      <header className="header" data-testid="header">
        <div className="header-content">
          <Link to="/" className="logo" data-testid="logo">
            🛍️ ShopEase
          </Link>
          <nav className="nav" data-testid="navigation">
            <Link to="/" data-testid="nav-products">Products</Link>
            <Link to="/cart" className="cart-link" data-testid="nav-cart">
              🛒 Cart
              {cartCount > 0 && (
                <span className="cart-badge" data-testid="cart-badge">{cartCount}</span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<ProductList onCartUpdate={updateCartCount} />} />
          <Route path="/product/:id" element={<ProductDetail onCartUpdate={updateCartCount} />} />
          <Route path="/cart" element={<Cart onCartUpdate={updateCartCount} onCheckout={() => navigate("/checkout")} />} />
          <Route path="/checkout" element={<Checkout onCartUpdate={updateCartCount} />} />
          <Route path="/order/:id" element={<OrderConfirmation />} />
        </Routes>
      </main>

      <footer className="footer" data-testid="footer">
        <p>© 2024 ShopEase — Amazon Q Developer QA Training Demo</p>
      </footer>
    </div>
  );
}

export default App;
