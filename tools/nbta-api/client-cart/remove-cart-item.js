/**
 * Function to remove an item from the user's cart.
 *
 * @param {string} args.itemId - The ID of the cart item to remove.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ itemId }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const url = `${baseUrl}/client/cart/items/${itemId}`;

  try {
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error removing cart item:', error);
    return { error: 'An error occurred while removing the cart item.' };
  }
};

/**
 * Tool configuration for removing cart item.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'remove_cart_item',
      description: 'Remove an item from the user\'s cart.',
      parameters: {
        type: 'object',
        properties: {
          itemId: {
            type: 'string',
            description: 'The ID of the cart item to remove'
          }
        },
        required: ['itemId']
      }
    }
  }
};

export { apiTool };