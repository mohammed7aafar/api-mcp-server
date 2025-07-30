#!/usr/bin/env node

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🧪 NBTA MCP Server Tester');
console.log('========================\n');

// Start the MCP server
const mcpProcess = spawn('node', ['mcpServer.js'], {
  cwd: __dirname,
  stdio: ['pipe', 'pipe', 'pipe']
});

// Test tools list
console.log('📋 Testing tools list...');
const testMessage = {
  jsonrpc: "2.0",
  id: 1,
  method: "tools/list"
};

mcpProcess.stdin.write(JSON.stringify(testMessage) + '\n');

mcpProcess.stdout.on('data', (data) => {
  const response = data.toString();
  try {
    const parsed = JSON.parse(response);
    if (parsed.result && parsed.result.tools) {
      console.log(`✅ Found ${parsed.result.tools.length} tools`);
      console.log('\n🛠️  Available tools:');
      parsed.result.tools.slice(0, 10).forEach((tool, index) => {
        console.log(`${index + 1}. ${tool.name} - ${tool.description}`);
      });
      if (parsed.result.tools.length > 10) {
        console.log(`... and ${parsed.result.tools.length - 10} more tools`);
      }
    }
  } catch (e) {
    console.log('📄 Raw response:', response);
  }
});

mcpProcess.stderr.on('data', (data) => {
  console.error('❌ Error:', data.toString());
});

// Test a simple tool call (get categories - no auth needed)
setTimeout(() => {
  console.log('\n🧪 Testing get_all_categories tool...');
  const toolTest = {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: {
      name: "get_all_categories",
      arguments: {}
    }
  };
  
  mcpProcess.stdin.write(JSON.stringify(toolTest) + '\n');
}, 2000);

// Clean up after 10 seconds
setTimeout(() => {
  console.log('\n🔚 Test completed. Stopping server...');
  mcpProcess.kill();
  process.exit(0);
}, 10000);
