const { test, expect } = require("@playwright/test");
const CheckoutPage = require("../../pages/CheckoutPage");
const OrderConfirmationPage = require("../../pages/OrderConfirmationPage");
const { clearCartViaApi, addProductToCartViaApi } = require("../../utils/helpers");
const { validCustomer } = require("../../fixtures/testData");

const API_URL = process.env.API_URL || "http://localhost:3001/api";

let checkoutPage;

test.describe("Checkout Page", () => {
  test.beforeEach(async ({ page, request }) => {
    await clearCartViaApi(request, API_URL);
    await addProductToCartViaApi(request, API_URL, "p001", 1); // $249.99
    checkoutPage = new CheckoutPage(page);
    await checkoutPage.navigateTo("/checkout");
    await checkoutPage.waitForPageLoad();
  });

  test.describe("Page Load", () => {
    test("loads with order total displayed @smoke", async () => {
      const total = await checkoutPage.getCheckoutTotal();
      expect(total).toContain("$249.99");
    });

    test("all form fields are present", async () => {
      await expect(checkoutPage.nameInput).toBeVisible();
      await expect(checkoutPage.emailInput).toBeVisible();
      await expect(checkoutPage.addressInput).toBeVisible();
      await expect(checkoutPage.placeOrderBtn).toBeVisible();
    });
  });

  test.describe("Form Validation", () => {
    test("submit with all fields empty shows all validation errors", async () => {
      await checkoutPage.placeOrder();

      const nameError = await checkoutPage.getFieldError("name");
      const emailError = await checkoutPage.getFieldError("email");
      const addressError = await checkoutPage.getFieldError("address");

      expect(nameError).toBe("Name is required");
      expect(emailError).toBe("Email is required");
      expect(addressError).toBe("Address is required");
    });

    test("submit with invalid email shows email validation error", async () => {
      await checkoutPage.fillCheckoutForm({
        name: "Jane Doe",
        email: "not-an-email",
        address: "123 Test Street",
      });
      await checkoutPage.placeOrder();

      const emailError = await checkoutPage.getFieldError("email");
      expect(emailError).toBe("Invalid email format");
    });

    test("submit with only name filled shows remaining field errors", async () => {
      await checkoutPage.fillName("Jane Doe");
      await checkoutPage.placeOrder();

      const nameError = await checkoutPage.getFieldError("name");
      const emailError = await checkoutPage.getFieldError("email");
      const addressError = await checkoutPage.getFieldError("address");

      expect(nameError).toBeNull();
      expect(emailError).toBe("Email is required");
      expect(addressError).toBe("Address is required");
    });
  });

  test.describe("Successful Order", () => {
    test("fill valid details and place order, redirects to confirmation @smoke", async ({ page }) => {
      await checkoutPage.fillCheckoutForm(validCustomer);
      await checkoutPage.placeOrder();

      await expect(page).toHaveURL(/\/order\/.+/);
      await expect(page.locator('[data-testid="order-confirmation-page"]')).toBeVisible();
    });

    test("order confirmation shows correct customer name", async ({ page }) => {
      await checkoutPage.fillCheckoutForm(validCustomer);
      await checkoutPage.placeOrder();
      await page.waitForURL(/\/order\/.+/);

      const confirmPage = new OrderConfirmationPage(page);
      const name = await confirmPage.getCustomerName();
      expect(name).toBe(validCustomer.name);
    });

    test('order confirmation shows order ID and "confirmed" status', async ({ page }) => {
      await checkoutPage.fillCheckoutForm(validCustomer);
      await checkoutPage.placeOrder();
      await page.waitForURL(/\/order\/.+/);

      const confirmPage = new OrderConfirmationPage(page);
      const orderId = await confirmPage.getOrderId();
      const status = await confirmPage.getOrderStatus();

      expect(orderId).toBeTruthy();
      expect(orderId.length).toBeGreaterThan(0);
      expect(status).toBe("confirmed");
    });

    test("Continue Shopping link on confirmation page works", async ({ page }) => {
      await checkoutPage.fillCheckoutForm(validCustomer);
      await checkoutPage.placeOrder();
      await page.waitForURL(/\/order\/.+/);

      const confirmPage = new OrderConfirmationPage(page);
      await confirmPage.clickContinueShopping();

      await expect(page).toHaveURL("/");
      await expect(page.locator('[data-testid="product-list-page"]')).toBeVisible();
    });
  });
});

test.describe("Checkout — Empty Cart Redirect", () => {
  test("navigating to /checkout with empty cart redirects to /cart", async ({ page, request }) => {
    await clearCartViaApi(request, API_URL);
    await page.goto("/checkout");

    await expect(page).toHaveURL("/cart");
  });
});
