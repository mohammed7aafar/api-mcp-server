#!/usr/bin/env node

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';
import readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🔐 NBTA Authentication Flow Tester');
console.log('=================================\n');

// Start the MCP server
const mcpProcess = spawn('node', ['mcpServer.js'], {
  cwd: __dirname,
  stdio: ['pipe', 'pipe', 'pipe']
});

let messageId = 1;

function sendMCPMessage(method, params = {}) {
  const message = {
    jsonrpc: "2.0",
    id: messageId++,
    method: method,
    params: params
  };
  
  console.log(`📤 Sending: ${method}`);
  mcpProcess.stdin.write(JSON.stringify(message) + '\n');
}

mcpProcess.stdout.on('data', (data) => {
  const response = data.toString();
  try {
    const parsed = JSON.parse(response);
    if (parsed.result) {
      console.log('✅ Success:', JSON.stringify(parsed.result, null, 2));
    } else if (parsed.error) {
      console.log('❌ Error:', parsed.error);
    }
  } catch (e) {
    console.log('📄 Raw response:', response);
  }
});

mcpProcess.stderr.on('data', (data) => {
  console.error('❌ Server Error:', data.toString());
});

// Interactive testing flow
async function runAuthTest() {
  console.log('Let\'s test the authentication flow!\n');
  
  // Step 1: Get phone number
  const phoneNumber = await new Promise((resolve) => {
    rl.question('📱 Enter phone number (e.g., +9647702090876): ', resolve);
  });
  
  // Step 2: Initiate auth
  console.log('\n🚀 Step 1: Initiating authentication...');
  sendMCPMessage('tools/call', {
    name: 'initiate_auth',
    arguments: { phone_number: phoneNumber }
  });
  
  // Wait for response
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Step 3: Get OTP
  const otp = await new Promise((resolve) => {
    rl.question('\n🔑 Enter the OTP you received (or use 000111 for test): ', resolve);
  });
  
  // Step 4: Verify OTP
  console.log('\n✅ Step 2: Verifying OTP...');
  sendMCPMessage('tools/call', {
    name: 'verify_otp',
    arguments: { 
      phone_number: phoneNumber,
      otp: otp 
    }
  });
  
  // Wait for response
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Step 5: Test authenticated endpoint
  console.log('\n👤 Step 3: Testing authenticated endpoint...');
  sendMCPMessage('tools/call', {
    name: 'get_enhanced_user_profile',
    arguments: {}
  });
  
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  console.log('\n🎉 Authentication test completed!');
  console.log('\n💡 If you got a valid token, update your .env file:');
  console.log('   NBTA_ACCESS_TOKEN=your_token_here');
  
  mcpProcess.kill();
  rl.close();
  process.exit(0);
}

// Wait for server to start
setTimeout(runAuthTest, 2000);
