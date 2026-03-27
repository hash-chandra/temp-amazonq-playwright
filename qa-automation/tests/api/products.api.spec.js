const { test, expect } = require("@playwright/test");

const API_URL = process.env.API_URL || "http://localhost:3001/api";

test.describe("Products API", () => {
  test.describe("GET /products", () => {
    test("returns 200 with array of products @smoke @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products`);

      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.products).toBeInstanceOf(Array);
      expect(body.products.length).toBeGreaterThan(0);
      expect(body.total).toBe(body.products.length);
    });

    test("returns correct product structure @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products`);
      const { products } = await response.json();
      const product = products[0];

      expect(product).toHaveProperty("id");
      expect(product).toHaveProperty("name");
      expect(product).toHaveProperty("price");
      expect(product).toHaveProperty("category");
      expect(product).toHaveProperty("rating");
      expect(product).toHaveProperty("stock");
      expect(product).toHaveProperty("image");
      expect(product).toHaveProperty("description");
      expect(typeof product.price).toBe("number");
      expect(typeof product.rating).toBe("number");
      expect(typeof product.stock).toBe("number");
    });
  });

  test.describe("GET /products — search", () => {
    test("search=headphones returns filtered results @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products?search=headphones`);

      expect(response.status()).toBe(200);
      const { products } = await response.json();
      expect(products.length).toBeGreaterThan(0);
      products.forEach((p) => {
        const text = `${p.name} ${p.description}`.toLowerCase();
        expect(text).toContain("headphones");
      });
    });

    test("search=nonexistent returns empty array @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products?search=nonexistent`);

      expect(response.status()).toBe(200);
      const { products, total } = await response.json();
      expect(products).toEqual([]);
      expect(total).toBe(0);
    });
  });

  test.describe("GET /products — category filter", () => {
    test("category=Electronics returns only electronics @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products?category=Electronics`);

      expect(response.status()).toBe(200);
      const { products } = await response.json();
      expect(products.length).toBeGreaterThan(0);
      products.forEach((p) => {
        expect(p.category).toBe("Electronics");
      });
    });
  });

  test.describe("GET /products — sorting", () => {
    test("sort=price_asc returns products sorted by price ascending @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products?sort=price_asc`);

      const { products } = await response.json();
      for (let i = 1; i < products.length; i++) {
        expect(products[i].price).toBeGreaterThanOrEqual(products[i - 1].price);
      }
    });

    test("sort=price_desc returns products sorted by price descending @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products?sort=price_desc`);

      const { products } = await response.json();
      for (let i = 1; i < products.length; i++) {
        expect(products[i].price).toBeLessThanOrEqual(products[i - 1].price);
      }
    });

    test("sort=rating returns products sorted by rating descending @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products?sort=rating`);

      const { products } = await response.json();
      for (let i = 1; i < products.length; i++) {
        expect(products[i].rating).toBeLessThanOrEqual(products[i - 1].rating);
      }
    });
  });

  test.describe("GET /products — combined filters", () => {
    test("search + category filter works together @api", async ({ request }) => {
      const response = await request.get(
        `${API_URL}/products?search=wireless&category=Electronics`
      );

      expect(response.status()).toBe(200);
      const { products } = await response.json();
      expect(products.length).toBeGreaterThan(0);
      products.forEach((p) => {
        expect(p.category).toBe("Electronics");
        const text = `${p.name} ${p.description}`.toLowerCase();
        expect(text).toContain("wireless");
      });
    });
  });

  test.describe("GET /products/:id", () => {
    test("returns correct product by ID @smoke @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products/p001`);

      expect(response.status()).toBe(200);
      const { product } = await response.json();
      expect(product.id).toBe("p001");
      expect(product.name).toBeTruthy();
      expect(product.price).toBeGreaterThan(0);
    });

    test("returns 404 for invalid product ID @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products/invalid-id`);

      expect(response.status()).toBe(404);
      const body = await response.json();
      expect(body.error).toBeTruthy();
    });
  });

  test.describe("GET /products/categories", () => {
    test("returns array of unique categories @api", async ({ request }) => {
      const response = await request.get(`${API_URL}/products/categories`);

      expect(response.status()).toBe(200);
      const { categories } = await response.json();
      expect(categories).toBeInstanceOf(Array);
      expect(categories.length).toBeGreaterThan(0);
      // Verify no duplicates
      const unique = [...new Set(categories)];
      expect(categories.length).toBe(unique.length);
    });
  });
});
