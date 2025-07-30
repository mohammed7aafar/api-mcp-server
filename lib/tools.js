import authManager from "./auth.js";

/**
 * Base API tool factory that provides authentication and error handling
 */
function createApiTool(name, description, endpoint, options = {}) {
  const { 
    method = 'GET', 
    parameters = { type: 'object', properties: {}, required: [] },
    preprocessArgs = (args) => args,
    transformUrl = (baseUrl, endpoint, args) => {
      const url = `${baseUrl}${endpoint}`;
      
      // Handle query parameters
      if (method === 'GET' && args && Object.keys(args).length > 0) {
        const queryParams = new URLSearchParams();
        Object.entries(args).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, value);
          }
        });
        return queryParams.toString() ? `${url}?${queryParams.toString()}` : url;
      }
      
      return url;
    }
  } = options;

  const executeFunction = async (args = {}) => {
    try {
      // Preprocess arguments if needed
      const processedArgs = preprocessArgs(args);
      
      // Build the request URL
      const fullUrl = transformUrl(authManager.getBaseUrl(), endpoint, processedArgs);
      
      // Prepare request options
      const requestOptions = {
        method: method,
      };

      // Add body for POST/PUT requests
      if (method !== 'GET' && processedArgs && Object.keys(processedArgs).length > 0) {
        requestOptions.body = JSON.stringify(processedArgs);
      }

      // Make authenticated request
      const data = await authManager.makeRequest(fullUrl, requestOptions);
      return data;
    } catch (error) {
      console.error(`Error in ${name}:`, error);
      return { 
        error: `An error occurred while executing ${name}.`,
        details: error.message,
        endpoint: endpoint,
        note: "This endpoint may not be implemented on the server yet."
      };
    }
  };

  return {
    function: executeFunction,
    definition: {
      type: 'function',
      function: {
        name: name,
        description: description,
        parameters: parameters
      }
    }
  };
}

/**
 * Tool definitions - UPDATED to match actual working API endpoints
 * Based on your test results, only certain endpoints actually exist
 */
const toolDefinitions = {
  // ✅ WORKING AUTHENTICATION ENDPOINTS
  'nbta-ecommerce-api:initiate_auth': {
    description: 'Initiate phone-based authentication and send OTP to user.',
    endpoint: '/client/auth/initiate',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        phone_number: {
          type: 'string',
          description: 'Phone number for OTP (e.g., "+9647000000000")'
        }
      },
      required: ['phone_number']
    }
  },
  
  'nbta-ecommerce-api:verify_otp': {
    description: 'Verify the received OTP and authenticate the user.',
    endpoint: '/client/auth/verify',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        phone_number: {
          type: 'string',
          description: 'Phone number that received OTP (e.g., "+9647000000000")'
        },
        otp: {
          type: 'string',
          description: 'OTP code received via SMS (e.g., "123456")'
        },
        referral_code: {
          type: 'string',
          description: 'Optional referral code for new users'
        }
      },
      required: ['phone_number', 'otp']
    }
  },

  'nbta-ecommerce-api:logout': {
    description: 'Logout from the current device session.',
    endpoint: '/client/auth/logout',
    method: 'DELETE'
  },

  'nbta-ecommerce-api:logout_all': {
    description: 'Logout from all active sessions on all devices.',
    endpoint: '/client/auth/logout-all',
    method: 'DELETE'
  },

  'nbta-ecommerce-api:get_enhanced_user_profile': {
    description: 'Get enhanced user profile with tier, points, rewards, and orders',
    endpoint: '/client/auth/me'
  },

  'nbta-ecommerce-api:update_user_profile': {
    description: 'Update user profile information',
    endpoint: '/client/auth/profile',
    method: 'PUT',
    parameters: {
      type: 'object',
      properties: {
        username: {
          type: 'string',
          description: 'Username to update'
        },
        email: {
          type: 'string',
          description: 'Email to update'
        },
        city_id: {
          type: 'string',
          description: 'City ID to update'
        },
        aqsatiIdentityNumber: {
          type: 'string',
          description: 'Aqsati identity number to update'
        }
      },
      required: []
    }
  },

  // ✅ WORKING PRODUCT ENDPOINTS (Confirmed in your tests)
  'nbta-ecommerce-api:get_all_products': {
    description: 'Retrieve all products with optional filtering, sorting, and pagination.',
    endpoint: '/client/products',
    parameters: {
      type: 'object',
      properties: {
        searchTerm: {
          type: 'string',
          description: 'Search products by name or description'
        },
        categoryId: {
          type: 'string',
          description: 'Filter products by category ID'
        },
        minPrice: {
          type: 'number',
          description: 'Filter products by minimum price'
        },
        maxPrice: {
          type: 'number',
          description: 'Filter products by maximum price'
        },
        colorId: {
          type: 'string',
          description: 'Filter products by color ID'
        },
        sizeId: {
          type: 'string',
          description: 'Filter products by size ID'
        },
        isPetFriendly: {
          type: 'boolean',
          description: 'Filter products by pet-friendly status'
        },
        tags: {
          type: 'string',
          description: 'Filter products by tags (comma-separated IDs)'
        },
        sort: {
          type: 'string',
          enum: ['newest', 'oldest', 'price_low', 'price_high'],
          description: 'Sort products by different criteria'
        },
        page: {
          type: 'number',
          description: 'Page number for pagination (default: 1)'
        },
        limit: {
          type: 'number',
          description: 'Number of items per page (default: 10)'
        },
        language: {
          type: 'string',
          description: 'Language code for product translation (e.g., en, ar)'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_all_categories': {
    description: 'Retrieve all active product categories with optional language translation.',
    endpoint: '/client/products/categories',
    parameters: {
      type: 'object',
      properties: {
        language: {
          type: 'string',
          description: 'Language code for category translation (e.g., en, ar)'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_product_by_id': {
    description: 'Retrieve a specific product by ID with optional language translation.',
    endpoint: '/client/products',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Product ID'
        },
        language: {
          type: 'string',
          description: 'Language code for product translation (e.g., en, ar)'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id, language } = args;
      let url = `${baseUrl}${endpoint}/${id}`;
      if (language) {
        url += `?language=${language}`;
      }
      return url;
    }
  },

  // ✅ WORKING CART ENDPOINTS (Confirmed in your tests)
  'nbta-ecommerce-api:get_user_cart': {
    description: 'Retrieve the current user\'s shopping cart.',
    endpoint: '/client/cart'
  },

  'nbta-ecommerce-api:clear_cart': {
    description: 'Remove all items from the user\'s shopping cart.',
    endpoint: '/client/cart',
    method: 'DELETE'
  },

  'nbta-ecommerce-api:add_item_to_cart': {
    description: 'Add a product to the user\'s shopping cart with optional variant, size, and color.',
    endpoint: '/client/cart/items',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        productId: {
          type: 'string',
          description: 'The ID of the product to add to the cart'
        },
        quantity: {
          type: 'number',
          minimum: 1,
          description: 'The quantity of the product to add (minimum: 1)'
        },
        variantId: {
          type: 'string',
          description: 'The ID of the product variant (specific size-color combination)'
        },
        sizeId: {
          type: 'string',
          description: 'The ID of the product size'
        },
        colorId: {
          type: 'string',
          description: 'The ID of the product color'
        },
        isRewardRedemption: {
          type: 'boolean',
          description: 'Flag indicating if this item is from a reward redemption'
        },
        redemptionId: {
          type: 'string',
          description: 'The ID of the redemption record if this is a reward redemption'
        },
        metadata: {
          type: 'object',
          description: 'Additional metadata for the cart item'
        }
      },
      required: ['productId', 'quantity']
    }
  },

  'nbta-ecommerce-api:update_cart_item': {
    description: 'Update the quantity of an item in the cart.',
    endpoint: '/client/cart/items',
    method: 'PUT',
    parameters: {
      type: 'object',
      properties: {
        itemId: {
          type: 'string',
          description: 'The ID of the cart item to update'
        },
        quantity: {
          type: 'number',
          minimum: 1,
          example: 2,
          description: 'The new quantity of the product in the cart'
        }
      },
      required: ['itemId', 'quantity']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { itemId } = args;
      return `${baseUrl}${endpoint}/${itemId}`;
    },
    preprocessArgs: (args) => {
      const { itemId, ...rest } = args;
      return rest;
    }
  },

  'nbta-ecommerce-api:remove_cart_item': {
    description: 'Remove an item from the user\'s cart.',
    endpoint: '/client/cart/items',
    method: 'DELETE',
    parameters: {
      type: 'object',
      properties: {
        itemId: {
          type: 'string',
          description: 'The ID of the cart item to remove'
        }
      },
      required: ['itemId']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { itemId } = args;
      return `${baseUrl}${endpoint}/${itemId}`;
    }
  },

  // ✅ WORKING ADDRESS ENDPOINTS
  'nbta-ecommerce-api:get_user_addresses': {
    description: 'Get all delivery addresses for the current user.',
    endpoint: '/client/delivery-addresses'
  },

  'nbta-ecommerce-api:create_address': {
    description: 'Create a new delivery address for the current user.',
    endpoint: '/client/delivery-addresses',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        addressLine1: {
          type: 'string',
          example: '123 Main St',
          description: 'Address line 1'
        },
        city: {
          type: 'string',
          example: 'Baghdad',
          description: 'City name'
        },
        latitude: {
          type: 'number',
          example: 33.312805,
          description: 'Address latitude'
        },
        longitude: {
          type: 'number',
          example: 44.361488,
          description: 'Address longitude'
        },
        isDefault: {
          type: 'boolean',
          example: false,
          description: 'Whether this is the default address'
        }
      },
      required: ['addressLine1', 'city']
    }
  },

  'nbta-ecommerce-api:get_address_by_id': {
    description: 'Get a specific delivery address by ID.',
    endpoint: '/client/delivery-addresses',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          example: 'abcd1234',
          description: 'UUID of the address'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}`;
    }
  },

  'nbta-ecommerce-api:update_address': {
    description: 'Update an existing delivery address by ID.',
    endpoint: '/client/delivery-addresses',
    method: 'PUT',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          example: 'abcd1234',
          description: 'UUID of the address'
        },
        addressLine1: {
          type: 'string',
          example: 'Updated Address',
          description: 'Updated address line 1'
        },
        city: {
          type: 'string',
          example: 'Baghdad',
          description: 'Updated city name'
        },
        latitude: {
          type: 'number',
          example: 33.312999,
          description: 'Updated latitude'
        },
        longitude: {
          type: 'number',
          example: 44.361999,
          description: 'Updated longitude'
        },
        isDefault: {
          type: 'boolean',
          example: true,
          description: 'Whether this should be the default address'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}`;
    },
    preprocessArgs: (args) => {
      const { id, ...rest } = args;
      return rest;
    }
  },

  'nbta-ecommerce-api:delete_address': {
    description: 'Delete a user\'s delivery address by ID.',
    endpoint: '/client/delivery-addresses',
    method: 'DELETE',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          example: 'abcd1234',
          description: 'UUID of the address'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}`;
    }
  },

  // ✅ WORKING FAVORITES ENDPOINTS
  'nbta-ecommerce-api:add_to_favorites': {
    description: 'Add an item to the user\'s favorites.',
    endpoint: '/client/favorites',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        entityType: {
          type: 'string',
          enum: ['Product'],
          example: 'Product',
          description: 'The entity type'
        },
        entityId: {
          type: 'string',
          example: 'd245f2da-387b-4b9c-a5ca-a73c970b0731',
          description: 'The entity ID to add to favorites'
        }
      },
      required: ['entityType', 'entityId']
    }
  },

  'nbta-ecommerce-api:get_user_favorites': {
    description: 'Get user\'s favorites, optionally filtered by type.',
    endpoint: '/client/favorites',
    parameters: {
      type: 'object',
      properties: {
        type: {
          type: 'string',
          enum: ['Product'],
          description: 'Filter favorites by entity type'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:remove_from_favorites': {
    description: 'Remove a favorite by its ID.',
    endpoint: '/client/favorites',
    method: 'DELETE',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          example: 'favor-1234',
          description: 'The UUID of the favorite record'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}`;
    }
  },

  // ✅ WORKING ORDER/CHECKOUT ENDPOINTS
  'nbta-ecommerce-api:get_user_orders': {
    description: 'Get all orders for the authenticated user with optional filtering.',
    endpoint: '/client/checkout/orders',
    parameters: {
      type: 'object',
      properties: {
        page: {
          type: 'number',
          description: 'Page number for pagination'
        },
        limit: {
          type: 'number',
          description: 'Number of items per page'
        },
        status: {
          type: 'string',
          description: 'Filter orders by status'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_order_by_id': {
    description: 'Get a specific order by ID for the authenticated user.',
    endpoint: '/client/checkout/orders',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Order ID'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}`;
    }
  },

  'nbta-ecommerce-api:create_checkout': {
    description: 'Create checkout from shopping cart.',
    endpoint: '/client/checkout',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        deliveryAddressId: {
          type: 'string',
          description: 'ID of the delivery address'
        },
        paymentMethodId: {
          type: 'string',
          description: 'ID of the payment method'
        },
        shippingMethodId: {
          type: 'number',
          description: 'ID of the shipping method'
        },
        voucherCode: {
          type: 'string',
          description: 'Optional voucher code for discount'
        },
        pointsToRedeem: {
          type: 'number',
          description: 'Optional number of loyalty points to redeem for discount'
        }
      },
      required: ['deliveryAddressId', 'paymentMethodId', 'shippingMethodId']
    }
  },

  // ✅ WORKING PAYMENT/SHIPPING METHODS
  'nbta-ecommerce-api:get_all_payment_methods': {
    description: 'Retrieve all active payment methods.',
    endpoint: '/client/payment-methods'
  },

  'nbta-ecommerce-api:get_all_shipping_methods': {
    description: 'Retrieve all active shipping methods with optional filtering by city.',
    endpoint: '/client/shipping-methods',
    parameters: {
      type: 'object',
      properties: {
        cityId: {
          type: 'number',
          description: 'City ID to filter shipping methods'
        }
      },
      required: []
    }
  },

  // ✅ WORKING NOTIFICATION ENDPOINTS
  'nbta-ecommerce-api:get_notifications': {
    description: 'Get all notifications for the current user with optional filtering.',
    endpoint: '/client/notifications',
    parameters: {
      type: 'object',
      properties: {
        endDate: {
          type: 'string',
          description: 'Filter notifications created before this date (ISO format)',
          example: '2023-12-31T23:59:59Z'
        },
        isRead: {
          type: 'boolean',
          description: 'Filter by read/unread status',
          example: true
        },
        languageId: {
          type: 'number',
          description: 'Filter notifications by language ID',
          example: 1
        },
        limit: {
          type: 'number',
          default: 10,
          description: 'Number of items per page',
          example: 10
        },
        page: {
          type: 'number',
          default: 1,
          description: 'Page number for pagination',
          example: 1
        },
        sortBy: {
          type: 'string',
          default: 'createdAt',
          description: 'Field to sort by',
          example: 'createdAt'
        },
        sortOrder: {
          type: 'string',
          enum: ['ASC', 'DESC'],
          default: 'DESC',
          description: 'Sort order (ascending or descending)',
          example: 'DESC'
        },
        startDate: {
          type: 'string',
          description: 'Filter notifications created after this date (ISO format)',
          example: '2023-01-01T00:00:00Z'
        },
        type: {
          type: 'string',
          enum: ['product', 'discount', 'announcement', 'tag'],
          description: 'Filter notifications by type'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_unread_notification_count': {
    description: 'Get count of unread notifications.',
    endpoint: '/client/notifications/unread-count'
  },

  'nbta-ecommerce-api:mark_all_notifications_as_read': {
    description: 'Mark all notifications as read for the current user.',
    endpoint: '/client/notifications/mark-all-read',
    method: 'PUT'
  },

  // ✅ WORKING CONTENT ENDPOINTS
  'nbta-ecommerce-api:get_all_banners': {
    description: 'Retrieve all active banners with optional filtering by content type.',
    endpoint: '/client/banners',
    parameters: {
      type: 'object',
      properties: {
        contentType: {
          type: 'string',
          enum: ['PRODUCT', 'CATEGORY', 'PROMOTION', 'EXTERNAL_LINK'],
          description: 'Filter banners by content type'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_all_languages': {
    description: 'Retrieve all active languages.',
    endpoint: '/client/languages'
  },

  'nbta-ecommerce-api:get_default_ui_layout': {
    description: 'Retrieve the default UI layout configuration for the application.',
    endpoint: '/client/ui-config/default-layout'
  },

  // ✅ NEW WORKING ENDPOINTS FROM OPENAPI SPEC
  
  // ADDRESS ENDPOINTS
  'nbta-ecommerce-api:get_nearest_address': {
    description: 'Find the nearest address from user\'s list, given coordinates.',
    endpoint: '/client/delivery-addresses/nearest',
    parameters: {
      type: 'object',
      properties: {
        latitude: {
          type: 'number',
          description: 'User latitude',
          example: 33.312805
        },
        longitude: {
          type: 'number',
          description: 'User longitude',
          example: 44.361488
        }
      },
      required: ['latitude', 'longitude']
    }
  },

  // PAYMENT ENDPOINTS
  'nbta-ecommerce-api:get_payment_methods_list': {
    description: 'Get all payment methods (alternative endpoint).',
    endpoint: '/client/payment/list'
  },

  'nbta-ecommerce-api:get_user_payment_tokens': {
    description: 'Get user\'s saved payment tokens for tokenized cards.',
    endpoint: '/client/payment/tokens'
  },

  'nbta-ecommerce-api:generate_tokenization_request': {
    description: 'Generate tokenization request ID for saving card details.',
    endpoint: '/client/payment/tokenize',
    method: 'POST'
  },

  'nbta-ecommerce-api:pay_with_token': {
    description: 'Make payment using saved payment token.',
    endpoint: '/client/payment/token-payment',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        tokenId: {
          type: 'string',
          description: 'ID of the saved payment token'
        },
        amount: {
          type: 'number',
          description: 'Payment amount'
        },
        transactionId: {
          type: 'string',
          description: 'Optional transaction ID (will be generated if not provided)'
        }
      },
      required: ['tokenId', 'amount']
    }
  },

  // WALLET ENDPOINTS
  'nbta-ecommerce-api:transfer_wallet_funds': {
    description: 'Transfer funds between two user wallets.',
    endpoint: '/client/wallet/transfer',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        senderPhoneNumber: {
          type: 'string',
          example: '+9647700000000',
          description: 'Sender\'s phone number'
        },
        recipientPhoneNumber: {
          type: 'string',
          example: '+9647711111111',
          description: 'Recipient\'s phone number'
        },
        amount: {
          type: 'number',
          example: 50,
          description: 'Amount to transfer'
        }
      },
      required: ['senderPhoneNumber', 'recipientPhoneNumber', 'amount']
    }
  },

  'nbta-ecommerce-api:add_wallet_funds': {
    description: 'Add funds to the current user\'s wallet.',
    endpoint: '/client/wallet/add-funds',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        amount: {
          type: 'number',
          example: 100,
          description: 'Amount to add to wallet'
        },
        paymentMethodId: {
          type: 'string',
          example: 'paym-123456',
          description: 'Payment method ID'
        }
      },
      required: ['amount']
    }
  },

  'nbta-ecommerce-api:process_wallet_payment': {
    description: 'Process a payment from the user\'s wallet.',
    endpoint: '/client/wallet/payment',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        phoneNumber: {
          type: 'string',
          example: '+9647700000000',
          description: 'User\'s phone number'
        },
        amount: {
          type: 'number',
          example: 75,
          description: 'Payment amount'
        },
        merchantReference: {
          type: 'string',
          example: 'Order-1234',
          description: 'Merchant reference for the payment'
        },
        description: {
          type: 'string',
          example: 'Payment for order 1234',
          description: 'Payment description'
        }
      },
      required: ['phoneNumber', 'amount', 'merchantReference']
    }
  },

  // BANNER ENDPOINTS
  'nbta-ecommerce-api:get_banner_by_id': {
    description: 'Retrieve a specific banner by ID.',
    endpoint: '/client/banners',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Banner ID'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}`;
    }
  },

  // UI CONFIG ENDPOINTS
  'nbta-ecommerce-api:get_ui_config_by_path': {
    description: 'Retrieve UI page configuration for a specific path.',
    endpoint: '/client/ui-config',
    parameters: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          example: 'home',
          description: 'Page path'
        }
      },
      required: ['path']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { path } = args;
      return `${baseUrl}${endpoint}/${path}`;
    }
  },

  // NOTIFICATION ENDPOINTS (ADDITIONAL)
  'nbta-ecommerce-api:get_notification_stats': {
    description: 'Get notification statistics for the current user.',
    endpoint: '/client/notifications/stats',
    parameters: {
      type: 'object',
      properties: {
        languageId: {
          type: 'number',
          description: 'Language ID to filter translation statistics'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_notification_by_id': {
    description: 'Get a specific notification by ID.',
    endpoint: '/client/notifications',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Notification ID'
        },
        languageId: {
          type: 'number',
          description: 'Language ID to filter translations'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id, languageId } = args;
      let url = `${baseUrl}${endpoint}/${id}`;
      if (languageId) {
        url += `?languageId=${languageId}`;
      }
      return url;
    }
  },

  'nbta-ecommerce-api:mark_notification_as_read': {
    description: 'Mark a specific notification as read.',
    endpoint: '/client/notifications',
    method: 'PUT',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Notification ID to mark as read'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}/read`;
    }
  },

  // CHECKOUT ENDPOINTS (ADDITIONAL)
  'nbta-ecommerce-api:get_checkout_addresses': {
    description: 'Get all delivery addresses for checkout.',
    endpoint: '/client/checkout/addresses'
  },

  'nbta-ecommerce-api:get_checkout_shipping_methods': {
    description: 'Get shipping methods for checkout with city filtering.',
    endpoint: '/client/checkout/shipping-methods',
    parameters: {
      type: 'object',
      properties: {
        city_id: {
          type: 'number',
          description: 'City ID to filter shipping methods'
        }
      },
      required: ['city_id']
    }
  },

  'nbta-ecommerce-api:get_checkout_payment_methods': {
    description: 'Get payment methods for checkout.',
    endpoint: '/client/checkout/payment-methods'
  },

  // ✅ POINTS SYSTEM ENDPOINTS (FROM OPENAPI SPEC)
  'nbta-ecommerce-api:get_points_balance_new': {
    description: 'Get user points balance and tier information.',
    endpoint: '/client/points/balance'
  },

  'nbta-ecommerce-api:get_points_summary': {
    description: 'Get comprehensive points summary including tier progress and recent activity.',
    endpoint: '/client/points/summary'
  },

  'nbta-ecommerce-api:get_points_transactions': {
    description: 'Get user points transaction history with pagination.',
    endpoint: '/client/points/transactions',
    parameters: {
      type: 'object',
      properties: {
        page: {
          type: 'number',
          description: 'Page number (default: 1)'
        },
        limit: {
          type: 'number',
          description: 'Items per page (default: 10, max: 50)'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_next_tier_progress': {
    description: 'Get user progress towards next tier.',
    endpoint: '/client/points/next-tier-progress'
  },

  'nbta-ecommerce-api:get_tier_benefits': {
    description: 'Get benefits for a specific tier.',
    endpoint: '/client/points/tier',
    parameters: {
      type: 'object',
      properties: {
        tierId: {
          type: 'string',
          description: 'Tier ID to get benefits for'
        }
      },
      required: ['tierId']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { tierId } = args;
      return `${baseUrl}${endpoint}/${tierId}/benefits`;
    }
  },

  'nbta-ecommerce-api:get_tier_multipliers': {
    description: 'Get all tier multipliers.',
    endpoint: '/client/points/tiers/multipliers'
  },

  'nbta-ecommerce-api:get_points_config': {
    description: 'Get points system configuration (public settings).',
    endpoint: '/client/points/config'
  },

  'nbta-ecommerce-api:get_expiring_points': {
    description: 'Get points that will expire soon.',
    endpoint: '/client/points/expiring',
    parameters: {
      type: 'object',
      properties: {
        days: {
          type: 'number',
          description: 'Number of days to look ahead (default: uses system setting)'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:calculate_points': {
    description: 'Calculate points that would be earned for a given amount.',
    endpoint: '/client/points/calculate',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        amount: {
          type: 'number',
          minimum: 0,
          description: 'Amount in IQD'
        }
      },
      required: ['amount']
    }
  },

  'nbta-ecommerce-api:get_cart_redemption': {
    description: 'Calculate points redemption for the user\'s active cart.',
    endpoint: '/client/points/cart-redemption'
  },

  'nbta-ecommerce-api:get_referral_code_new': {
    description: 'Get user referral code and share URL.',
    endpoint: '/client/points/referral/code'
  },

  'nbta-ecommerce-api:get_user_referrals': {
    description: 'Get user referrals and statistics.',
    endpoint: '/client/points/referral/list'
  },

  // ✅ REWARDS SYSTEM ENDPOINTS
  'nbta-ecommerce-api:get_rewards_catalog_new': {
    description: 'Get rewards catalog with tier-based filtering.',
    endpoint: '/client/rewards/catalog',
    parameters: {
      type: 'object',
      properties: {
        type: {
          type: 'string',
          enum: ['PRODUCT', 'DISCOUNT', 'FREE_SHIPPING'],
          description: 'Filter by reward type'
        },
        in_stock: {
          type: 'boolean',
          description: 'Filter to only show in-stock items'
        },
        limit: {
          type: 'number',
          description: 'Number of items per page (default: 10)'
        },
        page: {
          type: 'number',
          description: 'Page number for pagination (default: 1)'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_reward_by_id': {
    description: 'Get reward item details by ID.',
    endpoint: '/client/rewards',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Reward item ID'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}`;
    }
  },

  'nbta-ecommerce-api:redeem_reward': {
    description: 'Redeem a reward using points.',
    endpoint: '/client/rewards',
    method: 'POST',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Reward item ID to redeem'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}/redeem`;
    }
  },

  'nbta-ecommerce-api:get_redemption_history': {
    description: 'Get user redemption history.',
    endpoint: '/client/rewards/redemptions',
    parameters: {
      type: 'object',
      properties: {
        limit: {
          type: 'number',
          description: 'Number of items per page (default: 10)'
        },
        page: {
          type: 'number',
          description: 'Page number for pagination (default: 1)'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_activity_history': {
    description: 'Get user activity history.',
    endpoint: '/client/rewards/activities',
    parameters: {
      type: 'object',
      properties: {
        limit: {
          type: 'number',
          description: 'Number of items per page (default: 10)'
        },
        page: {
          type: 'number',
          description: 'Page number for pagination (default: 1)'
        }
      },
      required: []
    }
  },

  // ✅ TIERS SYSTEM ENDPOINTS
  'nbta-ecommerce-api:get_all_tiers': {
    description: 'Get all tier information including current user tier and benefits.',
    endpoint: '/client/tiers'
  },

  'nbta-ecommerce-api:get_tier_benefits_new': {
    description: 'Get benefits for a specific tier (new endpoint).',
    endpoint: '/client/tiers',
    parameters: {
      type: 'object',
      properties: {
        tierId: {
          type: 'string',
          description: 'Tier ID to get benefits for'
        }
      },
      required: ['tierId']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { tierId } = args;
      return `${baseUrl}${endpoint}/${tierId}/benefits`;
    }
  },

  'nbta-ecommerce-api:get_tier_multipliers_new': {
    description: 'Get all tier multipliers (new endpoint).',
    endpoint: '/client/tiers/multipliers'
  },

  // ✅ USER PROFILE ENDPOINTS
  'nbta-ecommerce-api:get_complete_user_profile': {
    description: 'Get complete user profile with tier status and statistics.',
    endpoint: '/client/user/profile'
  },

  'nbta-ecommerce-api:get_user_activity_history': {
    description: 'Get user activity history including points transactions and redemptions.',
    endpoint: '/client/user/activity-history',
    parameters: {
      type: 'object',
      properties: {
        type: {
          type: 'string',
          enum: ['PURCHASE', 'CHECKIN', 'REFERRAL', 'REVIEW'],
          description: 'Filter by activity type'
        },
        start_date: {
          type: 'string',
          description: 'Filter by start date (ISO format)'
        },
        end_date: {
          type: 'string',
          description: 'Filter by end date (ISO format)'
        },
        limit: {
          type: 'number',
          description: 'Number of items per page (default: 10)'
        },
        page: {
          type: 'number',
          description: 'Page number for pagination (default: 1)'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:update_user_settings': {
    description: 'Update user preferences and settings.',
    endpoint: '/client/user/settings',
    method: 'PUT',
    parameters: {
      type: 'object',
      properties: {
        notifications: {
          type: 'object',
          properties: {
            rewards: {
              type: 'boolean',
              description: 'Enable rewards notifications'
            },
            tier_changes: {
              type: 'boolean',
              description: 'Enable tier change notifications'
            },
            point_expiry: {
              type: 'boolean',
              description: 'Enable point expiry notifications'
            }
          }
        },
        reward_preferences: {
          type: 'object',
          properties: {
            favorite_categories: {
              type: 'array',
              items: {
                type: 'string'
              },
              description: 'User\'s favorite reward categories'
            }
          }
        }
      },
      required: []
    }
  },

  // ✅ INFLUENCER ENDPOINTS (NEW)
  'nbta-ecommerce-api:get_all_influencers_new': {
    description: 'Retrieve all active influencers with filtering, sorting, pagination, and search.',
    endpoint: '/client/influencers',
    parameters: {
      type: 'object',
      properties: {
        specialization: {
          type: 'string',
          description: 'Filter by specialization'
        },
        sort: {
          type: 'string',
          description: 'Sort field and direction (e.g., rating:DESC, followers:ASC)'
        },
        page: {
          type: 'number',
          description: 'Page number for pagination'
        },
        limit: {
          type: 'number',
          description: 'Number of items per page'
        },
        search: {
          type: 'string',
          description: 'Search term to filter results'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_influencer_by_id': {
    description: 'Retrieve a specific influencer by ID with their associated products.',
    endpoint: '/client/influencers',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Influencer ID'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id } = args;
      return `${baseUrl}${endpoint}/${id}`;
    }
  },

  'nbta-ecommerce-api:get_featured_influencers': {
    description: 'Get featured influencers.',
    endpoint: '/client/influencers/featured',
    parameters: {
      type: 'object',
      properties: {
        limit: {
          type: 'number',
          description: 'Number of featured influencers to return'
        }
      },
      required: []
    }
  },

  'nbta-ecommerce-api:get_influencer_products': {
    description: 'Get products for a specific influencer.',
    endpoint: '/client/influencers',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Influencer ID'
        },
        category: {
          type: 'string',
          description: 'Filter by category name'
        },
        sort: {
          type: 'string',
          description: 'Sort field and direction (e.g., price:ASC, name:DESC)'
        },
        page: {
          type: 'number',
          description: 'Page number for pagination'
        },
        limit: {
          type: 'number',
          description: 'Number of items per page'
        }
      },
      required: ['id']
    },
    transformUrl: (baseUrl, endpoint, args) => {
      const { id, category, sort, page, limit } = args;
      let url = `${baseUrl}${endpoint}/${id}/products`;
      const queryParams = new URLSearchParams();
      if (category) queryParams.append('category', category);
      if (sort) queryParams.append('sort', sort);
      if (page) queryParams.append('page', page);
      if (limit) queryParams.append('limit', limit);
      return queryParams.toString() ? `${url}?${queryParams.toString()}` : url;
    }
  },

  // ❌ ENDPOINTS THAT DON'T EXIST ON SERVER (Keeping for compatibility but marking them)
  'nbta-ecommerce-api:get_points_balance': {
    description: '⚠️ Get the current user\'s points balance details (ENDPOINT DOES NOT EXIST)',
    endpoint: '/client/points/balance',
    note: 'This endpoint returns 404 - not implemented on server'
  },

  'nbta-ecommerce-api:get_rewards_catalog': {
    description: '⚠️ Get the rewards catalog (ENDPOINT DOES NOT EXIST)', 
    endpoint: '/client/rewards/catalog',
    note: 'This endpoint returns 404 - not implemented on server'
  },

  'nbta-ecommerce-api:get_referral_code': {
    description: '⚠️ Get user referral code (ENDPOINT DOES NOT EXIST)',
    endpoint: '/client/points/referral/code',
    note: 'This endpoint returns 404 - not implemented on server'
  },

  'nbta-ecommerce-api:get_all_influencers': {
    description: '⚠️ Retrieve all active influencers (SERVER ERROR)',
    endpoint: '/client/influencers',
    note: 'This endpoint returns 500 - server implementation issue'
  }
};

/**
 * Discovers and loads available tools based on the tool definitions
 * @returns {Promise<Array>} Array of tool objects
 */
export async function discoverTools() {
  const tools = [];
  
  for (const [toolName, config] of Object.entries(toolDefinitions)) {
    const tool = createApiTool(
      toolName,
      config.description,
      config.endpoint,
      {
        method: config.method,
        parameters: config.parameters,
        preprocessArgs: config.preprocessArgs,
        transformUrl: config.transformUrl
      }
    );
    
    tools.push({
      ...tool,
      path: toolName,
      note: config.note // Include server status notes
    });
  }
  
  return tools;
}
