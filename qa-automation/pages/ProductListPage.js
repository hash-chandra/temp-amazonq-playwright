const BasePage = require("./BasePage");

class ProductListPage extends BasePage {
  constructor(page) {
    super(page);
    this.pageTitle = page.locator('[data-testid="page-title"]');
    this.searchInput = page.locator('[data-testid="search-input"]');
    this.categoryFilter = page.locator('[data-testid="category-filter"]');
    this.sortSelect = page.locator('[data-testid="sort-select"]');
    this.productGrid = page.locator('[data-testid="product-grid"]');
    this.productCards = page.locator('[class="product-card"]');
    this.loading = page.locator('[data-testid="loading"]');
    this.noResults = page.locator('[data-testid="no-results"]');
  }

  async searchProduct(text) {
    await this.searchInput.fill(text);
    await this.waitForProductsToLoad();
  }

  async filterByCategory(category) {
    await this.categoryFilter.selectOption({ label: category });
    await this.waitForProductsToLoad();
  }

  async sortBy(option) {
    await this.sortSelect.selectOption({ label: option });
    await this.waitForProductsToLoad();
  }

  async getProductCount() {
    await this.waitForProductsToLoad();
    return this.productCards.count();
  }

  async getProductNames() {
    await this.waitForProductsToLoad();
    return this.productCards.locator(".product-card-body h3").allTextContents();
  }

  async addProductToCart(productId) {
    await this.page.locator(`[data-testid="add-to-cart-${productId}"]`).click();
  }

  async clickProduct(productId) {
    await this.page.locator(`[data-testid="product-card-${productId}"]`).click();
  }

  async isNoResultsVisible() {
    return this.noResults.isVisible();
  }

  async waitForProductsToLoad() {
    await this.loading.waitFor({ state: "hidden", timeout: 10000 });
  }
}

module.exports = ProductListPage;
