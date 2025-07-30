/**
 * Function to get the user's points transaction history.
 *
 * @param {number} [args.limit] - Number of items per page.
 * @param {number} [args.page] - Page number for pagination.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const queryParams = new URLSearchParams();
  if (args.limit) queryParams.append('limit', args.limit.toString());
  if (args.page) queryParams.append('page', args.page.toString());

  const queryString = queryParams.toString();
  const url = `${baseUrl}/client/points/history${queryString ? `?${queryString}` : ''}`;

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
    console.error('Error getting points history:', error);
    return { error: 'An error occurred while retrieving points history.' };
  }
};

/**
 * Tool configuration for getting points history.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_history',
      description: 'Get the user\'s points transaction history (earn, redeem, expire).',
      parameters: {
        type: 'object',
        properties: {
          limit: {
            type: 'number',
            description: 'Number of items per page (default: 10)'
          },
          page: {
            type: 'number',
            description: 'Page number for pagination (default: 1)'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };