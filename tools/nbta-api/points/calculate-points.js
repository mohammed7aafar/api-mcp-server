/**
 * Function to calculate points that would be earned for a given amount.
 *
 * @param {Object} args - The arguments for the function.
 * @param {number} args.amount - Amount in IQD.
 * @returns {Promise<Object>} - The response from the Nbta API containing calculated points.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    if (!args.amount) {
      throw new Error('Amount is required');
    }

    const response = await fetch(`${baseUrl}/client/points/calculate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        amount: args.amount
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error calculating points:', error);
    return { error: 'An error occurred while calculating points.' };
  }
};

/**
 * Tool configuration for calculating points.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'calculate_points',
      description: 'Calculate points that would be earned for a given amount',
      parameters: {
        type: 'object',
        properties: {
          amount: {
            type: 'number',
            minimum: 0,
            description: 'Amount in IQD'
          }
        },
        required: ['amount']
      }
    }
  }
};

export { apiTool };