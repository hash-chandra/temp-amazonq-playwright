# 🛍️ ShopEase — E-Commerce Demo Application

> A simple e-commerce application built for **Amazon Q Developer QA Training**. This app serves as the system under test for building a Playwright automation framework using AI-assisted development.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Application Setup](#application-setup)
- [API Reference](#api-reference)
- [Frontend Pages](#frontend-pages)
- [Next Steps — QA Training Lab](#next-steps--qa-training-lab)

---

## Overview

**ShopEase** is a fully functional e-commerce application consisting of:

- **Backend**: Node.js + Express REST API — products, cart, and orders
- **Frontend**: React SPA — product listing, detail, cart, checkout, and order confirmation

The application is intentionally kept simple and well-structured so QA engineers can focus on **learning Amazon Q Developer** rather than debugging the app itself.

---

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Frontend (React)                  │
│  Port 3000                                          │
│  ┌──────────┐ ┌──────────┐ ┌────────┐ ┌──────────┐ │
│  │ Products │ │ Product  │ │  Cart  │ │ Checkout │ │
│  │  Listing │ │  Detail  │ │  Page  │ │   Page   │ │
│  └──────────┘ └──────────┘ └────────┘ └──────────┘ │
└──────────────────────┬──────────────────────────────┘
                       │ HTTP (REST)
┌──────────────────────▼──────────────────────────────┐
│                   Backend (Express)                  │
│  Port 3001                                          │
│  ┌──────────────┐ ┌───────────┐ ┌────────────────┐  │
│  │ /api/products│ │ /api/cart │ │  /api/orders   │  │
│  └──────────────┘ └───────────┘ └────────────────┘  │
└─────────────────────────────────────────────────────┘
```

### Tech Stack

| Layer    | Technology       | Purpose                    |
|----------|------------------|----------------------------|
| Backend  | Node.js, Express | REST API server            |
| Frontend | React 18         | Single Page Application    |
| Routing  | React Router v6  | Client-side navigation     |
| Data     | In-memory store  | No database required       |

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **Git**

---

## Application Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd amazonQ
```

### 2. Start the Backend

```bash
cd backend
npm install
npm start
```

The API will be available at `http://localhost:3001`.

Verify by visiting: [http://localhost:3001/api/health](http://localhost:3001/api/health)

### 3. Start the Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm start
```

The React app will open at `http://localhost:3000`.

### 4. Verify the Application

Walk through the full user journey to confirm everything works:

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open `http://localhost:3000` | Product listing page with 12 products |
| 2 | Type "headphones" in search | Filtered to matching products |
| 3 | Select "Electronics" category | Only electronics shown |
| 4 | Click on a product card | Product detail page loads |
| 5 | Click "Add to Cart" | Toast message "Added to cart!", cart badge updates |
| 6 | Click "🛒 Cart" in header | Cart page with added item |
| 7 | Adjust quantity, remove items | Cart total updates correctly |
| 8 | Click "Proceed to Checkout" | Checkout form appears |
| 9 | Fill form and place order | Redirects to order confirmation |

> ⚠️ **Keep both servers running** throughout the training lab.

---

## API Reference

### Health

| Method | Endpoint      | Description  |
|--------|---------------|--------------|
| GET    | `/api/health` | Health check |

### Products

| Method | Endpoint                   | Description                              |
|--------|----------------------------|------------------------------------------|
| GET    | `/api/products`            | List all products                        |
| GET    | `/api/products?search=`    | Search by name or description            |
| GET    | `/api/products?category=`  | Filter by category                       |
| GET    | `/api/products?sort=`      | Sort: `price_asc`, `price_desc`, `rating`|
| GET    | `/api/products/categories` | List all unique categories               |
| GET    | `/api/products/:id`        | Get single product by ID                 |

### Cart

All cart endpoints use the `x-session-id` header to identify the session.

| Method | Endpoint               | Body                          | Description            |
|--------|------------------------|-------------------------------|------------------------|
| GET    | `/api/cart`            | —                             | Get cart contents      |
| POST   | `/api/cart`            | `{ productId, quantity }`     | Add item to cart       |
| PUT    | `/api/cart/:productId` | `{ quantity }`                | Update item quantity   |
| DELETE | `/api/cart/:productId` | —                             | Remove item from cart  |
| DELETE | `/api/cart`            | —                             | Clear entire cart      |

### Orders

| Method | Endpoint          | Body                              | Description      |
|--------|-------------------|-----------------------------------|------------------|
| POST   | `/api/orders`     | `{ items, customer }`             | Place an order   |
| GET    | `/api/orders/:id` | —                                 | Get order by ID  |

**Customer object**: `{ name, email, address }` — all fields required, email must be valid format.

---

## Frontend Pages

| Page               | URL              | Key Features                                          | data-testid Prefix       |
|--------------------|------------------|-------------------------------------------------------|--------------------------|
| Product Listing    | `/`              | Search, category filter, sort, add to cart            | `product-list-page`      |
| Product Detail     | `/product/:id`   | Image, description, quantity selector, add to cart    | `product-detail-page`    |
| Cart               | `/cart`          | Update quantity, remove items, clear cart, checkout   | `cart-page`              |
| Checkout           | `/checkout`      | Form validation (name, email, address), place order   | `checkout-page`          |
| Order Confirmation | `/order/:id`     | Order ID, status, customer details                    | `order-confirmation-page`|

> All interactive elements have `data-testid` attributes for reliable test automation selectors.

---

## Product Catalog

The application ships with 12 products across 5 categories:

| ID   | Product                              | Category       | Price    |
|------|--------------------------------------|----------------|----------|
| p001 | Wireless Noise-Cancelling Headphones | Electronics    | $249.99  |
| p002 | Organic Cotton T-Shirt               | Clothing       | $34.99   |
| p003 | Stainless Steel Water Bottle         | Home & Kitchen | $29.99   |
| p004 | Mechanical Gaming Keyboard           | Electronics    | $129.99  |
| p005 | Running Shoes - UltraBoost           | Clothing       | $179.99  |
| p006 | Cast Iron Skillet 12-inch            | Home & Kitchen | $44.99   |
| p007 | Ultra HD Smart TV 55"                | Electronics    | $699.99  |
| p008 | Yoga Mat Premium                     | Sports         | $59.99   |
| p009 | Bestseller Novel Collection          | Books          | $24.99   |
| p010 | Portable Bluetooth Speaker           | Electronics    | $89.99   |
| p011 | Dumbbell Set - Adjustable            | Sports         | $149.99  |
| p012 | Ceramic Coffee Mug Set               | Home & Kitchen | $19.99   |

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `EADDRINUSE: address already in use :::3001` | Run `lsof -ti:3001 \| xargs kill -9` then restart |
| `EADDRINUSE: address already in use :::3000` | Run `lsof -ti:3000 \| xargs kill -9` then restart |
| Frontend can't reach backend | Ensure backend is running on port 3001 |
| Products not loading | Check browser console for CORS errors; backend must be running |

---

## Next Steps — QA Training Lab

Once the application is running, choose your path:

| Guide | Prompts | Best For |
|-------|---------|----------|
| **[Quick Demo Guide](QA_QUICK_DEMO_GUIDE.md)** | 6 prompts | Live demos, workshops, fast walkthroughs |
| **[Detailed Training Guide](QA_TRAINING_GUIDE.md)** | 22 prompts | Self-paced learning, deep understanding |

---

> Built with ❤️ for QA professionals learning Amazon Q Developer
