/**
 * Function to retrieve all active shipping methods with optional filtering by city.
 *
 * @param {Object} args - Arguments for retrieving shipping methods.
 * @param {number} [args.cityId] - Filter shipping methods by city ID.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN; // Bearer token from environment

  // Build query parameters
  const queryParams = new URLSearchParams();
  
  // Add parameters if they exist
  if (args.cityId) queryParams.append('cityId', args.cityId.toString());

  const queryString = queryParams.toString();
  const url = `${baseUrl}/client/shipping-methods${queryString ? `?${queryString}` : ''}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken && { 'Authorization': `Bearer ${accessToken}` })
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error retrieving shipping methods:', error);
    return { error: 'An error occurred while retrieving shipping methods.' };
  }
};

/**
 * Tool configuration for retrieving all active shipping methods.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_all_shipping_methods',
      description: 'Retrieve all active shipping methods with optional filtering by city.',
      parameters: {
        type: 'object',
        properties: {
          cityId: {
            type: 'number',
            description: 'Filter shipping methods by city ID'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };
