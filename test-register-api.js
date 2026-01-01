#!/usr/bin/env node

/**
 * Test script for /api/auth/register endpoint
 * Creates an employee via the registration API
 */

const https = require('https');
const http = require('http');

// Configuration
const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://98.70.245.87';
const FRONTEND_URL = 'http://localhost:3002';
const API_ENDPOINT = '/api/auth/register';

// Test employee data
const employeeData = {
  email: `test.employee.${Date.now()}@example.com`,
  name: 'Test Employee',
  firstName: 'Test',
  lastName: 'Employee',
  phone: '9876543210',
  password: 'Test@123456',
  role: 'employee',
  department: 'IT',
  designation: 'Software Developer'
};

console.log('🧪 Testing /api/auth/register API');
console.log('=====================================\n');
console.log('Employee Data:');
console.log(JSON.stringify(employeeData, null, 2));
console.log('\n');

// Function to make HTTP request
function makeRequest(url, options, data) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const isHttps = urlObj.protocol === 'https:';
    const client = isHttps ? https : http;
    
    const requestOptions = {
      hostname: urlObj.hostname,
      port: urlObj.port || (isHttps ? 443 : 80),
      path: urlObj.pathname + urlObj.search,
      method: options.method || 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      rejectUnauthorized: false // For self-signed certificates
    };

    const req = client.request(requestOptions, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: parsed
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: body
          });
        }
      });
    });

    req.on('error', reject);
    
    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

// Test 1: Frontend API route (proxy)
async function testFrontendAPI() {
  console.log('📡 Test 1: Frontend API Route (http://localhost:3002/api/auth/register)');
  console.log('-------------------------------------------------------------------');
  
  try {
    const response = await makeRequest(
      `${FRONTEND_URL}${API_ENDPOINT}`,
      { method: 'POST' },
      employeeData
    );
    
    console.log(`Status: ${response.status}`);
    console.log('Response:');
    console.log(JSON.stringify(response.data, null, 2));
    
    if (response.status === 201 || response.status === 200) {
      console.log('\n✅ SUCCESS: Employee created successfully!');
      return true;
    } else {
      console.log('\n❌ FAILED: Employee creation failed');
      return false;
    }
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    return false;
  }
}

// Get authentication token
async function getAuthToken() {
  console.log('\n🔐 Getting authentication token...');
  console.log('-------------------------------------------------------------------');
  
  try {
    const loginData = {
      email: 'admin@example.com',
      password: 'admin123'
    };
    
    const response = await makeRequest(
      `${BACKEND_URL}/api/auth/mock-login-fast`,
      { method: 'POST' },
      loginData
    );
    
    if (response.status === 200 || response.status === 201) {
      const token = response.data?.data?.accessToken || 
                   response.data?.accessToken || 
                   response.data?.token ||
                   response.data?.data?.token;
      
      if (token) {
        console.log('✅ Token obtained successfully');
        console.log(`Token: ${token.substring(0, 50)}...`);
        return token;
      } else {
        console.log('❌ Token not found in response');
        console.log('Response:', JSON.stringify(response.data, null, 2));
        return null;
      }
    } else {
      console.log(`❌ Login failed with status ${response.status}`);
      console.log('Response:', JSON.stringify(response.data, null, 2));
      return null;
    }
  } catch (error) {
    console.error('❌ ERROR getting token:', error.message);
    return null;
  }
}

// Test 2: Direct backend API with token
async function testBackendAPI(token) {
  console.log('\n\n📡 Test 2: Direct Backend API (with authentication)');
  console.log('-------------------------------------------------------------------');
  
  if (!token) {
    console.log('❌ No token available, skipping backend test');
    return false;
  }
  
  try {
    const response = await makeRequest(
      `${BACKEND_URL}/api/auth/register`,
      { 
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      },
      employeeData
    );
    
    console.log(`Status: ${response.status}`);
    console.log('Response:');
    console.log(JSON.stringify(response.data, null, 2));
    
    if (response.status === 201 || response.status === 200) {
      console.log('\n✅ SUCCESS: Employee created successfully!');
      if (response.data?.data) {
        console.log('\n📋 Created Employee Details:');
        console.log(JSON.stringify(response.data.data, null, 2));
      }
      return true;
    } else {
      console.log('\n❌ FAILED: Employee creation failed');
      return false;
    }
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    return false;
  }
}

// Run tests
(async () => {
  console.log('Starting tests...\n');
  
  const result1 = await testFrontendAPI();
  
  // Get token and test backend
  const token = await getAuthToken();
  const result2 = await testBackendAPI(token);
  
  console.log('\n\n=====================================');
  console.log('📊 Test Summary:');
  console.log(`Frontend API: ${result1 ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`Backend API: ${result2 ? '✅ PASSED' : '❌ FAILED'}`);
  console.log('=====================================\n');
})();

