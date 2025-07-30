/**
 * Function to transfer funds between two user wallets.
 *
 * @param {string} args.senderPhoneNumber - Sender's phone number.
 * @param {string} args.recipientPhoneNumber - Recipient's phone number.
 * @param {number} args.amount - Amount to transfer.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ senderPhoneNumber, recipientPhoneNumber, amount }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/wallet/transfer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        senderPhoneNumber,
        recipientPhoneNumber,
        amount
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error transferring funds:', error);
    return { error: 'An error occurred while transferring funds.' };
  }
};

/**
 * Tool configuration for transferring funds.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'transfer_funds',
      description: 'Transfer funds between two user wallets.',
      parameters: {
        type: 'object',
        properties: {
          senderPhoneNumber: {
            type: 'string',
            description: 'Sender\'s phone number',
            example: '+9647700000000'
          },
          recipientPhoneNumber: {
            type: 'string',
            description: 'Recipient\'s phone number',
            example: '+9647711111111'
          },
          amount: {
            type: 'number',
            description: 'Amount to transfer',
            example: 50
          }
        },
        required: ['senderPhoneNumber', 'recipientPhoneNumber', 'amount']
      }
    }
  }
};

export { apiTool };