/**
 * Function to get the user's reward redemption history.
 *
 * @param {Object} args - The arguments for the function.
 * @param {number} [args.limit] - Number of items per page (default: 10).
 * @param {number} [args.page] - Page number for pagination (default: 1).
 * @returns {Promise<Object>} - The response from the Nbta API containing redemption history.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const queryParams = new URLSearchParams();
    
    if (args.limit) queryParams.append('limit', args.limit);
    if (args.page) queryParams.append('page', args.page);

    const url = `${baseUrl}/client/rewards/redemptions${queryParams.toString() ? '?' + queryParams.toString() : ''}`;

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
    console.error('Error getting redemption history:', error);
    return { error: 'An error occurred while retrieving redemption history.' };
  }
};

/**
 * Tool configuration for getting user redemption history.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_rewards_redemption_history',
      description: 'Get the user\'s reward redemption history',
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