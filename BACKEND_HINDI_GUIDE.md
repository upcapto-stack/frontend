# बैकएंड मल्टी-टेनेंट इम्प्लीमेंटेशन गाइड (हिंदी)

**टारगेट:** बैकएंड डेवलपमेंट टीम  
**प्राथमिकता:** 🚨 CRITICAL - Production Blocker  
**तारीख:** 21 जनवरी, 2026  
**फ्रंटएंड स्टेटस:** ✅ Complete (Backend का इंतज़ार है)

---

## 🎯 सार (EXECUTIVE SUMMARY)

### क्या हुआ:
- Frontend में **पूरी तरह से security लगा दी गई है** multi-tenant के लिए
- अब Frontend को **BACKEND से strict rules चाहिए** tenant isolation के लिए
- **System काम नहीं करेगा** जब तक backend ये changes नहीं करता

### Backend को क्या करना है:
1. ✅ JWT token में `tenantId` add करना है
2. ✅ `X-Tenant-Id` header को JWT से validate करना है
3. ✅ सभी database queries को `tenantId` से filter करना है
4. ✅ Tenant validation middleware बनाना है

### समय:
- **अनुमानित समय:** 2-3 दिन
- **Block कर रहा है:** Frontend deployment को
- **Impact:** बहुत ज्यादा - Multi-tenant data security

---

## 🚨 अभी की समस्या (CURRENT PROBLEM)

### समस्या #1: JWT Token में TenantId नहीं है

**अभी की स्थिति:**
```json
{
  "sub": "user123",
  "email": "care@upcapto.com",
  "role": "admin",
  "exp": 1737500000
  // ❌ Missing: tenantId
}
```

**असर:**
- Frontend का `TenantProvider` error throw करता है: `MISSING_TENANT_CLAIM`
- App error screen दिखाता है
- Users app access नहीं कर सकते

---

### समस्या #2: Backend X-Tenant-Id Header को Validate नहीं करता

**अभी की स्थिति:**
```javascript
// Backend किसी भी X-Tenant-Id value को accept कर लेता है
// JWT token से validate नहीं करता
```

**असर:**
- User browser DevTools में header manually change कर सकता है
- Token replay attacks possible हैं
- User दूसरे tenant का data access कर सकता है

---

### समस्या #3: Database Queries TenantId से Filter नहीं हैं

**अभी की स्थिति:**
```javascript
// ❌ सभी tenants का data return करता है
Employee.find({})
```

**असर:**
- 🚨 **CRITICAL DATA LEAKAGE**
- Tenant A, Tenant B का data देख सकता है
- Regulatory violations (GDPR, HIPAA, SOC 2)
- Customer trust खत्म हो जाता है

---

## 🔧 इम्प्लीमेंटेशन स्टेप्स (STEP BY STEP)

### Step 1: JWT Token में TenantId Add करना (2 घंटे)

#### Location:
`backend/services/auth.service.js`

#### पुराना Code:
```javascript
function generateAccessToken(user) {
  return jwt.sign(
    {
      sub: user._id,
      email: user.email,
      role: user.role,
      exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24), // 24 घंटे
    },
    process.env.JWT_SECRET
  )
}
```

#### नया Code:
```javascript
function generateAccessToken(user) {
  const payload = {
    sub: user._id.toString(),
    email: user.email,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24), // 24 घंटे
  }
  
  // CRITICAL: Non-super-admin users के लिए tenantId add करो
  if (user.role !== 'super-admin' && user.role !== 'superadmin') {
    if (!user.tenantId) {
      throw new Error('User के पास tenantId नहीं है - token नहीं बना सकते')
    }
    payload.tenantId = user.tenantId.toString()
  } else {
    // Super-admin: अगर tenant select किया है तो add करो
    if (user.selectedTenantId) {
      payload.tenantId = user.selectedTenantId.toString()
    }
  }
  
  return jwt.sign(payload, process.env.JWT_SECRET)
}
```

#### Testing:
```javascript
// Token generation test करो
const user = await User.findOne({ email: 'care@upcapto.com' })
const token = generateAccessToken(user)

// Decode करके verify करो
const decoded = jwt.verify(token, process.env.JWT_SECRET)
console.log('Token payload:', decoded)
// Expected: { sub: "...", email: "...", role: "...", tenantId: "upcapto", exp: ... }

if (!decoded.tenantId && user.role !== 'super-admin') {
  throw new Error('FAILED: Token में tenantId नहीं है')
}
console.log('✅ PASS: Token में tenantId है')
```

---

### Step 2: Tenant Validation Middleware बनाना (3 घंटे)

#### नई File बनाओ:
`backend/middleware/validateTenant.js`

#### Code:

```javascript
const jwt = require('jsonwebtoken')

/**
 * SECURITY MIDDLEWARE: Tenant context validate करता है
 * 
 * ये middleware ensure करता है:
 * 1. X-Tenant-Id header मौजूद है
 * 2. X-Tenant-Id, JWT token के tenantId से match करता है
 * 3. Tenant को header से spoof नहीं किया जा सकता
 */
function validateTenantMiddleware(options = {}) {
  const {
    exemptPaths = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout'],
    allowSuperAdminWithoutTenant = false,
  } = options

  return (req, res, next) => {
    // Exempt paths के लिए skip करो
    if (exemptPaths.includes(req.path)) {
      return next()
    }

    // Authorization header निकालो
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'UNAUTHORIZED',
        message: 'Authentication token नहीं मिला',
      })
    }

    const token = authHeader.replace('Bearer ', '')

    // JWT decode करो
    let decoded
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (error) {
      return res.status(401).json({
        error: 'UNAUTHORIZED',
        message: 'Invalid या expired token',
      })
    }

    // Check करो कि user super-admin है
    const isSuperAdmin = 
      decoded.role === 'super-admin' || 
      decoded.role === 'superadmin'

    // Super-admin exception
    if (isSuperAdmin && allowSuperAdminWithoutTenant) {
      req.tenantId = decoded.tenantId || null
      req.isSuperAdmin = true
      req.userId = decoded.sub
      return next()
    }

    // X-Tenant-Id header निकालो
    const headerTenantId = 
      req.headers['x-tenant-id'] || 
      req.headers['X-Tenant-Id']

    // CRITICAL: Header होना चाहिए
    if (!headerTenantId) {
      return res.status(400).json({
        error: 'TENANT_REQUIRED',
        message: 'इस endpoint के लिए X-Tenant-Id header जरूरी है',
      })
    }

    // CRITICAL: Token में tenantId claim होना चाहिए
    if (!decoded.tenantId) {
      return res.status(403).json({
        error: 'INVALID_TOKEN',
        message: 'Token में tenantId नहीं है। फिर से login करो।',
      })
    }

    // SECURITY: Header को token से match करो
    if (headerTenantId !== decoded.tenantId) {
      console.error('🚨 SECURITY ALERT: Tenant mismatch', {
        userId: decoded.sub,
        email: decoded.email,
        tokenTenantId: decoded.tenantId,
        headerTenantId: headerTenantId,
      })

      return res.status(403).json({
        error: 'TENANT_MISMATCH',
        message: 'X-Tenant-Id header JWT token से match नहीं करता',
      })
    }

    // SUCCESS: Validated tenantId को request में store करो
    req.tenantId = decoded.tenantId
    req.userId = decoded.sub
    req.isSuperAdmin = false

    next()
  }
}

module.exports = { validateTenantMiddleware }
```

#### Middleware को Globally Apply करो:

```javascript
// backend/app.js या server.js

const express = require('express')
const { validateTenantMiddleware } = require('./middleware/validateTenant')

const app = express()

app.use(express.json())

// Tenant validation middleware लगाओ
app.use(validateTenantMiddleware({
  exemptPaths: [
    '/auth/login',
    '/auth/register',
    '/auth/refresh',
    '/health',
  ],
}))

app.use('/api', require('./routes'))

app.listen(3000)
```

---

### Step 3: सभी Database Queries में TenantId Filter लगाना (1-2 दिन)

#### Database Schema Update:

```javascript
// हर collection में tenantId field add करो

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  tenantId: { 
    type: String, 
    required: true,
    index: true,  // Performance के लिए
  },
})

// CRITICAL: Compound index
employeeSchema.index({ tenantId: 1, email: 1 }, { unique: true })
```

#### Controllers Update - FIND Operations:

```javascript
// ❌ पहले (UNSAFE)
async function getEmployees(req, res) {
  const employees = await Employee.find({})  // सभी tenants का data!
  res.json(employees)
}

// ✅ अब (SAFE)
async function getEmployees(req, res) {
  const tenantId = req.tenantId  // Middleware से
  
  if (!tenantId) {
    return res.status(400).json({ 
      error: 'TENANT_REQUIRED',
      message: 'Request में tenant context नहीं है'
    })
  }
  
  const employees = await Employee.find({ tenantId })
  res.json(employees)
}
```

#### Controllers Update - CREATE Operations:

```javascript
// ❌ पहले (UNSAFE)
async function createEmployee(req, res) {
  const employee = new Employee(req.body)
  await employee.save()
  res.json(employee)
}

// ✅ अब (SAFE)
async function createEmployee(req, res) {
  const tenantId = req.tenantId
  
  // SECURITY: Middleware से tenantId force करो
  const employee = new Employee({
    ...req.body,
    tenantId,  // Validated tenantId से override
  })
  
  await employee.save()
  res.json(employee)
}
```

#### Controllers Update - UPDATE Operations:

```javascript
// ❌ पहले (UNSAFE)
async function updateEmployee(req, res) {
  const { id } = req.params
  const employee = await Employee.findByIdAndUpdate(id, req.body, { new: true })
  res.json(employee)
}

// ✅ अब (SAFE)
async function updateEmployee(req, res) {
  const { id } = req.params
  const tenantId = req.tenantId
  
  // CRITICAL: id AUR tenantId DONO se filter करो
  const employee = await Employee.findOneAndUpdate(
    { _id: id, tenantId },  // ← tenantId must include
    { ...req.body, tenantId },
    { new: true }
  )
  
  if (!employee) {
    return res.status(404).json({ 
      error: 'NOT_FOUND',
      message: 'Employee नहीं मिला या access denied'
    })
  }
  
  res.json(employee)
}
```

---

### Step 4: Login Endpoint Update करना (1 घंटा)

```javascript
// backend/routes/auth.js

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // User find करो tenant के साथ
    const user = await User.findOne({ email })
      .populate('tenant')
      .select('+password')

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        error: 'INVALID_CREDENTIALS',
        message: 'Invalid email या password',
      })
    }

    // SECURITY: Non-super-admin के पास tenantId होना चाहिए
    if (user.role !== 'super-admin' && !user.tenantId) {
      return res.status(500).json({
        success: false,
        error: 'TENANT_MISSING',
        message: 'User account tenant से associated नहीं है',
      })
    }

    // Tokens generate करो
    const accessToken = generateAccessToken(user)
    const refreshToken = generateRefreshToken(user)

    // Response बनाओ
    const userResponse = {
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      tenantId: user.tenantId?.toString(),
    }

    // Tenant details include करो
    if (user.tenant) {
      userResponse.tenant = {
        id: user.tenant._id,
        domain: user.tenant.domain,
        name: user.tenant.name,
      }
    }

    res.json({
      success: true,
      accessToken,
      refreshToken,
      user: userResponse,
    })

  } catch (error) {
    console.error('❌ Login error:', error)
    res.status(500).json({
      success: false,
      error: 'INTERNAL_ERROR',
      message: 'Login के दौरान error आया',
    })
  }
})
```

---

## 🧪 टेस्टिंग कैसे करें

### Test 1: Token में TenantId है या नहीं

```bash
# Login करो
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"care@upcapto.com","password":"Kadarkhan@123"}' \
  > response.json

# Token decode करो
cat response.json | jq -r '.accessToken' | cut -d. -f2 | base64 -d | jq

# Verify करो कि tenantId है
# Expected: { "sub": "...", "tenantId": "upcapto", ... }
```

---

### Test 2: X-Tenant-Id Validation

```bash
# Token निकालो
TOKEN=$(cat response.json | jq -r '.accessToken')

# Wrong tenant header भेजो
curl -X GET http://localhost:3000/api/hr/employees \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-Tenant-Id: wrong-tenant"

# Expected: 403 Forbidden - "TENANT_MISMATCH"
```

---

### Test 3: Data Isolation

```bash
# Tenant A के लिए employee बनाओ
curl -X POST http://localhost:3000/api/hr/employees \
  -H "Authorization: Bearer $TOKEN_A" \
  -H "X-Tenant-Id: tenant-a" \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@a.com"}'

# Tenant B से employees fetch करो
curl -X GET http://localhost:3000/api/hr/employees \
  -H "Authorization: Bearer $TOKEN_B" \
  -H "X-Tenant-Id: tenant-b"

# Expected: Empty array [] (Alice दिखना नहीं चाहिए)
```

---

## 🚀 DEPLOYMENT CHECKLIST

### Deploy करने से पहले:

- [ ] Code review complete
- [ ] All tests passing
- [ ] Database migration script ready
- [ ] Staging में test किया
- [ ] Environment variables set

### Deployment Steps:

```bash
# 1. Database migration
node scripts/migrate-add-tenant-id.js

# 2. Backend deploy
git push production main

# 3. Services restart
pm2 reload backend

# 4. Verify
curl https://api.etelios.com/health
```

### Deploy करने के बाद:

- [ ] JWT tokens में tenantId verify करो
- [ ] Error rates monitor करो
- [ ] Cross-tenant access test करो
- [ ] Users को logout/login के लिए बोलो

---

## 🐛 COMMON PROBLEMS

### Problem 1: "Token missing tenantId claim"

**कारण:** User के पास पुराना token है

**समाधान:** 
```
User को logout करके फिर से login करना होगा
```

---

### Problem 2: "TENANT_MISMATCH"

**कारण:** Frontend गलत header भेज रहा है

**समाधान:**
```javascript
// Frontend की X-Tenant-Id header logic check करो
// JWT token decode करके verify करो
```

---

### Problem 3: Cross-tenant data दिख रहा है

**कारण:** Database query में tenantId filter नहीं है

**समाधान:**
```bash
# Unscoped queries find करो
grep -r "\.find({}" backend/

# हर query में tenantId होना चाहिए
Employee.find({ tenantId })  # ✅ सही
```

---

## 📞 HELP

**सवाल हैं?**
- Frontend Team: `FRONTEND_TENANT_ISOLATION_COMPLETE.md` देखो
- Backend Issues: Backend Lead से contact करो
- Security: Principal Architect से पूछो

---

## ✅ SUMMARY

**क्या करना है:**
1. ✅ JWT में tenantId add करो (2 घंटे)
2. ✅ Tenant validation middleware बनाओ (3 घंटे)
3. ✅ सभी queries में tenantId filter लगाओ (1-2 दिन)
4. ✅ Login endpoint update करो (1 घंटा)

**कुल समय:** 2-3 दिन  
**Impact:** Production blocker  
**Priority:** CRITICAL 🚨

---

**दस्तावेज़ संस्करण:** 1.0  
**अंतिम अपडेट:** 21 जनवरी, 2026

**बैकएंड इम्प्लीमेंटेशन गाइड समाप्त**
