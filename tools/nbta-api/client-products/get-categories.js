/**
 * Function to get product categories.
 *
 * @param {Object} args - Arguments for retrieving categories.
 * @param {string} [args.language] - Language code for category translation (e.g., en, ar).
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  // Build query parameters
  const queryParams = new URLSearchParams();
  if (args.language) queryParams.append('language', args.language);

  const queryString = queryParams.toString();
  const url = `${baseUrl}/client/products/categories${queryString ? `?${queryString}` : ''}`;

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
    console.error('Error retrieving categories:', error);
    return { error: 'An error occurred while retrieving categories.' };
  }
};

/**
 * Tool configuration for retrieving product categories.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_all_categories',
      description: 'Retrieve all active product categories with optional language translation.',
      parameters: {
        type: 'object',
        properties: {
          language: {
            type: 'string',
            description: 'Language code for category translation (e.g., en, ar)'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };