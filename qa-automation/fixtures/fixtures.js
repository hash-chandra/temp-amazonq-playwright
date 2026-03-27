const { test: base, expect } = require("@playwright/test");
const ProductListPage = require("../pages/ProductListPage");
const ProductDetailPage = require("../pages/ProductDetailPage");
const CartPage = require("../pages/CartPage");
const CheckoutPage = require("../pages/CheckoutPage");
const OrderConfirmationPage = require("../pages/OrderConfirmationPage");
const { SESSION_HEADER } = require("../utils/helpers");

const API_URL = process.env.API_URL || "http://localhost:3001/api";

const test = base.extend({
  // Pre-populated cart fixture: adds 2 products, clears after test
  cartWithItems: async ({ request }, use) => {
    await request.delete(`${API_URL}/cart`, { headers: SESSION_HEADER });
    await request.post(`${API_URL}/cart`, {
      headers: SESSION_HEADER,
      data: { productId: "p001", quantity: 1 },
    });
    await request.post(`${API_URL}/cart`, {
      headers: SESSION_HEADER,
      data: { productId: "p003", quantity: 2 },
    });

    await use();

    await request.delete(`${API_URL}/cart`, { headers: SESSION_HEADER });
  },

  // Pre-configured API request context with session header
  apiContext: async ({ request }, use) => {
    const originalGet = request.get.bind(request);
    const originalPost = request.post.bind(request);
    const originalPut = request.put.bind(request);
    const originalDelete = request.delete.bind(request);

    const ctx = {
      get: (path, opts = {}) =>
        originalGet(`${API_URL}${path}`, { ...opts, headers: { ...SESSION_HEADER, ...opts.headers } }),
      post: (path, opts = {}) =>
        originalPost(`${API_URL}${path}`, { ...opts, headers: { ...SESSION_HEADER, ...opts.headers } }),
      put: (path, opts = {}) =>
        originalPut(`${API_URL}${path}`, { ...opts, headers: { ...SESSION_HEADER, ...opts.headers } }),
      delete: (path, opts = {}) =>
        originalDelete(`${API_URL}${path}`, { ...opts, headers: { ...SESSION_HEADER, ...opts.headers } }),
    };

    await use(ctx);
  },

  // Page Object fixtures
  productListPage: async ({ page }, use) => {
    await use(new ProductListPage(page));
  },

  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  orderConfirmationPage: async ({ page }, use) => {
    await use(new OrderConfirmationPage(page));
  },
});

module.exports = { test, expect };
