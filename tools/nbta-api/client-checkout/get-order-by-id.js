/**
 * Function to get a specific order by ID for the authenticated user.
 *
 * @param {string} args.id - Order ID.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/checkout/orders/${id}`, {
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
    console.error('Error getting order by ID:', error);
    return { error: 'An error occurred while getting the order.' };
  }
};

/**
 * Tool configuration for getting order by ID.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_order_by_id',
      description: 'Get a specific order by ID for the authenticated user.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Order ID'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };
