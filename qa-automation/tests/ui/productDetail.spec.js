const { test, expect } = require("@playwright/test");
const ProductDetailPage = require("../../pages/ProductDetailPage");

let detailPage;

test.describe("Product Detail Page", () => {
  test.beforeEach(async ({ page }) => {
    detailPage = new ProductDetailPage(page);
    await detailPage.navigateTo("/product/p001");
    await detailPage.waitForPageLoad();
  });

  test.describe("Page Load & Content", () => {
    test("loads with correct product information @smoke", async () => {
      const name = await detailPage.getProductName();
      const price = await detailPage.getProductPrice();

      expect(name).toBe("Wireless Noise-Cancelling Headphones");
      expect(price).toBe("$249.99");
    });

    test("product image is visible", async () => {
      await expect(detailPage.productImage).toBeVisible();
    });

    test("displays name, price, description, category, and rating", async () => {
      await expect(detailPage.productName).toBeVisible();
      await expect(detailPage.productPrice).toBeVisible();
      await expect(detailPage.productDescription).toBeVisible();
      await expect(detailPage.productCategory).toBeVisible();
      await expect(detailPage.productRating).toBeVisible();

      await expect(detailPage.productCategory).toHaveText("Electronics");
      const description = await detailPage.productDescription.textContent();
      expect(description.length).toBeGreaterThan(0);
    });

    test("stock information is shown", async () => {
      await expect(detailPage.stockInfo).toBeVisible();
      const stockText = await detailPage.getStockInfo();
      expect(stockText).toMatch(/\d+.*stock/i);
    });
  });

  test.describe("Quantity Selector", () => {
    test("default quantity is 1", async () => {
      const qty = await detailPage.getQuantity();
      expect(qty).toBe(1);
    });

    test("increase quantity updates the value", async () => {
      await detailPage.increaseQuantity();
      const qty = await detailPage.getQuantity();
      expect(qty).toBe(2);

      await detailPage.increaseQuantity();
      const qty2 = await detailPage.getQuantity();
      expect(qty2).toBe(3);
    });

    test("decrease quantity does not go below 1", async () => {
      const qtyBefore = await detailPage.getQuantity();
      expect(qtyBefore).toBe(1);

      await expect(detailPage.quantityDecrease).toBeDisabled();

      await detailPage.decreaseQuantity().catch(() => {});
      const qtyAfter = await detailPage.getQuantity();
      expect(qtyAfter).toBe(1);
    });
  });

  test.describe("Add to Cart", () => {
    test("add product to cart shows success toast @smoke", async () => {
      await detailPage.addToCart();

      const toast = await detailPage.getToastMessage();
      expect(toast).toBe("Added to cart!");
    });

    test("add product with quantity > 1 to cart", async () => {
      await detailPage.increaseQuantity();
      await detailPage.increaseQuantity();
      const qty = await detailPage.getQuantity();
      expect(qty).toBe(3);

      await detailPage.addToCart();

      const toast = await detailPage.getToastMessage();
      expect(toast).toBe("Added to cart!");
    });
  });

  test.describe("Navigation", () => {
    test("Back to Products link navigates to product listing", async ({ page }) => {
      await detailPage.goBackToProducts();

      await expect(page).toHaveURL("/");
      await expect(page.locator('[data-testid="product-list-page"]')).toBeVisible();
    });

    test("non-existent product shows Product not found", async ({ page }) => {
      await page.goto("/product/invalid-id");

      await expect(page.locator('[data-testid="product-not-found"]')).toBeVisible();
      await expect(page.locator('[data-testid="product-not-found"]')).toHaveText("Product not found.");
    });
  });
});
