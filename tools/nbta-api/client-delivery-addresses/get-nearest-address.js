/**
 * Function to find the nearest address from user's list, given coordinates.
 *
 * @param {number} args.latitude - User latitude.
 * @param {number} args.longitude - User longitude.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ latitude, longitude }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const queryParams = new URLSearchParams();
  queryParams.append('latitude', latitude.toString());
  queryParams.append('longitude', longitude.toString());

  const url = `${baseUrl}/client/delivery-addresses/nearest?${queryParams.toString()}`;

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
    console.error('Error getting nearest address:', error);
    return { error: 'An error occurred while getting the nearest address.' };
  }
};

/**
 * Tool configuration for getting nearest delivery address.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_nearest_address',
      description: 'Find the nearest address from user\'s list, given coordinates.',
      parameters: {
        type: 'object',
        properties: {
          latitude: {
            type: 'number',
            description: 'User latitude',
            example: 33.312805
          },
          longitude: {
            type: 'number', 
            description: 'User longitude',
            example: 44.361488
          }
        },
        required: ['latitude', 'longitude']
      }
    }
  }
};

export { apiTool };