/**
 * Function to remove a favorite by its ID.
 *
 * @param {string} args.id - The UUID of the favorite record.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/favorites/${id}`, {
      method: 'DELETE',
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
    console.error('Error removing from favorites:', error);
    return { error: 'An error occurred while removing the item from favorites.' };
  }
};

/**
 * Tool configuration for removing from favorites.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'remove_from_favorites',
      description: 'Remove a favorite by its ID.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'The UUID of the favorite record',
            example: 'favor-1234'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };
