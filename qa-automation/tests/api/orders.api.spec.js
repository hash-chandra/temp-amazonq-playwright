const { test, expect } = require("@playwright/test");

const API_URL = process.env.API_URL || "http://localhost:3001/api";

const validOrder = {
  items: [
    { productId: "p001", name: "Wireless Headphones", price: 249.99, quantity: 1 },
    { productId: "p003", name: "Water Bottle", price: 29.99, quantity: 2 },
  ],
  customer: {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    address: "123 Test Street, QA City, 10001",
  },
};

test.describe("Orders API", () => {
  test.describe("POST /orders", () => {
    test("with valid data creates order and returns 201 @smoke @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/orders`, { data: validOrder });

      expect(response.status()).toBe(201);
      const { order } = await response.json();
      expect(order.id).toBeTruthy();
      expect(order.status).toBe("confirmed");
      expect(order.items).toHaveLength(2);
      expect(order.createdAt).toBeTruthy();
    });

    test("returns order with correct totalPrice @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/orders`, { data: validOrder });
      const { order } = await response.json();

      // Expected: (249.99 * 1) + (29.99 * 2) = 309.97
      expect(order.totalPrice).toBeCloseTo(309.97, 2);
      expect(order.id).toBeTruthy();
      expect(order.status).toBe("confirmed");
    });

    test("with empty items array returns 400 @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/orders`, {
        data: { items: [], customer: validOrder.customer },
      });

      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });

    test("without customer info returns 400 @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/orders`, {
        data: { items: validOrder.items },
      });

      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });

    test("with missing customer name returns 400 @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/orders`, {
        data: {
          items: validOrder.items,
          customer: { email: "test@example.com", address: "123 Street" },
        },
      });

      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });

    test("with invalid email format returns 400 @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/orders`, {
        data: {
          items: validOrder.items,
          customer: { name: "Test User", email: "not-an-email", address: "123 Street" },
        },
      });

      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });
  });

  test.describe("GET /orders/:id", () => {
    test("returns the created order @smoke @api", async ({ request }) => {
      const createRes = await request.post(`${API_URL}/orders`, { data: validOrder });
      const { order: created } = await createRes.json();

      const response = await request.get(`${API_URL}/orders/${created.id}`);

      expect(response.status()).toBe(200);
      const { order } = await response.json();
      expect(order.id).toBe(created.id);
      expect(order.status).toBe("confirmed");
      expect(order.items).toHaveLength(2);
    });

    test("returns 404 for invalid order ID @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/orders/invalid-id`);

      expect(response.status()).toBe(404);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });
  });

  test.describe("Order details verification", () => {
    test("order contains correct customer details after creation @api", async ({ request }) => {
      const createRes = await request.post(`${API_URL}/orders`, { data: validOrder });
      const { order: created } = await createRes.json();

      const response = await request.get(`${API_URL}/orders/${created.id}`);
      const { order } = await response.json();

      expect(order.customer.name).toBe(validOrder.customer.name);
      expect(order.customer.email).toBe(validOrder.customer.email);
      expect(order.customer.address).toBe(validOrder.customer.address);
      expect(order.totalPrice).toBeCloseTo(309.97, 2);
    });
  });
});
