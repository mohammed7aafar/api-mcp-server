/**
 * Function to calculate points redemption for the user's active cart.
 *
 * @returns {Promise<Object>} - The response from the Nbta API containing cart redemption info.
 */
const executeFunction = async () => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/points/cart-redemption`, {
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
    console.error('Error calculating cart redemption:', error);
    return { error: 'An error occurred while calculating cart redemption.' };
  }
};

/**
 * Tool configuration for calculating cart redemption.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'calculate_cart_redemption',
      description: 'Calculate points redemption for the user\'s active cart',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };