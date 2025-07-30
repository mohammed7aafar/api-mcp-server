/**
 * Function to get user referral code.
 *
 * @returns {Promise<Object>} - The response from the Nbta API containing referral code.
 */
const executeFunction = async () => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/points/referral/code`, {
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
    console.error('Error getting referral code:', error);
    return { error: 'An error occurred while retrieving referral code.' };
  }
};

/**
 * Tool configuration for getting user referral code.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_referral_code',
      description: 'Get user referral code and share URL',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };