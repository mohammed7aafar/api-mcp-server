/**
 * Function to get all orders for the authenticated user.
 *
 * @param {string} [args.status] - Filter orders by status.
 * @param {number} [args.page] - Page number for pagination.
 * @param {number} [args.limit] - Number of items per page.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const queryParams = new URLSearchParams();
  if (args.status) queryParams.append('status', args.status);
  if (args.page) queryParams.append('page', args.page.toString());
  if (args.limit) queryParams.append('limit', args.limit.toString());

  const queryString = queryParams.toString();
  const url = `${baseUrl}/client/checkout/orders${queryString ? `?${queryString}` : ''}`;

  try {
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
    console.error('Error getting user orders:', error);
    return { error: 'An error occurred while retrieving user orders.' };
  }
};

/**
 * Tool configuration for getting user orders.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_user_orders',
      description: 'Get all orders for the authenticated user with optional filtering.',
      parameters: {
        type: 'object',
        properties: {
          status: {
            type: 'string',
            description: 'Filter orders by status'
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
        required: []
      }
    }
  }
};

export { apiTool };