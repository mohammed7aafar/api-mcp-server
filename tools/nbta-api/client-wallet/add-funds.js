/**
 * Function to add funds to the current user's wallet.
 *
 * @param {number} args.amount - Amount to add to wallet.
 * @param {string} [args.paymentMethodId] - Payment method ID for funding.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ amount, paymentMethodId }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const requestBody = { amount };
  if (paymentMethodId) requestBody.paymentMethodId = paymentMethodId;

  try {
    const response = await fetch(`${baseUrl}/client/wallet/add-funds`, {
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
    console.error('Error adding funds:', error);
    return { error: 'An error occurred while adding funds to wallet.' };
  }
};

/**
 * Tool configuration for adding funds to wallet.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'add_funds',
      description: 'Add funds to the current user\'s wallet.',
      parameters: {
        type: 'object',
        properties: {
          amount: {
            type: 'number',
            description: 'Amount to add to wallet',
            example: 100
          },
          paymentMethodId: {
            type: 'string',
            description: 'Payment method ID for funding',
            example: 'paym-123456'
          }
        },
        required: ['amount']
      }
    }
  }
};

export { apiTool };