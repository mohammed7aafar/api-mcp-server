/**
 * Function to get user's favorites, optionally filtered by type.
 *
 * @param {string} [args.type] - Filter favorites by entity type.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const queryParams = new URLSearchParams();
  if (args.type) queryParams.append('type', args.type);

  const queryString = queryParams.toString();
  const url = `${baseUrl}/client/favorites${queryString ? `?${queryString}` : ''}`;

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
    console.error('Error getting user favorites:', error);
    return { error: 'An error occurred while retrieving favorites.' };
  }
};

/**
 * Tool configuration for getting user favorites.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_user_favorites',
      description: 'Get user\'s favorites, optionally filtered by type.',
      parameters: {
        type: 'object',
        properties: {
          type: {
            type: 'string',
            enum: ['Product'],
            description: 'Filter favorites by entity type'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };