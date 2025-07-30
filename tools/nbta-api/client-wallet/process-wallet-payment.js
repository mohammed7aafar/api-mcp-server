/**
 * Function to process a payment from the user's wallet.
 *
 * @param {string} args.phoneNumber - Phone number of the payer.
 * @param {number} args.amount - Payment amount.
 * @param {string} args.merchantReference - Merchant reference for the payment.
 * @param {string} [args.description] - Payment description.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ phoneNumber, amount, merchantReference, description }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const requestBody = {
    phoneNumber,
    amount,
    merchantReference
  };

  if (description !== undefined) requestBody.description = description;

  try {
    const response = await fetch(`${baseUrl}/client/wallet/payment`, {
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
    console.error('Error processing wallet payment:', error);
    return { error: 'An error occurred while processing the wallet payment.' };
  }
};

/**
 * Tool configuration for processing wallet payment.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'process_wallet_payment',
      description: 'Process a payment from the user\'s wallet.',
      parameters: {
        type: 'object',
        properties: {
          phoneNumber: {
            type: 'string',
            description: 'Phone number of the payer',
            example: '+9647700000000'
          },
          amount: {
            type: 'number',
            description: 'Payment amount',
            example: 75
          },
          merchantReference: {
            type: 'string',
            description: 'Merchant reference for the payment',
            example: 'Order-1234'
          },
          description: {
            type: 'string',
            description: 'Payment description',
            example: 'Payment for order 1234'
          }
        },
        required: ['phoneNumber', 'amount', 'merchantReference']
      }
    }
  }
};

export { apiTool };
