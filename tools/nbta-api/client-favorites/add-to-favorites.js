/**
 * Function to add an item to the user's favorites.
 *
 * @param {string} args.entityType - The entity type (e.g., "Product").
 * @param {string} args.entityId - The entity ID to add to favorites.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ entityType, entityId }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/favorites`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        entityType,
        entityId
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return { error: 'An error occurred while adding to favorites.' };
  }
};

/**
 * Tool configuration for adding to favorites.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'add_to_favorites',
      description: 'Add an item to the user\'s favorites.',
      parameters: {
        type: 'object',
        properties: {
          entityType: {
            type: 'string',
            enum: ['Product'],
            description: 'The entity type',
            example: 'Product'
          },
          entityId: {
            type: 'string',
            description: 'The entity ID to add to favorites',
            example: 'd245f2da-387b-4b9c-a5ca-a73c970b0731'
          }
        },
        required: ['entityType', 'entityId']
      }
    }
  }
};

export { apiTool };