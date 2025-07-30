/**
 * Function to retrieve all products with optional filtering, sorting, and pagination.
 *
 * @param {Object} args - Arguments for retrieving products.
 * @param {number} [args.limit=10] - Number of items per page.
 * @param {number} [args.page=1] - Page number for pagination.
 * @param {string} [args.sort] - Sort products by criteria (newest, oldest, price_low, price_high).
 * @param {string} [args.language] - Language code for translation (e.g., en, ar).
 * @param {string} [args.sizeId] - Filter products by size ID.
 * @param {string} [args.colorId] - Filter products by color ID.
 * @param {string} [args.tags] - Filter products by tags (comma-separated IDs).
 * @param {string} [args.searchTerm] - Search products by name or description.
 * @param {number} [args.maxPrice] - Filter products by maximum price.
 * @param {number} [args.minPrice] - Filter products by minimum price.
 * @param {boolean} [args.isPetFriendly] - Filter products by pet-friendly status.
 * @param {string} [args.categoryId] - Filter products by category ID.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN; // Bearer token from environment

  // Build query parameters
  const queryParams = new URLSearchParams();
  
  // Add parameters if they exist
  if (args.limit) queryParams.append('limit', args.limit.toString());
  if (args.page) queryParams.append('page', args.page.toString());
  if (args.sort) queryParams.append('sort', args.sort);
  if (args.language) queryParams.append('language', args.language);
  if (args.sizeId) queryParams.append('sizeId', args.sizeId);
  if (args.colorId) queryParams.append('colorId', args.colorId);
  if (args.tags) queryParams.append('tags', args.tags);
  if (args.searchTerm) queryParams.append('searchTerm', args.searchTerm);
  if (args.maxPrice) queryParams.append('maxPrice', args.maxPrice.toString());
  if (args.minPrice) queryParams.append('minPrice', args.minPrice.toString());
  if (args.isPetFriendly !== undefined) queryParams.append('isPetFriendly', args.isPetFriendly.toString());
  if (args.categoryId) queryParams.append('categoryId', args.categoryId);

  const queryString = queryParams.toString();
  const url = `${baseUrl}/client/products${queryString ? `?${queryString}` : ''}`;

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
    console.error('Error retrieving products:', error);
    return { error: 'An error occurred while retrieving products.' };
  }
};

/**
 * Tool configuration for retrieving all products.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_all_products',
      description: 'Retrieve all products with optional filtering, sorting, and pagination.',
      parameters: {
        type: 'object',
        properties: {
          limit: {
            type: 'number',
            description: 'Number of items per page (default: 10)'
          },
          page: {
            type: 'number',
            description: 'Page number for pagination (default: 1)'
          },
          sort: {
            type: 'string',
            enum: ['newest', 'oldest', 'price_low', 'price_high'],
            description: 'Sort products by different criteria'
          },
          language: {
            type: 'string',
            description: 'Language code for product translation (e.g., en, ar)'
          },
          sizeId: {
            type: 'string',
            description: 'Filter products by size ID'
          },
          colorId: {
            type: 'string',
            description: 'Filter products by color ID'
          },
          tags: {
            type: 'string',
            description: 'Filter products by tags (comma-separated IDs)'
          },
          searchTerm: {
            type: 'string',
            description: 'Search products by name or description'
          },
          maxPrice: {
            type: 'number',
            description: 'Filter products by maximum price'
          },
          minPrice: {
            type: 'number',
            description: 'Filter products by minimum price'
          },
          isPetFriendly: {
            type: 'boolean',
            description: 'Filter products by pet-friendly status'
          },
          categoryId: {
            type: 'string',
            description: 'Filter products by category ID'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };