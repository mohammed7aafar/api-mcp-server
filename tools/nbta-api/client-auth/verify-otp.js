/**
 * Function to verify the received OTP and authenticate the user.
 *
 * @param {Object} args - Arguments for verifying OTP.
 * @param {string} args.phone_number - Phone number that received OTP.
 * @param {string} args.otp - OTP code received via SMS.
 * @returns {Promise<Object>} - The response from the Nbta API containing authentication token.
 */
const executeFunction = async ({ phone_number, otp }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const apiKey = process.env.NBTA_API_KEY;

  try {
    const response = await fetch(`${baseUrl}/client/auth/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey && { 'Authorization': `Bearer ${apiKey}` })
      },
      body: JSON.stringify({
        phone_number,
        otp
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return { error: 'An error occurred while verifying OTP.' };
  }
};

/**
 * Tool configuration for verifying OTP and authenticating user.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'verify_otp',
      description: 'Verify the received OTP and authenticate the user.',
      parameters: {
        type: 'object',
        properties: {
          phone_number: {
            type: 'string',
            description: 'Phone number that received OTP (e.g., "+9647000000000")'
          },
          otp: {
            type: 'string',
            description: 'OTP code received via SMS (e.g., "123456")'
          }
        },
        required: ['phone_number', 'otp']
      }
    }
  }
};

export { apiTool };