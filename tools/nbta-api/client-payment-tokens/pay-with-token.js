/**
 * Function to pay with saved token.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} args.tokenId - Token ID to use for payment.
 * @param {number} args.amount - Payment amount.
 * @param {string} [args.transactionId] - Optional transaction ID.
 * @returns {Promise<Object>} - The response from the Nbta API containing payment result.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    if (!args.tokenId || !args.amount) {
      throw new Error('Token ID and amount are required');
    }

    const requestBody = {
      tokenId: args.tokenId,
      amount: args.amount
    };

    if (args.transactionId) {
      requestBody.transactionId = args.transactionId;
    }

    const response = await fetch(`${baseUrl}/client/payment/token-payment`, {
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
    console.error('Error processing token payment:', error);
    return { error: 'An error occurred while processing token payment.' };
  }
};

/**
 * Tool configuration for token payment.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'pay_with_token',
      description: 'Pay with saved payment token',
      parameters: {
        type: 'object',
        properties: {
          tokenId: {
            type: 'string',
            description: 'Token ID to use for payment'
          },
          amount: {
            type: 'number',
            description: 'Payment amount'
          },
          transactionId: {
            type: 'string',
            description: 'Optional transaction ID. If not provided, a new one will be generated'
          }
        },
        required: ['tokenId', 'amount']
      }
    }
  }
};

export { apiTool };