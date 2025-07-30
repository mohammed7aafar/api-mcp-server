/**
 * Function to get product by ID with optional language translation.
 *
 * @param {string} args.id - Product ID.
 * @param {string} [args.language] - Language code for product translation (e.g., en, ar).
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ id, language }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  // Build URL with path parameters
  let url = `${baseUrl}/client/products/${id}`;
  
  // Add query parameters
  const queryParams = new URLSearchParams();
  if (language) queryParams.append('language', language);
  
  const queryString = queryParams.toString();
  if (queryString) url += `?${queryString}`;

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
    console.error('Error getting product by ID:', error);
    return { error: 'An error occurred while retrieving the product.' };
  }
};

/**
 * Tool configuration for getting product by ID.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_product_by_id',
      description: 'Retrieve a specific product by ID with optional language translation.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Product ID'
          },
          language: {
            type: 'string',
            description: 'Language code for product translation (e.g., en, ar)'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };