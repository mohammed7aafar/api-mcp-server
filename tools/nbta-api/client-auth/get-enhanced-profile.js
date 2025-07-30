/**
 * Function to get enhanced user profile with tier, points, rewards, and orders.
 *
 * @returns {Promise<Object>} - The response from the Nbta API containing enhanced user profile.
 */
const executeFunction = async () => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/auth/me`, {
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
    console.error('Error getting enhanced user profile:', error);
    return { error: 'An error occurred while retrieving enhanced user profile.' };
  }
};

/**
 * Tool configuration for getting enhanced user profile.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_enhanced_user_profile',
      description: 'Get enhanced user profile with tier, points, rewards, and orders',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };