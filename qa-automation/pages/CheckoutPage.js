const BasePage = require("./BasePage");

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.nameInput = page.locator('[data-testid="input-name"]');
    this.emailInput = page.locator('[data-testid="input-email"]');
    this.addressInput = page.locator('[data-testid="input-address"]');
    this.placeOrderBtn = page.locator('[data-testid="place-order-btn"]');
    this.checkoutTotal = page.locator('[data-testid="checkout-total"]');
    this.apiError = page.locator('[data-testid="api-error"]');
    this.errorName = page.locator('[data-testid="error-name"]');
    this.errorEmail = page.locator('[data-testid="error-email"]');
    this.errorAddress = page.locator('[data-testid="error-address"]');
  }

  async fillName(name) {
    await this.nameInput.fill(name);
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillAddress(address) {
    await this.addressInput.fill(address);
  }

  async fillCheckoutForm({ name, email, address }) {
    await this.fillName(name);
    await this.fillEmail(email);
    await this.fillAddress(address);
  }

  async placeOrder() {
    await this.placeOrderBtn.click();
  }

  async getFieldError(fieldName) {
    const locator = this.page.locator(`[data-testid="error-${fieldName}"]`);
    if (await locator.isVisible()) {
      return locator.textContent();
    }
    return null;
  }

  async getApiError() {
    if (await this.apiError.isVisible()) {
      return this.apiError.textContent();
    }
    return null;
  }

  async getCheckoutTotal() {
    return this.checkoutTotal.textContent();
  }

  async isPlaceOrderDisabled() {
    return this.placeOrderBtn.isDisabled();
  }
}

module.exports = CheckoutPage;
