class BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Playwright page instance
   */
  constructor(page) {
    this.page = page;
    this.header = page.locator('[data-testid="header"]');
    this.logo = page.locator('[data-testid="logo"]');
    this.navCart = page.locator('[data-testid="nav-cart"]');
    this.cartBadge = page.locator('[data-testid="cart-badge"]');
    this.toast = page.locator('[data-testid="toast-message"]');
    this.footer = page.locator('[data-testid="footer"]');
  }

  /**
   * Navigate to a specific path relative to baseURL
   * @param {string} path - URL path (e.g. "/cart", "/product/p001")
   */
  async navigateTo(path) {
    await this.page.goto(path);
  }

  /**
   * Wait for the page to finish loading (network idle)
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Get the toast notification message text
   * @returns {Promise<string>} toast message content
   */
  async getToastMessage() {
    await this.toast.waitFor({ state: "visible" });
    return this.toast.textContent();
  }

  /**
   * Get the current cart badge count from the header
   * @returns {Promise<number>} number of items shown in cart badge, 0 if badge is hidden
   */
  async getCartBadgeCount() {
    if (await this.cartBadge.isVisible()) {
      const text = await this.cartBadge.textContent();
      return parseInt(text, 10);
    }
    return 0;
  }

  /**
   * Click the cart link in the navigation header
   */
  async clickCart() {
    await this.navCart.click();
  }
}

module.exports = BasePage;
