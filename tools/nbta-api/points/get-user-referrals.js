/**
 * Function to get user referrals.
 *
 * @returns {Promise<Object>} - The response from the Nbta API containing user referrals.
 */
const executeFunction = async () => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/points/referral/list`, {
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
    console.error('Error getting user referrals:', error);
    return { error: 'An error occurred while retrieving user referrals.' };
  }
};

/**
 * Tool configuration for getting user referrals.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_user_referrals',
      description: 'Get user referrals and statistics',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };