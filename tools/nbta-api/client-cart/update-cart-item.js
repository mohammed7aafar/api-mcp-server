/**
 * Function to update the quantity of an item in the cart.
 *
 * @param {string} args.itemId - The ID of the cart item to update.
 * @param {number} args.quantity - The new quantity of the product in the cart.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ itemId, quantity }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const url = `${baseUrl}/client/cart/items/${itemId}`;

  try {
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        quantity
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating cart item:', error);
    return { error: 'An error occurred while updating the cart item.' };
  }
};

/**
 * Tool configuration for updating cart item.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'update_cart_item',
      description: 'Update the quantity of an item in the cart.',
      parameters: {
        type: 'object',
        properties: {
          itemId: {
            type: 'string',
            description: 'The ID of the cart item to update'
          },
          quantity: {
            type: 'number',
            description: 'The new quantity of the product in the cart',
            minimum: 1,
            example: 2
          }
        },
        required: ['itemId', 'quantity']
      }
    }
  }
};

export { apiTool };