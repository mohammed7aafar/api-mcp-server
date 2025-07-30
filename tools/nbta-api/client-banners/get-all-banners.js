/**
 * Function to retrieve all active banners with optional filtering by content type.
 *
 * @param {Object} args - Arguments for retrieving banners.
 * @param {string} [args.contentType] - Filter banners by content type (PRODUCT, CATEGORY, PROMOTION, EXTERNAL_LINK).
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN; // Bearer token from environment

  // Build query parameters
  const queryParams = new URLSearchParams();
  
  // Add parameters if they exist
  if (args.contentType) queryParams.append('contentType', args.contentType);

  const queryString = queryParams.toString();
  const url = `${baseUrl}/client/banners${queryString ? `?${queryString}` : ''}`;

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
    console.error('Error retrieving banners:', error);
    return { error: 'An error occurred while retrieving banners.' };
  }
};

/**
 * Tool configuration for retrieving all active banners.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_all_banners',
      description: 'Retrieve all active banners with optional filtering by content type.',
      parameters: {
        type: 'object',
        properties: {
          contentType: {
            type: 'string',
            enum: ['PRODUCT', 'CATEGORY', 'PROMOTION', 'EXTERNAL_LINK'],
            description: 'Filter banners by content type'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };
