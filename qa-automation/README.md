# QA Automation Framework

Playwright + JavaScript test automation framework for the ShopEase e-commerce application.

## Folder Structure

```
qa-automation/
├── tests/
│   ├── ui/              # UI/E2E test specs (browser-based)
│   └── api/             # API test specs (no browser needed)
├── pages/               # Page Object Model classes
├── fixtures/            # Custom Playwright fixtures and test data
├── utils/               # Helper utilities and shared functions
├── reports/             # Generated test reports (gitignored)
├── .env                 # Environment variables (gitignored)
├── .env.example         # Example env file (committed)
├── playwright.config.js # Playwright configuration
└── package.json         # Dependencies and scripts
```

## Quick Start

```bash
npm install
npx playwright install
npm test
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:ui` | Run tests in Playwright UI mode |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:api` | Run only API tests |
| `npm run test:smoke` | Run only smoke tests |
```
