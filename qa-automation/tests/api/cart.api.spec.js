const { test, expect } = require("@playwright/test");

const API_URL = process.env.API_URL || "http://localhost:3001/api";

let sessionId;

function headers() {
  return { "x-session-id": sessionId };
}

test.describe("Cart API", () => {
  test.beforeEach(async ({ request }) => {
    sessionId = `test-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    await request.delete(`${API_URL}/cart`, { headers: headers() });
  });

  test.describe("GET /cart", () => {
    test("returns empty cart initially @smoke @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/cart`, { headers: headers() });

      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.items).toEqual([]);
      expect(body.totalItems).toBe(0);
      expect(body.totalPrice).toBe(0);
    });
  });

  test.describe("POST /cart", () => {
    test("with valid productId adds item to cart @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p001", quantity: 1 },
      });

      expect(response.status()).toBe(201);
      const body = await response.json();
      expect(body.items).toHaveLength(1);
      expect(body.items[0].productId).toBe("p001");
      expect(body.items[0].quantity).toBe(1);
      expect(body.totalItems).toBe(1);
    });

    test("without productId returns 400 error @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { quantity: 1 },
      });

      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });

    test("with invalid productId returns 404 @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "invalid-id", quantity: 1 },
      });

      expect(response.status()).toBe(404);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });

    test("with quantity 0 returns 400 error @api", async ({ request }) => {
      const response = await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p001", quantity: 0 },
      });

      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });

    test("same product twice increases quantity @api", async ({ request }) => {
      await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p001", quantity: 1 },
      });

      const response = await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p001", quantity: 2 },
      });

      expect(response.status()).toBe(201);
      const body = await response.json();
      expect(body.items).toHaveLength(1);
      expect(body.items[0].quantity).toBe(3);
    });
  });

  test.describe("PUT /cart/:productId", () => {
    test("updates item quantity @smoke @api", async ({ request }) => {
      await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p001", quantity: 1 },
      });

      const response = await request.put(`${API_URL}/cart/p001`, {
        headers: headers(),
        data: { quantity: 5 },
      });

      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.items[0].quantity).toBe(5);
    });

    test("with quantity 0 removes item @api", async ({ request }) => {
      await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p001", quantity: 1 },
      });

      const response = await request.put(`${API_URL}/cart/p001`, {
        headers: headers(),
        data: { quantity: 0 },
      });

      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.items).toEqual([]);
      expect(body.totalItems).toBe(0);
    });

    test("with invalid productId returns 404 @api", async ({ request }) => {
      const response = await request.put(`${API_URL}/cart/invalid-id`, {
        headers: headers(),
        data: { quantity: 1 },
      });

      expect(response.status()).toBe(404);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });
  });

  test.describe("DELETE /cart/:productId", () => {
    test("removes item from cart @smoke @api", async ({ request }) => {
      await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p001", quantity: 1 },
      });

      const response = await request.delete(`${API_URL}/cart/p001`, {
        headers: headers(),
      });

      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.items).toEqual([]);
      expect(body.totalItems).toBe(0);
    });
  });

  test.describe("DELETE /cart", () => {
    test("clears entire cart @api", async ({ request }) => {
      await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p001", quantity: 2 },
      });
      await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p002", quantity: 1 },
      });

      const response = await request.delete(`${API_URL}/cart`, {
        headers: headers(),
      });

      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.items).toEqual([]);
      expect(body.totalItems).toBe(0);
      expect(body.totalPrice).toBe(0);
    });
  });

  test.describe("Cart total calculation", () => {
    test("total is correct after multiple operations @api", async ({ request }) => {
      // Add p001 ($249.99) x2
      await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p001", quantity: 2 },
      });

      // Add p003 ($29.99) x1
      await request.post(`${API_URL}/cart`, {
        headers: headers(),
        data: { productId: "p003", quantity: 1 },
      });

      // Update p001 quantity to 1
      await request.put(`${API_URL}/cart/p001`, {
        headers: headers(),
        data: { quantity: 1 },
      });

      const response = await request.get(`${API_URL}/cart`, { headers: headers() });
      const body = await response.json();

      // Expected: p001 ($249.99 x 1) + p003 ($29.99 x 1) = $279.98
      expect(body.totalItems).toBe(2);
      expect(body.totalPrice).toBeCloseTo(279.98, 2);
    });
  });
});
