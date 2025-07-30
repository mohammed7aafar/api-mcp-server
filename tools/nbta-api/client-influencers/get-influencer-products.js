/**
 * Function to get products for a specific influencer.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} args.id - Influencer ID.
 * @param {string} [args.category] - Filter by category name.
 * @param {string} [args.sort] - Sort field and direction (e.g., price:ASC, name:DESC).
 * @param {number} [args.page] - Page number for pagination.
 * @param {number} [args.limit] - Number of items per page.
 * @returns {Promise<Object>} - The response from the Nbta API containing influencer products.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    if (!args.id) {
      throw new Error('Influencer ID is required');
    }

    const queryParams = new URLSearchParams();
    
    if (args.category) queryParams.append('category', args.category);
    if (args.sort) queryParams.append('sort', args.sort);
    if (args.page) queryParams.append('page', args.page);
    if (args.limit) queryParams.append('limit', args.limit);

    const url = `${baseUrl}/client/influencers/${args.id}/products${queryParams.toString() ? '?' + queryParams.toString() : ''}`;

    const response = await fetch(url, {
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
    console.error('Error getting influencer products:', error);
    return { error: 'An error occurred while retrieving influencer products.' };
  }
};

/**
 * Tool configuration for getting influencer products.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_influencer_products',
      description: 'Get products for a specific influencer',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Influencer ID'
          },
          category: {
            type: 'string',
            description: 'Filter by category name'
          },
          sort: {
            type: 'string',
            description: 'Sort field and direction (e.g., price:ASC, name:DESC)'
          },
          page: {
            type: 'number',
            description: 'Page number for pagination'
          },
          limit: {
            type: 'number',
            description: 'Number of items per page'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };