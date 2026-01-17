# 🔍 Admin MFE Refactor - Phase 1: Codebase Analysis Report

**Date**: January 2026  
**Purpose**: Classify all routes and identify platform vs tenant operational boundaries

---

## 📊 EXECUTIVE SUMMARY

**Current State**: Admin MFE is a **mixed-responsibility** application that incorrectly allows Platform Admin to perform tenant operational tasks.

**Critical Issues Found**:
1. ❌ **Tenant User Management** - Platform admin can create/edit/delete tenant users
2. ❌ **Tenant Role Management** - Platform admin manages tenant roles & permissions
3. ❌ **Tenant Branch Management** - Platform admin manages tenant stores/branches
4. ❌ **Tenant Settings** - Platform admin can modify tenant internal settings
5. ❌ **Tenant Security** - Platform admin manages tenant security policies
6. ❌ **Mixed Auth Context** - Uses tenantId from localStorage (wrong for platform admin)

**Total Routes Analyzed**: 84 pages + 28 API routes = 112 routes

---

## 🎯 ROUTE CLASSIFICATION

### ✅ PLATFORM-LEVEL (KEEP - 45 routes)

#### Tenant Lifecycle Management (8 routes)
- ✅ `/tenants` - List all companies (READ-ONLY overview)
- ✅ `/tenants/new` - Create new company
- ✅ `/tenants/[id]` - View company details (READ-ONLY)
- ✅ `/tenants/[id]/branding` - **CONVERT TO READ-ONLY** (view only, no edit)
- ✅ `GET /api/tenants` - List companies
- ✅ `POST /api/tenants` - Create company
- ✅ `GET /api/tenants/[id]` - Get company details
- ✅ `POST /api/tenants/[id]/suspend` - Suspend company
- ✅ `GET /api/tenants/stats` - Company statistics

#### Platform Overview & Metrics (6 routes)
- ✅ `/super-admin` - Platform dashboard
- ✅ `/super-admin/overview-tab` - Platform overview
- ✅ `/analytics` - Platform analytics
- ✅ `GET /api/platform/metrics` - Platform metrics
- ✅ `GET /api/analytics` - Platform analytics
- ✅ `GET /api/metrics` - System metrics

#### Platform System Health (15 routes)
- ✅ `/system` - System management hub
- ✅ `/system/monitoring` - Platform monitoring
- ✅ `/system/performance` - Platform performance
- ✅ `/system/backup` - Platform backup (NOT tenant backup)
- ✅ `/system/logs` - Platform logs
- ✅ `/system/maintenance` - Platform maintenance
- ✅ `/system/health-check` - Platform health
- ✅ `/system/configuration` - Platform configuration
- ✅ `/system/updates` - Platform updates
- ✅ `/system/patches` - Platform patches
- ✅ `/system/licensing` - Platform licensing
- ✅ `/system/restore-points` - Platform restore points
- ✅ `/system/backup-schedule` - Platform backup schedule
- ✅ `/system/audit` - Platform audit
- ✅ `/system/integrations` - Platform integrations
- ✅ `GET /api/system/alerts` - Platform alerts
- ✅ `GET /api/health` - Health check

#### Platform Security Overview (13 routes - READ-ONLY)
- ✅ `/security` - Security hub
- ✅ `/security/dashboard` - Security overview (READ-ONLY)
- ✅ `/security/audit` - Security audit logs (READ-ONLY)
- ✅ `/security/compliance` - Compliance overview (READ-ONLY)
- ✅ `/security/incidents` - Security incidents (READ-ONLY)
- ✅ `/security/monitoring` - Security monitoring (READ-ONLY)
- ✅ `/security/reporting` - Security reports (READ-ONLY)
- ✅ `/security/risk` - Risk assessment (READ-ONLY)
- ✅ `/security/threats` - Threat overview (READ-ONLY)
- ✅ `/security/vulnerabilities` - Vulnerability overview (READ-ONLY)
- ⚠️ `/security/access` - **CONVERT TO READ-ONLY** (view platform access, not tenant access)
- ⚠️ `/security/data-protection` - **CONVERT TO READ-ONLY** (platform policies only)
- ⚠️ `/security/encryption` - **CONVERT TO READ-ONLY** (platform encryption settings)
- ⚠️ `/security/policies` - **CONVERT TO READ-ONLY** (platform policies, not tenant)
- ⚠️ `/security/penetration` - **CONVERT TO READ-ONLY** (platform penetration tests)
- ⚠️ `/security/training` - **CONVERT TO READ-ONLY** (platform training materials)

#### Platform Billing & Usage (4 routes)
- ✅ `/billing` - Platform billing overview
- ✅ `/reports` - Platform reports
- ✅ `/reports/[id]` - Platform report details
- ✅ `GET /api/audit-logs` - Platform audit logs (with tenantId filter for READ-ONLY)

#### Platform Settings (3 routes)
- ✅ `/settings` - Platform settings (NOT tenant settings)
- ✅ `GET /api/settings` - Platform settings
- ✅ `GET /api/settings/system` - Public system settings
- ✅ `GET /api/settings/[key]` - Platform setting by key
- ✅ `PUT /api/settings/[key]` - Update platform setting

#### Platform Activities & Notifications (3 routes)
- ✅ `/activity-log` - Platform activity log
- ✅ `/login-analytics` - Platform login analytics
- ✅ `GET /api/activities` - Platform activities
- ✅ `GET /api/notifications` - Platform notifications
- ✅ `PUT /api/notifications/[id]/read` - Mark notification read

#### Platform Integration Management (13 routes)
- ✅ `/integration/*` - All integration pages (platform-level integrations)
- ✅ `GET /api/integrations` - Platform integrations
- ✅ `POST /api/integrations` - Create platform integration

#### Other Platform Routes (3 routes)
- ✅ `/` - Root redirect
- ✅ `/domain-mapping` - Domain mapping (platform-level)
- ✅ `/theme-manager` - Theme manager (platform-level, not tenant)
- ✅ `/theme-customizer` - Theme customizer (platform-level)
- ✅ `/tenant-branding` - **CONVERT TO READ-ONLY** (view tenant branding, no edit)

---

### ❌ TENANT-OPERATIONAL (MUST REMOVE/LOCK - 39 routes)

#### Tenant User Management (5 routes) - **CRITICAL VIOLATION**
- ❌ `/users` - **REMOVE** - Platform admin should NOT manage tenant users
- ❌ `GET /api/users` - **REMOVE or RESTRICT** - Only allow READ-ONLY with tenantId filter
- ❌ `POST /api/users` - **REMOVE** - Platform admin cannot create tenant users
- ❌ `PUT /api/users` - **REMOVE** - Platform admin cannot edit tenant users
- ❌ `DELETE /api/users` - **REMOVE** - Platform admin cannot delete tenant users
- ❌ `GET /api/users/[id]` - **CONVERT TO READ-ONLY** - View only, no edit
- ❌ `PUT /api/users/[id]` - **REMOVE**
- ❌ `DELETE /api/users/[id]` - **REMOVE**
- ❌ `POST /api/users/[id]/suspend` - **REMOVE** - Tenant admin manages this
- ❌ `POST /api/users/[id]/reset-password` - **REMOVE** - Tenant admin manages this
- ❌ `GET /api/users/stats` - **CONVERT TO READ-ONLY** - Platform-wide stats only

#### Tenant Role Management (3 routes) - **CRITICAL VIOLATION**
- ❌ `/roles` - **REMOVE** - Platform admin should NOT manage tenant roles
- ❌ `GET /api/roles` - **REMOVE or RESTRICT** - Only allow READ-ONLY with tenantId filter
- ❌ `POST /api/roles` - **REMOVE** - Platform admin cannot create tenant roles
- ❌ `GET /api/roles/[id]` - **CONVERT TO READ-ONLY** - View only
- ❌ `PUT /api/roles/[id]` - **REMOVE** - Platform admin cannot edit tenant roles
- ❌ `DELETE /api/roles/[id]` - **REMOVE** - Platform admin cannot delete tenant roles

#### Tenant Branch/Store Management (3 routes) - **CRITICAL VIOLATION**
- ❌ `/tenant/branches` - **REMOVE** - Platform admin should NOT manage tenant branches
- ❌ `GET /api/branches` - **REMOVE or RESTRICT** - Only allow READ-ONLY with tenantId filter
- ❌ `POST /api/branches` - **REMOVE** - Platform admin cannot create tenant branches
- ❌ `GET /api/branches/[id]` - **CONVERT TO READ-ONLY** - View only
- ❌ `PUT /api/branches/[id]` - **REMOVE** - Platform admin cannot edit tenant branches
- ❌ `DELETE /api/branches/[id]` - **REMOVE** - Platform admin cannot delete tenant branches

#### Tenant-Specific Pages (13 routes) - **CRITICAL VIOLATION**
- ❌ `/tenant/dashboard` - **REMOVE** - This is tenant operational
- ❌ `/tenant/analytics` - **REMOVE** - Tenant operational
- ❌ `/tenant/backup` - **REMOVE** - Tenant operational
- ❌ `/tenant/billing` - **REMOVE** - Tenant operational (use `/platform/companies/[id]/billing` instead)
- ❌ `/tenant/branches` - **REMOVE** - Tenant operational
- ❌ `/tenant/branding` - **REMOVE** - Tenant operational
- ❌ `/tenant/compliance` - **REMOVE** - Tenant operational
- ❌ `/tenant/isolation` - **REMOVE** - Tenant operational
- ❌ `/tenant/limits` - **CONVERT** - Move to `/platform/companies/[id]/limits` (READ-ONLY)
- ❌ `/tenant/migration` - **REMOVE** - Tenant operational
- ❌ `/tenant/onboarding` - **REMOVE** - Tenant operational
- ❌ `/tenant/restore` - **REMOVE** - Tenant operational
- ❌ `/tenant/scaling` - **REMOVE** - Tenant operational
- ❌ `/tenant/security` - **REMOVE** - Tenant operational
- ❌ `/tenant/settings` - **REMOVE** - Tenant operational
- ❌ `/tenant/usage` - **CONVERT** - Move to `/platform/companies/[id]/usage` (READ-ONLY)

#### Tenant Organizations (3 routes) - **NEEDS CLARIFICATION**
- ⚠️ `/organizations` - **CLARIFY** - If this is tenant-level orgs, REMOVE. If platform-level, KEEP.
- ⚠️ `GET /api/organizations` - **CLARIFY** - Same as above
- ⚠️ `POST /api/organizations` - **CLARIFY** - Same as above
- ⚠️ `GET /api/organizations/[id]` - **CLARIFY** - Same as above
- ⚠️ `PUT /api/organizations/[id]` - **CLARIFY** - Same as above
- ⚠️ `DELETE /api/organizations/[id]` - **CLARIFY** - Same as above

**Note**: Based on code analysis, `/organizations` appears to be tenant-level (has `tenantId` field). Should be REMOVED.

---

## 🔴 CRITICAL ISSUES IDENTIFIED

### 1. **Tenant User Management Violation**
**Location**: `/users`, `/api/users/*`  
**Issue**: Platform admin can create, edit, delete, suspend tenant users  
**Impact**: **CRITICAL** - Violates tenant autonomy  
**Fix**: Remove all user management pages/APIs. Only allow READ-ONLY view with tenantId filter.

### 2. **Tenant Role Management Violation**
**Location**: `/roles`, `/api/roles/*`  
**Issue**: Platform admin manages tenant roles & permissions  
**Impact**: **CRITICAL** - Violates tenant autonomy  
**Fix**: Remove all role management pages/APIs. Only allow READ-ONLY view with tenantId filter.

### 3. **Tenant Branch Management Violation**
**Location**: `/tenant/branches`, `/api/branches/*`  
**Issue**: Platform admin manages tenant stores/branches  
**Impact**: **CRITICAL** - Violates tenant autonomy  
**Fix**: Remove all branch management pages/APIs. Only allow READ-ONLY view with tenantId filter.

### 4. **Tenant Settings Violation**
**Location**: `/tenant/settings`  
**Issue**: Platform admin can modify tenant internal settings  
**Impact**: **CRITICAL** - Violates tenant autonomy  
**Fix**: Remove tenant settings page. Platform admin should only view tenant settings (READ-ONLY).

### 5. **Tenant Security Violation**
**Location**: `/tenant/security`  
**Issue**: Platform admin manages tenant security  
**Impact**: **CRITICAL** - Violates tenant autonomy  
**Fix**: Remove tenant security page. Platform admin should only view security overview (READ-ONLY).

### 6. **Mixed Auth Context**
**Location**: `lib/api.ts`, all API routes  
**Issue**: Uses `localStorage.getItem('tenantId')` in API client  
**Impact**: **HIGH** - Platform admin should NOT have tenant context by default  
**Fix**: Remove tenantId from API client. Only add tenantId when viewing specific company (explicit context).

### 7. **Tenant Branding Edit Access**
**Location**: `/tenants/[id]/branding`  
**Issue**: Platform admin can edit tenant branding  
**Impact**: **MEDIUM** - Should be READ-ONLY  
**Fix**: Convert to READ-ONLY view only.

### 8. **Super Admin Dashboard - Users Tab**
**Location**: `/super-admin/users-tab.tsx`  
**Issue**: Shows tenant user management in platform dashboard  
**Impact**: **CRITICAL** - Violates tenant autonomy  
**Fix**: Remove Users tab or convert to READ-ONLY platform-wide user stats.

---

## 🏗️ ARCHITECTURE ISSUES

### 1. **API Route Business Logic**
**Issue**: API routes contain fallback logic + business logic  
**Location**: All `/app/api/**/route.ts` files  
**Impact**: **HIGH** - Hard to maintain, test, and enforce permissions  
**Fix**: Extract to service layer (`/lib/services/`)

### 2. **No Permission Enforcement**
**Issue**: No explicit permission checks in API routes  
**Location**: All API routes  
**Impact**: **CRITICAL** - Platform admin can perform tenant operations  
**Fix**: Add permission middleware/service layer

### 3. **Inconsistent Naming**
**Issue**: Mixed naming conventions:
- `super-admin` vs `super_admin`
- `active` vs `ACTIVE`
- `tenant` vs `company`
**Impact**: **MEDIUM** - Confusion, harder to maintain  
**Fix**: Normalize to consistent naming

### 4. **Auth Duplication**
**Issue**: Multiple auth sources:
- localStorage (`auth-token`, `access_token`)
- Cookies (`auth-token`, `access_token`, `userRole`)
- Zustand store
**Impact**: **HIGH** - Inconsistent auth state  
**Fix**: Centralize auth (prefer Shell-controlled)

---

## 📋 REFACTORING PRIORITY

### **P0 - CRITICAL (Must Fix Immediately)**
1. Remove `/users` page and all user management APIs (except READ-ONLY stats)
2. Remove `/roles` page and all role management APIs (except READ-ONLY view)
3. Remove `/tenant/*` pages (except convert usage/limits to platform routes)
4. Remove `/api/branches` POST/PUT/DELETE (keep GET with tenantId filter)
5. Remove tenantId from API client default headers

### **P1 - HIGH (Fix in Phase 2)**
1. Convert tenant branding to READ-ONLY
2. Remove Users tab from super-admin dashboard
3. Add service layer for API routes
4. Add permission enforcement middleware

### **P2 - MEDIUM (Fix in Phase 3-4)**
1. Restructure routes to `/platform/*`
2. Normalize naming conventions
3. Centralize auth
4. Add READ-ONLY indicators in UI

---

## 📊 STATISTICS

### Current Route Distribution
- **Platform-Level**: 45 routes (40%)
- **Tenant-Operational**: 39 routes (35%)
- **Needs Clarification**: 6 routes (5%)
- **Needs Conversion**: 22 routes (20%)

### Routes to Remove
- **Pages**: 18 pages
- **API Routes**: 21 API routes
- **Total**: 39 routes to remove/restrict

### Routes to Convert
- **To READ-ONLY**: 12 routes
- **To Platform Routes**: 10 routes
- **Total**: 22 routes to convert

---

## ✅ VALIDATION CHECKLIST

After refactoring, verify:
- [ ] Platform admin CANNOT create/edit/delete tenant users
- [ ] Platform admin CANNOT manage tenant roles
- [ ] Platform admin CANNOT manage tenant branches
- [ ] Platform admin CANNOT modify tenant settings
- [ ] Platform admin CAN view tenant data (READ-ONLY) when viewing company
- [ ] Platform admin CAN create/suspend/delete companies
- [ ] Platform admin CAN manage plans and modules
- [ ] Platform admin CAN view platform metrics and health
- [ ] No tenantId in default API headers
- [ ] All tenant-operational routes removed or locked

---

## 🎯 NEXT STEPS

1. **Phase 2**: Remove tenant-operational routes
2. **Phase 3**: Restructure to `/platform/*`
3. **Phase 4**: Add service layer and permission enforcement
4. **Phase 5**: Clean up auth and tenant context
5. **Phase 6**: Normalize naming and add consistency

---

**Report Generated**: January 2026  
**Status**: ✅ Ready for Phase 2 Refactoring
