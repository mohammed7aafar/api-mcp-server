/**
 * Function to get all tier multipliers.
 *
 * @returns {Promise<Object>} - The response from the Nbta API containing tier multipliers.
 */
const executeFunction = async () => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/points/tiers/multipliers`, {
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
    console.error('Error getting tier multipliers:', error);
    return { error: 'An error occurred while retrieving tier multipliers.' };
  }
};

/**
 * Tool configuration for getting tier multipliers.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_points_tier_multipliers',
      description: 'Get all tier multipliers',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };