/**
 * Function to retrieve the default UI layout configuration for the application.
 *
 * @param {Object} args - Arguments for retrieving default layout.
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
  const accessToken = process.env.NBTA_ACCESS_TOKEN; // Bearer token from environment

  const url = `${baseUrl}/client/ui-config/default-layout`;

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
    console.error('Error retrieving default layout:', error);
    return { error: 'An error occurred while retrieving default layout.' };
  }
};

/**
 * Tool configuration for retrieving the default UI layout configuration.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_default_ui_layout',
      description: 'Retrieve the default UI layout configuration for the application.',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };
