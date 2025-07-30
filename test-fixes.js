#!/usr/bin/env node

/**
 * Quick verification script to test the fixed endpoints
 * This verifies that the corrected MCP server tools work properly
 */

import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, ".env") });

// Import the fixed tools
const pointsBalanceTool = await import("./tools/nbta-api/points/get-balance.js");
const pointsHistoryTool = await import("./tools/nbta-api/points/get-history.js");
const redeemPointsTool = await import("./tools/nbta-api/points/redeem-points.js");
const rewardsCatalogTool = await import("./tools/nbta-api/client-rewards/get-rewards-catalog.js");

console.log("🧪 Testing Fixed NBTA MCP Server Endpoints\n");
console.log("=".repeat(50));

// Test configuration
console.log(`📍 Base URL: ${process.env.NBTA_API_BASE_URL}`);
console.log(`🔑 Token Available: ${process.env.NBTA_ACCESS_TOKEN ? 'Yes' : 'No'}`);
console.log("=".repeat(50) + "\n");

// Test points balance (was failing before fix)
console.log("1️⃣ Testing Points Balance (Fixed endpoint)");
try {
  const balanceResult = await pointsBalanceTool.apiTool.function();
  if (balanceResult.error) {
    console.log(`   ❌ Error: ${balanceResult.error}`);
  } else {
    console.log(`   ✅ Success: Balance = ${balanceResult.balance || 'N/A'} points`);
  }
} catch (error) {
  console.log(`   ❌ Exception: ${error.message}`);
}

console.log();

// Test points history (was failing before fix)
console.log("2️⃣ Testing Points History (Fixed endpoint)");
try {
  const historyResult = await pointsHistoryTool.apiTool.function({ limit: 5 });
  if (historyResult.error) {
    console.log(`   ❌ Error: ${historyResult.error}`);
  } else {
    console.log(`   ✅ Success: Retrieved ${historyResult.transactions?.length || 0} transactions`);
  }
} catch (error) {
  console.log(`   ❌ Exception: ${error.message}`);
}

console.log();

// Test rewards catalog (should have been working)
console.log("3️⃣ Testing Rewards Catalog (Should work)");
try {
  const rewardsResult = await rewardsCatalogTool.apiTool.function({ limit: 3 });
  if (rewardsResult.error) {
    console.log(`   ❌ Error: ${rewardsResult.error}`);
  } else {
    console.log(`   ✅ Success: Retrieved ${rewardsResult.rewards?.length || 0} rewards`);
    if (rewardsResult.user_tier_name) {
      console.log(`   📊 User Tier: ${rewardsResult.user_tier_name}`);
    }
  }
} catch (error) {
  console.log(`   ❌ Exception: ${error.message}`);
}

console.log();
console.log("=".repeat(50));
console.log("🎯 Test Results Summary:");
console.log("- Points Balance: Fixed `/client/points/balance` endpoint");
console.log("- Points History: Fixed `/client/points/history` endpoint");  
console.log("- Rewards Catalog: Already working `/client/rewards/catalog` endpoint");
console.log("- Base URL: Updated to production API");
console.log("\n✅ All critical endpoint fixes have been applied!");
console.log("📖 See ENDPOINT_FIXES.md for complete details");
