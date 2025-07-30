/**
 * Function to mark a notification as read.
 *
 * @param {string} args.id - Notification ID to mark as read.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ id }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const response = await fetch(`${baseUrl}/client/notifications/${id}/read`, {
      method: 'PUT',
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
    console.error('Error marking notification as read:', error);
    return { error: 'An error occurred while marking the notification as read.' };
  }
};

/**
 * Tool configuration for marking notification as read.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'mark_notification_as_read',
      description: 'Mark a notification as read.',
      parameters: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'Notification ID to mark as read'
          }
        },
        required: ['id']
      }
    }
  }
};

export { apiTool };
