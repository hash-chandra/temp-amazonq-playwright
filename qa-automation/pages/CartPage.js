const BasePage = require("./BasePage");

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartItems = page.locator('[data-testid="cart-items"]');
    this.cartTotal = page.locator('[data-testid="cart-total"]');
    this.clearCartBtn = page.locator('[data-testid="clear-cart"]');
    this.checkoutBtn = page.locator('[data-testid="checkout-btn"]');
    this.cartEmpty = page.locator('[data-testid="cart-empty"]');
    this.continueShopping = page.locator('[data-testid="continue-shopping"]');
  }

  async getCartItemCount() {
    return this.page.locator('[data-testid^="cart-item-"]').count();
  }

  async getItemQuantity(productId) {
    const text = await this.page.locator(`[data-testid="quantity-${productId}"]`).textContent();
    return parseInt(text, 10);
  }

  async increaseItemQuantity(productId) {
    await this.page.locator(`[data-testid="increase-${productId}"]`).click();
  }

  async decreaseItemQuantity(productId) {
    await this.page.locator(`[data-testid="decrease-${productId}"]`).click();
  }

  async removeItem(productId) {
    await this.page.locator(`[data-testid="remove-${productId}"]`).click();
  }

  async getCartTotal() {
    return this.cartTotal.textContent();
  }

  async clearCart() {
    await this.clearCartBtn.click();
  }

  async proceedToCheckout() {
    await this.checkoutBtn.click();
  }

  async isCartEmpty() {
    return this.cartEmpty.isVisible();
  }

  async getContinueShoppingLink() {
    return this.continueShopping;
  }
}

module.exports = CartPage;
