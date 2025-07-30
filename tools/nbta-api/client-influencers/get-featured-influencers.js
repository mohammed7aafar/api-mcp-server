/**
 * Function to get featured influencers.
 *
 * @param {Object} args - The arguments for the function.
 * @param {number} [args.limit] - Number of featured influencers to return.
 * @returns {Promise<Object>} - The response from the Nbta API containing featured influencers.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const queryParams = new URLSearchParams();
    
    if (args.limit) queryParams.append('limit', args.limit);

    const url = `${baseUrl}/client/influencers/featured${queryParams.toString() ? '?' + queryParams.toString() : ''}`;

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
    console.error('Error getting featured influencers:', error);
    return { error: 'An error occurred while retrieving featured influencers.' };
  }
};

/**
 * Tool configuration for getting featured influencers.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_featured_influencers',
      description: 'Get featured influencers',
      parameters: {
        type: 'object',
        properties: {
          limit: {
            type: 'number',
            description: 'Number of featured influencers to return'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };