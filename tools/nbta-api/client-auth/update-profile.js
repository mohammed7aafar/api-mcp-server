/**
 * Function to update user profile information.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} [args.username] - Username to update.
 * @param {string} [args.email] - Email to update.
 * @param {string} [args.city_id] - City ID to update.
 * @param {string} [args.aqsatiIdentityNumber] - Aqsati identity number to update.
 * @returns {Promise<Object>} - The response from the Nbta API containing updated profile.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const requestBody = {};
    
    if (args.username) requestBody.username = args.username;
    if (args.email) requestBody.email = args.email;
    if (args.city_id) requestBody.city_id = args.city_id;
    if (args.aqsatiIdentityNumber) requestBody.aqsatiIdentityNumber = args.aqsatiIdentityNumber;

    const response = await fetch(`${baseUrl}/client/auth/profile`, {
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
    console.error('Error updating user profile:', error);
    return { error: 'An error occurred while updating user profile.' };
  }
};

/**
 * Tool configuration for updating user profile.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'update_user_profile',
      description: 'Update user profile information',
      parameters: {
        type: 'object',
        properties: {
          username: {
            type: 'string',
            description: 'Username to update'
          },
          email: {
            type: 'string',
            description: 'Email to update'
          },
          city_id: {
            type: 'string',
            description: 'City ID to update'
          },
          aqsatiIdentityNumber: {
            type: 'string',
            description: 'Aqsati identity number to update'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };