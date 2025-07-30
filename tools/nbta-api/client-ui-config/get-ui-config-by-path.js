/**
 * Function to retrieve UI page configuration for a specific path.
 *
 * @param {Object} args - Arguments for retrieving UI config.
 * @param {string} args.path - Page path (e.g., "home").
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async ({ path }) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN; // Bearer token from environment

  const url = `${baseUrl}/client/ui-config/${path}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken && { 'Authorization': `Bearer ${accessToken}` })
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error retrieving UI config:', error);
    return { error: 'An error occurred while retrieving UI config.' };
  }
};

/**
 * Tool configuration for retrieving UI page configuration by path.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_ui_config_by_path',
      description: 'Retrieve UI page configuration for a specific path.',
      parameters: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            description: 'Page path (e.g., "home")',
            example: 'home'
          }
        },
        required: ['path']
      }
    }
  }
};

export { apiTool };
