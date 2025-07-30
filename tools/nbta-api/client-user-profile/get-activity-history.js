/**
 * Function to get user activity history including points transactions and redemptions.
 *
 * @param {Object} args - The arguments for the function.
 * @param {string} [args.type] - Filter by activity type (PURCHASE, CHECKIN, REFERRAL, REVIEW).
 * @param {string} [args.start_date] - Filter by start date (ISO format).
 * @param {string} [args.end_date] - Filter by end date (ISO format).
 * @param {number} [args.limit] - Number of items per page (default: 10).
 * @param {number} [args.page] - Page number for pagination (default: 1).
 * @returns {Promise<Object>} - The response from the Nbta API containing activity history.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  try {
    const queryParams = new URLSearchParams();
    
    if (args.type) queryParams.append('type', args.type);
    if (args.start_date) queryParams.append('start_date', args.start_date);
    if (args.end_date) queryParams.append('end_date', args.end_date);
    if (args.limit) queryParams.append('limit', args.limit);
    if (args.page) queryParams.append('page', args.page);

    const url = `${baseUrl}/client/user/activity-history${queryParams.toString() ? '?' + queryParams.toString() : ''}`;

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
    console.error('Error getting activity history:', error);
    return { error: 'An error occurred while retrieving activity history.' };
  }
};

/**
 * Tool configuration for getting user activity history.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_user_activity_history',
      description: 'Get user activity history including points transactions and redemptions',
      parameters: {
        type: 'object',
        properties: {
          type: {
            type: 'string',
            enum: ['PURCHASE', 'CHECKIN', 'REFERRAL', 'REVIEW'],
            description: 'Filter by activity type'
          },
          start_date: {
            type: 'string',
            description: 'Filter by start date (ISO format)'
          },
          end_date: {
            type: 'string',
            description: 'Filter by end date (ISO format)'
          },
          limit: {
            type: 'number',
            description: 'Number of items per page (default: 10)'
          },
          page: {
            type: 'number',
            description: 'Page number for pagination (default: 1)'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };