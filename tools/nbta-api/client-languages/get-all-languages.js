/**
 * Function to retrieve all active languages.
 *
 * @param {Object} args - Arguments for retrieving languages.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN; // Bearer token from environment

  const url = `${baseUrl}/client/languages`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken && { 'Authorization': `Bearer ${accessToken}` })
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error retrieving languages:', error);
    return { error: 'An error occurred while retrieving languages.' };
  }
};

/**
 * Tool configuration for retrieving all active languages.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_all_languages',
      description: 'Retrieve all active languages.',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };
