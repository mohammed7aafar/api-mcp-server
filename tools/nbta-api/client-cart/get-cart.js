/**
 * Function to get user's shopping cart.
 *
 * @param {Object} args - Arguments (none required for this endpoint).
 * @returns {Promise<Object>} - The response from the Nbta API containing cart data.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN; // Bearer token from environment

  try {
    const response = await fetch(`${baseUrl}/client/cart`, {
      method: 'GET',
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
    console.error('Error retrieving cart:', error);
    return { error: 'An error occurred while retrieving the cart.' };
  }
};

/**
 * Tool configuration for getting user cart.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_user_cart',
      description: 'Retrieve the current user\'s shopping cart.',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };