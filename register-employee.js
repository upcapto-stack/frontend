#!/usr/bin/env node

/**
 * Employee Registration Script
 * 
 * This script:
 * 1. Logs in to the backend API to get authentication token
 * 2. Registers a new employee using the authentication token
 * 
 * Usage:
 *   node register-employee.js
 * 
 * Environment Variables Required:
 *   NEXT_PUBLIC_API_BASE_URL - Backend API base URL (e.g., https://98.70.245.87)
 * 
 * Or pass credentials and employee data as command line arguments:
 *   node register-employee.js --email admin@example.com --password admin123 --employee-id EMP-001 --name "John Doe" --phone "+919876543210" --role employee --department "Sales" --designation "Sales Manager" --joining-date "2025-01-27"
 */

// Check Node.js version (fetch requires Node 18+)
const nodeVersion = process.version.match(/^v(\d+)/);
if (nodeVersion && parseInt(nodeVersion[1]) < 18) {
  console.error('❌ This script requires Node.js 18 or higher');
  console.error(`   Current version: ${process.version}`);
  console.error('   Please upgrade Node.js: https://nodejs.org/');
  process.exit(1);
}

// Check if fetch is available
if (typeof fetch === 'undefined') {
  console.error('❌ fetch API is not available');
  console.error('   This script requires Node.js 18+ which includes fetch API');
  console.error('   Or install node-fetch: npm install node-fetch');
  process.exit(1);
}

// Handle self-signed SSL certificates
// For development/testing with self-signed certs
// Note: Node.js fetch doesn't support custom agents, so we use environment variable
if (process.env.NODE_TLS_REJECT_UNAUTHORIZED !== '1') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
  console.warn('⚠️  SSL certificate verification disabled (for self-signed certificates)');
  console.warn('   Set NODE_TLS_REJECT_UNAUTHORIZED=1 to enable strict SSL verification');
  console.log('');
}

const readline = require('readline');

// Get API base URL from environment variable
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || '';

if (!API_BASE_URL) {
  console.error('❌ NEXT_PUBLIC_API_BASE_URL is not set!');
  console.error('   Set it in your environment or .env file:');
  console.error('   export NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87');
  console.error('   Or: NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87 node register-employee.js');
  process.exit(1);
}

// Construct backend API URLs
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') 
  ? API_BASE_URL 
  : `${API_BASE_URL.replace(/\/+$/, '')}/api`;
const AUTH_API_URL = `${BACKEND_API_URL}/auth`;

console.log('🔧 Configuration:');
console.log(`   API Base URL: ${API_BASE_URL}`);
console.log(`   Backend API URL: ${BACKEND_API_URL}`);
console.log(`   Auth API URL: ${AUTH_API_URL}`);
console.log('');

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const parsed = {};
  
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i]?.replace(/^--/, '');
    const value = args[i + 1];
    if (key && value) {
      parsed[key] = value;
    }
  }
  
  return parsed;
}

// Read input from user
function askQuestion(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise(resolve => rl.question(query, ans => {
    rl.close();
    resolve(ans);
  }));
}

// Login function
async function login(emailOrEmployeeId, password) {
  console.log('🔐 Attempting to login...');
  console.log(`   Email/Employee ID: ${emailOrEmployeeId}`);
  
  const loginEndpoints = [
    `${AUTH_API_URL}/login`,
    `${BACKEND_API_URL}/auth/login`,
    `${API_BASE_URL}/api/auth/login`
  ];
  
  let lastError = null;
  
  for (const endpoint of loginEndpoints) {
    try {
      console.log(`   Trying endpoint: ${endpoint}`);
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          emailOrEmployeeId: emailOrEmployeeId,
          password: password
        }),
        signal: AbortSignal.timeout(30000) // 30 second timeout
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Login successful!');
        
        // Extract access token from response
        const accessToken = data.accessToken || data.data?.accessToken;
        const user = data.user || data.data?.user;
        
        if (!accessToken) {
          throw new Error('No access token received from login response');
        }
        
        console.log(`   User: ${user?.name || user?.email || emailOrEmployeeId}`);
        console.log(`   Role: ${user?.role || 'N/A'}`);
        console.log('');
        
        return accessToken;
      } else {
        const errorData = await response.json().catch(() => ({}));
        lastError = new Error(errorData.message || errorData.error || `HTTP ${response.status}: ${response.statusText}`);
        console.log(`   ❌ Failed: ${lastError.message}`);
        continue;
      }
    } catch (error) {
      lastError = error;
      console.log(`   ❌ Error: ${error.message}`);
      continue;
    }
  }
  
  throw lastError || new Error('All login endpoints failed');
}

// Register employee function
async function registerEmployee(accessToken, employeeData) {
  console.log('📝 Registering employee...');
  console.log(`   Employee ID: ${employeeData.employee_id}`);
  console.log(`   Name: ${employeeData.name}`);
  console.log(`   Email: ${employeeData.email}`);
  console.log(`   Role: ${employeeData.role}`);
  console.log('');
  
  const registerEndpoints = [
    `${BACKEND_API_URL}/auth/register`,
    `${API_BASE_URL}/api/auth/register`,
    `${BACKEND_API_URL}/hr/employees`
  ];
  
  let lastError = null;
  
  for (const endpoint of registerEndpoints) {
    try {
      console.log(`   Trying endpoint: ${endpoint}`);
      
      // Prepare request body - format depends on endpoint
      // For /api/auth/register: use snake_case format
      // For /api/hr/employees: use camelCase format with different field names
      const isHrEndpoint = endpoint.includes('/hr/employees');
      
      let requestBody;
      if (isHrEndpoint) {
        // HR endpoint format (camelCase, different field names)
        const nameParts = employeeData.name.trim().split(' ');
        const firstName = nameParts[0] || employeeData.name;
        const lastName = nameParts.slice(1).join(' ') || 'Employee';
        
        // Format date properly
        const joiningDate = employeeData.joining_date;
        const dojDate = joiningDate.includes('T') ? joiningDate : new Date(joiningDate).toISOString();
        
        requestBody = {
          employeeId: employeeData.employee_id.toUpperCase(),
          code: employeeData.employee_id.toUpperCase(), // Backend expects 'code' field
          firstName: firstName,
          lastName: lastName,
          fullName: employeeData.name,
          email: employeeData.email.toLowerCase(),
          phone: employeeData.phone,
          department: employeeData.department,
          jobTitle: employeeData.designation,
          designation: employeeData.designation,
          doj: dojDate, // Backend expects 'doj' in ISO format
          status: 'ACTIVE',
          roleFamily: employeeData.role.toLowerCase().trim()
        };
        
        // Only add currentAddress if provided and has values
        if (employeeData.address && typeof employeeData.address === 'object') {
          const addr = employeeData.address;
          if (addr.street || addr.city || addr.state || addr.zip) {
            requestBody.currentAddress = {
              street: addr.street || '',
              city: addr.city || '',
              state: addr.state || '',
              country: addr.country || 'India',
              zip: addr.zip || addr.pincode || ''
            };
          }
        }
      } else {
        // Auth register endpoint format (snake_case)
        requestBody = {
          employee_id: employeeData.employee_id.toUpperCase(),
          name: employeeData.name,
          email: employeeData.email.toLowerCase(),
          phone: employeeData.phone,
          password: employeeData.password,
          role: employeeData.role.toLowerCase().trim(),
          department: employeeData.department,
          designation: employeeData.designation,
          joining_date: employeeData.joining_date,
          ...(employeeData.stores && { stores: employeeData.stores }),
          ...(employeeData.reporting_manager && { reporting_manager: employeeData.reporting_manager }),
          ...(employeeData.address && { address: employeeData.address }),
          ...(employeeData.emergency_contact && { emergency_contact: employeeData.emergency_contact })
        };
      }
      
      const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      };
      
      // Add authorization header if token is available
      if (accessToken) {
        headers['Authorization'] = `Bearer ${accessToken}`;
      }
      
      console.log(`   📦 Request body:`, JSON.stringify({ ...requestBody, password: requestBody.password ? '***HIDDEN***' : undefined }, null, 2));
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(requestBody),
        signal: AbortSignal.timeout(30000) // 30 second timeout
      });
      
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('text/html')) {
        console.log(`   ⚠️  Endpoint returned HTML (endpoint may not exist)`);
        continue;
      }
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Employee registered successfully!');
        console.log('');
        console.log('📋 Registration Details:');
        console.log(JSON.stringify(data, null, 2));
        return data;
      } else {
        const errorText = await response.text().catch(() => '');
        let errorData = {};
        try {
          errorData = JSON.parse(errorText);
        } catch {
          errorData = { message: errorText || `HTTP ${response.status}: ${response.statusText}` };
        }
        
        lastError = new Error(errorData.message || errorData.error || `HTTP ${response.status}: ${response.statusText}`);
        
        // Log full error details for debugging
        console.log(`   ❌ Status: ${response.status}`);
        console.log(`   ❌ Error: ${lastError.message}`);
        console.log(`   ❌ Full Error Response:`, JSON.stringify(errorData, null, 2));
        if (errorData.details || errorData.errors) {
          console.log(`   ❌ Details:`, JSON.stringify(errorData.details || errorData.errors, null, 2));
        }
        
        if (response.status === 401) {
          console.log(`   ⚠️  Unauthorized: ${lastError.message}`);
          console.log(`   Hint: Registration endpoint may require authentication. Trying with token...`);
          continue;
        } else if (response.status === 409) {
          throw new Error(`Employee already exists: ${errorData.message || 'Email or Employee ID already exists'}`);
        } else if (response.status >= 400 && response.status < 500) {
          throw new Error(`Registration failed: ${lastError.message}${errorData.details ? ' - ' + JSON.stringify(errorData.details) : ''}`);
        }
        
        console.log(`   ⚠️  Server error, trying next endpoint...`);
        continue;
      }
    } catch (error) {
      if (error.message.includes('already exists') || error.message.includes('Registration failed')) {
        throw error;
      }
      lastError = error;
      console.log(`   ❌ Error: ${error.message}`);
      continue;
    }
  }
  
  throw lastError || new Error('All registration endpoints failed');
}

// Main function
async function main() {
  try {
    const args = parseArgs();
    
    // Get login credentials
    // Priority: login-email > admin-email > email (if no employee-email provided)
    let emailOrEmployeeId = args['login-email'] || args.loginEmail || args['admin-email'] || args.adminEmail;
    let password = args.password || args['login-password'] || args.loginPassword;
    
    // If email is provided but no login-email, check if employee-email is also provided
    // If employee-email exists, then email is for login. Otherwise, email could be for either.
    if (!emailOrEmployeeId && args.email) {
      // If employee-email is explicitly provided, then email is for login
      if (args['employee-email'] || args.employeeEmail) {
        emailOrEmployeeId = args.email;
      } else {
        // If no employee-email, assume email is for login (will ask for employee email later)
        emailOrEmployeeId = args.email;
      }
    }
    
    if (!emailOrEmployeeId) {
      emailOrEmployeeId = await askQuestion('Enter email or employee ID for login: ');
    }
    if (!password) {
      password = await askQuestion('Enter password for login: ');
    }
    
    // Login to get access token
    const accessToken = await login(emailOrEmployeeId, password);
    
    // Get employee registration data
    let employeeData = {};
    
    employeeData.employee_id = args['employee-id'] || args.employeeId || await askQuestion('Enter Employee ID: ');
    employeeData.name = args.name || await askQuestion('Enter Employee Name: ');
    // Employee email: employee-email > email (only if email wasn't used for login)
    employeeData.email = args['employee-email'] || args.employeeEmail || 
      (args.email && emailOrEmployeeId !== args.email ? args.email : null) || 
      await askQuestion('Enter Employee Email: ');
    employeeData.phone = args.phone || await askQuestion('Enter Phone (e.g., +919876543210): ');
    employeeData.password = args['employee-password'] || args.employeePassword || await askQuestion('Enter Password for employee (min 8 chars): ');
    employeeData.role = args.role || await askQuestion('Enter Role (superadmin/admin/hr/manager/employee): ');
    employeeData.department = args.department || await askQuestion('Enter Department: ');
    employeeData.designation = args.designation || await askQuestion('Enter Designation: ');
    employeeData.joining_date = args['joining-date'] || args.joiningDate || await askQuestion('Enter Joining Date (YYYY-MM-DD): ');
    
    // Optional fields
    if (args.stores) {
      employeeData.stores = args.stores.split(',').map(s => s.trim());
    }
    if (args['reporting-manager'] || args.reportingManager) {
      employeeData.reporting_manager = args['reporting-manager'] || args.reportingManager;
    }
    
    // Validate required fields
    const requiredFields = ['employee_id', 'name', 'email', 'phone', 'password', 'role', 'department', 'designation', 'joining_date'];
    const missingFields = requiredFields.filter(field => !employeeData[field] || employeeData[field].trim() === '');
    
    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }
    
    // Validate role
    const validRoles = ['superadmin', 'admin', 'hr', 'manager', 'employee'];
    const normalizedRole = employeeData.role.toLowerCase().trim();
    if (!validRoles.includes(normalizedRole)) {
      throw new Error(`Invalid role. Must be one of: ${validRoles.join(', ')}`);
    }
    
    // Validate password length
    if (employeeData.password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    
    // Register employee
    await registerEmployee(accessToken, employeeData);
    
    console.log('');
    console.log('🎉 Employee registration completed successfully!');
    
  } catch (error) {
    console.error('');
    console.error('❌ Error:', error.message);
    if (error.stack) {
      console.error('Stack:', error.stack);
    }
    process.exit(1);
  }
}

// Run main function
main();

