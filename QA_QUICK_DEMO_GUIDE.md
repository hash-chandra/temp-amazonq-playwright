# ⚡ QA Quick Demo Guide — Amazon Q Developer Live Demo

> Condensed version of the training guide with **6 prompts** for fast live demos. Each prompt generates multiple files at once, allowing you to build the complete Playwright framework in minutes.
>
> For the detailed self-paced version with 22 individual prompts, see [QA_TRAINING_GUIDE.md](QA_TRAINING_GUIDE.md).

---

## 📋 Prompts Overview

| # | Prompt | What Gets Created | Files |
|---|--------|-------------------|-------|
| 1 | [Setup & Configuration](#prompt-1--project-setup--configuration) | Scaffolding, config, global setup | 4 files |
| 2 | [Page Object Model](#prompt-2--page-object-model) | All 6 POM classes | 6 files |
| 3 | [Test Data, Utilities & Fixtures](#prompt-3--test-data-utilities--fixtures) | Test data, helpers, custom fixtures, reporting config, .gitignore | 5 files |
| 4 | [API Test Cases](#prompt-4--api-test-cases) | Products, Cart, Orders API tests | 3 files |
| 5 | [UI Test Cases](#prompt-5--ui-test-cases) | Product listing, detail, cart, checkout tests | 4 files |
| 6 | [CI Pipeline](#prompt-6--ci-pipeline) | GitHub Actions workflow | 1 file |

**Total**: ~23 files, complete Playwright framework

---

## Before You Begin

- ✅ ShopEase application is running (see [README.md](README.md))
  - Backend: `http://localhost:3001` | Frontend: `http://localhost:3000`
- ✅ VS Code with **Amazon Q Developer extension** installed and signed in
- ✅ Project workspace open in VS Code

> Open Amazon Q chat: `Cmd+Shift+I` (macOS) or `Ctrl+Shift+I` (Windows/Linux)

---

## Prompt 1 — Project Setup & Configuration

**Goal**: Scaffold the Playwright project, configure it, and add a global setup that validates the app is running.

```
I need to set up a Playwright test automation framework using JavaScript (not TypeScript) in a qa-automation folder. Do everything in one go:

1. CREATE package.json with these scripts:
   - "test": runs all playwright tests
   - "test:ui": runs tests with Playwright UI mode
   - "test:headed": runs tests in headed browser mode
   - "test:api": runs only tests tagged with @api
   - "test:smoke": runs only tests tagged with @smoke
   Dependencies: @playwright/test (dev), dotenv, wait-on (dev)

2. CREATE the folder structure:
   qa-automation/
   ├── tests/ui/
   ├── tests/api/
   ├── pages/
   ├── fixtures/
   ├── utils/
   └── reports/

3. CREATE .env file with:
   BASE_URL=http://localhost:3000
   API_URL=http://localhost:3001/api

4. CREATE playwright.config.js with:
   - Read BASE_URL and API_URL from .env using dotenv
   - 3 projects: chromium, firefox, webkit
   - Timeouts: 30s default, 10s expect, 15s action
   - Retries: 1 in CI, 0 locally (detect via CI env variable)
   - Workers: 4 locally, 2 in CI
   - Reporters: list, HTML (open on failure), JUnit (reports/junit-results.xml), JSON (reports/test-results.json)
   - Screenshot on failure only, video retain on failure, trace retain on failure
   - baseURL from env, global setup pointing to global-setup.js

5. CREATE global-setup.js that:
   - Loads .env variables
   - Checks frontend (BASE_URL) is accessible via HTTP
   - Checks backend API (API_URL/health) is accessible
   - Throws clear error if either service is down
   - Logs success when both are running

Generate all files. After that I'll run: npm install && npx playwright install
```

**Expected Output**:
- `package.json` with all scripts and dependencies
- `.env` with BASE_URL and API_URL
- `playwright.config.js` with full configuration (3 browsers, 4 reporters, timeouts, CI detection)
- `global-setup.js` that validates both services before tests run
- Empty folder structure for tests, pages, fixtures, utils, reports

---

## Prompt 2 — Page Object Model

**Goal**: Create all 6 Page Object classes in one shot, using `data-testid` selectors from the actual React components.

```
Looking at the ShopEase frontend components in the @frontend/src folder, create all Page Object Model classes for my Playwright framework. The React app has data-testid attributes on all interactive elements.

Create these 6 files in qa-automation/pages/:

1. BasePage.js — Base class that all pages extend:
   - Constructor accepts Playwright page object
   - Locators: header [data-testid="header"], logo [data-testid="logo"], nav-cart [data-testid="nav-cart"], cart-badge [data-testid="cart-badge"], toast [data-testid="toast-message"], footer [data-testid="footer"]
   - Methods: navigateTo(path), waitForPageLoad(), getToastMessage(), getCartBadgeCount(), clickCart()
   - Include JSDoc comments

2. ProductListPage.js — Extends BasePage, based on @frontend/src/pages/ProductList.js:
   - Locators: search-input, category-filter, sort-select, product-grid, loading, no-results, page-title, product cards (class="product-card"), dynamic add-to-cart-{id} and product-card-{id}
   - Methods: searchProduct(text), filterByCategory(category), sortBy(option), getProductCount(), getProductNames(), addProductToCart(productId), clickProduct(productId), isNoResultsVisible(), waitForProductsToLoad()

3. ProductDetailPage.js — Extends BasePage, based on @frontend/src/pages/ProductDetail.js:
   - Locators: product-name, product-price, product-description, product-category, product-rating, product-image, stock-info, quantity-value, quantity-increase, quantity-decrease, add-to-cart-btn, back-link, product-not-found
   - Methods: getProductName(), getProductPrice(), getStockInfo(), increaseQuantity(), decreaseQuantity(), getQuantity(), addToCart(), goBackToProducts(), isOutOfStock()

4. CartPage.js — Extends BasePage, based on @frontend/src/pages/Cart.js:
   - Locators: cart-items, cart-total, clear-cart, checkout-btn, cart-empty, continue-shopping, dynamic cart-item-{id}, quantity-{id}, increase-{id}, decrease-{id}, remove-{id}
   - Methods: getCartItemCount(), getItemQuantity(productId), increaseItemQuantity(productId), decreaseItemQuantity(productId), removeItem(productId), getCartTotal(), clearCart(), proceedToCheckout(), isCartEmpty(), getContinueShoppingLink()

5. CheckoutPage.js — Extends BasePage, based on @frontend/src/pages/Checkout.js:
   - Locators: input-name, input-email, input-address, place-order-btn, checkout-total, api-error, error-name, error-email, error-address
   - Methods: fillName(name), fillEmail(email), fillAddress(address), fillCheckoutForm({name, email, address}), placeOrder(), getFieldError(fieldName), getApiError(), getCheckoutTotal(), isPlaceOrderDisabled()

6. OrderConfirmationPage.js — Extends BasePage, based on @frontend/src/pages/OrderConfirmation.js:
   - Locators: confirmation-title, order-id, order-status, order-total, customer-name, customer-email, continue-shopping, order-not-found
   - Methods: getOrderId(), getOrderStatus(), getOrderTotal(), getCustomerName(), getCustomerEmail(), clickContinueShopping(), isConfirmationDisplayed()

All locators should use [data-testid="..."] selectors. Generate all 6 files.
```

**Expected Output**:
- `pages/BasePage.js` — Base class with common header/nav/toast methods
- `pages/ProductListPage.js` — Search, filter, sort, product grid interactions
- `pages/ProductDetailPage.js` — Product info, quantity selector, add to cart
- `pages/CartPage.js` — Cart items, quantity management, remove, checkout
- `pages/CheckoutPage.js` — Form filling, validation errors, place order
- `pages/OrderConfirmationPage.js` — Order details, confirmation status

---

## Prompt 3 — Test Data, Utilities & Fixtures

**Goal**: Create reusable test data, helper functions, custom Playwright fixtures, and .gitignore — all in one prompt.

```
Create the following support files for my Playwright framework:

1. CREATE qa-automation/fixtures/testData.js — Test data based on @backend/src/data/products.js:
   - validCustomer: { name, email, address } for checkout
   - invalidEmails: array of invalid email formats ["not-an-email", "missing@", "@nodomain.com", "spaces in@email.com", "double@@at.com", ""]
   - productIds: object mapping friendly names to IDs { headphones: "p001", tshirt: "p002", waterBottle: "p003", keyboard: "p004", shoes: "p005", skillet: "p006", tv: "p007", yogaMat: "p008", books: "p009", speaker: "p010", dumbbells: "p011", mugSet: "p012" }
   - searchTerms: { valid: { headphones, wireless, organic, yoga }, invalid: { nonexistent, specialChars } }
   - categories: ["Electronics", "Clothing", "Home & Kitchen", "Sports", "Books"]

2. CREATE qa-automation/utils/helpers.js — Helper functions:
   - SESSION_HEADER constant: { "x-session-id": "demo-session" }
   - generateUniqueEmail() — returns testuser-{timestamp}-{random}@example.com
   - waitForApiResponse(page, urlPattern) — waits for matching API response
   - clearCartViaApi(request, apiUrl) — DELETE /cart with session header
   - addProductToCartViaApi(request, apiUrl, productId, quantity) — POST /cart with session header
   - formatPrice(number) — returns "$X.XX" format

3. CREATE qa-automation/fixtures/fixtures.js — Custom Playwright fixtures extending base test:
   - "cartWithItems" fixture: clears cart → adds p001 (qty 1) + p003 (qty 2) via API → runs test → clears cart after
   - "apiContext" fixture: wraps request with API_URL base path and x-session-id header for get/post/put/delete
   - Page object fixtures: "productListPage", "productDetailPage", "cartPage", "checkoutPage", "orderConfirmationPage" — each instantiating the corresponding POM class
   - Export { test, expect } so tests can import from this file

4. CREATE qa-automation/.gitignore:
   node_modules/
   reports/
   test-results/
   playwright-report/
   .env
   .DS_Store

Generate all 4 files.
```

**Expected Output**:
- `fixtures/testData.js` — All product IDs, categories, customer data, search terms, invalid emails
- `utils/helpers.js` — API helper functions and session header constant
- `fixtures/fixtures.js` — Custom fixtures for cart setup, API context, and all page objects
- `.gitignore` — Ignores generated files, keeps `.env.example`

---

## Prompt 4 — API Test Cases

**Goal**: Create all 3 API test files (33 test cases total) using Playwright's request context.

```
Create 3 API test files using Playwright's request context (no browser) to test the ShopEase backend at http://localhost:3001/api:

1. CREATE qa-automation/tests/api/products.api.spec.js (12 tests):
   - @smoke @api — GET /products returns 200 with array of products
   - @api — GET /products returns correct product structure (id, name, price, category, rating, stock, image, description)
   - @api — GET /products?search=headphones returns filtered results
   - @api — GET /products?search=nonexistent returns empty array
   - @api — GET /products?category=Electronics returns only electronics
   - @api — GET /products?sort=price_asc returns products sorted by price ascending
   - @api — GET /products?sort=price_desc returns products sorted by price descending
   - @api — GET /products?sort=rating returns products sorted by rating descending
   - @api — GET /products?search=wireless&category=Electronics combines filters
   - @smoke @api — GET /products/:id returns correct product (use p001)
   - @api — GET /products/invalid-id returns 404
   - @api — GET /products/categories returns array of unique categories

2. CREATE qa-automation/tests/api/cart.api.spec.js (12 tests):
   Use unique x-session-id per test (Date.now + random) to avoid interference. Clear cart in beforeEach.
   - @smoke @api — GET /cart returns empty cart initially (items [], totalItems 0, totalPrice 0)
   - @api — POST /cart with valid productId adds item to cart (verify 201, items length, productId, quantity)
   - @api — POST /cart without productId returns 400
   - @api — POST /cart with invalid productId returns 404
   - @api — POST /cart with quantity 0 returns 400
   - @api — POST /cart same product twice increases quantity (1 + 2 = 3)
   - @smoke @api — PUT /cart/:productId updates item quantity
   - @api — PUT /cart/:productId with quantity 0 removes item
   - @api — PUT /cart/invalid-id returns 404
   - @smoke @api — DELETE /cart/:productId removes item from cart
   - @api — DELETE /cart clears entire cart (add 2 items first)
   - @api — Verify cart total: add p001 ($249.99 x2) + p003 ($29.99 x1), update p001 to qty 1, verify total $279.98

3. CREATE qa-automation/tests/api/orders.api.spec.js (9 tests):
   Use test data: items=[{productId:"p001", name:"Wireless Headphones", price:249.99, qty:1}, {productId:"p003", name:"Water Bottle", price:29.99, qty:2}], customer={name:"Jane Doe", email:"jane.doe@example.com", address:"123 Test Street, QA City, 10001"}
   - @smoke @api — POST /orders with valid data returns 201 with id, status "confirmed", createdAt
   - @api — POST /orders returns correct totalPrice (249.99 + 29.99*2 = 309.97)
   - @api — POST /orders with empty items array returns 400
   - @api — POST /orders without customer info returns 400
   - @api — POST /orders with missing customer name returns 400
   - @api — POST /orders with invalid email format returns 400
   - @smoke @api — GET /orders/:id returns the created order (create first, then get)
   - @api — GET /orders/invalid-id returns 404
   - @api — Verify order contains correct customer details after creation

Use test.describe blocks to group related tests. Use proper assertions on status codes and response body.
Generate all 3 files.
```

**Expected Output**:
- `tests/api/products.api.spec.js` — 12 tests covering list, search, filter, sort, get by ID, categories
- `tests/api/cart.api.spec.js` — 12 tests covering CRUD operations, validation, total calculation
- `tests/api/orders.api.spec.js` — 9 tests covering order creation, validation, retrieval

---

## Prompt 5 — UI Test Cases

**Goal**: Create all 4 UI test files (44 test cases total) using the Page Object Model classes.

```
Using the POM classes in @qa-automation/pages/ and helpers from @qa-automation/utils/helpers.js, create all UI test files:

1. CREATE qa-automation/tests/ui/productListing.spec.js (14 tests):
   Use ProductListPage. Navigate to "/" in beforeEach, wait for products to load.
   - @smoke — Verify page loads with all 12 products
   - Verify page title "Our Products" is visible
   - Verify each product card displays name, price, category, and rating
   - @smoke — Search "headphones" and verify filtered results contain "headphones"
   - Search non-existent product, verify "No products found" message
   - Filter by "Electronics" category, verify only electronics shown
   - Filter by "Clothing" category, verify results
   - Sort "Price: Low to High", verify ascending price order
   - Sort "Price: High to Low", verify descending price order
   - Sort "Top Rated", verify descending rating order
   - Combine search "wireless" + category "Electronics", verify both filters applied
   - @smoke — Click Add to Cart on p001, verify toast "Added to cart!"
   - Verify cart badge increments after adding product
   - Click product card p001, verify navigation to /product/p001

2. CREATE qa-automation/tests/ui/productDetail.spec.js (11 tests):
   Use ProductDetailPage. Navigate to "/product/p001" in beforeEach.
   - @smoke — Verify page loads with name "Wireless Noise-Cancelling Headphones" and price "$249.99"
   - Verify product image is visible
   - Verify name, price, description, category "Electronics", and rating are displayed
   - Verify stock information is shown (matches pattern /\d+.*stock/i)
   - Verify default quantity is 1
   - Increase quantity twice, verify value goes 1→2→3
   - Verify decrease button is disabled at quantity 1
   - @smoke — Add to cart, verify toast "Added to cart!"
   - Increase quantity to 3, add to cart, verify toast
   - Click "Back to Products" link, verify navigation to "/"
   - Navigate to /product/invalid-id, verify "Product not found." message

3. CREATE qa-automation/tests/ui/cart.spec.js (10 tests):
   Use CartPage + helpers (clearCartViaApi, addProductToCartViaApi). API_URL from env.
   Empty Cart tests (clear cart via API in beforeEach):
   - @smoke — Verify empty cart shows "Your cart is empty"
   - Verify Continue Shopping link navigates to "/"
   With Items tests (clear cart + add p001 qty 1 ($249.99) + p003 qty 2 ($29.99) via API in beforeEach):
   - @smoke — Verify cart displays 2 items
   - Increase p001 quantity, verify it increments
   - Decrease p003 from 2 to 1, verify decrease button disabled at 1
   - @smoke — Remove p001, verify 1 item remains
   - Verify total: initial $309.97, increase p001 → $559.96
   - Clear Cart, verify empty state
   - @smoke — Proceed to Checkout, verify navigation to /checkout
   - Verify p001 shows correct name "Wireless Noise-Cancelling Headphones", price "$249.99", and visible image

4. CREATE qa-automation/tests/ui/checkout.spec.js (10 tests):
   Use CheckoutPage + OrderConfirmationPage + helpers + validCustomer from testData.
   Main tests (clear cart + add p001 qty 1 via API in beforeEach):
   - @smoke — Verify checkout loads with total "$249.99"
   - Verify all form fields (name, email, address inputs) and place order button are present
   - Submit empty form, verify 3 errors: "Name is required", "Email is required", "Address is required"
   - Submit with invalid email "not-an-email", verify "Invalid email format"
   - Submit with only name filled, verify email + address errors, no name error
   - @smoke — Fill valid customer details, place order, verify redirect to /order/:id
   - Verify confirmation page shows correct customer name
   - Verify confirmation shows order ID (truthy, length > 0) and status "confirmed"
   - Verify Continue Shopping on confirmation navigates to "/"
   Empty cart redirect test (separate describe, clear cart):
   - Navigate to /checkout with empty cart, verify redirect to /cart

Generate all 4 files.
```

**Expected Output**:
- `tests/ui/productListing.spec.js` — 14 tests: page load, search, filter, sort, combined filters, add to cart, navigation
- `tests/ui/productDetail.spec.js` — 11 tests: content display, quantity selector, add to cart, navigation, 404
- `tests/ui/cart.spec.js` — 10 tests: empty cart, items display, quantity management, remove, clear, total, checkout
- `tests/ui/checkout.spec.js` — 10 tests: form validation, successful order, confirmation page, empty cart redirect

---

## Prompt 6 — CI Pipeline

**Goal**: Create a GitHub Actions workflow to run tests automatically.

```
Create a GitHub Actions workflow file at .github/workflows/playwright-tests.yml that:

1. Triggers on push to main and pull requests to main
2. Runs on ubuntu-latest with 30-minute timeout
3. Uses Node.js 18 with npm caching for all 3 package-lock.json files (backend, frontend, qa-automation)
4. Installs dependencies for backend, frontend, and qa-automation using npm ci
5. Caches Playwright browsers at ~/.cache/ms-playwright (keyed by qa-automation/package-lock.json hash)
6. Installs Playwright browsers only if cache miss, otherwise just install system deps
7. Starts backend server in background (npm start in backend/)
8. Starts frontend server in background (npm start in frontend/ with BROWSER=none env)
9. Waits for both services using wait-on: backend at http://localhost:3001/api/health (30s timeout), frontend at http://localhost:3000 (60s timeout)
10. Runs Playwright tests with CI=true, BASE_URL, and API_URL env variables
11. Uploads HTML report as artifact on failure (14-day retention)
12. Uploads JUnit results as artifact always (14-day retention)

Use actions/checkout@v4, actions/setup-node@v4, actions/cache@v4, actions/upload-artifact@v4.
```

**Expected Output**:
- `.github/workflows/playwright-tests.yml` — Complete CI pipeline with caching, background services, health checks, test execution, and artifact uploads

---

## Expected Final Framework Structure

```
qa-automation/
├── fixtures/
│   ├── fixtures.js              # Custom Playwright fixtures
│   └── testData.js              # Test data constants
├── pages/
│   ├── BasePage.js              # Base page with common methods
│   ├── ProductListPage.js       # Product listing page object
│   ├── ProductDetailPage.js     # Product detail page object
│   ├── CartPage.js              # Cart page object
│   ├── CheckoutPage.js          # Checkout page object
│   └── OrderConfirmationPage.js # Order confirmation page object
├── tests/
│   ├── api/
│   │   ├── products.api.spec.js # 12 API tests
│   │   ├── cart.api.spec.js     # 12 API tests
│   │   └── orders.api.spec.js   # 9 API tests
│   └── ui/
│       ├── productListing.spec.js # 14 UI tests
│       ├── productDetail.spec.js  # 11 UI tests
│       ├── cart.spec.js           # 10 UI tests
│       └── checkout.spec.js       # 10 UI tests
├── utils/
│   └── helpers.js               # Utility functions
├── reports/                     # Generated reports (gitignored)
├── .env                         # Environment variables
├── .env.example                 # Example env file (committed)
├── .gitignore
├── global-setup.js              # Pre-test validation
├── package.json
├── playwright.config.js
└── README.md
```

**Total: 78 test cases** (33 API + 45 UI)

---

## Running Tests

```bash
cd qa-automation

npm test                # Run all tests
npm run test:ui         # Playwright interactive UI mode
npm run test:headed     # See the browser
npm run test:api        # API tests only
npm run test:smoke      # Smoke tests only

npx playwright test tests/ui/cart.spec.js    # Single file
npx playwright test -g "search"              # By test name
npx playwright show-report                   # View HTML report
```

---

## Tips for Using Amazon Q Developer

| Tip | Description |
|-----|-------------|
| **Use `@` references** | `@frontend/src/pages/Cart.js` gives Q the exact component code |
| **Use `@workspace`** | Let Q scan relevant files automatically |
| **Be specific** | More detail = better output |
| **Iterate** | Ask Q to refine: *"Add more edge cases"*, *"Use fixtures instead of beforeEach"* |
| **Review always** | AI assists, you decide |

### Amazon Q Developer Features

| Feature | Shortcut / Command | Use Case |
|---------|-------------------|----------|
| **Chat** | `Cmd+Shift+I` / `Ctrl+Shift+I` | Generate code, ask questions |
| **Inline Suggestions** | `Option+C` / `Alt+C` | Auto-complete as you type |
| **`/dev` agent** | Type `/dev` in chat | Multi-file generation |
| **`/test` agent** | Type `/test` in chat | Generate unit tests |
| **`/review` agent** | Type `/review` in chat | Review code quality |
| **`@workspace`** | Type `@workspace` in chat | Context-aware suggestions |

---

> Built with ❤️ for QA professionals learning Amazon Q Developer
