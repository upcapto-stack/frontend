# BACKEND REQUIREMENTS FOR MULTI-TENANT SECURITY

**Priority:** 🚨 **CRITICAL - BLOCKING PRODUCTION**  
**Date:** January 21, 2026  
**Audience:** Backend Development Team

---

## EXECUTIVE SUMMARY

The frontend has been completely hardened for multi-tenant isolation. However, **the system is NOT production-ready** until the backend implements the following security requirements.

**Current Risk:** Without backend changes, cross-tenant data leakage is still possible.

---

## REQUIRED BACKEND CHANGES

### 1️⃣ JWT Token MUST Include `tenantId` Claim

**Current State:** JWT tokens may not include `tenantId`

**Required State:** ALL non-super-admin JWT tokens MUST include `tenantId`

**Implementation:**

```javascript
// In your JWT token generation (e.g., login endpoint):
const token = jwt.sign(
  {
    sub: user.id,
    email: user.email,
    role: user.role,
    tenantId: user.tenantId,  // ← ADD THIS
    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24), // 24 hours
  },
  process.env.JWT_SECRET
)
```

**Super-Admin Exception:**
- Super-admins MAY have empty `tenantId` if they haven't selected a tenant yet
- Once they select a tenant, issue a new token WITH `tenantId`

**Testing:**
```bash
# Decode token at https://jwt.io
# Verify payload contains:
{
  "sub": "67890a1b2c3d4e5f6g7h8i9",
  "email": "care@upcapto.com",
  "role": "admin",
  "tenantId": "upcapto",  // ← MUST BE PRESENT
  "exp": 1737500000
}
```

**Impact if Not Fixed:**
- Frontend `TenantProvider` will throw `MISSING_TENANT_CLAIM` error
- App will show error UI and block user
- Users cannot access the application

---

### 2️⃣ Backend MUST Validate `X-Tenant-Id` Header

**Current State:** Backend may accept `X-Tenant-Id` but doesn't validate it

**Required State:** Backend MUST validate `X-Tenant-Id` matches JWT `tenantId`

**Implementation:**

```javascript
// Middleware: validateTenantHeader.js
function validateTenantHeader(req, res, next) {
  // Skip validation for auth endpoints
  const exemptPaths = ['/auth/login', '/auth/register', '/auth/refresh'];
  if (exemptPaths.includes(req.path)) {
    return next();
  }

  const headerTenantId = req.headers['x-tenant-id'];
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'UNAUTHORIZED', message: 'No token provided' });
  }

  // Decode JWT
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // Super-admin exception
  if (decoded.role === 'super-admin' || decoded.role === 'superadmin') {
    return next();  // Super-admin can access without tenant
  }

  // Validate tenant header
  if (!headerTenantId) {
    return res.status(400).json({ 
      error: 'TENANT_REQUIRED', 
      message: 'X-Tenant-Id header is required' 
    });
  }

  // CRITICAL: Validate header matches token
  if (headerTenantId !== decoded.tenantId) {
    return res.status(403).json({ 
      error: 'TENANT_MISMATCH', 
      message: 'X-Tenant-Id header does not match JWT token' 
    });
  }

  // Store validated tenantId for use in controllers
  req.tenantId = decoded.tenantId;
  next();
}

// Apply globally
app.use(validateTenantHeader);
```

**Impact if Not Fixed:**
- Users can manually change `X-Tenant-Id` header in browser DevTools
- Token replay attacks possible (use token from one tenant for another)
- Cross-tenant data access via header manipulation

---

### 3️⃣ ALL Database Queries MUST Filter by `tenantId`

**Current State:** Queries may return data from all tenants

**Required State:** Every query MUST scope by `tenantId`

**Implementation:**

#### ❌ WRONG (Unscoped Query):
```javascript
// GET /api/hr/employees
async function getEmployees(req, res) {
  const employees = await Employee.find({});  // ❌ Returns ALL tenants
  res.json(employees);
}
```

#### ✅ CORRECT (Tenant-Scoped Query):
```javascript
// GET /api/hr/employees
async function getEmployees(req, res) {
  const tenantId = req.tenantId;  // From middleware
  const employees = await Employee.find({ tenantId });  // ✅ Filtered
  res.json(employees);
}
```

**Apply to ALL Operations:**
- Find/List: `Model.find({ tenantId })`
- Count: `Model.countDocuments({ tenantId })`
- Update: `Model.updateMany({ tenantId, ...conditions })`
- Delete: `Model.deleteMany({ tenantId, ...conditions })`
- Aggregate: `Model.aggregate([{ $match: { tenantId } }, ...])`

**Mongoose Global Plugin (Optional Helper):**
```javascript
// Apply tenant filter automatically to all queries
mongoose.plugin(function(schema) {
  schema.pre('find', function() {
    if (this.options.tenantId) {
      this.where({ tenantId: this.options.tenantId });
    }
  });
});

// Usage in controllers:
Employee.find().setOptions({ tenantId: req.tenantId });
```

**Testing:**
1. Create employee as tenant A
2. Login as tenant B
3. Call `GET /api/hr/employees` with tenant B token
4. Verify tenant A employee **NOT** returned

**Impact if Not Fixed:**
- 🚨 **CRITICAL DATA LEAKAGE**
- Tenant A can see tenant B's data
- Regulatory violation (GDPR, HIPAA, SOC 2)
- Customer trust destroyed

---

### 4️⃣ Login Endpoint MUST Return Tenant Info

**Current State:** Login response may not include tenant details

**Required State:** Login response should include tenant object

**Implementation:**

```javascript
// POST /auth/login
async function login(req, res) {
  const { email, password } = req.body;
  
  const user = await User.findOne({ email })
    .populate('tenant');  // ← Populate tenant relation
  
  if (!user || !user.verifyPassword(password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const accessToken = generateJWT(user);
  const refreshToken = generateRefreshToken(user);

  res.json({
    success: true,
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      permissions: user.permissions,
      tenant: {  // ← Include tenant object
        id: user.tenant._id,
        domain: user.tenant.domain,
        name: user.tenant.name,
      }
    }
  });
}
```

**Why This Helps:**
- Frontend can display tenant name in UI
- Backend debugging easier (can see which tenant user belongs to)
- Audit logs more informative

**Not Critical But Recommended**

---

## IMPLEMENTATION CHECKLIST

### Phase 1: JWT Token (CRITICAL)

- [ ] Add `tenantId` claim to JWT generation
- [ ] Test token decoding (jwt.io)
- [ ] Verify non-super-admin users have `tenantId`
- [ ] Deploy to staging/prod

**Testing Command:**
```bash
# Login and decode token
curl -X POST https://api.etelios.com/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"care@upcapto.com","password":"Kadarkhan@123"}' \
  | jq -r '.accessToken' \
  | cut -d. -f2 \
  | base64 -d \
  | jq
```

**Expected Output:**
```json
{
  "sub": "...",
  "email": "care@upcapto.com",
  "role": "admin",
  "tenantId": "upcapto",  // ← MUST BE PRESENT
  "exp": 1737500000
}
```

---

### Phase 2: Header Validation (HIGH)

- [ ] Create `validateTenantHeader` middleware
- [ ] Apply globally to all routes (except auth)
- [ ] Test with mismatched header (should return 403)
- [ ] Deploy to staging/prod

**Testing Command:**
```bash
# Try to access with wrong tenant header
curl -X GET https://api.etelios.com/api/hr/employees \
  -H "Authorization: Bearer $TOKEN_FROM_TENANT_A" \
  -H "X-Tenant-Id: tenant-b"
# Expected: 403 Forbidden
```

---

### Phase 3: Database Query Filtering (CRITICAL)

- [ ] Audit ALL database queries in codebase
- [ ] Add `tenantId` filter to EVERY query
- [ ] Consider Mongoose global plugin
- [ ] Test with cross-tenant access attempt
- [ ] Deploy to staging/prod

**Audit Script:**
```bash
# Find all unscoped queries in codebase
grep -r "\.find({" src/
grep -r "\.findOne({" src/
grep -r "\.countDocuments({" src/
grep -r "\.updateMany({" src/
grep -r "\.deleteMany({" src/

# Each result MUST include tenantId filter
```

---

### Phase 4: Login Response (RECOMMENDED)

- [ ] Add tenant object to login response
- [ ] Populate tenant relation
- [ ] Test login response format
- [ ] Deploy to staging/prod

---

## VERIFICATION STEPS

After implementing all backend changes:

### 1. JWT Token Test
```bash
# Login and decode token
curl -X POST https://api.etelios.com/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"care@upcapto.com","password":"Kadarkhan@123"}' \
  > login_response.json

cat login_response.json | jq -r '.accessToken' | cut -d. -f2 | base64 -d | jq

# Verify tenantId present in payload
```

---

### 2. Header Validation Test
```bash
# Extract token
TOKEN=$(cat login_response.json | jq -r '.accessToken')

# Try wrong tenant header
curl -X GET https://api.etelios.com/api/hr/employees \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-Tenant-Id: wrong-tenant"

# Expected: {"error":"TENANT_MISMATCH","message":"X-Tenant-Id header does not match JWT token"}
```

---

### 3. Data Isolation Test
```bash
# Login as tenant A
curl -X POST https://api.etelios.com/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@tenant-a.com","password":"password"}' \
  > token_a.json

# Create employee for tenant A
curl -X POST https://api.etelios.com/api/hr/employees \
  -H "Authorization: Bearer $(cat token_a.json | jq -r '.accessToken')" \
  -H "X-Tenant-Id: tenant-a" \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@tenant-a.com"}'

# Login as tenant B
curl -X POST https://api.etelios.com/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@tenant-b.com","password":"password"}' \
  > token_b.json

# Try to fetch employees as tenant B
curl -X GET https://api.etelios.com/api/hr/employees \
  -H "Authorization: Bearer $(cat token_b.json | jq -r '.accessToken')" \
  -H "X-Tenant-Id: tenant-b"

# Expected: Empty array [] (Alice should NOT be returned)
```

---

## TIMELINE

**Estimated Implementation Time:** 2-3 days

| Phase | Task | Time | Priority |
|-------|------|------|----------|
| 1 | Add tenantId to JWT | 2 hours | CRITICAL |
| 2 | Header validation middleware | 3 hours | HIGH |
| 3 | Database query audit & fix | 1-2 days | CRITICAL |
| 4 | Login response update | 1 hour | LOW |
| - | Testing & deployment | 4 hours | - |

**Blocker:** Frontend is production-ready but BLOCKED by backend

---

## CONTACT

**Frontend Security Implementation:** ✅ COMPLETE  
**Backend Security Implementation:** ⏳ PENDING

**Questions:** Contact Principal Platform Architect

---

**END OF BACKEND REQUIREMENTS**
