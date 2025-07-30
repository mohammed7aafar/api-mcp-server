/**
 * Function to get user points transaction history with pagination.
 *
 * @param {Object} args - The arguments for the function.
 * @param {number} [args.page] - Page number (default: 1).
 * @param {number} [args.limit] - Items per page (default: 10, max: 50).
 * @returns {Promise<Object>} - The response from the Nbta API containing transaction history.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const queryParams = new URLSearchParams();
    
    if (args.page) queryParams.append('page', args.page);
    if (args.limit) queryParams.append('limit', args.limit);

    const url = `${baseUrl}/client/points/transactions${queryParams.toString() ? '?' + queryParams.toString() : ''}`;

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
    console.error('Error getting points transactions:', error);
    return { error: 'An error occurred while retrieving points transactions.' };
  }
};

/**
 * Tool configuration for getting points transaction history.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_points_transactions',
      description: 'Get user points transaction history with pagination',
      parameters: {
        type: 'object',
        properties: {
          page: {
            type: 'number',
            description: 'Page number (default: 1)'
          },
          limit: {
            type: 'number',
            description: 'Items per page (default: 10, max: 50)'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };