# Backend Multi-Tenant - Quick Reference

**Priority:** 🚨 CRITICAL  
**Time:** 2-3 days  
**Status:** Production Blocker

---

## 🎯 4 CRITICAL CHANGES REQUIRED

### 1️⃣ Add `tenantId` to JWT Token

**File:** `backend/services/auth.service.js`

```javascript
// Add this to token payload
payload.tenantId = user.tenantId.toString()
```

**Test:**
```bash
# Decode token and verify tenantId exists
echo $TOKEN | cut -d. -f2 | base64 -d | jq
```

---

### 2️⃣ Create Tenant Validation Middleware

**File:** `backend/middleware/validateTenant.js`

```javascript
function validateTenantMiddleware(req, res, next) {
  const decoded = jwt.verify(token, process.env.JWT_SECRET)
  const headerTenantId = req.headers['x-tenant-id']
  
  if (headerTenantId !== decoded.tenantId) {
    return res.status(403).json({ error: 'TENANT_MISMATCH' })
  }
  
  req.tenantId = decoded.tenantId
  next()
}
```

**Apply:**
```javascript
app.use(validateTenantMiddleware())
```

---

### 3️⃣ Filter ALL Database Queries

**Before:**
```javascript
Employee.find({})  // ❌ Returns ALL tenants
```

**After:**
```javascript
Employee.find({ tenantId: req.tenantId })  // ✅ Only one tenant
```

**Apply to:** Find, Create, Update, Delete, Aggregate

---

### 4️⃣ Update Login Endpoint

**Add tenant to response:**
```javascript
res.json({
  accessToken,
  refreshToken,
  user: {
    id: user._id,
    email: user.email,
    tenantId: user.tenantId,  // ← Add this
    tenant: {
      id: user.tenant._id,
      domain: user.tenant.domain,
    }
  }
})
```

---

## 🧪 QUICK TEST

```bash
# 1. Login
TOKEN=$(curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@tenant.com","password":"pass"}' \
  | jq -r '.accessToken')

# 2. Verify token has tenantId
echo $TOKEN | cut -d. -f2 | base64 -d | jq .tenantId

# 3. Test API with correct header
curl -X GET http://localhost:3000/api/employees \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-Tenant-Id: tenant-a"
# Expected: 200 OK

# 4. Test API with wrong header
curl -X GET http://localhost:3000/api/employees \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-Tenant-Id: tenant-b"
# Expected: 403 Forbidden
```

---

## ⚠️ BREAKING CHANGES

1. **Users must re-login** after deployment
2. **Old tokens will fail** (missing tenantId)
3. **All queries MUST filter by tenantId**
4. **Missing X-Tenant-Id returns 400**

---

## 📊 WHAT COLLECTIONS NEED TENANTID

✅ **Add to these collections:**
- employees
- departments
- attendance
- leaves
- payroll
- projects
- tasks
- clients
- sales
- inventory
- invoices
- expenses

❌ **Don't add to these:**
- tenants (is the tenant registry)
- system_logs

---

## 🚀 DEPLOYMENT ORDER

```bash
# 1. Run migration
node scripts/migrate-add-tenant-id.js

# 2. Deploy code
git push production main

# 3. Restart
pm2 reload backend

# 4. Verify
curl https://api.etelios.com/health
```

---

## 🐛 COMMON ERRORS

### "TENANT_REQUIRED" (400)
**Cause:** Missing X-Tenant-Id header  
**Fix:** Frontend issue, check API client

### "TENANT_MISMATCH" (403)
**Cause:** Header doesn't match JWT  
**Fix:** User needs to logout/login

### "Token missing tenantId claim" (403)
**Cause:** Old token  
**Fix:** User needs to logout/login

### Cross-tenant data visible
**Cause:** Query not filtered  
**Fix:** Add `{ tenantId: req.tenantId }` to query

---

## 📞 HELP

- **Full Guide:** `BACKEND_COMPLETE_IMPLEMENTATION_GUIDE.md`
- **Hindi Guide:** `BACKEND_HINDI_GUIDE.md`
- **Frontend Status:** `FRONTEND_TENANT_ISOLATION_COMPLETE.md`

---

## ✅ CHECKLIST

- [ ] JWT token has tenantId
- [ ] Middleware validates tenant
- [ ] All queries filtered by tenantId
- [ ] Login returns tenant info
- [ ] Migration script run
- [ ] Tests passing
- [ ] Deployed to staging
- [ ] Deployed to production

---

**Estimated Time:** 2-3 days  
**Last Updated:** January 21, 2026

**END OF QUICK REFERENCE**
