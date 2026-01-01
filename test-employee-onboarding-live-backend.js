/**
 * Employee Onboarding Test Script - Live Backend
 * Tests complete onboarding flow with https://98.70.245.87/
 * 
 * Usage: node test-employee-onboarding-live-backend.js
 */

const BACKEND_URL = 'https://98.70.245.87/api';
const TEST_EMPLOYEE_ID = `EMP-2026-${Date.now()}`;

// Test data based on provided documentation
const testData = {
  // STEP 1: Create Employee
  createEmployee: {
    employeeId: TEST_EMPLOYEE_ID,
    firstName: "Yuvraj",
    lastName: "Singh",
    fullName: "Yuvraj Singh",
    email: `yuvraj.${Date.now()}@example.com`,
    password: "Yuvraj@123",
    roleName: "employee",
    phone: "+91-9876543210",
    department: "IT",
    jobTitle: "Software Developer",
    designation: "Software Engineer",
    role_family: "Tech",
    grade_band: "A",
    joining_date: new Date().toISOString(),
    dateOfBirth: "1995-05-15",
    address: {
      street: "123 Tech Park",
      city: "Mumbai",
      state: "Maharashtra",
      zip: "400001",
      country: "India"
    }
  },
  
  // STEP 2: Personal Details
  personalDetails: {
    employee_id: TEST_EMPLOYEE_ID,
    name: "Yuvraj Singh",
    email: `yuvraj.${Date.now()}@example.com`,
    phone: "+91-9876543210",
    date_of_birth: "1995-05-15",
    address: {
      address_line_1: "123 Tech Park",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      country: "India"
    }
  },
  
  // STEP 3: Work Details
  workDetails: {
    employeeId: TEST_EMPLOYEE_ID,
    jobTitle: "Software Developer",
    department: "IT",
    designation: "Software Engineer",
    role_family: "Tech",
    joining_date: new Date().toISOString(),
    reporting_manager_id: null,
    employee_status: "ACTIVE",
    compensation: {
      salary: 50000,
      currency: "INR",
      payFrequency: "Monthly"
    }
  },
  
  // STEP 4: Statutory Information
  statutoryInfo: {
    employeeId: TEST_EMPLOYEE_ID,
    uan: "123456789012",
    esiNo: "123456789012345",
    panNumber: "ABCDE1234Y",
    bankAccount: {
      account_number: "1234567890123456",
      ifsc_code: "HDFC0001234",
      bank_name: "HDFC Bank",
      branch_name: "Mumbai Branch",
      account_type: "Savings"
    }
  },
  
  // STEP 5: Complete Onboarding
  completeOnboarding: {
    system_access: {
      create_system_account: true,
      role_name: "employee"
    }
  },
  
  // STEP 6: Assign Role
  assignRole: {
    roleName: "employee"
  },
  
  // STEP 7: Update Status
  updateStatus: {
    status: "ACTIVE"
  }
};

// Helper function to make API calls
async function apiCall(endpoint, method = 'GET', body = null, token = null) {
  const url = `${BACKEND_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
    // Allow self-signed certificates in development
    rejectUnauthorized: false
  };
  
  if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    options.body = JSON.stringify(body);
  }
  
  console.log(`\n📤 ${method} ${url}`);
  if (body) {
    console.log('📦 Request Body:', JSON.stringify(body, null, 2));
  }
  
  try {
    // For Node.js, we need to use https module with custom agent for SSL bypass
    let response;
    if (typeof window === 'undefined' && url.startsWith('https://')) {
      // Node.js environment with HTTPS
      const https = require('https');
      const httpsAgent = new https.Agent({
        rejectUnauthorized: false // Allow self-signed certificates
      });
      
      const fetchOptions = {
        ...options,
        agent: httpsAgent
      };
      
      // Use native fetch with custom agent
      response = await fetch(url, fetchOptions);
    } else {
      response = await fetch(url, options);
    }
    const contentType = response.headers.get('content-type');
    
    let data;
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      console.log('⚠️ Non-JSON Response:', text.substring(0, 200));
      return {
        success: false,
        status: response.status,
        error: 'Non-JSON response',
        text: text.substring(0, 200)
      };
    }
    
    console.log(`📥 Response Status: ${response.status}`);
    console.log('📥 Response Data:', JSON.stringify(data, null, 2));
    
    return {
      success: response.ok,
      status: response.status,
      data: data.data || data,
      message: data.message,
      error: data.error
    };
  } catch (error) {
    console.error('❌ Error:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

// Main test function
async function testOnboardingFlow() {
  console.log('🚀 Starting Employee Onboarding Test');
  console.log('📍 Backend URL:', BACKEND_URL);
  console.log('🆔 Test Employee ID:', TEST_EMPLOYEE_ID);
  console.log('='.repeat(80));
  
  let token = null; // You may need to login first to get token
  let employeeId = TEST_EMPLOYEE_ID;
  
  try {
    // STEP 1: Create Employee
    console.log('\n' + '='.repeat(80));
    console.log('📝 STEP 1: Create Employee');
    console.log('='.repeat(80));
    const step1Result = await apiCall('/hr/employees', 'POST', testData.createEmployee, token);
    
    if (!step1Result.success) {
      console.error('❌ STEP 1 FAILED:', step1Result.error || step1Result.message);
      console.log('⚠️ Continuing with next steps...');
    } else {
      console.log('✅ STEP 1 SUCCESS: Employee created');
      // Update employeeId if backend returned different ID
      if (step1Result.data?.employeeId || step1Result.data?.id) {
        employeeId = step1Result.data.employeeId || step1Result.data.id;
        console.log(`ℹ️ Using employee ID from backend: ${employeeId}`);
      }
    }
    
    // STEP 2: Personal Details (if endpoint exists)
    console.log('\n' + '='.repeat(80));
    console.log('📋 STEP 2: Personal Details');
    console.log('='.repeat(80));
    testData.personalDetails.employee_id = employeeId;
    testData.personalDetails.email = testData.createEmployee.email; // Use same email
    
    const step2Result = await apiCall('/hr/onboarding/personal-details', 'POST', testData.personalDetails, token);
    
    if (!step2Result.success) {
      console.warn('⚠️ STEP 2: Endpoint may not exist or failed:', step2Result.error || step2Result.message);
      console.log('ℹ️ This step might be optional or merged with Step 1');
    } else {
      console.log('✅ STEP 2 SUCCESS: Personal details updated');
    }
    
    // STEP 3: Work Details (if endpoint exists)
    console.log('\n' + '='.repeat(80));
    console.log('💼 STEP 3: Work Details');
    console.log('='.repeat(80));
    testData.workDetails.employeeId = employeeId;
    
    const step3Result = await apiCall('/hr/onboarding/work-details', 'POST', testData.workDetails, token);
    
    if (!step3Result.success) {
      console.warn('⚠️ STEP 3: Endpoint may not exist or failed:', step3Result.error || step3Result.message);
      console.log('ℹ️ This step might be optional or merged with Step 1');
    } else {
      console.log('✅ STEP 3 SUCCESS: Work details updated');
    }
    
    // STEP 4: Statutory Information
    console.log('\n' + '='.repeat(80));
    console.log('📄 STEP 4: Statutory Information');
    console.log('='.repeat(80));
    testData.statutoryInfo.employeeId = employeeId;
    
    // Try PUT /api/hr/employees/{id} first (current implementation)
    const step4Result1 = await apiCall(`/hr/employees/${employeeId}`, 'PUT', {
      uan: testData.statutoryInfo.uan,
      esiNo: testData.statutoryInfo.esiNo,
      panNumber: testData.statutoryInfo.panNumber,
      bankAccount: testData.statutoryInfo.bankAccount
    }, token);
    
    if (step4Result1.success) {
      console.log('✅ STEP 4 SUCCESS: Statutory info updated via PUT /hr/employees/{id}');
    } else {
      // Try POST /api/hr/onboarding/statutory-info (documented endpoint)
      console.log('⚠️ Trying alternative endpoint: POST /hr/onboarding/statutory-info');
      const step4Result2 = await apiCall('/hr/onboarding/statutory-info', 'POST', testData.statutoryInfo, token);
      
      if (step4Result2.success) {
        console.log('✅ STEP 4 SUCCESS: Statutory info updated via POST /hr/onboarding/statutory-info');
      } else {
        console.warn('⚠️ STEP 4: Both endpoints failed:', step4Result2.error || step4Result2.message);
      }
    }
    
    // STEP 5: Complete Onboarding (if endpoint exists)
    console.log('\n' + '='.repeat(80));
    console.log('✅ STEP 5: Complete Onboarding');
    console.log('='.repeat(80));
    
    const step5Result = await apiCall(`/hr/onboarding/complete/${employeeId}`, 'POST', testData.completeOnboarding, token);
    
    if (!step5Result.success) {
      console.warn('⚠️ STEP 5: Endpoint may not exist or failed:', step5Result.error || step5Result.message);
      console.log('ℹ️ This step might be optional');
    } else {
      console.log('✅ STEP 5 SUCCESS: Onboarding completed');
    }
    
    // STEP 6: Assign Role
    console.log('\n' + '='.repeat(80));
    console.log('👤 STEP 6: Assign Role');
    console.log('='.repeat(80));
    
    const step6Result = await apiCall(`/hr/employees/${employeeId}/assign-role`, 'POST', testData.assignRole, token);
    
    if (!step6Result.success) {
      console.error('❌ STEP 6 FAILED:', step6Result.error || step6Result.message);
    } else {
      console.log('✅ STEP 6 SUCCESS: Role assigned');
    }
    
    // STEP 7: Update Employee Status
    console.log('\n' + '='.repeat(80));
    console.log('🔄 STEP 7: Update Employee Status');
    console.log('='.repeat(80));
    
    const step7Result = await apiCall(`/hr/employees/${employeeId}/status`, 'PATCH', testData.updateStatus, token);
    
    if (!step7Result.success) {
      console.error('❌ STEP 7 FAILED:', step7Result.error || step7Result.message);
    } else {
      console.log('✅ STEP 7 SUCCESS: Status updated to ACTIVE');
    }
    
    // Final Summary
    console.log('\n' + '='.repeat(80));
    console.log('📊 TEST SUMMARY');
    console.log('='.repeat(80));
    console.log(`Employee ID: ${employeeId}`);
    console.log(`Email: ${testData.createEmployee.email}`);
    console.log(`Backend URL: ${BACKEND_URL}`);
    console.log('\n✅ Test completed! Check the results above.');
    console.log('\n💡 Next Steps:');
    console.log('   1. Verify employee in database');
    console.log('   2. Test login with created credentials');
    console.log('   3. Test attendance marking');
    
  } catch (error) {
    console.error('\n❌ TEST FAILED WITH EXCEPTION:', error);
    console.error('Stack:', error.stack);
  }
}

// Run the test
(async () => {
  if (typeof window === 'undefined') {
    // Node.js environment
    try {
      // Try to use native fetch (Node.js 18+)
      if (typeof fetch === 'undefined') {
        try {
          const { default: fetch } = await import('node-fetch');
          global.fetch = fetch;
        } catch (e) {
          console.error('❌ fetch is not available. Please use Node.js 18+ or install node-fetch: npm install node-fetch');
          process.exit(1);
        }
      }
    } catch (e) {
      // If node-fetch not available, use native fetch (Node 18+)
      if (typeof fetch === 'undefined') {
        console.error('❌ fetch is not available. Please use Node.js 18+ or install node-fetch: npm install node-fetch');
        process.exit(1);
      }
    }
    await testOnboardingFlow();
  } else {
    // Browser environment
    console.log('Run this script in Node.js: node test-employee-onboarding-live-backend.js');
  }
})();

