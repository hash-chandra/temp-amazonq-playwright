const BasePage = require("./BasePage");

class OrderConfirmationPage extends BasePage {
  constructor(page) {
    super(page);
    this.confirmationTitle = page.locator('[data-testid="confirmation-title"]');
    this.orderId = page.locator('[data-testid="order-id"]');
    this.orderStatus = page.locator('[data-testid="order-status"]');
    this.orderTotal = page.locator('[data-testid="order-total"]');
    this.customerName = page.locator('[data-testid="customer-name"]');
    this.customerEmail = page.locator('[data-testid="customer-email"]');
    this.continueShopping = page.locator('[data-testid="continue-shopping"]');
    this.orderNotFound = page.locator('[data-testid="order-not-found"]');
  }

  async getOrderId() {
    return this.orderId.textContent();
  }

  async getOrderStatus() {
    return this.orderStatus.textContent();
  }

  async getOrderTotal() {
    return this.orderTotal.textContent();
  }

  async getCustomerName() {
    return this.customerName.textContent();
  }

  async getCustomerEmail() {
    return this.customerEmail.textContent();
  }

  async clickContinueShopping() {
    await this.continueShopping.click();
  }

  async isConfirmationDisplayed() {
    return this.confirmationTitle.isVisible();
  }
}

module.exports = OrderConfirmationPage;
