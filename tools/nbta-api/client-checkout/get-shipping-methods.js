/**
 * Function to get all active shipping methods for clients by city.
 *
 * @param {number} args.city_id - City ID to filter shipping methods.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ city_id }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const queryParams = new URLSearchParams();
  queryParams.append('city_id', city_id.toString());

  const url = `${baseUrl}/client/checkout/shipping-methods?${queryParams.toString()}`;

  try {
    const response = await fetch(url, {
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
    console.error('Error getting shipping methods:', error);
    return { error: 'An error occurred while getting shipping methods.' };
  }
};

/**
 * Tool configuration for getting shipping methods.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_shipping_methods',
      description: 'Get all active shipping methods for clients by city.',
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
    }
  }
};

export { apiTool };
