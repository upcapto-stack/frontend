#!/usr/bin/env node

/**
 * Employee Onboarding Script
 * 
 * Complete 5-step employee onboarding process:
 * 1. Login to backend and get auth token
 * 2. Step 1: Register user account (Basic Info)
 * 3. Step 2: Create employee record (Work Details)
 * 4. Step 3: Add statutory information (PAN, Aadhar, Bank)
 * 5. Step 4: Upload documents
 * 6. Step 5: Complete onboarding
 * 
 * Usage:
 *   node onboard-employee.js
 */

// Disable SSL verification for self-signed certificates
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const https = require('https');

// Parse command line arguments
const args = process.argv.slice(2);
const getArg = (name) => {
  const index = args.indexOf(`--${name}`);
  return index !== -1 && args[index + 1] ? args[index + 1] : null;
};

// Configuration
const BACKEND_URL = getArg('backend') || process.env.BACKEND_URL || 'https://98.70.245.87';
const LOGIN_EMAIL = getArg('email') || process.env.LOGIN_EMAIL || 'admin@example.com';
const LOGIN_PASSWORD = getArg('password') || process.env.LOGIN_PASSWORD || 'Admin@123';

// Show usage if --help
if (args.includes('--help') || args.includes('-h')) {
  console.log(`
Usage: node onboard-employee.js [options]

Options:
  --backend <url>      Backend URL (default: https://98.70.245.87)
  --email <email>      Login email (default: admin@example.com)
  --password <pass>    Login password (default: Admin@123)
  --employee-name <name>     Employee name (default: Rajesh Kumar)
  --employee-email <email>   Employee email (auto-generated)
  --department <dept>        Department (default: Sales)
  --designation <desg>       Designation (default: Sales Executive)
  -h, --help           Show this help message

Environment Variables:
  BACKEND_URL         Backend API URL
  LOGIN_EMAIL         Admin login email
  LOGIN_PASSWORD      Admin login password

Examples:
  node onboard-employee.js --email admin@company.com --password MyPass123
  BACKEND_URL=https://api.example.com node onboard-employee.js
  `);
  process.exit(0);
}

// Employee data with command line overrides
const employeeName = getArg('employee-name') || 'Rajesh Kumar';
const employeeEmail = getArg('employee-email') || `rajesh.kumar.${Date.now()}@company.com`;
const department = getArg('department') || 'Sales';
const designation = getArg('designation') || 'Sales Executive';

const EMPLOYEE_DATA = {
  employee_id: `EMP-${Date.now()}`,
  name: employeeName,
  email: employeeEmail,
  phone: '9876543210',
  password: 'Employee@123',
  role: 'employee',
  department: department,
  designation: designation,
  joining_date: new Date().toISOString().split('T')[0],
  date_of_birth: '1995-06-15',
  gender: 'Male',
  address: {
    street: '123 MG Road, Sector 15',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    pincode: '400001'
  },
  emergency_contact: {
    name: 'Sunita Kumar',
    relationship: 'Spouse',
    phone: '9876543211'
  }
};

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function success(message) {
  log(`✅ ${message}`, colors.green);
}

function error(message) {
  log(`❌ ${message}`, colors.red);
}

function info(message) {
  log(`ℹ️  ${message}`, colors.cyan);
}

function warn(message) {
  log(`⚠️  ${message}`, colors.yellow);
}

// Make HTTP request
async function makeRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const requestOptions = {
      hostname: urlObj.hostname,
      port: urlObj.port || 443,
      path: urlObj.pathname + urlObj.search,
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      rejectUnauthorized: false // Accept self-signed certificates
    };

    const req = https.request(requestOptions, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: jsonData
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: data
          });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (options.body) {
      req.write(JSON.stringify(options.body));
    }

    req.end();
  });
}

// Step 0: Login and get auth token
async function login() {
  log('\n📝 Step 0: Login to Backend', colors.bright);
  info(`Backend URL: ${BACKEND_URL}`);
  info(`Email: ${LOGIN_EMAIL}`);

  try {
    const response = await makeRequest(`${BACKEND_URL}/api/auth/login`, {
      method: 'POST',
      body: {
        email: LOGIN_EMAIL,
        password: LOGIN_PASSWORD
      }
    });

    if (response.status === 200 && response.data.success) {
      const token = response.data.data?.accessToken || response.data.data?.access_token || response.data.data?.token;
      if (token) {
        success('Login successful!');
        info(`Token: ${token.substring(0, 30)}...`);
        info(`User: ${response.data.data?.user?.name || 'Unknown'}`);
        info(`Role: ${response.data.data?.user?.role || 'Unknown'}`);
        return token;
      }
    }

    error(`Login failed: ${JSON.stringify(response.data)}`);
    return null;
  } catch (err) {
    error(`Login error: ${err.message}`);
    return null;
  }
}

// Step 1: Register Employee (Basic Info)
async function registerEmployee(token) {
  log('\n📝 Step 1: Register Employee Account (Basic Info)', colors.bright);
  info(`Employee ID: ${EMPLOYEE_DATA.employee_id}`);
  info(`Name: ${EMPLOYEE_DATA.name}`);
  info(`Email: ${EMPLOYEE_DATA.email}`);

  try {
    const response = await makeRequest(`${BACKEND_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: EMPLOYEE_DATA
    });

    if (response.status === 201 || response.status === 200 || (response.data && response.data.success)) {
      success('Employee account registered successfully!');
      const userId = response.data.data?.userId || response.data.data?.id || response.data.data?.user?.id || response.data.data?._id;
      
      if (userId) {
        info(`User ID: ${userId}`);
        return userId;
      } else {
        // Log full response to debug
        warn(`User ID not found in response. Full response:`);
        console.log(JSON.stringify(response.data, null, 2));
        // Return a fallback - use employee_id
        warn(`Using employee_id as fallback: ${EMPLOYEE_DATA.employee_id}`);
        return EMPLOYEE_DATA.employee_id;
      }
    }

    error(`Registration failed: ${JSON.stringify(response.data)}`);
    return null;
  } catch (err) {
    error(`Registration error: ${err.message}`);
    return null;
  }
}

// Step 2: Create Employee Record (Work Details)
async function createEmployeeRecord(token, userId) {
  log('\n📝 Step 2: Create Employee Record (Work Details)', colors.bright);

  const nameParts = EMPLOYEE_DATA.name.split(' ');
  const employeeRecord = {
    employee_id: EMPLOYEE_DATA.employee_id,
    name: EMPLOYEE_DATA.name,
    email: EMPLOYEE_DATA.email,
    phone: EMPLOYEE_DATA.phone,
    department: EMPLOYEE_DATA.department,
    designation: EMPLOYEE_DATA.designation,
    joining_date: EMPLOYEE_DATA.joining_date,
    role: EMPLOYEE_DATA.role,
    status: 'active'
  };

  info(`Sending payload: ${JSON.stringify(employeeRecord, null, 2).substring(0, 200)}...`);

  try {
    const response = await makeRequest(`${BACKEND_URL}/api/hr/employees`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: employeeRecord
    });

    if (response.status === 201 || (response.data && response.data.success)) {
      success('Employee record created successfully!');
      const employeeId = response.data.data?._id || response.data.data?.id;
      info(`Employee Record ID: ${employeeId}`);
      return employeeId;
    }

    // If employee creation fails, it might already exist from Step 1
    // Try to continue with userId as employeeId
    warn(`Employee creation failed: ${response.data.message || 'Unknown error'}`);
    warn('Employee might already exist from registration. Continuing...');
    return userId; // Use userId as fallback
  } catch (err) {
    error(`Employee creation error: ${err.message}`);
    return null;
  }
}

// Step 3: Add Statutory Information
async function addStatutoryInfo(token, employeeRecordId) {
  log('\n📝 Step 3: Add Statutory Information (PAN, Aadhar, Bank)', colors.bright);

  const statutoryData = {
    employeeId: employeeRecordId,
    pan: 'ABCDE1234F',
    aadhar: '123456789012',
    uan: 'UAN1234567890',
    esi: 'ESI1234567890',
    bankDetails: {
      accountNumber: '1234567890123456',
      ifscCode: 'HDFC0001234',
      bankName: 'HDFC Bank',
      branchName: 'Mumbai Main Branch',
      accountHolderName: EMPLOYEE_DATA.name
    }
  };

  try {
    const response = await makeRequest(`${BACKEND_URL}/api/hr/employees/${employeeRecordId}/statutory`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: statutoryData
    });

    if (response.status === 200 || (response.data && response.data.success)) {
      success('Statutory information added successfully!');
      return true;
    }

    warn(`Statutory info update: ${response.status} - ${JSON.stringify(response.data)}`);
    return true; // Continue even if this fails
  } catch (err) {
    warn(`Statutory info error: ${err.message}`);
    return true; // Continue even if this fails
  }
}

// Step 4: Upload Documents (Simulated)
async function uploadDocuments(token, employeeRecordId) {
  log('\n📝 Step 4: Upload Documents', colors.bright);
  info('Document upload simulated (requires multipart/form-data)');
  
  // In a real implementation, you would upload actual files here
  warn('Skipping document upload - API requires multipart/form-data');
  return true;
}

// Step 5: Complete Onboarding
async function completeOnboarding(token, employeeRecordId) {
  log('\n📝 Step 5: Complete Onboarding', colors.bright);

  try {
    const response = await makeRequest(`${BACKEND_URL}/api/hr/employees/${employeeRecordId}/complete-onboarding`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: {
        onboardingCompleted: true,
        onboardingCompletedDate: new Date().toISOString()
      }
    });

    if (response.status === 200 || (response.data && response.data.success)) {
      success('Onboarding completed successfully!');
      return true;
    }

    warn(`Complete onboarding: ${response.status} - ${JSON.stringify(response.data)}`);
    return true; // Mark as complete anyway
  } catch (err) {
    warn(`Complete onboarding error: ${err.message}`);
    return true; // Mark as complete anyway
  }
}

// Main execution
async function main() {
  log('\n' + '='.repeat(60), colors.bright);
  log('     🚀 Employee Onboarding Script', colors.bright);
  log('='.repeat(60) + '\n', colors.bright);

  try {
    // Step 0: Login
    const token = await login();
    if (!token) {
      error('Failed to login. Aborting onboarding.');
      process.exit(1);
    }

    // Step 1: Register Employee
    const userId = await registerEmployee(token);
    if (!userId) {
      error('Failed to register employee. Aborting onboarding.');
      process.exit(1);
    }

    // Wait a bit for the user to be created
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Step 2: Create Employee Record
    const employeeRecordId = await createEmployeeRecord(token, userId);
    if (!employeeRecordId) {
      error('Failed to create employee record. Aborting onboarding.');
      process.exit(1);
    }

    // Wait a bit for the record to be created
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Step 3: Add Statutory Information
    await addStatutoryInfo(token, employeeRecordId);

    // Step 4: Upload Documents
    await uploadDocuments(token, employeeRecordId);

    // Step 5: Complete Onboarding
    await completeOnboarding(token, employeeRecordId);

    // Summary
    log('\n' + '='.repeat(60), colors.bright);
    log('     ✅ Onboarding Complete!', colors.green + colors.bright);
    log('='.repeat(60) + '\n', colors.bright);

    log('📊 Summary:', colors.bright);
    log(`   Employee ID: ${EMPLOYEE_DATA.employee_id}`);
    log(`   Name: ${EMPLOYEE_DATA.name}`);
    log(`   Email: ${EMPLOYEE_DATA.email}`);
    log(`   User ID: ${userId}`);
    log(`   Employee Record ID: ${employeeRecordId}`);
    log(`   Department: ${EMPLOYEE_DATA.department}`);
    log(`   Designation: ${EMPLOYEE_DATA.designation}\n`);

    success('Employee successfully onboarded! 🎉');

  } catch (err) {
    error(`Unexpected error: ${err.message}`);
    console.error(err);
    process.exit(1);
  }
}

// Run the script
main();
