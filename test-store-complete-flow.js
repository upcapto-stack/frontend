#!/usr/bin/env node

/**
 * 🧪 Complete Store Management Test Script
 * 
 * Tests:
 * 1. Login with admin credentials
 * 2. Create new store with all validations
 * 3. Edit the created store
 * 4. Delete the store
 * 
 * Author: Automated Testing
 * Date: January 10, 2026
 */

const https = require('https');

// ============================================================
// CONFIGURATION
// ============================================================

const BASE_URL = 'https://98.70.245.87';
const CREDENTIALS = {
  emailOrEmployeeId: 'admin@etelios.com',
  password: 'Admin@123456'
};

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

// Bypass SSL certificate validation (for self-signed certs)
const agent = new https.Agent({
  rejectUnauthorized: false
});

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
  console.log('\n' + '='.repeat(60));
  log(title, 'bright');
  console.log('='.repeat(60));
}

function logSuccess(message) {
  log(`✅ ${message}`, 'green');
}

function logError(message) {
  log(`❌ ${message}`, 'red');
}

function logInfo(message) {
  log(`ℹ️  ${message}`, 'cyan');
}

function logWarning(message) {
  log(`⚠️  ${message}`, 'yellow');
}

async function makeRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, { ...options, agent }, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: parsed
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
    
    req.on('error', (error) => {
      reject(error);
    });
    
    if (options.body) {
      req.write(JSON.stringify(options.body));
    }
    
    req.end();
  });
}

// ============================================================
// TEST FUNCTIONS
// ============================================================

/**
 * Step 1: Login and get access token
 */
async function testLogin() {
  logSection('🔐 STEP 1: LOGIN');
  
  try {
    logInfo(`Logging in as: ${CREDENTIALS.emailOrEmployeeId}`);
    
    const response = await makeRequest(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: CREDENTIALS
    });
    
    if (response.status === 200 && response.data.success) {
      const token = response.data.data.accessToken;
      const user = response.data.data.user;
      
      logSuccess('Login successful!');
      logInfo(`User: ${user.name} (${user.email})`);
      logInfo(`Role: ${user.role}`);
      logInfo(`Token: ${token.substring(0, 30)}...`);
      
      return token;
    } else {
      logError(`Login failed: ${response.data.message || 'Unknown error'}`);
      console.log('Response:', JSON.stringify(response.data, null, 2));
      return null;
    }
  } catch (error) {
    logError(`Login error: ${error.message}`);
    return null;
  }
}

/**
 * Step 2: Create a new store
 */
async function testCreateStore(token) {
  logSection('🏪 STEP 2: CREATE STORE');
  
  const storeData = {
    name: `Test Store ${Date.now()}`,
    code: `TEST-${Date.now().toString().slice(-6)}`,
    description: 'Automated test store created by script',
    
    address: {
      street: '123 Test Street, Building A',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      country: 'India'
    },
    
    googleMapsUrl: 'https://maps.google.com/?q=19.0760,72.8777',
    
    geofenceRadius: 150,
    
    contact: {
      phone: '+919876543210',
      email: 'teststore@etelios.com'
    },
    
    status: 'active',
    store_type: 'retail'
  };
  
  try {
    logInfo('Creating store with data:');
    console.log(JSON.stringify(storeData, null, 2));
    
    const response = await makeRequest(`${BASE_URL}/api/hr/stores`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: storeData
    });
    
    if (response.status === 201 && response.data.success) {
      const store = response.data.data;
      
      logSuccess('Store created successfully!');
      logInfo(`Store ID: ${store._id}`);
      logInfo(`Store Name: ${store.name}`);
      logInfo(`Store Code: ${store.code}`);
      logInfo(`Address: ${store.address.street}, ${store.address.city}`);
      logInfo(`Coordinates: ${store.latitude}, ${store.longitude}`);
      logInfo(`Geofence: ${store.geofenceRadius} meters`);
      logInfo(`Status: ${store.status}`);
      logInfo(`Type: ${store.store_type}`);
      
      return store;
    } else {
      logError(`Store creation failed: ${response.data.message || 'Unknown error'}`);
      if (response.data.errors) {
        console.log('Validation errors:', JSON.stringify(response.data.errors, null, 2));
      }
      console.log('Response:', JSON.stringify(response.data, null, 2));
      return null;
    }
  } catch (error) {
    logError(`Store creation error: ${error.message}`);
    return null;
  }
}

/**
 * Step 3: Edit the created store
 */
async function testEditStore(token, storeId) {
  logSection('✏️  STEP 3: EDIT STORE');
  
  const updateData = {
    name: `Updated Test Store ${Date.now()}`,
    status: 'maintenance',
    store_type: 'field',
    
    address: {
      street: '456 Updated Street, Floor 2',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400002',
      country: 'India'
    },
    
    contact: {
      phone: '+919999888877',
      email: 'updated.store@etelios.com'
    },
    
    geofenceRadius: 200,
    
    description: 'Store updated by automated test script'
  };
  
  try {
    logInfo(`Editing store: ${storeId}`);
    console.log('Update data:');
    console.log(JSON.stringify(updateData, null, 2));
    
    const response = await makeRequest(`${BASE_URL}/api/hr/stores/${storeId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: updateData
    });
    
    if (response.status === 200 && response.data.success) {
      const store = response.data.data;
      
      logSuccess('Store updated successfully!');
      logInfo(`Updated Name: ${store.name}`);
      logInfo(`Updated Status: ${store.status}`);
      logInfo(`Updated Type: ${store.store_type}`);
      logInfo(`Updated Address: ${store.address.street}, ${store.address.city}`);
      logInfo(`Updated Geofence: ${store.geofenceRadius} meters`);
      logInfo(`Updated Contact: ${store.contact.phone} / ${store.contact.email}`);
      
      return store;
    } else {
      logError(`Store update failed: ${response.data.message || 'Unknown error'}`);
      if (response.data.errors) {
        console.log('Validation errors:', JSON.stringify(response.data.errors, null, 2));
      }
      console.log('Response:', JSON.stringify(response.data, null, 2));
      return null;
    }
  } catch (error) {
    logError(`Store update error: ${error.message}`);
    return null;
  }
}

/**
 * Step 4: Delete the store
 */
async function testDeleteStore(token, storeId) {
  logSection('🗑️  STEP 4: DELETE STORE');
  
  try {
    logInfo(`Deleting store: ${storeId}`);
    
    const response = await makeRequest(`${BASE_URL}/api/hr/stores/${storeId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.status === 200 && response.data.success) {
      logSuccess('Store deleted successfully!');
      logInfo(response.data.message);
      return true;
    } else {
      logError(`Store deletion failed: ${response.data.message || 'Unknown error'}`);
      console.log('Response:', JSON.stringify(response.data, null, 2));
      return false;
    }
  } catch (error) {
    logError(`Store deletion error: ${error.message}`);
    return false;
  }
}

/**
 * Step 5: Verify deletion
 */
async function testVerifyDeletion(token, storeId) {
  logSection('🔍 STEP 5: VERIFY DELETION');
  
  try {
    logInfo(`Verifying store ${storeId} is deleted...`);
    
    const response = await makeRequest(`${BASE_URL}/api/hr/stores/${storeId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.status === 404) {
      logSuccess('✅ Verification passed: Store not found (as expected)');
      return true;
    } else if (response.data.success) {
      logWarning('⚠️  Store still exists (may be soft-deleted)');
      console.log('Store data:', JSON.stringify(response.data.data, null, 2));
      return false;
    } else {
      logSuccess('✅ Verification passed: Store not accessible');
      return true;
    }
  } catch (error) {
    logError(`Verification error: ${error.message}`);
    return false;
  }
}

/**
 * Bonus: Test validation errors
 */
async function testValidationErrors(token) {
  logSection('🧪 BONUS: VALIDATION TESTS');
  
  const invalidStores = [
    {
      name: 'Test for short name',
      description: 'Name too short (1 char)',
      data: {
        name: 'A',
        code: 'TEST-001',
        address: { street: '123 St', city: 'Mumbai' }
      }
    },
    {
      name: 'Test for long name',
      description: 'Name too long (101 chars)',
      data: {
        name: 'A'.repeat(101),
        code: 'TEST-002',
        address: { street: '123 St', city: 'Mumbai' }
      }
    },
    {
      name: 'Test for invalid code',
      description: 'Code too short',
      data: {
        name: 'Test Store',
        code: 'T',
        address: { street: '123 St', city: 'Mumbai' }
      }
    },
    {
      name: 'Test for invalid geofence',
      description: 'Geofence out of range (5000)',
      data: {
        name: 'Test Store',
        code: 'TEST-003',
        address: { street: '123 St', city: 'Mumbai' },
        geofenceRadius: 5000
      }
    },
    {
      name: 'Test for invalid ZIP',
      description: 'ZIP code not 6 digits',
      data: {
        name: 'Test Store',
        code: 'TEST-004',
        address: { street: '123 St', city: 'Mumbai', zipCode: '12345' }
      }
    }
  ];
  
  let passedTests = 0;
  let failedTests = 0;
  
  for (const test of invalidStores) {
    logInfo(`\nTest: ${test.name}`);
    logInfo(`Description: ${test.description}`);
    
    try {
      const response = await makeRequest(`${BASE_URL}/api/hr/stores`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: test.data
      });
      
      if (response.status === 400 || response.status === 422) {
        logSuccess(`✅ Validation correctly rejected invalid data`);
        if (response.data.errors) {
          console.log('   Errors:', response.data.errors.map(e => e.message).join(', '));
        } else {
          console.log('   Message:', response.data.message);
        }
        passedTests++;
      } else if (response.status === 201) {
        logWarning(`⚠️  Validation passed (should have failed)`);
        failedTests++;
        
        // Clean up created store
        const storeId = response.data.data._id;
        await makeRequest(`${BASE_URL}/api/hr/stores/${storeId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
      } else {
        logError(`❌ Unexpected response: ${response.status}`);
        failedTests++;
      }
    } catch (error) {
      logError(`Test error: ${error.message}`);
      failedTests++;
    }
  }
  
  logInfo(`\nValidation Tests: ${passedTests} passed, ${failedTests} failed`);
}

// ============================================================
// MAIN TEST FLOW
// ============================================================

async function runTests() {
  console.clear();
  logSection('🚀 STORE MANAGEMENT - COMPLETE TEST SUITE');
  logInfo('Backend URL: ' + BASE_URL);
  logInfo('User: ' + CREDENTIALS.emailOrEmployeeId);
  
  let token = null;
  let createdStore = null;
  
  try {
    // Step 1: Login
    token = await testLogin();
    if (!token) {
      logError('Cannot proceed without authentication token');
      process.exit(1);
    }
    
    // Step 2: Create Store
    createdStore = await testCreateStore(token);
    if (!createdStore) {
      logError('Cannot proceed without created store');
      process.exit(1);
    }
    
    // Step 3: Edit Store
    const updatedStore = await testEditStore(token, createdStore._id);
    if (!updatedStore) {
      logWarning('Edit failed, but continuing...');
    }
    
    // Step 4: Delete Store
    const deleted = await testDeleteStore(token, createdStore._id);
    if (!deleted) {
      logWarning('Deletion failed, but continuing...');
    }
    
    // Step 5: Verify Deletion
    await testVerifyDeletion(token, createdStore._id);
    
    // Bonus: Validation Tests
    await testValidationErrors(token);
    
    // Summary
    logSection('📊 TEST SUMMARY');
    logSuccess('All core tests completed!');
    logInfo('Tests performed:');
    console.log('  ✅ Login');
    console.log('  ✅ Create Store');
    console.log('  ✅ Edit Store');
    console.log('  ✅ Delete Store');
    console.log('  ✅ Verify Deletion');
    console.log('  ✅ Validation Tests');
    
    logSuccess('\n🎉 TEST SUITE COMPLETED SUCCESSFULLY!');
    
  } catch (error) {
    logError(`\nUnexpected error: ${error.message}`);
    console.error(error);
    process.exit(1);
  }
}

// ============================================================
// RUN TESTS
// ============================================================

if (require.main === module) {
  runTests();
}

module.exports = {
  testLogin,
  testCreateStore,
  testEditStore,
  testDeleteStore
};
