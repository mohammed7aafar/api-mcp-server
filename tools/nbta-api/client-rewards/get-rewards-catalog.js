/**
 * Function to get the rewards catalog with tier-based filtering.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} [args.type] - Filter by reward type (PRODUCT, DISCOUNT, FREE_SHIPPING).
 * @param {boolean} [args.in_stock] - Filter to only show in-stock items.
 * @param {number} [args.limit] - Number of items per page (default: 10).
 * @param {number} [args.page] - Page number for pagination (default: 1).
 * @returns {Promise<Object>} - The response from the Nbta API containing rewards catalog.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const queryParams = new URLSearchParams();
    
    if (args.type) queryParams.append('type', args.type);
    if (args.in_stock !== undefined) queryParams.append('in_stock', args.in_stock);
    if (args.limit) queryParams.append('limit', args.limit);
    if (args.page) queryParams.append('page', args.page);

    const url = `${baseUrl}/client/rewards/catalog${queryParams.toString() ? '?' + queryParams.toString() : ''}`;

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
    console.error('Error getting rewards catalog:', error);
    return { error: 'An error occurred while retrieving rewards catalog.' };
  }
};

/**
 * Tool configuration for getting rewards catalog.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_rewards_catalog',
      description: 'Get the rewards catalog with tier-based filtering. For rewards of type PRODUCT, includes complete product information with translations, images, category, and variants.',
      parameters: {
        type: 'object',
        properties: {
          type: {
            type: 'string',
            enum: ['PRODUCT', 'DISCOUNT', 'FREE_SHIPPING'],
            description: 'Filter by reward type'
          },
          in_stock: {
            type: 'boolean',
            description: 'Filter to only show in-stock items'
          },
          limit: {
            type: 'number',
            description: 'Number of items per page (default: 10)'
          },
          page: {
            type: 'number',
            description: 'Page number for pagination (default: 1)'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };