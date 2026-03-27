const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3001/api";
const SESSION_ID = "demo-session";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-session-id": SESSION_ID,
      ...options.headers,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export const api = {
  // Products
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/products${query ? `?${query}` : ""}`);
  },
  getProduct: (id) => request(`/products/${id}`),
  getCategories: () => request("/products/categories"),

  // Cart
  getCart: () => request("/cart"),
  addToCart: (productId, quantity = 1) =>
    request("/cart", { method: "POST", body: JSON.stringify({ productId, quantity }) }),
  updateCartItem: (productId, quantity) =>
    request(`/cart/${productId}`, { method: "PUT", body: JSON.stringify({ quantity }) }),
  removeFromCart: (productId) =>
    request(`/cart/${productId}`, { method: "DELETE" }),
  clearCart: () => request("/cart", { method: "DELETE" }),

  // Orders
  placeOrder: (items, customer) =>
    request("/orders", { method: "POST", body: JSON.stringify({ items, customer }) }),
  getOrder: (id) => request(`/orders/${id}`),
};
