/**
 * Function to get all notifications for the current user with optional filtering.
 *
 * @param {boolean} [args.isRead] - Filter by read/unread status.
 * @param {number} [args.page=1] - Page number for pagination.
 * @param {number} [args.limit=10] - Number of items per page.
 * @param {number} [args.languageId] - Filter notifications by language ID.
 * @param {string} [args.type] - Filter notifications by type.
 * @param {string} [args.startDate] - Filter notifications created after this date.
 * @param {string} [args.endDate] - Filter notifications created before this date.
 * @param {string} [args.sortBy='createdAt'] - Field to sort by.
 * @param {string} [args.sortOrder='DESC'] - Sort order (ASC or DESC).
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ 
  isRead, 
  page = 1, 
  limit = 10, 
  languageId, 
  type, 
  startDate, 
  endDate, 
  sortBy = 'createdAt', 
  sortOrder = 'DESC' 
}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;

  const queryParams = new URLSearchParams();
  if (isRead !== undefined) queryParams.append('isRead', isRead.toString());
  queryParams.append('page', page.toString());
  queryParams.append('limit', limit.toString());
  if (languageId !== undefined) queryParams.append('languageId', languageId.toString());
  if (type !== undefined) queryParams.append('type', type);
  if (startDate !== undefined) queryParams.append('startDate', startDate);
  if (endDate !== undefined) queryParams.append('endDate', endDate);
  queryParams.append('sortBy', sortBy);
  queryParams.append('sortOrder', sortOrder);

  const url = `${baseUrl}/client/notifications?${queryParams.toString()}`;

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
    console.error('Error getting notifications:', error);
    return { error: 'An error occurred while getting notifications.' };
  }
};

/**
 * Tool configuration for getting notifications.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_notifications',
      description: 'Get all notifications for the current user with optional filtering.',
      parameters: {
        type: 'object',
        properties: {
          isRead: {
            type: 'boolean',
            description: 'Filter by read/unread status',
            example: true
          },
          page: {
            type: 'number',
            description: 'Page number for pagination',
            default: 1,
            example: 1
          },
          limit: {
            type: 'number',
            description: 'Number of items per page',
            default: 10,
            example: 10
          },
          languageId: {
            type: 'number',
            description: 'Filter notifications by language ID',
            example: 1
          },
          type: {
            type: 'string',
            description: 'Filter notifications by type',
            enum: ['product', 'discount', 'announcement', 'tag']
          },
          startDate: {
            type: 'string',
            description: 'Filter notifications created after this date (ISO format)',
            example: '2023-01-01T00:00:00Z'
          },
          endDate: {
            type: 'string',
            description: 'Filter notifications created before this date (ISO format)',
            example: '2023-12-31T23:59:59Z'
          },
          sortBy: {
            type: 'string',
            description: 'Field to sort by',
            default: 'createdAt',
            example: 'createdAt'
          },
          sortOrder: {
            type: 'string',
            description: 'Sort order (ascending or descending)',
            default: 'DESC',
            enum: ['ASC', 'DESC'],
            example: 'DESC'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };
