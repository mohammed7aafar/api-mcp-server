/**
 * Function to complete Zaincash transaction.
 *
 * @param {string} args.token - Zaincash transaction token.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ token }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const queryParams = new URLSearchParams();
  queryParams.append('token', token);

  const url = `${baseUrl}/client/payment/zaincash?${queryParams.toString()}`;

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
    console.error('Error completing Zaincash transaction:', error);
    return { error: 'An error occurred while completing the Zaincash transaction.' };
  }
};

/**
 * Tool configuration for completing Zaincash transaction.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'complete_zaincash_transaction',
      description: 'Complete Zaincash transaction using payment token.',
      parameters: {
        type: 'object',
        properties: {
          token: {
            type: 'string',
            description: 'Zaincash transaction token'
          }
        },
        required: ['token']
      }
    }
  }
};

export { apiTool };
