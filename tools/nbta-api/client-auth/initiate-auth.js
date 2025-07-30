/**
 * Function to initiate phone-based authentication and send OTP.
 *
 * @param {Object} args - Arguments for initiating authentication.
 * @param {string} args.phone_number - Phone number for OTP (e.g., "+9647000000000").
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ phone_number }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com'; // Replace with your actual API base URL
  const apiKey = process.env.NBTA_API_KEY; // API key from environment

  try {
    const response = await fetch(`${baseUrl}/client/auth/initiate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey && { 'Authorization': `Bearer ${apiKey}` })
      },
      body: JSON.stringify({
        phone_number
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error initiating authentication:', error);
    return { error: 'An error occurred while initiating authentication.' };
  }
};

/**
 * Tool configuration for initiating phone-based authentication.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'initiate_auth',
      description: 'Initiate phone-based authentication and send OTP to user.',
      parameters: {
        type: 'object',
        properties: {
          phone_number: {
            type: 'string',
            description: 'Phone number for OTP (e.g., "+9647000000000")'
          }
        },
        required: ['phone_number']
      }
    }
  }
};

export { apiTool };