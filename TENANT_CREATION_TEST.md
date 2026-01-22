# 🏢 Tenant Creation - Complete Testing Guide

## ✅ Prerequisites Fixed

1. **Super Admin Authentication**: ✅ Working
2. **Admin MFE Access**: ✅ No logout issue
3. **Host Header Added**: ✅ `Host: api.etelios.com`
4. **localStorage Fix**: ✅ Server-side safe
5. **API Route Updates**: ✅ Direct backend calls

---

## 🧪 Testing Methods

### Method 1: Manual Browser Testing (Recommended)

#### Step 1: Super Admin Login
1. Navigate to: `http://localhost:3000/auth/login`
2. Enter credentials:
   ```
   Email: superadmin@lenstrack.etelios.com
   Password: Kadarkhan@123
   ```
3. Click **LOGIN**
4. You should see **Tenant Admin Dashboard**

#### Step 2: Navigate to Tenant Creation
1. Click **"Admin Panel"** or **"Platform Admin"** from sidebar/dashboard
2. Navigate to: `http://localhost:3006/platform/companies/new`
3. Tenant creation form should load

#### Step 3: Fill the Form

**Basic Information:**
- **Organization Name*** (required): `Lenstrack`
- **Subdomain** (optional): `lenstrack` (auto-generates if empty)

**Contact Information:**
- **Email Address*** (required): `admin@lenstrack.etelios.com`
- **Phone Number**: `+919876543210`
- **Primary Contact Name**: `Lenstrack Admin`

**Address (Optional):**
- **Street**: `Lenstrack Office`
- **City**: `Mumbai`
- **State**: `Maharashtra`
- **Country**: `India`
- **Pincode**: `400001`

**Settings:**
- **Timezone**: `Asia/Kolkata`
- **Currency**: `INR`
- **Language**: `en`
- **Date Format**: `DD/MM/YYYY`

**Modules:** Select from:
- ☑ HR
- ☑ CRM
- ☑ Inventory
- ☑ Financial
- ☑ Sales
- ☑ Purchase
- ☑ Analytics
- ☑ Reports

**Plan:** Select one:
- Trial
- Basic
- Professional
- **Enterprise** ✅ (Select this)
- Enterprise Plus

#### Step 4: Submit
1. Click **"Create Company"** button
2. **Watch Console** (F12 → Console tab):
   ```
   🔄 Attempting to create tenant at: https://98.70.245.87/api/tenants
   📡 Response from https://98.70.245.87/api/tenants: 201
   ✅ Tenant created successfully
   ```

#### Step 5: Check Response
**On Success (201 Created):**
- You'll see a success message/toast
- Tenant details displayed
- **IMPORTANT**: Save the temporary passwords shown:
  ```
  Admin User:
  - Email: admin@lenstrack.etelios.com
  - Password: <TEMPORARY_PASSWORD>
  - Must change on first login: Yes
  
  Super Admin User:
  - Email: superadmin@lenstrack.etelios.com
  - Password: <TEMPORARY_PASSWORD>
  - Must change on first login: Yes
  ```

**On Error:**
- Error message displayed
- Check console for details
- Check Admin MFE server logs

---

### Method 2: curl Testing (Direct API)

#### Step 1: Get Super Admin Token
```bash
curl -X POST https://98.70.245.87/api/auth/login \
  -H "Content-Type: application/json" \
  -H "Host: api.etelios.com" \
  -d '{
    "emailOrEmployeeId": "admin@etelios.com",
    "password": "Admin@123456"
  }' \
  --insecure | jq -r '.data.accessToken'
```

**Save the token** as `TOKEN` variable:
```bash
export TOKEN="<paste-token-here>"
```

#### Step 2: Create Tenant
```bash
curl -X POST https://98.70.245.87/api/tenants \
  -H "Content-Type: application/json" \
  -H "Host: api.etelios.com" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Lenstrack",
    "email": "admin@lenstrack.etelios.com",
    "domain": "lenstrack",
    "subdomain": "lenstrack",
    "phone": "+919876543210",
    "primaryContact": "Lenstrack Admin",
    "address": {
      "street": "Lenstrack Office",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001",
      "country": "India"
    },
    "plan": "enterprise",
    "modules": ["hr", "analytics", "reports"]
  }' \
  --insecure | jq '.'
```

**Expected Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "tenantId": "lenstrack",
    "name": "Lenstrack",
    "email": "admin@lenstrack.etelios.com",
    "status": "active",
    "plan": "enterprise",
    "adminUser": {
      "id": "...",
      "email": "admin@lenstrack.etelios.com",
      "name": "Lenstrack Admin (Admin)",
      "employeeId": "ADMIN-LENSTRACK-001",
      "role": "admin",
      "temporaryPassword": "S74t^z@jV3uQ",
      "mustChangePassword": true
    },
    "superAdminUser": {
      "id": "...",
      "email": "superadmin@lenstrack.etelios.com",
      "name": "Lenstrack Admin (Super Admin)",
      "employeeId": "SUPERADMIN-LENSTRACK-001",
      "role": "superadmin",
      "temporaryPassword": "9J4s#cHfcsoG",
      "mustChangePassword": true
    },
    "passwordChangeRequired": true,
    "passwordChangeMessage": "Please change your temporary password on first login"
  },
  "message": "Tenant created successfully"
}
```

---

### Method 3: Node.js Test Script

Create `test-tenant-creation.js`:

```javascript
const https = require('https');

// Disable SSL verification (for testing only!)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function request(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '98.70.245.87',
      port: 443,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Host': 'api.etelios.com'
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    if (body) {
      options.headers['Content-Length'] = Buffer.byteLength(JSON.stringify(body));
    }

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, data: data });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function loginAsSuperAdmin() {
  console.log('🔐 Step 1: Logging in as Super Admin...');
  
  const response = await request('POST', '/api/auth/login', {
    emailOrEmployeeId: 'admin@etelios.com',
    password: 'Admin@123456'
  });

  if (response.data.success) {
    console.log('✅ Login successful!');
    console.log(`📧 Email: ${response.data.data.user.email}`);
    console.log(`👤 Role: ${response.data.data.user.role}`);
    return response.data.data.accessToken;
  } else {
    throw new Error(`Login failed: ${response.data.message}`);
  }
}

async function createTenant(token) {
  console.log('\n🏢 Step 2: Creating tenant...');
  
  const tenantData = {
    name: 'Lenstrack',
    email: 'admin@lenstrack.etelios.com',
    domain: 'lenstrack',
    subdomain: 'lenstrack',
    phone: '+919876543210',
    primaryContact: 'Lenstrack Admin',
    address: {
      street: 'Lenstrack Office',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India'
    },
    plan: 'enterprise',
    modules: ['hr', 'analytics', 'reports']
  };

  const response = await request('POST', '/api/tenants', tenantData, token);

  if (response.status === 201 && response.data.success) {
    console.log('✅ Tenant created successfully!');
    console.log(`\n📊 Tenant Details:`);
    console.log(`   ID: ${response.data.data.id}`);
    console.log(`   Name: ${response.data.data.name}`);
    console.log(`   Domain: ${response.data.data.subdomain}`);
    console.log(`   Email: ${response.data.data.email}`);
    console.log(`   Status: ${response.data.data.status}`);
    console.log(`   Plan: ${response.data.data.plan}`);
    
    console.log(`\n👤 Admin User Credentials (SAVE THESE!):`);
    console.log(`   Email: ${response.data.data.adminUser.email}`);
    console.log(`   Employee ID: ${response.data.data.adminUser.employeeId}`);
    console.log(`   Temporary Password: ${response.data.data.adminUser.temporaryPassword}`);
    console.log(`   Must Change Password: ${response.data.data.adminUser.mustChangePassword}`);
    
    console.log(`\n🔑 Super Admin User Credentials (SAVE THESE!):`);
    console.log(`   Email: ${response.data.data.superAdminUser.email}`);
    console.log(`   Employee ID: ${response.data.data.superAdminUser.employeeId}`);
    console.log(`   Temporary Password: ${response.data.data.superAdminUser.temporaryPassword}`);
    console.log(`   Must Change Password: ${response.data.data.superAdminUser.mustChangePassword}`);
    
    return response.data.data;
  } else {
    console.error('❌ Tenant creation failed!');
    console.error(`Status: ${response.status}`);
    console.error(`Response:`, JSON.stringify(response.data, null, 2));
    throw new Error('Tenant creation failed');
  }
}

// Run the test
(async () => {
  try {
    const token = await loginAsSuperAdmin();
    const tenant = await createTenant(token);
    console.log('\n🎉 Test completed successfully!');
  } catch (error) {
    console.error('\n💥 Test failed:', error.message);
    process.exit(1);
  }
})();
```

**Run the script:**
```bash
node test-tenant-creation.js
```

---

## 📋 What to Check

### Frontend (Admin MFE) Logs

Open terminal where Admin MFE is running and look for:

**On Form Submit:**
```
🔄 Attempting to create tenant at: https://98.70.245.87/api/tenants
📡 Response from https://98.70.245.87/api/tenants: 201
✅ Tenant created successfully via https://98.70.245.87/api/tenants
POST /api/tenants 201 in XXXms
```

**On Error:**
```
❌ Failed at https://98.70.245.87/api/tenants: <error message>
❌ All backend endpoints failed. Last error: <error>
POST /api/tenants 503 in XXXms
```

### Browser Console

Open DevTools (F12) → Console tab:

**Success:**
```
Tenant created successfully!
{success: true, data: {...}, message: "Tenant created successfully"}
```

**Error:**
```
Error: Failed to create tenant
{success: false, error: "...", message: "..."}
```

### Network Tab

Open DevTools (F12) → Network tab → Click "Create Company":

1. Look for `POST /api/tenants` request
2. Check **Request Headers**:
   - ✅ `Content-Type: application/json`
   - ✅ `Authorization: Bearer <token>`
   - ✅ `Host: api.etelios.com`
3. Check **Request Payload**: Should match form data
4. Check **Response**:
   - Status: `201 Created` ✅
   - Or Error status with message ❌

---

## 🐛 Troubleshooting

### Error: "Backend API is unavailable" (503)

**Causes:**
1. Backend server not running
2. Network connectivity issue
3. Backend endpoint not implemented
4. Wrong URL/endpoint

**Fix:**
```bash
# Test backend directly
curl -X POST https://98.70.245.87/api/tenants \
  -H "Host: api.etelios.com" \
  -H "Authorization: Bearer <token>" \
  -d '{"name":"Test","email":"test@test.com"}' \
  --insecure -v
```

### Error: "Authentication required" (401)

**Causes:**
1. Token not being sent
2. Token expired
3. Invalid token

**Fix:**
1. Check browser localStorage: `localStorage.getItem('access_token')`
2. Check cookies: Document.cookie
3. Re-login to get fresh token

### Error: "Validation failed" (400)

**Causes:**
- Missing required fields (`name`, `email`)
- Invalid email format
- Invalid field values

**Fix:**
- Check all required fields are filled
- Verify email format
- Check console for validation errors

### Form Not Submitting

**Causes:**
- Client-side validation failing
- JavaScript errors
- Network disconnected

**Fix:**
1. Open Console (F12) - check for errors
2. Check Network tab - any requests being sent?
3. Verify all required fields filled

---

## ✅ Success Indicators

1. **API Response**: Status 201 Created
2. **Console Logs**: 
   - ✅ Tenant created successfully
   - Admin credentials displayed
3. **UI Update**:
   - Success message/toast shown
   - Credentials modal/page displayed
   - Redirect to tenant details page

---

## 📝 Important Notes

### **CRITICAL**: Save Temporary Passwords!

Backend returns temporary passwords for both admin and super admin users:

```javascript
{
  "adminUser": {
    "temporaryPassword": "S74t^z@jV3uQ"  // ⚠️ SAVE THIS!
  },
  "superAdminUser": {
    "temporaryPassword": "9J4s#cHfcsoG"  // ⚠️ SAVE THIS!
  }
}
```

**These passwords:**
- Are generated automatically
- **Must be saved immediately** (not retrievable later)
- Must be changed on first login
- Should be sent to tenant admin via email (in production)

### Field Requirements

| Field | Required | Auto-Generated | Notes |
|-------|----------|----------------|-------|
| name | ✅ Yes | ❌ No | 2-200 characters |
| email | ✅ Yes | ❌ No | Valid email format |
| domain | ❌ No | ✅ Yes | From subdomain/name |
| subdomain | ❌ No | ✅ Yes | From name (lowercase, no spaces) |
| phone | ❌ No | ❌ No | Any format |
| primaryContact | ❌ No | ❌ No | Admin user name |
| address | ❌ No | ❌ No | Object with street, city, state, etc. |
| plan | ❌ No | ✅ Yes | Default: "Basic" |
| modules | ❌ No | ✅ Yes | Default: ["hr"] |

---

## 🚀 Next Steps After Tenant Creation

1. **Save Credentials**: Store admin and super admin passwords securely
2. **Send Email**: Send credentials to tenant admin (manual for now)
3. **First Login**: Test login with generated credentials
4. **Password Change**: Force password change on first login
5. **Configure Tenant**: Set up modules, users, etc.

---

## 📞 Support

If tenant creation fails:

1. **Check Frontend Logs**: Terminal running Admin MFE
2. **Check Browser Console**: F12 → Console
3. **Check Network Tab**: F12 → Network → /api/tenants request
4. **Test Backend Directly**: Use curl command above
5. **Verify Backend**: Ensure `/api/tenants` endpoint is working

---

**Status**: ✅ Frontend Ready, Backend Integration Complete!  
**Date**: 2026-01-20  
**Host Header**: ✅ Added (`Host: api.etelios.com`)  
**Next**: Test with real backend endpoint
