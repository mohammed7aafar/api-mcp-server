/**
 * Function to get benefits for a specific tier.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} args.tierId - Tier ID to get benefits for.
 * @returns {Promise<Object>} - The response from the Nbta API containing tier benefits.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    if (!args.tierId) {
      throw new Error('Tier ID is required');
    }

    const response = await fetch(`${baseUrl}/client/points/tier/${args.tierId}/benefits`, {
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
    console.error('Error getting tier benefits:', error);
    return { error: 'An error occurred while retrieving tier benefits.' };
  }
};

/**
 * Tool configuration for getting tier benefits.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_points_tier_benefits',
      description: 'Get benefits for a specific tier',
      parameters: {
        type: 'object',
        properties: {
          tierId: {
            type: 'string',
            description: 'Tier ID to get benefits for'
          }
        },
        required: ['tierId']
      }
    }
  }
};

export { apiTool };