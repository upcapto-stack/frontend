# 🔄 Admin MFE Refactor - Progress Tracking

**Started**: January 2026  
**Status**: Phase 2 - In Progress

---

## ✅ COMPLETED

### Phase 1: Analysis
- ✅ Created comprehensive route classification report
- ✅ Identified 39 tenant-operational routes to remove/restrict
- ✅ Identified 22 routes to convert to READ-ONLY

### Phase 2: Critical Fixes (In Progress)
- ✅ Removed `tenantId` from API client default headers (`lib/api.ts`)
- ✅ Removed Users tab from super-admin dashboard
- ⏳ Deleting `/users` page
- ⏳ Restricting user APIs to READ-ONLY
- ⏳ Deleting `/roles` page
- ⏳ Restricting role APIs to READ-ONLY
- ⏳ Deleting `/tenant/*` pages
- ⏳ Deleting `/organizations` page
- ⏳ Converting tenant branding to READ-ONLY
- ⏳ Restricting branch APIs

---

## 🚧 IN PROGRESS

### Removing Tenant-Operational Routes
1. Delete `/users` page
2. Restrict `/api/users` to READ-ONLY (GET only, with tenantId filter)
3. Remove POST/PUT/DELETE from `/api/users`
4. Delete `/roles` page
5. Restrict `/api/roles` to READ-ONLY
6. Delete all `/tenant/*` pages
7. Delete `/organizations` page
8. Restrict `/api/branches` to READ-ONLY

---

## 📋 TODO

### Phase 3: Route Restructuring
- Restructure to `/platform/*` structure
- Create `/platform/companies/[id]/usage` (READ-ONLY)
- Create `/platform/companies/[id]/limits` (READ-ONLY)
- Create `/platform/companies/[id]/billing` (READ-ONLY)

### Phase 4: Service Layer
- Create `/lib/services/tenants.service.ts`
- Create `/lib/services/billing.service.ts`
- Create `/lib/services/metrics.service.ts`
- Create `/lib/services/system.service.ts`
- Refactor API routes to use service layer

### Phase 5: Auth Cleanup
- Remove mixed auth sources
- Centralize auth (prefer Shell-controlled)
- Remove tenantId from default context

### Phase 6: Consistency
- Normalize naming (super-admin vs super_admin)
- Add READ-ONLY indicators in UI
- Add explicit comments for removed/locked pages

---

## 📊 STATISTICS

### Routes Removed
- Pages: 0/18
- API Routes: 0/21
- Total: 0/39

### Routes Converted
- To READ-ONLY: 0/12
- To Platform Routes: 0/10
- Total: 0/22

---

**Last Updated**: January 2026
