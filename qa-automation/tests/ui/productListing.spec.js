const { test, expect } = require("@playwright/test");
const ProductListPage = require("../../pages/ProductListPage");

let productListPage;

test.describe("Product Listing Page", () => {
  test.beforeEach(async ({ page }) => {
    productListPage = new ProductListPage(page);
    await productListPage.navigateTo("/");
    await productListPage.waitForProductsToLoad();
  });

  test.describe("Page Load", () => {
    test("loads with all 12 products displayed @smoke", async () => {
      const count = await productListPage.getProductCount();
      expect(count).toBe(12);
    });

    test('page title "Our Products" is visible', async () => {
      await expect(productListPage.pageTitle).toBeVisible();
      await expect(productListPage.pageTitle).toHaveText("Our Products");
    });

    test("each product card displays name, price, category, and rating", async ({ page }) => {
      const cards = page.locator('[class="product-card"]');
      const count = await cards.count();

      for (let i = 0; i < count; i++) {
        const card = cards.nth(i);
        await expect(card.locator(".product-card-body h3")).toBeVisible();
        await expect(card.locator(".product-price")).toBeVisible();
        await expect(card.locator(".product-category")).toBeVisible();
        await expect(card.locator(".product-rating")).toBeVisible();
      }
    });
  });

  test.describe("Search", () => {
    test('search for "headphones" returns filtered results @smoke', async () => {
      await productListPage.searchProduct("headphones");

      const count = await productListPage.getProductCount();
      expect(count).toBeGreaterThan(0);

      const names = await productListPage.getProductNames();
      names.forEach((name) => {
        expect(name.toLowerCase()).toContain("headphones");
      });
    });

    test("search for non-existent product shows no results message", async () => {
      await productListPage.searchProduct("xyznonexistent");

      const visible = await productListPage.isNoResultsVisible();
      expect(visible).toBe(true);
    });
  });

  test.describe("Category Filter", () => {
    test("filter by Electronics shows only electronics", async ({ page }) => {
      await productListPage.filterByCategory("Electronics");

      const categories = await page
        .locator('[class="product-card"] .product-category')
        .allTextContents();

      expect(categories.length).toBeGreaterThan(0);
      categories.forEach((cat) => {
        expect(cat.toUpperCase()).toBe("ELECTRONICS");
      });
    });

    test("filter by Clothing shows only clothing", async ({ page }) => {
      await productListPage.filterByCategory("Clothing");

      const categories = await page
        .locator('[class="product-card"] .product-category')
        .allTextContents();

      expect(categories.length).toBeGreaterThan(0);
      categories.forEach((cat) => {
        expect(cat.toUpperCase()).toBe("CLOTHING");
      });
    });
  });

  test.describe("Sorting", () => {
    test("sort by Price: Low to High orders correctly", async ({ page }) => {
      await productListPage.sortBy("Price: Low to High");

      const prices = await page
        .locator('[class="product-card"] .product-price')
        .allTextContents();

      const values = prices.map((p) => parseFloat(p.replace("$", "")));
      for (let i = 1; i < values.length; i++) {
        expect(values[i]).toBeGreaterThanOrEqual(values[i - 1]);
      }
    });

    test("sort by Price: High to Low orders correctly", async ({ page }) => {
      await productListPage.sortBy("Price: High to Low");

      const prices = await page
        .locator('[class="product-card"] .product-price')
        .allTextContents();

      const values = prices.map((p) => parseFloat(p.replace("$", "")));
      for (let i = 1; i < values.length; i++) {
        expect(values[i]).toBeLessThanOrEqual(values[i - 1]);
      }
    });

    test("sort by Top Rated orders correctly", async ({ page }) => {
      await productListPage.sortBy("Top Rated");

      const ratings = await page
        .locator('[class="product-card"] .product-rating')
        .allTextContents();

      const values = ratings.map((r) => parseFloat(r.match(/\(([\d.]+)\)/)[1]));
      for (let i = 1; i < values.length; i++) {
        expect(values[i]).toBeLessThanOrEqual(values[i - 1]);
      }
    });
  });

  test.describe("Combined Filters", () => {
    test("search + category filter work together", async ({ page }) => {
      await productListPage.searchProduct("wireless");
      await productListPage.filterByCategory("Electronics");

      const count = await productListPage.getProductCount();
      expect(count).toBeGreaterThan(0);

      const names = await productListPage.getProductNames();
      const categories = await page
        .locator('[class="product-card"] .product-category')
        .allTextContents();

      names.forEach((name) => {
        expect(name.toLowerCase()).toContain("wireless");
      });
      categories.forEach((cat) => {
        expect(cat.toUpperCase()).toBe("ELECTRONICS");
      });
    });
  });

  test.describe("Add to Cart", () => {
    test("clicking Add to Cart shows toast message @smoke", async () => {
      await productListPage.addProductToCart("p001");

      const toast = await productListPage.getToastMessage();
      expect(toast).toBe("Added to cart!");
    });

    test("cart badge updates after adding a product", async () => {
      const before = await productListPage.getCartBadgeCount();
      await productListPage.addProductToCart("p001");
      await productListPage.getToastMessage(); // wait for action to complete

      const after = await productListPage.getCartBadgeCount();
      expect(after).toBe(before + 1);
    });
  });

  test.describe("Navigation", () => {
    test("clicking a product card navigates to product detail page", async ({ page }) => {
      await productListPage.clickProduct("p001");

      await expect(page).toHaveURL(/\/product\/p001/);
      await expect(page.locator('[data-testid="product-detail-page"]')).toBeVisible();
    });
  });
});
