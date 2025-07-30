/**
 * Function to get reward item details by ID.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} args.id - Reward item ID.
 * @returns {Promise<Object>} - The response from the Nbta API containing reward details.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    if (!args.id) {
      throw new Error('Reward ID is required');
    }

    const response = await fetch(`${baseUrl}/client/rewards/${args.id}`, {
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
    console.error('Error getting reward details:', error);
    return { error: 'An error occurred while retrieving reward details.' };
  }
};

/**
 * Tool configuration for getting reward details by ID.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_reward_by_id',
      description: 'Get reward item details by ID',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Reward item ID'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };