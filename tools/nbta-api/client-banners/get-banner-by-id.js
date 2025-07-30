/**
 * Function to retrieve a specific banner by ID.
 *
 * @param {Object} args - Arguments for retrieving banner.
 * @param {string} args.id - Banner ID.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN; // Bearer token from environment

  const url = `${baseUrl}/client/banners/${id}`;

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
    console.error('Error retrieving banner:', error);
    return { error: 'An error occurred while retrieving banner.' };
  }
};

/**
 * Tool configuration for retrieving a specific banner by ID.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_banner_by_id',
      description: 'Retrieve a specific banner by ID.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Banner ID'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };
