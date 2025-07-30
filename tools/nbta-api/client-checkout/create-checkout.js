/**
 * Function to create a new checkout from the shopping cart.
 *
 * @param {string} args.deliveryAddressId - ID of the delivery address.
 * @param {string} args.paymentMethodId - ID of the payment method.
 * @param {number} args.shippingMethodId - ID of the shipping method.
 * @param {string} [args.voucherCode] - Optional voucher code for discount.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ deliveryAddressId, paymentMethodId, shippingMethodId, voucherCode }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const requestBody = {
    deliveryAddressId,
    paymentMethodId,
    shippingMethodId
  };

  if (voucherCode) requestBody.voucherCode = voucherCode;

  try {
    const response = await fetch(`${baseUrl}/client/checkout`, {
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
    console.error('Error creating checkout:', error);
    return { error: 'An error occurred while creating checkout.' };
  }
};

/**
 * Tool configuration for creating checkout.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'create_checkout',
      description: 'Create checkout from shopping cart.',
      parameters: {
        type: 'object',
        properties: {
          deliveryAddressId: {
            type: 'string',
            description: 'ID of the delivery address'
          },
          paymentMethodId: {
            type: 'string',
            description: 'ID of the payment method'
          },
          shippingMethodId: {
            type: 'number',
            description: 'ID of the shipping method'
          },
          voucherCode: {
            type: 'string',
            description: 'Optional voucher code for discount'
          }
        },
        required: ['deliveryAddressId', 'paymentMethodId', 'shippingMethodId']
      }
    }
  }
};

export { apiTool };