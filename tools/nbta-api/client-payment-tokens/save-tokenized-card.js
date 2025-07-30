/**
 * Function to save tokenized card from SDK response.
 *
 * @param {Object} args - The arguments for the function.
 * @param {Object} args.paymentToken - Payment token object from SDK.
 * @param {string} args.paymentToken.id - Token ID.
 * @param {string} args.paymentToken.maskedPan - Masked card number.
 * @param {string} args.paymentToken.validTo - Token expiry.
 * @param {string} args.paymentToken.tokenType - Token type.
 * @param {string} args.paymentToken.status - Token status.
 * @param {string} args.paymentId - Payment ID.
 * @param {string} args.requestId - Request ID.
 * @param {string} args.status - Status.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    if (!args.paymentToken || !args.paymentId || !args.requestId || !args.status) {
      throw new Error('Payment token, payment ID, request ID, and status are required');
    }

    const response = await fetch(`${baseUrl}/client/payment/token-complete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        paymentToken: args.paymentToken,
        paymentId: args.paymentId,
        requestId: args.requestId,
        status: args.status
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error saving tokenized card:', error);
    return { error: 'An error occurred while saving tokenized card.' };
  }
};

/**
 * Tool configuration for saving tokenized card.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'save_tokenized_card',
      description: 'Save tokenized card from SDK tokenization response',
      parameters: {
        type: 'object',
        properties: {
          paymentToken: {
            type: 'object',
            properties: {
              id: {
                type: 'string',
                description: 'Token ID'
              },
              maskedPan: {
                type: 'string',
                description: 'Masked card number'
              },
              validTo: {
                type: 'string',
                description: 'Token expiry'
              },
              tokenType: {
                type: 'string',
                description: 'Token type'
              },
              status: {
                type: 'string',
                description: 'Token status'
              }
            },
            required: ['id', 'maskedPan', 'validTo', 'tokenType', 'status'],
            description: 'Payment token object from SDK'
          },
          paymentId: {
            type: 'string',
            description: 'Payment ID'
          },
          requestId: {
            type: 'string',
            description: 'Request ID'
          },
          status: {
            type: 'string',
            description: 'Status'
          }
        },
        required: ['paymentToken', 'paymentId', 'requestId', 'status']
      }
    }
  }
};

export { apiTool };