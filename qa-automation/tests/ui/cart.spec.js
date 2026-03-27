const { test, expect } = require("@playwright/test");
const CartPage = require("../../pages/CartPage");
const { clearCartViaApi, addProductToCartViaApi } = require("../../utils/helpers");

const API_URL = process.env.API_URL || "http://localhost:3001/api";

let cartPage;

test.describe("Cart Page — Empty Cart", () => {
  test.beforeEach(async ({ page, request }) => {
    await clearCartViaApi(request, API_URL);
    cartPage = new CartPage(page);
    await cartPage.navigateTo("/cart");
    await cartPage.waitForPageLoad();
  });

  test('shows "Your cart is empty" message @smoke', async () => {
    const empty = await cartPage.isCartEmpty();
    expect(empty).toBe(true);
  });

  test("Continue Shopping link navigates to products page", async ({ page }) => {
    const link = await cartPage.getContinueShoppingLink();
    await link.click();

    await expect(page).toHaveURL("/");
    await expect(page.locator('[data-testid="product-list-page"]')).toBeVisible();
  });
});

test.describe("Cart Page — With Items", () => {
  test.beforeEach(async ({ page, request }) => {
    await clearCartViaApi(request, API_URL);
    await addProductToCartViaApi(request, API_URL, "p001", 1); // $249.99
    await addProductToCartViaApi(request, API_URL, "p003", 2); // $29.99 x2
    cartPage = new CartPage(page);
    await cartPage.navigateTo("/cart");
    await cartPage.waitForPageLoad();
  });

  test("displays items added via API @smoke", async () => {
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(2);
  });

  test("item quantity can be increased", async () => {
    const before = await cartPage.getItemQuantity("p001");
    await cartPage.increaseItemQuantity("p001");
    await cartPage.waitForPageLoad();

    const after = await cartPage.getItemQuantity("p001");
    expect(after).toBe(before + 1);
  });

  test("item quantity can be decreased (minimum 1)", async ({ page }) => {
    // p003 has quantity 2, decrease to 1
    await cartPage.decreaseItemQuantity("p003");
    await cartPage.waitForPageLoad();
    const qty = await cartPage.getItemQuantity("p003");
    expect(qty).toBe(1);

    // At 1, decrease button should be disabled
    await expect(page.locator('[data-testid="decrease-p003"]')).toBeDisabled();
  });

  test("item can be removed from cart @smoke", async () => {
    await cartPage.removeItem("p001");
    await cartPage.waitForPageLoad();

    const count = await cartPage.getCartItemCount();
    expect(count).toBe(1);
  });

  test("cart total updates correctly when quantity changes", async () => {
    // Initial: p001 ($249.99 x1) + p003 ($29.99 x2) = $309.97
    const totalBefore = await cartPage.getCartTotal();
    expect(totalBefore).toContain("$309.97");

    // Increase p001 to 2: ($249.99 x2) + ($29.99 x2) = $559.96
    await cartPage.increaseItemQuantity("p001");
    await cartPage.waitForPageLoad();

    const totalAfter = await cartPage.getCartTotal();
    expect(totalAfter).toContain("$559.96");
  });

  test("Clear Cart removes all items", async () => {
    await cartPage.clearCart();
    await cartPage.waitForPageLoad();

    const empty = await cartPage.isCartEmpty();
    expect(empty).toBe(true);
  });

  test("Proceed to Checkout navigates to checkout page @smoke", async ({ page }) => {
    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL("/checkout");
    await expect(page.locator('[data-testid="checkout-page"]')).toBeVisible();
  });

  test("cart shows correct product details (name, price, image)", async ({ page }) => {
    const item = page.locator('[data-testid="cart-item-p001"]');
    await expect(item.locator("h3")).toHaveText("Wireless Noise-Cancelling Headphones");
    await expect(item.locator(".product-price")).toHaveText("$249.99");
    await expect(item.locator("img")).toBeVisible();
  });
});
