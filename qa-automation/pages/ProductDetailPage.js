const BasePage = require("./BasePage");

class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page);
    this.productName = page.locator('[data-testid="product-name"]');
    this.productPrice = page.locator('[data-testid="product-price"]');
    this.productDescription = page.locator('[data-testid="product-description"]');
    this.productCategory = page.locator('[data-testid="product-category"]');
    this.productRating = page.locator('[data-testid="product-rating"]');
    this.productImage = page.locator('[data-testid="product-image"]');
    this.stockInfo = page.locator('[data-testid="stock-info"]');
    this.quantityValue = page.locator('[data-testid="quantity-value"]');
    this.quantityIncrease = page.locator('[data-testid="quantity-increase"]');
    this.quantityDecrease = page.locator('[data-testid="quantity-decrease"]');
    this.addToCartBtn = page.locator('[data-testid="add-to-cart-btn"]');
    this.backLink = page.locator('[data-testid="back-link"]');
    this.productNotFound = page.locator('[data-testid="product-not-found"]');
  }

  async getProductName() {
    return this.productName.textContent();
  }

  async getProductPrice() {
    return this.productPrice.textContent();
  }

  async getStockInfo() {
    return this.stockInfo.textContent();
  }

  async increaseQuantity() {
    await this.quantityIncrease.click();
  }

  async decreaseQuantity() {
    await this.quantityDecrease.click();
  }

  async getQuantity() {
    const text = await this.quantityValue.textContent();
    return parseInt(text, 10);
  }

  async addToCart() {
    await this.addToCartBtn.click();
  }

  async goBackToProducts() {
    await this.backLink.click();
  }

  async isOutOfStock() {
    return this.addToCartBtn.isDisabled();
  }
}

module.exports = ProductDetailPage;
