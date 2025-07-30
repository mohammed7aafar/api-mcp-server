/**
 * Function to get a specific delivery address by ID.
 *
 * @param {string} args.id - UUID of the address.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/delivery-addresses/${id}`, {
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
    console.error('Error getting delivery address:', error);
    return { error: 'An error occurred while getting the delivery address.' };
  }
};

/**
 * Tool configuration for getting delivery address by ID.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_address_by_id',
      description: 'Get a specific delivery address by ID.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'UUID of the address',
            example: 'abcd1234'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };
