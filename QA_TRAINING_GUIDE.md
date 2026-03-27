# 🧪 QA Training Guide — Building a Playwright Framework with Amazon Q Developer

> Step-by-step guide to building a complete **Playwright + JavaScript** test automation framework using **Amazon Q Developer** as your AI assistant in VS Code.

---

## 📋 Table of Contents

- [Before You Begin](#before-you-begin)
- [Module 1: Project Scaffolding](#module-1-project-scaffolding)
- [Module 2: Playwright Configuration](#module-2-playwright-configuration)
- [Module 3: API Test Cases](#module-3-api-test-cases)
- [Module 4: Test Data & Utilities](#module-4-test-data--utilities)
- [Module 5: Page Object Model (POM)](#module-5-page-object-model-pom)
- [Module 6: UI Test Cases — Product Listing](#module-6-ui-test-cases--product-listing)
- [Module 7: UI Test Cases — Product Detail](#module-7-ui-test-cases--product-detail)
- [Module 8: UI Test Cases — Cart](#module-8-ui-test-cases--cart)
- [Module 9: UI Test Cases — Checkout & Orders](#module-9-ui-test-cases--checkout--orders)
- [Module 10: Custom Fixtures, Reporting & CI](#module-10-custom-fixtures-reporting--ci)
- [Expected Final Framework Structure](#expected-final-framework-structure)
- [Running Tests](#running-tests)
- [Tips for Using Amazon Q Developer](#tips-for-using-amazon-q-developer)

---

## Before You Begin

### Prerequisites

- ✅ ShopEase application is running (see [README.md](README.md) for setup)
  - Backend on `http://localhost:3001`
  - Frontend on `http://localhost:3000`
- ✅ VS Code is open with the **Amazon Q Developer extension** installed and signed in
- ✅ You have the project workspace open in VS Code

### How to Use This Guide

1. Open **Amazon Q Developer chat** in VS Code: `Cmd+Shift+I` (macOS) or `Ctrl+Shift+I` (Windows/Linux)
2. Copy each prompt from the modules below and paste it into the Amazon Q chat
3. **Review** the generated code — understand what it does before accepting
4. **Accept or modify** the output as needed
5. Move to the next prompt

> 💡 **Key Concept**: The `@` symbol in prompts references files/folders in your workspace. For example, `@frontend/src/pages/Cart.js` tells Amazon Q to read that file for context. Make sure the workspace is open in VS Code for this to work.

---

## Module 1: Project Scaffolding

**Goal**: Initialize a Playwright + JavaScript project with proper structure.

### Prompt 1.1 — Initialize the Project

```
I need to create a Playwright test automation framework using JavaScript (not TypeScript) in the qa-automation folder. 
Initialize a new npm project and install @playwright/test as a dev dependency. 
Also install dotenv for environment configuration. 
Create the package.json with these scripts:
- "test": runs all playwright tests
- "test:ui": runs tests with Playwright UI mode
- "test:headed": runs tests in headed browser mode
- "test:api": runs only tests tagged with @api
- "test:smoke": runs only tests tagged with @smoke
Generate the commands I need to run in terminal to set this up.
```

**Expected Output**: Terminal commands to run `npm init`, `npm install`, and a `package.json` with the scripts defined.

---

### Prompt 1.2 — Create Folder Structure

```
Create the following folder structure for my Playwright framework inside qa-automation/:

qa-automation/
├── tests/
│   ├── ui/          # UI test specs
│   └── api/         # API test specs
├── pages/           # Page Object Model classes
├── fixtures/        # Custom fixtures and test data
├── utils/           # Helper utilities
├── reports/         # Test reports output
└── .env             # Environment variables

For the .env file, include:
- BASE_URL=http://localhost:3000
- API_URL=http://localhost:3001/api

Create a placeholder README.md inside qa-automation explaining the folder structure.
```

**Expected Output**: Directory structure created with placeholder files and `.env` configuration.

---

## Module 2: Playwright Configuration

**Goal**: Configure Playwright with proper settings for the ShopEase application.

### Prompt 2.1 — Playwright Config

```
Create a playwright.config.js file for my qa-automation project with these requirements:
- Read BASE_URL and API_URL from .env file using dotenv
- Configure 3 projects: chromium, firefox, webkit
- Set default timeout to 30 seconds
- Set expect timeout to 10 seconds  
- Set action timeout to 15 seconds
- Enable retries: 1 in CI, 0 locally (detect CI via environment variable)
- Configure HTML reporter that opens on failure
- Set screenshot on failure only
- Set video to retain on failure
- Set trace to retain on failure
- Use 4 parallel workers locally, 2 in CI
- Set the baseURL from environment variable
- Add a global setup that waits for the application to be available
```

**Expected Output**: A complete `playwright.config.js` file with all configurations.

---

### Prompt 2.2 — Global Setup

```
Create a global-setup.js file in qa-automation/ that:
1. Loads environment variables from .env
2. Checks if the frontend (BASE_URL) is accessible by making an HTTP request
3. Checks if the backend API (API_URL/health) is accessible
4. Throws a clear error message if either service is not running
5. Logs a success message when both services are confirmed running
```

**Expected Output**: A global setup file that validates the application is running before tests execute.

---

## Module 3: API Test Cases

**Goal**: Create API-level tests for the backend endpoints. API tests don't require Page Objects, so we start here to get quick wins and validate the backend before moving to UI tests.

### Prompt 3.1 — Products API Tests

```
Create an API test file at qa-automation/tests/api/products.api.spec.js using Playwright's request context (not UI) to test these endpoints against http://localhost:3001/api:

1. @smoke @api - GET /products returns 200 with array of products
2. @api - GET /products returns correct product structure (id, name, price, category, rating, stock, image, description)
3. @api - GET /products?search=headphones returns filtered results
4. @api - GET /products?search=nonexistent returns empty array
5. @api - GET /products?category=Electronics returns only electronics
6. @api - GET /products?sort=price_asc returns products sorted by price ascending
7. @api - GET /products?sort=price_desc returns products sorted by price descending
8. @api - GET /products?sort=rating returns products sorted by rating descending
9. @api - GET /products?search=wireless&category=Electronics combines filters
10. @smoke @api - GET /products/:id returns correct product
11. @api - GET /products/invalid-id returns 404
12. @api - GET /products/categories returns array of unique categories

Use test.describe blocks to group related tests. Use proper assertions on status codes and response body structure.
```

**Expected Output**: A complete API test file with 12 test cases for products endpoints.

---

### Prompt 3.2 — Cart API Tests

```
Create an API test file at qa-automation/tests/api/cart.api.spec.js using Playwright's request context to test these endpoints against http://localhost:3001/api:

1. @smoke @api - GET /cart returns empty cart initially
2. @api - POST /cart with valid productId adds item to cart
3. @api - POST /cart without productId returns 400 error
4. @api - POST /cart with invalid productId returns 404
5. @api - POST /cart with quantity 0 returns 400 error
6. @api - POST /cart same product twice increases quantity
7. @smoke @api - PUT /cart/:productId updates item quantity
8. @api - PUT /cart/:productId with quantity 0 removes item
9. @api - PUT /cart/invalid-id returns 404
10. @smoke @api - DELETE /cart/:productId removes item from cart
11. @api - DELETE /cart clears entire cart
12. @api - Verify cart total calculation is correct after multiple operations

Use x-session-id header with a unique value per test to avoid test interference.
Clear the cart in beforeEach to ensure clean state.
```

**Expected Output**: A complete API test file with 12 test cases for cart endpoints.

---

### Prompt 3.3 — Orders API Tests

```
Create an API test file at qa-automation/tests/api/orders.api.spec.js using Playwright's request context to test these endpoints against http://localhost:3001/api:

1. @smoke @api - POST /orders with valid data creates order and returns 201
2. @api - POST /orders returns order with id, status "confirmed", and correct totalPrice
3. @api - POST /orders with empty items array returns 400
4. @api - POST /orders without customer info returns 400
5. @api - POST /orders with missing customer name returns 400
6. @api - POST /orders with invalid email format returns 400
7. @smoke @api - GET /orders/:id returns the created order
8. @api - GET /orders/invalid-id returns 404
9. @api - Verify order contains correct customer details after creation

Use proper test data and assertions.
```

**Expected Output**: A complete API test file with 9 test cases for orders endpoints.

---

## Module 4: Test Data & Utilities

**Goal**: Create reusable test data and helper utilities that will be used across both API and UI tests.

### Prompt 4.1 — Test Data

```
Create a test data file at qa-automation/fixtures/testData.js that exports:

1. validCustomer - object with name, email, address for checkout
2. invalidEmails - array of invalid email formats for negative testing
3. productIds - object mapping friendly names to product IDs (e.g., headphones: "p001", tshirt: "p002")
4. searchTerms - object with valid and invalid search terms
5. categories - array of valid category names

Base the product IDs and categories on the actual data in @backend/src/data/products.js
```

**Expected Output**: A test data file with reusable constants.

---

### Prompt 4.2 — Utility Helpers

```
Create a utility file at qa-automation/utils/helpers.js with these helper functions:
1. generateUniqueEmail() - generates a unique email for each test run
2. waitForApiResponse(page, urlPattern) - waits for a specific API call to complete
3. clearCartViaApi(request, apiUrl) - clears cart using API
4. addProductToCartViaApi(request, apiUrl, productId, quantity) - adds product via API
5. formatPrice(number) - formats number to price string with $ and 2 decimals

These helpers should be importable in any test file.
```

**Expected Output**: A utility file with reusable helper functions.

---

## Module 5: Page Object Model (POM)

**Goal**: Create Page Object classes for each page of the ShopEase application.

> 💡 **Note**: Each prompt below uses `@` to reference the actual React component files. This gives Amazon Q the exact HTML structure and `data-testid` attributes to generate accurate selectors.

### Prompt 5.1 — Base Page

```
Looking at the ShopEase frontend application in the @frontend folder, create a BasePage class in qa-automation/pages/BasePage.js that:
- Accepts a Playwright page object in the constructor
- Has methods for common actions: navigateTo(path), waitForPageLoad(), getToastMessage()
- Has a method to get the cart badge count from the header
- Has a method to click the cart link in the navigation
- Uses data-testid selectors from the React components (I've added data-testid attributes throughout the app)
- Includes proper JSDoc comments
```

**Expected Output**: A BasePage class with reusable methods and `data-testid` selectors.

---

### Prompt 5.2 — Product List Page

```
Looking at the ProductList component in @frontend/src/pages/ProductList.js, create a ProductListPage class in qa-automation/pages/ProductListPage.js that extends BasePage and includes:
- Locators for: search input, category filter dropdown, sort dropdown, product grid, individual product cards, add-to-cart buttons, loading indicator, no-results message, toast message
- Methods: searchProduct(text), filterByCategory(category), sortBy(option), getProductCount(), getProductNames(), addProductToCart(productId), clickProduct(productId), isNoResultsVisible(), waitForProductsToLoad()
- Use the data-testid attributes from the React component
```

**Expected Output**: A complete ProductListPage POM class.

---

### Prompt 5.3 — Product Detail Page

```
Looking at the ProductDetail component in @frontend/src/pages/ProductDetail.js, create a ProductDetailPage class in qa-automation/pages/ProductDetailPage.js that extends BasePage and includes:
- Locators for: product name, price, description, category, rating, stock info, quantity selector (increase/decrease/value), add-to-cart button, back link, product image, toast message
- Methods: getProductName(), getProductPrice(), getStockInfo(), increaseQuantity(), decreaseQuantity(), getQuantity(), addToCart(), goBackToProducts(), isOutOfStock()
- Use the data-testid attributes from the React component
```

**Expected Output**: A complete ProductDetailPage POM class.

---

### Prompt 5.4 — Cart Page

```
Looking at the Cart component in @frontend/src/pages/Cart.js, create a CartPage class in qa-automation/pages/CartPage.js that extends BasePage and includes:
- Locators for: cart items list, individual cart items, quantity displays, increase/decrease buttons, remove buttons, cart total, clear cart button, checkout button, empty cart message, continue shopping link
- Methods: getCartItemCount(), getItemQuantity(productId), increaseItemQuantity(productId), decreaseItemQuantity(productId), removeItem(productId), getCartTotal(), clearCart(), proceedToCheckout(), isCartEmpty(), getContinueShoppingLink()
- Use the data-testid attributes from the React component
```

**Expected Output**: A complete CartPage POM class.

---

### Prompt 5.5 — Checkout Page

```
Looking at the Checkout component in @frontend/src/pages/Checkout.js, create a CheckoutPage class in qa-automation/pages/CheckoutPage.js that extends BasePage and includes:
- Locators for: name input, email input, address textarea, place order button, error messages for each field, API error message, checkout total
- Methods: fillName(name), fillEmail(email), fillAddress(address), fillCheckoutForm({name, email, address}), placeOrder(), getFieldError(fieldName), getApiError(), getCheckoutTotal(), isPlaceOrderDisabled()
- Use the data-testid attributes from the React component
```

**Expected Output**: A complete CheckoutPage POM class.

---

### Prompt 5.6 — Order Confirmation Page

```
Looking at the OrderConfirmation component in @frontend/src/pages/OrderConfirmation.js, create an OrderConfirmationPage class in qa-automation/pages/OrderConfirmationPage.js that extends BasePage and includes:
- Locators for: confirmation title, order ID, order status, order total, customer name, customer email, continue shopping link
- Methods: getOrderId(), getOrderStatus(), getOrderTotal(), getCustomerName(), getCustomerEmail(), clickContinueShopping(), isConfirmationDisplayed()
- Use the data-testid attributes from the React component
```

**Expected Output**: A complete OrderConfirmationPage POM class.

---

## Module 6: UI Test Cases — Product Listing

**Goal**: Create comprehensive UI tests for the product listing page.

### Prompt 6.1 — Product Listing Tests

```
Using the ProductListPage POM class in @qa-automation/pages/ProductListPage.js, create a test file at qa-automation/tests/ui/productListing.spec.js with these test cases:

1. @smoke - Verify product listing page loads with all products displayed
2. Verify page title "Our Products" is visible
3. Verify each product card displays name, price, category, and rating
4. @smoke - Search for "headphones" and verify filtered results
5. Search for a non-existent product and verify "No products found" message
6. Filter products by "Electronics" category and verify only electronics are shown
7. Filter by "Clothing" category and verify results
8. Sort products by "Price: Low to High" and verify order
9. Sort products by "Price: High to Low" and verify order
10. Sort products by "Top Rated" and verify order
11. Combine search and category filter together
12. @smoke - Click "Add to Cart" on a product and verify toast message appears
13. Verify cart badge updates after adding a product
14. Click on a product card and verify navigation to product detail page

Use proper test.describe blocks, test.beforeEach for navigation, and meaningful test names.
Add @smoke tags to critical tests using test annotations.
```

**Expected Output**: A complete test file with 14 test cases covering product listing functionality.

---

## Module 7: UI Test Cases — Product Detail

**Goal**: Create UI tests for the product detail page.

### Prompt 7.1 — Product Detail Tests

```
Using the ProductDetailPage POM class in @qa-automation/pages/ProductDetailPage.js, create a test file at qa-automation/tests/ui/productDetail.spec.js with these test cases:

1. @smoke - Verify product detail page loads with correct product information
2. Verify product image is visible
3. Verify product name, price, description, category, and rating are displayed
4. Verify stock information is shown
5. Verify default quantity is 1
6. Increase quantity and verify the value updates
7. Decrease quantity and verify it doesn't go below 1
8. @smoke - Add product to cart and verify success toast message
9. Add product with quantity > 1 to cart
10. Verify "Back to Products" link navigates to product listing
11. Verify navigating to a non-existent product shows "Product not found"

Navigate to a specific product (e.g., /product/p001) in beforeEach.
Use proper assertions and meaningful test descriptions.
```

**Expected Output**: A complete test file with 11 test cases for product detail page.

---

## Module 8: UI Test Cases — Cart

**Goal**: Create UI tests for the cart page.

### Prompt 8.1 — Cart Tests

```
Using the CartPage POM class in @qa-automation/pages/CartPage.js and the API service, create a test file at qa-automation/tests/ui/cart.spec.js with these test cases:

1. @smoke - Verify empty cart shows "Your cart is empty" message
2. Verify "Continue Shopping" link on empty cart navigates to products page
3. @smoke - Verify cart displays items after adding products via API (use API to pre-populate cart before the test)
4. Verify item quantity can be increased
5. Verify item quantity can be decreased (minimum 1)
6. @smoke - Verify item can be removed from cart
7. Verify cart total updates correctly when quantity changes
8. Verify "Clear Cart" removes all items
9. @smoke - Verify "Proceed to Checkout" navigates to checkout page
10. Verify cart shows correct product details (name, price, image)

For tests that need cart items, use Playwright's request context in beforeEach to add items via the POST /api/cart endpoint (with x-session-id: demo-session header) before navigating to the cart page.
For tests that need an empty cart, clear the cart via DELETE /api/cart endpoint in beforeEach.
```

**Expected Output**: A complete test file with 10 test cases for cart functionality.

---

## Module 9: UI Test Cases — Checkout & Orders

**Goal**: Create UI tests for checkout flow and order confirmation.

### Prompt 9.1 — Checkout Tests

```
Using the CheckoutPage POM class in @qa-automation/pages/CheckoutPage.js, create a test file at qa-automation/tests/ui/checkout.spec.js with these test cases:

1. @smoke - Verify checkout page loads with order total displayed
2. Verify all form fields are present (name, email, address)
3. Submit form with all fields empty and verify validation errors appear for all fields
4. Submit with invalid email format and verify email validation error
5. Submit with only name filled and verify remaining field errors
6. @smoke - Fill valid details and place order successfully, verify redirect to order confirmation
7. Verify the order confirmation page shows correct customer name
8. Verify the order confirmation page shows order ID and "confirmed" status
9. Verify "Continue Shopping" link on confirmation page works

Pre-populate the cart via API in beforeEach (POST /api/cart with x-session-id: demo-session header).
For the empty cart redirect test: Verify that navigating to /checkout with empty cart redirects to /cart.
```

**Expected Output**: A complete test file with 9 test cases for checkout and order confirmation.

---

## Module 10: Custom Fixtures, Reporting & CI

**Goal**: Create custom Playwright fixtures, configure reporting, and set up CI pipeline.

### Prompt 10.1 — Custom Fixtures

```
Create a custom Playwright fixtures file at qa-automation/fixtures/fixtures.js that:

1. Extends the base test with custom fixtures
2. Creates a "cartWithItems" fixture that pre-populates the cart via API with 2 products before the test and clears it after
3. Creates a "apiContext" fixture that provides a pre-configured API request context with the base API URL and default headers (x-session-id)
4. Creates page object fixtures: "productListPage", "productDetailPage", "cartPage", "checkoutPage", "orderConfirmationPage" — each instantiating the corresponding POM class

Export the extended test and expect from this file so tests can import { test, expect } from '../fixtures/fixtures.js'
```

**Expected Output**: A custom fixtures file that simplifies test setup.

---

### Prompt 10.2 — HTML Report Configuration

```
Update the playwright.config.js to include multiple reporters:
1. HTML reporter (always, opens on failure)
2. List reporter for terminal output
3. JUnit reporter outputting to reports/junit-results.xml (useful for CI)
4. JSON reporter outputting to reports/test-results.json

Also add a .gitignore file in qa-automation/ that ignores:
- node_modules/
- reports/
- test-results/
- playwright-report/
- .env (but include .env.example)
```

**Expected Output**: Updated config and `.gitignore` file.

---

### Prompt 10.3 — GitHub Actions CI Pipeline

```
Create a GitHub Actions workflow file at .github/workflows/playwright-tests.yml that:
1. Triggers on push to main and pull requests
2. Uses Node.js 18
3. Installs dependencies for backend, frontend, and qa-automation
4. Installs Playwright browsers
5. Starts the backend server in background
6. Starts the frontend server in background
7. Waits for both services to be ready
8. Runs the Playwright tests
9. Uploads the HTML report as an artifact on failure
10. Uploads JUnit test results

Include proper caching for node_modules and Playwright browsers.
```

**Expected Output**: A complete GitHub Actions workflow YAML file.

---

## Expected Final Framework Structure

After completing all modules, your `qa-automation` folder should look like this:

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
│   │   ├── products.api.spec.js
│   │   ├── cart.api.spec.js
│   │   └── orders.api.spec.js
│   └── ui/
│       ├── productListing.spec.js
│       ├── productDetail.spec.js
│       ├── cart.spec.js
│       └── checkout.spec.js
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

---

## Running Tests

Once the framework is built, use these commands from the `qa-automation` directory:

```bash
# Run all tests
npm test

# Run tests with Playwright UI (interactive mode — great for debugging)
npm run test:ui

# Run tests in headed browser mode (see the browser)
npm run test:headed

# Run only API tests
npm run test:api

# Run only smoke tests
npm run test:smoke

# Run a specific test file
npx playwright test tests/ui/productListing.spec.js

# Run tests matching a specific name
npx playwright test -g "search"

# View the last HTML report
npx playwright show-report
```

---

## Tips for Using Amazon Q Developer

### General Tips

| Tip | Description |
|-----|-------------|
| **Use `@` references** | Reference files with `@filename` to give Amazon Q context about your code |
| **Use `@workspace`** | Let Amazon Q scan relevant workspace files for better context |
| **Be specific** | The more specific your prompt, the better the generated code |
| **Iterate** | If the output isn't perfect, refine your prompt or ask Q to modify specific parts |
| **Review always** | Always review generated code before accepting — AI assists, you decide |

### Useful Follow-up Prompts

After generating test code, you can ask Amazon Q to:

```
Review this test file for best practices and suggest improvements
```

```
Add more edge case tests for the checkout form validation
```

```
Refactor this test to use custom fixtures instead of beforeEach setup
```

```
Add retry logic for flaky network-dependent tests
```

```
Generate a test for accessibility compliance on the product listing page
```

### Amazon Q Developer Features to Explore

| Feature | Shortcut / Command | Use Case |
|---------|-------------------|----------|
| **Chat** | `Cmd+Shift+I` / `Ctrl+Shift+I` | Generate code, ask questions, get explanations |
| **Inline Suggestions** | `Option+C` / `Alt+C` | Auto-complete test code as you type |
| **`/dev` agent** | Type `/dev` in chat | Multi-file code generation tasks |
| **`/test` agent** | Type `/test` in chat | Generate unit tests |
| **`/review` agent** | Type `/review` in chat | Review your test code quality |
| **`@workspace`** | Type `@workspace` in chat | Context-aware suggestions from your project |

---

## License

This project is intended for training and demonstration purposes only.

---

> Built with ❤️ for QA professionals learning Amazon Q Developer
