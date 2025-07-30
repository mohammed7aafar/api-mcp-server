/**
 * Function to verify token payment from SDK response.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} args.transactionId - Transaction ID.
 * @param {string} args.status - Payment status.
 * @param {Object} [args.paymentToken] - Payment token object.
 * @param {string} [args.paymentId] - Payment ID.
 * @param {string} [args.requestId] - Request ID.
 * @returns {Promise<Object>} - The response from the Nbta API containing verification result.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    if (!args.transactionId || !args.status) {
      throw new Error('Transaction ID and status are required');
    }

    const requestBody = {
      transactionId: args.transactionId,
      status: args.status
    };

    if (args.paymentToken) requestBody.paymentToken = args.paymentToken;
    if (args.paymentId) requestBody.paymentId = args.paymentId;
    if (args.requestId) requestBody.requestId = args.requestId;

    const response = await fetch(`${baseUrl}/client/payment/token-payment/verify`, {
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
    console.error('Error verifying token payment:', error);
    return { error: 'An error occurred while verifying token payment.' };
  }
};

/**
 * Tool configuration for verifying token payment.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'verify_token_payment',
      description: 'Verify token payment from SDK response',
      parameters: {
        type: 'object',
        properties: {
          transactionId: {
            type: 'string',
            description: 'Transaction ID'
          },
          status: {
            type: 'string',
            description: 'Payment status'
          },
          paymentToken: {
            type: 'object',
            description: 'Payment token object'
          },
          paymentId: {
            type: 'string',
            description: 'Payment ID'
          },
          requestId: {
            type: 'string',
            description: 'Request ID'
          }
        },
        required: ['transactionId', 'status']
      }
    }
  }
};

export { apiTool };