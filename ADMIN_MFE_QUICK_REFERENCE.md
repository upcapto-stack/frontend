# 📖 Admin MFE - Quick Reference Guide

**Last Updated**: January 2026

---

## 🚀 Quick Start

### New Routes (Use These)
```typescript
// List companies
router.push('/platform/companies')

// Create company
router.push('/platform/companies/new')

// View company (READ-ONLY)
router.push(`/platform/companies/${companyId}/overview`)
router.push(`/platform/companies/${companyId}/usage`)
router.push(`/platform/companies/${companyId}/limits`)
router.push(`/platform/companies/${companyId}/billing`)
```

### Legacy Routes (Redirects)
```typescript
// These redirect to new routes automatically
/tenants → /platform/companies
/tenants/new → /platform/companies/new
/tenants/[id] → /platform/companies/[id]/overview
```

---

## 🔧 Service Layer Usage

### Tenants Service
```typescript
import { tenantsService } from '@/lib/services/tenants.service'

// Get companies
const companies = await tenantsService.getTenants({
  search: 'Acme',
  status: 'active',
  page: 1,
  limit: 25
})

// Get company details
const company = await tenantsService.getTenantById(companyId)

// Create company
const newCompany = await tenantsService.createTenant({
  name: 'New Company',
  email: 'admin@company.com',
  plan: 'Enterprise',
  modules: ['hr', 'crm']
})

// Suspend company
await tenantsService.suspendTenant(companyId)

// Delete company
await tenantsService.deleteTenant(companyId)

// Get company usage (READ-ONLY)
const usage = await tenantsService.getTenantUsage(companyId)

// Get company limits (READ-ONLY)
const limits = await tenantsService.getTenantLimits(companyId)

// Get company billing (READ-ONLY)
const billing = await tenantsService.getTenantBilling(companyId)
```

### Metrics Service
```typescript
import { metricsService } from '@/lib/services/metrics.service'

// Get platform metrics
const metrics = await metricsService.getPlatformMetrics()

// Get system health
const health = await metricsService.getSystemHealth()

// Get system alerts
const alerts = await metricsService.getSystemAlerts()

// Get recent activities
const activities = await metricsService.getRecentActivities(10)
```

### Billing Service
```typescript
import { billingService } from '@/lib/services/billing.service'

// Get billing overview
const overview = await billingService.getBillingOverview()

// Get company billing
const companyBilling = await billingService.getCompanyBilling(companyId)
```

### System Service
```typescript
import { systemService } from '@/lib/services/system.service'

// Get system status
const status = await systemService.getSystemStatus()

// Get backup status
const backup = await systemService.getBackupStatus()

// Get system logs
const logs = await systemService.getSystemLogs({ level: 'error', limit: 100 })
```

---

## 🔐 Auth Utilities

```typescript
import { 
  getAuthToken, 
  getUserRole, 
  isPlatformAdmin, 
  getTenantContext,
  buildApiHeaders 
} from '@/lib/utils/auth'

// Get token
const token = getAuthToken()

// Get role (normalized to 'super-admin')
const role = getUserRole() // Returns 'super-admin' (normalized)

// Check if platform admin
if (isPlatformAdmin()) {
  // Platform admin logic
}

// Get tenant context (only when viewing a company)
const tenantId = getTenantContext() // Returns null by default

// Build API headers (no tenantId by default)
const headers = buildApiHeaders()

// Build API headers with explicit tenantId (when viewing company)
const headers = buildApiHeaders(undefined, companyId)
```

---

## 🚫 What Platform Admin CANNOT Do

### Blocked Operations
- ❌ Create/edit/delete tenant users
- ❌ Manage tenant roles & permissions
- ❌ Create/edit/delete tenant branches
- ❌ Edit tenant branding
- ❌ Edit tenant settings
- ❌ Edit company details (only view)

### API Responses
All blocked operations return:
```json
{
  "success": false,
  "error": "FORBIDDEN",
  "message": "Platform Admin cannot [action] tenant [resource]. [Resource] management is tenant-operational and must be performed by tenant admins."
}
```
**Status Code**: `403 Forbidden`

---

## ✅ What Platform Admin CAN Do

### Allowed Operations
- ✅ Create companies
- ✅ Suspend companies
- ✅ Delete companies
- ✅ View company data (READ-ONLY)
- ✅ View company usage (READ-ONLY)
- ✅ View company limits (READ-ONLY)
- ✅ View company billing (READ-ONLY)
- ✅ Manage plans and modules
- ✅ View platform metrics
- ✅ View system health

---

## 📝 Common Patterns

### Viewing a Company
```typescript
// Navigate to company overview
router.push(`/platform/companies/${companyId}/overview`)

// Fetch company data (READ-ONLY)
const company = await tenantsService.getTenantById(companyId)

// Fetch company usage (READ-ONLY)
const usage = await tenantsService.getTenantUsage(companyId)
```

### Creating a Company
```typescript
// Navigate to create page
router.push('/platform/companies/new')

// Create company via service
const newCompany = await tenantsService.createTenant({
  name: 'Company Name',
  email: 'admin@company.com',
  plan: 'Enterprise',
  modules: ['hr', 'crm']
})

// Redirect to company overview
router.push(`/platform/companies/${newCompany.id}/overview`)
```

### Error Handling
```typescript
try {
  const company = await tenantsService.getTenantById(companyId)
} catch (error: any) {
  if (error.message?.includes('FORBIDDEN')) {
    // Handle forbidden operation
    console.error('Platform Admin cannot perform this operation')
  } else if (error.message?.includes('UNAUTHORIZED')) {
    // Handle auth error
    router.push('/auth/login')
  } else {
    // Handle other errors
    console.error('Error:', error)
  }
}
```

---

## 🎨 UI Components

### READ-ONLY Badge
```tsx
<Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50">
  READ-ONLY
</Badge>
```

### Disabled Input
```tsx
<Input
  value={value}
  disabled
  readOnly
  className="opacity-60 cursor-not-allowed"
/>
```

### READ-ONLY Message
```tsx
<p className="text-gray-200 mt-2">
  Platform Admin - READ-ONLY Overview. Company management is tenant-operational.
</p>
```

---

## 🔄 Migration Checklist

- [ ] Update all route references from `/tenants` to `/platform/companies`
- [ ] Replace direct API calls with service layer methods
- [ ] Use auth utilities instead of direct localStorage access
- [ ] Remove Edit buttons for company details
- [ ] Add READ-ONLY badges to company detail pages
- [ ] Update error handling for 403 FORBIDDEN responses
- [ ] Test company creation/suspension/deletion
- [ ] Verify READ-ONLY views work correctly

---

## 📚 Documentation Files

- `ADMIN_MFE_REFACTOR_ANALYSIS.md` - Phase 1 analysis
- `ADMIN_MFE_REFACTOR_PHASE2_COMPLETE.md` - Phase 2 completion
- `ADMIN_MFE_REFACTOR_COMPLETE.md` - Complete refactoring details
- `ADMIN_MFE_REFACTOR_FINAL_SUMMARY.md` - Executive summary
- `ADMIN_MFE_QUICK_REFERENCE.md` - This file

---

**Quick Reference Version**: 1.0  
**Last Updated**: January 2026
