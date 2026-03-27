require("dotenv").config();

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const API_URL = process.env.API_URL || "http://localhost:3001/api";

async function checkService(url, name) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    console.log(`  ✅ ${name} is running at ${url}`);
  } catch {
    throw new Error(
      `❌ ${name} is not accessible at ${url}.\n   Please start it before running tests.`
    );
  }
}

async function globalSetup() {
  console.log("\n🔍 Checking application services...\n");
  await checkService(BASE_URL, "Frontend");
  await checkService(`${API_URL}/health`, "Backend API");
  console.log("\n🚀 All services are running. Starting tests...\n");
}

module.exports = globalSetup;
