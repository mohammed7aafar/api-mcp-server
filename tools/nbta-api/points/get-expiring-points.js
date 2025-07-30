/**
 * Function to get points that will expire soon.
 *
 * @param {Object} args - The arguments for the function.
 * @param {number} [args.days] - Number of days to look ahead (default: uses system setting).
 * @returns {Promise<Object>} - The response from the Nbta API containing expiring points.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const queryParams = new URLSearchParams();
    
    if (args.days) queryParams.append('days', args.days);

    const url = `${baseUrl}/client/points/expiring${queryParams.toString() ? '?' + queryParams.toString() : ''}`;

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
    console.error('Error getting expiring points:', error);
    return { error: 'An error occurred while retrieving expiring points.' };
  }
};

/**
 * Tool configuration for getting expiring points.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_expiring_points',
      description: 'Get points that will expire soon',
      parameters: {
        type: 'object',
        properties: {
          days: {
            type: 'number',
            description: 'Number of days to look ahead (default: uses system setting)'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };