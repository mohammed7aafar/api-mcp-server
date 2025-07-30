/**
 * Function to get a specific notification by ID.
 *
 * @param {string} args.id - Notification ID.
 * @param {number} [args.languageId] - Language ID to filter translations.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ id, languageId }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  let url = `${baseUrl}/client/notifications/${id}`;
  if (languageId !== undefined) {
    url += `?languageId=${languageId}`;
  }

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
    console.error('Error getting notification by ID:', error);
    return { error: 'An error occurred while getting the notification.' };
  }
};

/**
 * Tool configuration for getting notification by ID.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_notification_by_id',
      description: 'Get a specific notification by ID.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Notification ID'
          },
          languageId: {
            type: 'number',
            description: 'Language ID to filter translations'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };
