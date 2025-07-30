/**
 * Function to add an item to the user's shopping cart.
 *
 * @param {Object} args - Arguments for adding item to cart.
 * @param {string} args.productId - The ID of the product to add to the cart.
 * @param {number} args.quantity - The quantity of the product to add (minimum: 1).
 * @param {string} [args.variantId] - The ID of the product variant (specific size-color combination).
 * @param {string} [args.sizeId] - The ID of the product size.
 * @param {string} [args.colorId] - The ID of the product color.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ productId, quantity, variantId, sizeId, colorId }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const requestBody = {
    productId,
    quantity
  };

  // Add optional parameters if provided
  if (variantId) requestBody.variantId = variantId;
  if (sizeId) requestBody.sizeId = sizeId;
  if (colorId) requestBody.colorId = colorId;

  try {
    const response = await fetch(`${baseUrl}/client/cart/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding item to cart:', error);
    return { error: 'An error occurred while adding item to cart.' };
  }
};

/**
 * Tool configuration for adding item to cart.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'add_item_to_cart',
      description: 'Add a product to the user\'s shopping cart with optional variant, size, and color.',
      parameters: {
        type: 'object',
        properties: {
          productId: {
            type: 'string',
            description: 'The ID of the product to add to the cart'
          },
          quantity: {
            type: 'number',
            description: 'The quantity of the product to add (minimum: 1)',
            minimum: 1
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
          }
        },
        required: ['productId', 'quantity']
      }
    }
  }
};

export { apiTool };