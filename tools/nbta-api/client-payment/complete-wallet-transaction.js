/**
 * Function to complete wallet transaction.
 *
 * @param {string} args.token - Wallet transaction token.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ token }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const queryParams = new URLSearchParams();
  queryParams.append('token', token);

  const url = `${baseUrl}/client/payment/wallet?${queryParams.toString()}`;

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
    console.error('Error completing wallet transaction:', error);
    return { error: 'An error occurred while completing the wallet transaction.' };
  }
};

/**
 * Tool configuration for completing wallet transaction.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'complete_wallet_transaction',
      description: 'Complete wallet transaction using payment token.',
      parameters: {
        type: 'object',
        properties: {
          token: {
            type: 'string',
            description: 'Wallet transaction token'
          }
        },
        required: ['token']
      }
    }
  }
};

export { apiTool };
