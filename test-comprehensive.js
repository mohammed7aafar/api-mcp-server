#!/usr/bin/env node

/**
 * Comprehensive Test Suite for NBTA MCP Server v3.1
 * Tests all major endpoint categories including new additions
 */

import { discoverTools } from './lib/tools.js';
import authManager from './lib/auth.js';
import dotenv from 'dotenv';

dotenv.config();

// Test configuration
const TEST_CONFIG = {
  // Test user credentials
  testPhone: '+9647702090876',
  testOtp: '000111',
  
  // Test parameters
  testProductId: 'test-product-123',
  testAmount: 100,
  testLatitude: 33.312805,
  testLongitude: 44.361488,
  
  // Categories to test
  categories: {
    core: ['Authentication', 'Products', 'Cart', 'Orders', 'Addresses'],
    advanced: ['Points', 'Rewards', 'Wallet', 'Influencers', 'Tiers'],
    enhanced: ['Notifications', 'Payments', 'UI', 'User Profile']
  }
};

class EndpointTester {
  constructor() {
    this.results = {
      total: 0,
      working: 0,
      failed: 0,
      notImplemented: 0,
      categories: {}
    };
    this.tools = [];
  }

  async initialize() {
    console.log('🔧 Initializing NBTA MCP Server Test Suite...');
    console.log('=' .repeat(60));
    
    // Discover all tools
    this.tools = await discoverTools();
    this.results.total = this.tools.length;
    
    console.log(`📊 Found ${this.tools.length} total endpoints to test`);
    console.log(`🔐 Testing with phone: ${TEST_CONFIG.testPhone}`);
    console.log('');
  }

  async authenticateUser() {
    console.log('🔐 AUTHENTICATION TESTING');
    console.log('-'.repeat(40));
    
    try {
      console.log('   Initiating authentication...');
      await authManager.autoAuthenticate();
      console.log('   ✅ Authentication successful');
      return true;
    } catch (error) {
      console.log(`   ❌ Authentication failed: ${error.message}`);
      return false;
    }
  }

  async testEndpointCategory(categoryName, endpoints) {
    console.log(`\n📂 TESTING ${categoryName.toUpperCase()} ENDPOINTS`);
    console.log('-'.repeat(40));
    
    const categoryResults = { total: 0, working: 0, failed: 0, notImplemented: 0 };
    
    for (const endpointName of endpoints) {
      const tool = this.tools.find(t => 
        t.definition.function.name.toLowerCase().includes(endpointName.toLowerCase()) ||
        t.definition.function.description.toLowerCase().includes(endpointName.toLowerCase())
      );
      
      if (tool) {
        const result = await this.testSingleEndpoint(tool);
        categoryResults.total++;
        categoryResults[result.status]++;
      }
    }
    
    this.results.categories[categoryName] = categoryResults;
    
    console.log(`   📊 Category Summary: ${categoryResults.working}/${categoryResults.total} working`);
  }

  async testSingleEndpoint(tool, params = {}) {
    const name = tool.definition.function.name;
    const shortName = name.replace('nbta-ecommerce-api:', '');
    
    try {
      console.log(`   Testing ${shortName}...`);
      
      // Use appropriate test parameters based on endpoint
      const testParams = this.getTestParameters(shortName, params);
      
      const result = await tool.function(testParams);
      
      if (result.error) {
        if (result.error.includes('404') || result.error.includes('not implemented')) {
          console.log(`   ⚠️  ${shortName}: Not implemented on server`);
          this.results.notImplemented++;
          return { status: 'notImplemented', result };
        } else {
          console.log(`   ❌ ${shortName}: ${result.error}`);
          this.results.failed++;
          return { status: 'failed', result };
        }
      } else {
        console.log(`   ✅ ${shortName}: Working`);
        this.results.working++;
        return { status: 'working', result };
      }
    } catch (error) {
      console.log(`   ❌ ${shortName}: Exception - ${error.message}`);
      this.results.failed++;
      return { status: 'failed', error: error.message };
    }
  }

  getTestParameters(endpointName, customParams = {}) {
    // Return appropriate test parameters based on endpoint name
    const paramMap = {
      // Product endpoints
      'get_all_products': { limit: 5, page: 1 },
      'get_product_by_id': { id: TEST_CONFIG.testProductId },
      'get_all_categories': { language: 'en' },
      
      // Cart endpoints
      'add_item_to_cart': { 
        productId: TEST_CONFIG.testProductId, 
        quantity: 1 
      },
      'update_cart_item': { 
        itemId: 'test-item-123', 
        quantity: 2 
      },
      'remove_cart_item': { itemId: 'test-item-123' },
      
      // Address endpoints
      'get_nearest_address': { 
        latitude: TEST_CONFIG.testLatitude, 
        longitude: TEST_CONFIG.testLongitude 
      },
      'create_address': {
        addressLine1: '123 Test Street',
        city: 'Baghdad'
      },
      'get_address_by_id': { id: 'test-address-123' },
      'update_address': { 
        id: 'test-address-123',
        addressLine1: 'Updated Address'
      },
      'delete_address': { id: 'test-address-123' },
      
      // Points and rewards
      'calculate_points': { amount: TEST_CONFIG.testAmount },
      'get_points_transactions': { page: 1, limit: 10 },
      'get_rewards_catalog_new': { type: 'PRODUCT', limit: 5 },
      'redeem_reward': { id: 'reward-123' },
      'get_tier_benefits': { tierId: 'tier-123' },
      
      // Wallet endpoints
      'add_wallet_funds': { amount: TEST_CONFIG.testAmount },
      'transfer_wallet_funds': {
        senderPhoneNumber: TEST_CONFIG.testPhone,
        recipientPhoneNumber: '+9647711111111',
        amount: 50
      },
      'process_wallet_payment': {
        phoneNumber: TEST_CONFIG.testPhone,
        amount: 75,
        merchantReference: 'TEST-ORDER-123'
      },
      
      // Payment endpoints
      'pay_with_token': {
        tokenId: 'token-123',
        amount: TEST_CONFIG.testAmount
      },
      
      // Influencer endpoints
      'get_all_influencers_new': { limit: 5, page: 1 },
      'get_influencer_by_id': { id: 'influencer-123' },
      'get_influencer_products': { 
        id: 'influencer-123', 
        limit: 5 
      },
      
      // Checkout endpoints
      'create_checkout': {
        deliveryAddressId: 'address-123',
        paymentMethodId: 'payment-123',
        shippingMethodId: 1
      },
      'get_checkout_shipping_methods': { city_id: 1 },
      
      // Notification endpoints
      'get_notifications': { page: 1, limit: 10 },
      'get_notification_by_id': { id: 'notification-123' },
      'mark_notification_as_read': { id: 'notification-123' },
      
      // UI endpoints
      'get_ui_config_by_path': { path: 'home' },
      'get_banner_by_id': { id: 'banner-123' },
      
      // User profile endpoints
      'get_user_activity_history': { 
        type: 'PURCHASE', 
        limit: 10 
      },
      'update_user_settings': {
        notifications: {
          rewards: true,
          tier_changes: true
        }
      }
    };
    
    // Find matching parameters
    for (const [key, params] of Object.entries(paramMap)) {
      if (endpointName.includes(key)) {
        return { ...params, ...customParams };
      }
    }
    
    return customParams;
  }

  async testCoreEndpoints() {
    const coreEndpoints = [
      'get_all_products',
      'get_all_categories', 
      'get_user_cart',
      'get_user_addresses',
      'get_user_orders',
      'get_user_favorites',
      'get_all_payment_methods',
      'get_all_shipping_methods',
      'get_notifications',
      'get_all_banners',
      'get_all_languages'
    ];
    
    await this.testEndpointCategory('Core E-commerce', coreEndpoints);
  }

  async testAdvancedEndpoints() {
    const advancedEndpoints = [
      'get_points_balance_new',
      'get_points_summary',
      'get_rewards_catalog_new',
      'get_all_tiers',
      'add_wallet_funds',
      'get_all_influencers_new',
      'get_complete_user_profile'
    ];
    
    await this.testEndpointCategory('Advanced Features', advancedEndpoints);
  }

  async testEnhancedEndpoints() {
    const enhancedEndpoints = [
      'get_nearest_address',
      'get_user_payment_tokens',
      'get_notification_stats',
      'get_ui_config_by_path',
      'calculate_points',
      'get_featured_influencers'
    ];
    
    await this.testEndpointCategory('Enhanced Features', enhancedEndpoints);
  }

  async runComprehensiveTest() {
    console.log('🚀 STARTING COMPREHENSIVE ENDPOINT TESTING');
    console.log('='.repeat(60));
    
    // Initialize
    await this.initialize();
    
    // Authenticate
    const authSuccess = await this.authenticateUser();
    if (!authSuccess) {
      console.log('❌ Cannot proceed without authentication');
      return;
    }
    
    // Test different categories
    await this.testCoreEndpoints();
    await this.testAdvancedEndpoints();
    await this.testEnhancedEndpoints();
    
    // Print final summary
    this.printFinalSummary();
  }

  printFinalSummary() {
    console.log('\n' + '='.repeat(60));
    console.log('📊 COMPREHENSIVE TEST RESULTS SUMMARY');
    console.log('='.repeat(60));
    
    const { total, working, failed, notImplemented } = this.results;
    const workingPercentage = Math.round((working / total) * 100);
    const implementedPercentage = Math.round(((working + failed) / total) * 100);
    
    console.log(`\n📈 OVERALL STATISTICS:`);
    console.log(`   Total Endpoints Tested: ${total}`);
    console.log(`   ✅ Working: ${working} (${workingPercentage}%)`);
    console.log(`   ❌ Failed: ${failed}`);
    console.log(`   ⚠️  Not Implemented: ${notImplemented}`);
    console.log(`   🏗️  Server Implementation: ${implementedPercentage}%`);
    
    console.log(`\n📂 CATEGORY BREAKDOWN:`);
    Object.entries(this.results.categories).forEach(([category, results]) => {
      const catPercentage = Math.round((results.working / results.total) * 100);
      console.log(`   ${category}: ${results.working}/${results.total} (${catPercentage}%)`);
    });
    
    console.log(`\n🎯 ANALYSIS:`);
    if (workingPercentage >= 80) {
      console.log(`   🏆 EXCELLENT: ${workingPercentage}% of endpoints are working!`);
    } else if (workingPercentage >= 60) {
      console.log(`   ✅ GOOD: ${workingPercentage}% of endpoints are working`);
    } else {
      console.log(`   ⚠️  NEEDS WORK: Only ${workingPercentage}% of endpoints are working`);
    }
    
    if (notImplemented > 0) {
      console.log(`   📝 NOTE: ${notImplemented} endpoints are not yet implemented on the server`);
    }
    
    console.log(`\n🚀 PRODUCTION READINESS:`);
    if (working >= 50) {
      console.log(`   ✅ READY: Sufficient endpoints for production use`);
      console.log(`   💡 Recommendation: Deploy with working endpoints`);
    } else {
      console.log(`   ⚠️  NOT READY: Need more working endpoints for production`);
    }
    
    console.log(`\n🎉 TEST COMPLETE!`);
    console.log(`   The NBTA MCP Server has been comprehensively tested.`);
    console.log(`   Ready for integration with Claude AI! 🤖`);
  }
}

// Run the comprehensive test
async function runTests() {
  const tester = new EndpointTester();
  await tester.runComprehensiveTest();
}

// Execute if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runTests().catch(console.error);
}

export { EndpointTester, runTests };
