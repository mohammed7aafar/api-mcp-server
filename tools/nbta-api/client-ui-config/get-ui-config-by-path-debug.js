/**
 * Debug version - Function to retrieve UI page configuration for a specific path.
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
    console.log('Making request to:', url);
    console.log('Access token present:', !!accessToken);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken && { 'Authorization': `Bearer ${accessToken}` })
      }
    });

    console.log('Response status:', response.status);
    console.log('Response ok:', response.ok);

    if (!response.ok) {
      const errorData = await response.json();
      console.log('Error response data:', errorData);
      return { 
        error: 'API Error', 
        status: response.status, 
        statusText: response.statusText,
        details: errorData 
      };
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Detailed error retrieving UI config:', error);
    return { 
      error: 'Exception occurred', 
      message: error.message,
      stack: error.stack 
    };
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
      name: 'get_ui_config_by_path_debug',
      description: 'Debug version - Retrieve UI page configuration for a specific path.',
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
