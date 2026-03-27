require("dotenv").config();
const { defineConfig, devices } = require("@playwright/test");

const isCI = !!process.env.CI;

module.exports = defineConfig({
  testDir: "./tests",
  globalSetup: "./global-setup.js",
  timeout: 30000,
  expect: { timeout: 10000 },

  retries: isCI ? 1 : 0,
  workers: isCI ? 2 : 4,
  fullyParallel: true,

  reporter: [
    ["list"],
    ["html", { open: "on-failure" }],
    ["junit", { outputFile: "reports/junit-results.xml" }],
    ["json", { outputFile: "reports/test-results.json" }],
  ],

  use: {
    baseURL: process.env.BASE_URL || "http://localhost:3000",
    actionTimeout: 15000,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
});
