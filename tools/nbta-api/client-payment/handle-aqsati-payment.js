/**
 * Function to handle Aqsati payment.
 *
 * @param {string} args.token - Aqsati payment token.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ token }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const queryParams = new URLSearchParams();
  queryParams.append('token', token);

  const url = `${baseUrl}/client/payment/aqsati?${queryParams.toString()}`;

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
    console.error('Error handling Aqsati payment:', error);
    return { error: 'An error occurred while handling the Aqsati payment.' };
  }
};

/**
 * Tool configuration for handling Aqsati payment.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'handle_aqsati_payment',
      description: 'Handle Aqsati payment using payment token.',
      parameters: {
        type: 'object',
        properties: {
          token: {
            type: 'string',
            description: 'Aqsati payment token'
          }
        },
        required: ['token']
      }
    }
  }
};

export { apiTool };
