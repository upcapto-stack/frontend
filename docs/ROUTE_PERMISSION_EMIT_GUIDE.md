# Route Permission Implementation Spec

Last updated: 2026-04-15  
Audience: Frontend + Backend developers  
Applies to: Shell (`localhost:3000`) and connected MFEs (HRMS/CRM/Sales/Inventory/Financial/Admin)

---

## 1) Goal

Define one shared contract so all of these work consistently from permissions:

1. Sidebar visibility (which modules/menus are visible)
2. Route access (direct URL open allowed/blocked)
3. In-page capabilities (buttons/actions)
4. View mode inside same page (summary/manager/admin layout)

If backend emits only business permissions (`read_users`, `write_reports`) and not route permissions, sidebar and routing become inconsistent.

---

## 2) Permission model (must use all 3)

### A. Route permissions (navigation + page entry)

Format:

- `route:/<path>`
- lowercase path
- no trailing spaces/dots

Examples:

- `route:/dashboard`
- `route:/employees`
- `route:/attendance`
- `route:/admin/permissions`

### B. Action permissions (business operations)

Examples:

- `read_users`, `write_users`, `approve_attendance`, `manage_expenses`

### C. View permissions (optional but recommended)

Use to control which layout/sections show inside same route.

Examples:

- `view:hr_dashboard:summary`
- `view:hr_dashboard:manager`
- `view:hr_dashboard:admin`
- `view:inventory:minimal`
- `view:inventory:full`

---

## 3) How frontend currently decides sidebar visibility

Shell route gate is route-first:

1. wildcard (`*`, `**`, `ALL`) => allow all
2. check `route:/...` aliases for current path
3. tenant-admin fallback hints:
   - `route:/tenant-admin`
   - `route:/admin`
   - `view_admin_dashboard`
   - `view_tenant_admin`
   - `manage_permission_matrix`
   - `admin_settings`

Important:

- Catalog codes like `read_users`, `write_assets`, `view_sales_data` do not automatically unlock sidebar links.
- Backend must emit explicit `route:/...` for reliable nav.

---

## 4) Shell route inventory (what backend must know)

Below are core routes used by Shell menus. Backend should emit matching `route:/...` as applicable.

### Core

- `route:/dashboard`
- `route:/tenant-admin`
- `route:/store-dashboard`
- `route:/store-management`
- `route:/store-details`
- `route:/documents`
- `route:/notifications`

### HRMS module (shell links)

- `route:/` (HR dashboard entry for HRMS MFE)
- `route:/employees`
- `route:/stores`
- `route:/attendance`
- `route:/geofencing`
- `route:/payroll`
- `route:/payroll/deductions/manage`
- `route:/payslips`
- `route:/performance`
- `route:/recruitment`
- `route:/training`
- `route:/benefits`
- `route:/compliance`

### Sales module (shell links)

- `route:/orders`
- `route:/customers`
- `route:/products`
- `route:/pos`
- `route:/reports`

### Admin routes (shell-origin)

- `route:/admin`
- `route:/admin/permissions`
- `route:/admin/super-admin`
- `route:/admin/tenants/new`
- `route:/admin/tenants/analytics`
- `route:/admin/users`
- `route:/admin/users/roles`
- `route:/admin/users/permissions`
- `route:/admin/system/general`
- `route:/admin/system/security`
- `route:/admin/system/integrations`
- `route:/admin/system/backups`
- `route:/admin/billing/invoices`
- `route:/admin/billing/payments`
- `route:/admin/billing/plans`
- `route:/admin/calendar`
- `route:/admin/help/documentation`
- `route:/admin/help/tickets`
- `route:/admin/help/faq`

### Monitoring/Analytics routes

- `route:/analytics/dashboard`
- `route:/analytics/reports`
- `route:/analytics/insights`
- `route:/monitoring/dashboard`
- `route:/monitoring/alerts`
- `route:/monitoring/logs`

Note:

- If backend emits parent route only (e.g. `route:/admin`), frontend alias check also allows descendants like `/admin/users`.
- Prefer emitting both parent and critical child routes for clarity and auditability.

---

## 5) Backend emission contract (mandatory)

For every effective permission payload (login + refresh + user-state):

- include route codes (`route:/...`)
- include action codes (`read_...`, `manage_...`)
- optionally include view codes (`view:...`)

### Required endpoints to include effective permissions

- `POST /api/auth/login` response user permissions
- token refresh endpoint response (if user payload included)
- `GET /api/permission/user/:id` effective state
- optionally `GET /api/permission/users?includePermissions=true` (admin matrix views)

### Permission catalog (`GET /api/permission/catalog`) — matrix assignability

Tenant admins **assign** permissions using the matrix UI, which loads **`GET /api/permission/catalog`**. Whatever is **not** in that catalog **cannot** be granted as an explicit row/checkbox (shell/HRMS only proxy the catalog; they do not inject missing codes).

Therefore:

- Every `route:/...` (and optional `view:...`) code that should be **user-assignable** must appear in the catalog payload — typically as `data.groups[].items[].id` with a human-readable `label`, and mirrored in `data.flat` per `PERMISSION_API_BACKEND_CONTRACT.md`.
- The **login compiler** can still append route codes from role/tenant policy for users who never get manual overrides — but if you want **“give this employee access to /payroll”** from the matrix, that string **must** exist in the catalog first.

If catalog shows only business codes (`read_users`, …) and no `route:/...`, backend needs to **seed / extend** the catalog service so route and view codes are first-class catalog entries alongside actions.

---

## 6) Suggested backend mapping logic

Create one canonical compiler:

`effectivePermissions = compile(rolePermissions, groupPermissions, userOverrides, tenantPolicy)`

Then append route permissions from policy map:

`routePermissions = resolveRoutePermissions(effectivePermissions, role, tenantContext)`

Final emitted list:

`finalPermissions = unique([...effectivePermissions, ...routePermissions])`

Do this only on backend. Frontend should consume, not infer.

---

## 7) Sample payload (recommended)

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "u_admin_1",
      "email": "admin@lenstrack.com",
      "role": "admin",
      "tenantId": "lenstrack",
      "permissions": [
        "read_users",
        "write_users",
        "manage_permission_matrix",
        "view_dashboard",
        "route:/dashboard",
        "route:/tenant-admin",
        "route:/admin",
        "route:/admin/permissions",
        "route:/employees",
        "route:/attendance",
        "view:hr_dashboard:admin"
      ]
    }
  }
}
```

---

## 8) Use-case scenarios (QA acceptance)

### Scenario A: HR-only manager

Expected emitted route permissions:

- `route:/dashboard`
- `route:/employees`
- `route:/attendance`
- `route:/payroll`

Expected not emitted:

- `route:/inventory`
- `route:/admin`

### Scenario B: Inventory lead

Expected emitted route permissions:

- `route:/dashboard`
- inventory-specific routes (as per product decision)

Expected not emitted:

- HR/admin-only routes unless explicitly granted

### Scenario C: Tenant admin

Expected emitted route permissions:

- `route:/tenant-admin`
- `route:/admin`
- `route:/admin/permissions`

And relevant module routes as per tenant policy.

---

## 9) Security and correctness rules

- Never grant wildcard outside intended super-admin scope
- Always enforce tenant match (`X-Tenant-Id` vs token tenant)
- Route permission grants UI navigation only; backend APIs must still enforce authorization
- Avoid frontend-side hardcoded mapping from business permissions to routes as primary behavior

---

## 10) Rollout plan

1. Backend adds route-permission compiler + payload emission
2. Backend shares test users with expected permission snapshots
3. Frontend verifies sidebar + deep-link + action visibility for each snapshot
4. QA signs off using scenarios A/B/C

---

## 11) Quick checklist

### Backend

- [ ] Emit `route:/...` for all navigable pages
- [ ] Include the same assignable `route:/...` (and optional `view:*`) entries in **`GET /api/permission/catalog`** so the matrix can grant them to employees
- [ ] Emit action permissions for in-page operations
- [ ] Emit optional `view:*` permissions for layout variants
- [ ] Keep permissions stable across login + user-state APIs

### Frontend

- [ ] Sidebar uses route permissions only (already implemented)
- [ ] Page/action gates use action permissions
- [ ] Optional view variants consume `view:*`
- [ ] No hard dependency on JWT embedded permissions only
