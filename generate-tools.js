#!/usr/bin/env node

/**
 * Script to generate all Nbta API tools from OpenAPI specification
 * This will create all the missing API tool files based on your OpenAPI spec
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Template for generating tool files
function generateToolCode(endpoint) {
  const {
    path: apiPath,
    method,
    operationId,
    summary,
    description,
    parameters = [],
    requestBody,
    functionName,
    requiresAuth = true
  } = endpoint;

  // Process parameters
  const queryParams = parameters.filter(p => p.in === 'query');
  const pathParams = parameters.filter(p => p.in === 'path');
  
  // Get required parameters
  let requiredParams = parameters.filter(p => p.required).map(p => p.name);
  
  // Generate parameter schema
  const parameterProperties = {};
  parameters.forEach(param => {
    const property = {
      type: param.schema?.type || 'string',
      description: param.description || `${param.name} parameter`
    };
    
    if (param.schema?.enum) property.enum = param.schema.enum;
    if (param.schema?.example !== undefined) property.example = param.schema.example;
    if (param.schema?.minimum !== undefined) property.minimum = param.schema.minimum;
    
    parameterProperties[param.name] = property;
  });

  // Add request body properties
  if (requestBody?.content?.['application/json']?.schema?.properties) {
    const bodyProps = requestBody.content['application/json'].schema.properties;
    const bodyRequired = requestBody.content['application/json'].schema.required || [];
    
    Object.entries(bodyProps).forEach(([key, value]) => {
      parameterProperties[key] = {
        type: value.type || 'string',
        description: value.description || `${key} parameter`
      };
      if (value.example !== undefined) parameterProperties[key].example = value.example;
    });
    
    requiredParams.push(...bodyRequired);
  }

  // Generate URL building logic
  let urlLogic = '';
  if (pathParams.length > 0) {
    urlLogic = `
  // Build URL with path parameters
  let url = \`\${baseUrl}${apiPath}\`;
  ${pathParams.map(p => `url = url.replace('{${p.name}}', args.${p.name});`).join('\n  ')}`;
  } else {
    urlLogic = `\n  const url = \`\${baseUrl}${apiPath}\`;`;
  }

  // Generate query parameters logic
  if (queryParams.length > 0) {
    urlLogic += `
  
  // Add query parameters
  const queryParams = new URLSearchParams();
  ${queryParams.map(p => `if (args.${p.name} !== undefined) queryParams.append('${p.name}', args.${p.name}.toString());`).join('\n  ')}
  
  const queryString = queryParams.toString();
  if (queryString) url += \`?\${queryString}\`;`;
  }

  // Generate request body logic
  let bodyLogic = '';
  if (requestBody && method.toUpperCase() !== 'GET') {
    const bodyProps = requestBody.content?.['application/json']?.schema?.properties;
    if (bodyProps) {
      const bodyFields = Object.keys(bodyProps);
      bodyLogic = `,
      body: JSON.stringify({
        ${bodyFields.map(field => `${field}: args.${field}`).join(',\n        ')}
      })`;
    }
  }

  return `/**
 * Function to ${summary || description || 'perform API operation'}.
 *${Object.entries(parameterProperties).map(([name, prop]) => `
 * @param {${prop.type}} ${requiredParams.includes(name) ? '' : '['}args.${name}${requiredParams.includes(name) ? '' : ']'} - ${prop.description}`).join('')}
 * @returns {Promise<Object>} - The response from the Nbta API.
 */
const executeFunction = async (args = {}) => {
  const baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.com';
  const accessToken = process.env.NBTA_ACCESS_TOKEN;${urlLogic}

  try {
    const response = await fetch(url, {
      method: '${method.toUpperCase()}',
      headers: {
        'Content-Type': 'application/json'${requiresAuth ? `,
        'Authorization': \`Bearer \${accessToken}\`` : ''}
      }${bodyLogic}
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error in ${functionName}:', error);
    return { error: 'An error occurred while processing the request.' };
  }
};

/**
 * Tool configuration for ${summary || functionName}.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: '${functionName}',
      description: '${(description || summary || 'Perform API operation').replace(/'/g, "\\'")}',
      parameters: {
        type: 'object',
        properties: {${Object.entries(parameterProperties).map(([key, value]) => `
          ${key}: {
            type: '${value.type}',
            description: '${value.description.replace(/'/g, "\\'")}'${value.enum ? `,
            enum: ${JSON.stringify(value.enum)}` : ''}${value.example !== undefined ? `,
            example: ${JSON.stringify(value.example)}` : ''}${value.minimum !== undefined ? `,
            minimum: ${value.minimum}` : ''}
          }`).join(',')}
        },
        required: [${requiredParams.map(p => `'${p}'`).join(', ')}]
      }
    }
  }
};

export { apiTool };`;
}

// Convert operationId to function name
function operationIdToFunctionName(operationId) {
  return operationId
    .replace(/Controller_/, '')
    .replace(/([A-Z])/g, '_$1')
    .toLowerCase()
    .replace(/^_/, '');
}

// Convert tag to directory name
function tagToDirectory(tag) {
  return tag.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

// Generate file name from path and method
function generateFileName(path, method) {
  const cleanPath = path
    .replace(/^\//, '')
    .replace(/\/{([^}]+)}/g, '_$1')
    .replace(/\//g, '-');
  
  return method === 'get' ? `${cleanPath}.js` : `${cleanPath}-${method}.js`;
}

// Main generation function
async function generateAllTools() {
  console.log('🚀 Starting Nbta API Tools Generation...\n');

  // Define all the API endpoints based on your OpenAPI spec
  const endpoints = [
    // Authentication endpoints
    {
      path: '/client/auth/logout',
      method: 'delete',
      operationId: 'ClientAuthController_logout',
      functionName: 'logout',
      summary: 'Logout from the current device session',
      tag: 'Client Auth',
      requiresAuth: true
    },
    {
      path: '/client/auth/logout-all',
      method: 'delete', 
      operationId: 'ClientAuthController_logoutAll',
      functionName: 'logout_all',
      summary: 'Logout from all active sessions on all devices',
      tag: 'Client Auth',
      requiresAuth: true
    },

    // Product endpoints
    {
      path: '/client/products/{id}',
      method: 'get',
      operationId: 'ClientProductController_getProductById',
      functionName: 'get_product_by_id',
      summary: 'Get product by ID with optional language translation',
      tag: 'Client Products',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'string' },
          description: 'Product ID'
        },
        {
          name: 'language',
          in: 'query',
          required: false,
          schema: { type: 'string' },
          description: 'Language code for product translation (e.g., en, ar)'
        }
      ]
    },

    // Cart endpoints
    {
      path: '/client/cart',
      method: 'delete',
      operationId: 'ClientCartController_clearCart',
      functionName: 'clear_cart',
      summary: 'Remove all items from the user\'s cart',
      tag: 'Client Cart'
    },
    {
      path: '/client/cart/items/{itemId}',
      method: 'put',
      operationId: 'ClientCartController_updateCartItem',
      functionName: 'update_cart_item',
      summary: 'Update the quantity of an item in the cart',
      tag: 'Client Cart',
      parameters: [
        {
          name: 'itemId',
          in: 'path',
          required: true,
          schema: { type: 'string' },
          description: 'The ID of the cart item to update'
        }
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: {
              properties: {
                quantity: {
                  type: 'number',
                  description: 'The new quantity of the product in the cart',
                  example: 2,
                  minimum: 1
                }
              },
              required: ['quantity']
            }
          }
        }
      }
    },
    {
      path: '/client/cart/items/{itemId}',
      method: 'delete',
      operationId: 'ClientCartController_removeCartItem',
      functionName: 'remove_cart_item',
      summary: 'Remove an item from the user\'s cart',
      tag: 'Client Cart',
      parameters: [
        {
          name: 'itemId',
          in: 'path',
          required: true,
          schema: { type: 'string' },
          description: 'The ID of the cart item to remove'
        }
      ]
    }
  ];

  const toolsDir = path.join(__dirname, 'tools', 'nbta-api');
  
  let generatedCount = 0;
  
  for (const endpoint of endpoints) {
    try {
      // Create directory
      const directory = tagToDirectory(endpoint.tag);
      const dirPath = path.join(toolsDir, directory);
      await fs.mkdir(dirPath, { recursive: true });
      
      // Generate file name
      const fileName = generateFileName(endpoint.path, endpoint.method);
      const filePath = path.join(dirPath, fileName);
      
      // Check if file already exists
      try {
        await fs.access(filePath);
        console.log(`⏭️  Skipping ${fileName} (already exists)`);
        continue;
      } catch {
        // File doesn't exist, continue with generation
      }
      
      // Generate tool code
      const toolCode = generateToolCode(endpoint);
      
      // Write file
      await fs.writeFile(filePath, toolCode);
      
      console.log(`✅ Generated: ${directory}/${fileName}`);
      generatedCount++;
      
    } catch (error) {
      console.error(`❌ Error generating ${endpoint.functionName}:`, error);
    }
  }
  
  console.log(`\n🎉 Generation complete! Created ${generatedCount} new tools.`);
  console.log('\n📋 Next steps:');
  console.log('1. Update your .env file with API credentials');
  console.log('2. Test the tools with: npm run list-tools');
  console.log('3. Start the MCP server: npm start');
  console.log('4. Connect to Claude Desktop or Postman');
}

// Run the generator
if (import.meta.url === `file://${process.argv[1]}`) {
  generateAllTools().catch(console.error);
}

export { generateAllTools, generateToolCode };