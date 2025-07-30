export const toolPaths = [
  // Client Auth (6 tools) - Authentication
  'nbta-api/client-auth/initiate-auth.js',
  'nbta-api/client-auth/verify-otp.js',
  'nbta-api/client-auth/logout.js',
  'nbta-api/client-auth/logout-all.js',
  'nbta-api/client-auth/get-enhanced-profile.js',
  'nbta-api/client-auth/update-profile.js',
  
  // Client Products (3 tools) - Core e-commerce functionality
  'nbta-api/client-products/get-all-products.js',
  'nbta-api/client-products/get-categories.js',
  'nbta-api/client-products/get-product-by-id.js',
  
  // Client Cart (5 tools) - Shopping cart management
  'nbta-api/client-cart/get-cart.js',
  'nbta-api/client-cart/clear-cart.js',
  'nbta-api/client-cart/add-item-to-cart.js',
  'nbta-api/client-cart/update-cart-item.js',
  'nbta-api/client-cart/remove-cart-item.js',
  
  // Points System (15 tools) - Enhanced loyalty program
  'nbta-api/points/get-balance.js',
  'nbta-api/points/get-history.js',
  'nbta-api/points/redeem-points.js',
  'nbta-api/points/get-points-summary.js',
  'nbta-api/points/get-points-transactions.js',
  'nbta-api/points/get-next-tier-progress.js',
  'nbta-api/points/get-tier-benefits.js',
  'nbta-api/points/get-tier-multipliers.js',
  'nbta-api/points/get-referral-code.js',
  'nbta-api/points/get-user-referrals.js',
  'nbta-api/points/get-expiring-points.js',
  'nbta-api/points/calculate-points.js',
  'nbta-api/points/get-points-config.js',
  'nbta-api/points/get-public-points-config.js',
  'nbta-api/points/calculate-cart-redemption.js',
  
  // Client Delivery Addresses (6 tools) - Address management
  'nbta-api/client-delivery-addresses/get-nearest-address.js',
  'nbta-api/client-delivery-addresses/get-user-addresses.js',
  'nbta-api/client-delivery-addresses/create-address.js',
  'nbta-api/client-delivery-addresses/get-address-by-id.js',
  'nbta-api/client-delivery-addresses/update-address.js',
  'nbta-api/client-delivery-addresses/delete-address.js',
  
  // Client Favorites (3 tools) - Wishlist functionality
  'nbta-api/client-favorites/add-to-favorites.js',
  'nbta-api/client-favorites/get-user-favorites.js',
  'nbta-api/client-favorites/remove-from-favorites.js',
  
  // Client Checkout (6 tools) - Order processing
  'nbta-api/client-checkout/create-checkout.js',
  'nbta-api/client-checkout/get-user-orders.js',
  'nbta-api/client-checkout/get-delivery-addresses.js',
  'nbta-api/client-checkout/get-shipping-methods.js',
  'nbta-api/client-checkout/get-payment-methods.js',
  'nbta-api/client-checkout/get-order-by-id.js',
  
  // Client Wallet (3 tools) - Digital wallet
  'nbta-api/client-wallet/transfer-funds.js',
  'nbta-api/client-wallet/add-funds.js',
  'nbta-api/client-wallet/process-wallet-payment.js',
  
  // Payment Methods (1 tool) - Payment processing
  'nbta-api/payment/get-all-methods.js',
  
  // Client Payment (5 tools) - Payment completion
  'nbta-api/client-payment/complete-zaincash-transaction.js',
  'nbta-api/client-payment/complete-wallet-transaction.js',
  'nbta-api/client-payment/complete-qicard-transaction.js',
  'nbta-api/client-payment/handle-aqsati-payment.js',
  'nbta-api/client-payment/complete-aqsati-payment.js',
  
  // Client Payment Tokens (6 tools) - Token-based payments
  'nbta-api/client-payment-tokens/generate-tokenization-request.js',
  'nbta-api/client-payment-tokens/save-tokenized-card.js',
  'nbta-api/client-payment-tokens/get-user-payment-tokens.js',
  'nbta-api/client-payment-tokens/pay-with-token.js',
  'nbta-api/client-payment-tokens/verify-token-payment.js',
  'nbta-api/client-payment-tokens/handle-payment-notification.js',
  
  // Client Notifications (6 tools) - Notification management
  'nbta-api/client-notifications/get-notifications.js',
  'nbta-api/client-notifications/get-unread-notification-count.js',
  'nbta-api/client-notifications/get-notification-stats.js',
  'nbta-api/client-notifications/get-notification-by-id.js',
  'nbta-api/client-notifications/mark-notification-as-read.js',
  'nbta-api/client-notifications/mark-all-notifications-as-read.js',
  
  // Client Banners (2 tools) - Marketing and promotional content
  'nbta-api/client-banners/get-all-banners.js',
  'nbta-api/client-banners/get-banner-by-id.js',
  
  // Client Influencers (4 tools) - Enhanced influencer-driven product discovery
  'nbta-api/client-influencers/get-all-influencers.js',
  'nbta-api/client-influencers/get-influencer-by-id.js',
  'nbta-api/client-influencers/get-featured-influencers.js',
  'nbta-api/client-influencers/get-influencer-products.js',
  
  // Client UI Config (3 tools) - Dynamic app layout configuration
  'nbta-api/client-ui-config/get-default-ui-layout.js',
  'nbta-api/client-ui-config/get-ui-config-by-path.js',
  'nbta-api/client-ui-config/get-ui-config-by-path-debug.js',
  
  // Client Shipping Methods (1 tool) - Delivery options configuration
  'nbta-api/client-shipping-methods/get-all-shipping-methods.js',
  
  // Client Payment Methods (1 tool) - Available payment options
  'nbta-api/client-payment-methods/get-all-payment-methods.js',
  
  // Client Languages (1 tool) - Multi-language support configuration
  'nbta-api/client-languages/get-all-languages.js',
  
  // Client Rewards (5 tools) - Rewards system
  'nbta-api/client-rewards/get-rewards-catalog.js',
  'nbta-api/client-rewards/get-redemption-history.js',
  'nbta-api/client-rewards/get-activities.js',
  'nbta-api/client-rewards/get-reward-by-id.js',
  'nbta-api/client-rewards/redeem-reward.js',
  
  // Client Tiers (3 tools) - Tier system
  'nbta-api/client-tiers/get-all-tiers.js',
  'nbta-api/client-tiers/get-tier-benefits.js',
  'nbta-api/client-tiers/get-tier-multipliers.js',
  
  // Client User Profile (3 tools) - User profile management
  'nbta-api/client-user-profile/get-user-profile.js',
  'nbta-api/client-user-profile/get-activity-history.js',
  'nbta-api/client-user-profile/update-user-settings.js'
];
