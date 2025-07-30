/**
 * Function to update user preferences and settings.
 *
 * @param {Object} args - The arguments for the function.
 * @param {Object} [args.notifications] - Notification preferences.
 * @param {boolean} [args.notifications.rewards] - Rewards notifications preference.
 * @param {boolean} [args.notifications.tier_changes] - Tier changes notifications preference.
 * @param {boolean} [args.notifications.point_expiry] - Point expiry notifications preference.
 * @param {Object} [args.reward_preferences] - Reward preferences.
 * @param {string[]} [args.reward_preferences.favorite_categories] - Favorite categories.
 * @returns {Promise<Object>} - The response from the Nbta API containing updated profile.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const requestBody = {};
    
    if (args.notifications) {
      requestBody.notifications = args.notifications;
    }
    
    if (args.reward_preferences) {
      requestBody.reward_preferences = args.reward_preferences;
    }

    const response = await fetch(`${baseUrl}/client/user/settings`, {
      method: 'PUT',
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
    console.error('Error updating user settings:', error);
    return { error: 'An error occurred while updating user settings.' };
  }
};

/**
 * Tool configuration for updating user settings.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'update_user_settings',
      description: 'Update user preferences and settings',
      parameters: {
        type: 'object',
        properties: {
          notifications: {
            type: 'object',
            properties: {
              rewards: {
                type: 'boolean',
                description: 'Rewards notifications preference'
              },
              tier_changes: {
                type: 'boolean',
                description: 'Tier changes notifications preference'
              },
              point_expiry: {
                type: 'boolean',
                description: 'Point expiry notifications preference'
              }
            },
            description: 'Notification preferences'
          },
          reward_preferences: {
            type: 'object',
            properties: {
              favorite_categories: {
                type: 'array',
                items: {
                  type: 'string'
                },
                description: 'Favorite categories'
              }
            },
            description: 'Reward preferences'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };