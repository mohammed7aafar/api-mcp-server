/**
 * Function to get all delivery addresses for the authenticated user.
 *
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async () => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/checkout/addresses`, {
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
    console.error('Error getting delivery addresses:', error);
    return { error: 'An error occurred while getting delivery addresses.' };
  }
};

/**
 * Tool configuration for getting delivery addresses.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_delivery_addresses',
      description: 'Get all delivery addresses for the authenticated user.',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };
