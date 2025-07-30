/**
 * Function to get notification statistics for the current user.
 *
 * @param {number} [args.languageId] - Language ID to filter translation statistics.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ languageId }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  let url = `${baseUrl}/client/notifications/stats`;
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
    console.error('Error getting notification statistics:', error);
    return { error: 'An error occurred while getting notification statistics.' };
  }
};

/**
 * Tool configuration for getting notification statistics.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_notification_stats',
      description: 'Get notification statistics for the current user.',
      parameters: {
        type: 'object',
        properties: {
          languageId: {
            type: 'number',
            description: 'Language ID to filter translation statistics'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };
