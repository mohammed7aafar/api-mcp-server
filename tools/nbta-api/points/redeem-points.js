/**
 * Function to redeem points to apply as discount or payment.
 *
 * @param {number} args.points - Number of points to redeem.
 * @param {string} args.orderId - Order ID to apply points to.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ points, orderId }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/points/redeem`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        points,
        orderId
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error redeeming points:', error);
    return { error: 'An error occurred while redeeming points.' };
  }
};

/**
 * Tool configuration for redeeming points.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'redeem_points',
      description: 'Redeem points to apply as a discount or partial payment on an order.',
      parameters: {
        type: 'object',
        properties: {
          points: {
            type: 'number',
            description: 'Number of points to redeem',
            example: 500
          },
          orderId: {
            type: 'string',
            description: 'Order ID to apply points to',
            example: 'order-12345'
          }
        },
        required: ['points', 'orderId']
      }
    }
  }
};

export { apiTool };