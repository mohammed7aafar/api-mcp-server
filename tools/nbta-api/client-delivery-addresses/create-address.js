/**
 * Function to create a new delivery address for the current user.
 *
 * @param {string} args.addressLine1 - Address line 1.
 * @param {string} args.city - City name.
 * @param {number} [args.latitude] - Address latitude.
 * @param {number} [args.longitude] - Address longitude.
 * @param {boolean} [args.isDefault] - Whether this is the default address.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ addressLine1, city, latitude, longitude, isDefault }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const requestBody = {
    addressLine1,
    city
  };

  if (latitude !== undefined) requestBody.latitude = latitude;
  if (longitude !== undefined) requestBody.longitude = longitude;
  if (isDefault !== undefined) requestBody.isDefault = isDefault;

  try {
    const response = await fetch(`${baseUrl}/client/delivery-addresses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating delivery address:', error);
    return { error: 'An error occurred while creating the delivery address.' };
  }
};

/**
 * Tool configuration for creating delivery address.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'create_address',
      description: 'Create a new delivery address for the current user.',
      parameters: {
        type: 'object',
        properties: {
          addressLine1: {
            type: 'string',
            description: 'Address line 1',
            example: '123 Main St'
          },
          city: {
            type: 'string',
            description: 'City name',
            example: 'Baghdad'
          },
          latitude: {
            type: 'number',
            description: 'Address latitude',
            example: 33.312805
          },
          longitude: {
            type: 'number',
            description: 'Address longitude', 
            example: 44.361488
          },
          isDefault: {
            type: 'boolean',
            description: 'Whether this is the default address',
            example: false
          }
        },
        required: ['addressLine1', 'city']
      }
    }
  }
};

export { apiTool };