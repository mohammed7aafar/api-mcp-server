/**
 * Function to update an existing delivery address by ID.
 *
 * @param {string} args.id - UUID of the address.
 * @param {string} [args.addressLine1] - Updated address line 1.
 * @param {string} [args.city] - Updated city name.
 * @param {number} [args.latitude] - Updated latitude.
 * @param {number} [args.longitude] - Updated longitude.
 * @param {boolean} [args.isDefault] - Whether this should be the default address.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ id, addressLine1, city, latitude, longitude, isDefault }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const requestBody = {};
  if (addressLine1 !== undefined) requestBody.addressLine1 = addressLine1;
  if (city !== undefined) requestBody.city = city;
  if (latitude !== undefined) requestBody.latitude = latitude;
  if (longitude !== undefined) requestBody.longitude = longitude;
  if (isDefault !== undefined) requestBody.isDefault = isDefault;

  try {
    const response = await fetch(`${baseUrl}/client/delivery-addresses/${id}`, {
      method: 'PUT',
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
    console.error('Error updating delivery address:', error);
    return { error: 'An error occurred while updating the delivery address.' };
  }
};

/**
 * Tool configuration for updating delivery address.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'update_address',
      description: 'Update an existing delivery address by ID.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'UUID of the address',
            example: 'abcd1234'
          },
          addressLine1: {
            type: 'string',
            description: 'Updated address line 1',
            example: 'Updated Address'
          },
          city: {
            type: 'string',
            description: 'Updated city name',
            example: 'Baghdad'
          },
          latitude: {
            type: 'number',
            description: 'Updated latitude',
            example: 33.312999
          },
          longitude: {
            type: 'number',
            description: 'Updated longitude',
            example: 44.361999
          },
          isDefault: {
            type: 'boolean',
            description: 'Whether this should be the default address',
            example: true
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };
