/**
 * Function to retrieve a specific influencer by ID with their associated products.
 *
 * @param {Object} args - Arguments for retrieving influencer.
 * @param {string} args.id - Influencer ID.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN; // Bearer token from environment

  const url = `${baseUrl}/client/influencers/${id}`;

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
    console.error('Error retrieving influencer:', error);
    return { error: 'An error occurred while retrieving influencer.' };
  }
};

/**
 * Tool configuration for retrieving a specific influencer by ID.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_influencer_by_id',
      description: 'Retrieve a specific influencer by ID with their associated products.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Influencer ID'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };
