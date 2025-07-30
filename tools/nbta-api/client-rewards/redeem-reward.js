/**
 * Function to redeem a reward.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} args.id - Reward item ID to redeem.
 * @returns {Promise<Object>} - The response from the Nbta API containing redemption result.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    if (!args.id) {
      throw new Error('Reward ID is required');
    }

    const response = await fetch(`${baseUrl}/client/rewards/${args.id}/redeem`, {
      method: 'POST',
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
    console.error('Error redeeming reward:', error);
    return { error: 'An error occurred while redeeming the reward.' };
  }
};

/**
 * Tool configuration for redeeming a reward.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'redeem_reward',
      description: 'Redeem a reward',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Reward item ID to redeem'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };