# Financial MFE - Structure, Flow, Access, and Page Guide

## Document Purpose
This document explains how the `financial-mfe` module is organized, how users navigate through it, how access control works, and what each major page group contains.

Target audience:
- Product and engineering managers
- Frontend developers
- Backend developers aligning with frontend behavior
- QA teams preparing test coverage

Module path:
- `packages/financial-mfe`

---

## 1) High-Level Architecture

`financial-mfe` follows a layered Next.js App Router structure:

- `app/`
  - Route definitions and page-level UI.
  - Includes domain sections like `financial`, `finance`, `expenses`, `reports`, `billing`, `management-reports`, and API routes.
- `components/`
  - Reusable UI components, layout shells, auth wrappers, and navigation handlers.
- `core/`
  - API/domain logic for reporting and data-fetch workflows.
- `hooks/`
  - React Query hooks and domain-level React hooks.
- `lib/`
  - Base-path logic, auth/tenant forwarding helpers, entitlement checks, fallback behavior.
- `middleware.ts`
  - Request-level auth gate before page render.

---

## 2) Route Surface Overview

## Root and app entry
- `/` redirects to `/financial`
- Root layout wraps app with:
  - `TenantProvider`
  - `PermissionProvider`
  - `QueryProvider`
  - `GlobalThemeProvider`

Key files:
- `packages/financial-mfe/app/page.tsx`
- `packages/financial-mfe/app/layout.tsx`

## Primary domain groups

### A) `financial/*` (largest business surface)
Examples:
- `/financial`
- `/financial/dashboard`
- `/financial/accounts`
- `/financial/ledger`
- `/financial/journal-entries/*`
- `/financial/accounts-payable`
- `/financial/accounts-receivable`
- `/financial/treasury/*`
- `/financial/tds/*`
- `/financial/tax-management/*`
- `/financial/reports/*`
- `/financial/settings`

Purpose:
- Main financial operations hub with broad accounting and control workflows.

### B) `finance/*` (secondary finance workflows)
Examples:
- `/finance`
- `/finance/ledger`
- `/finance/account-heads`
- `/finance/journal-entry`
- `/finance/reports`
- `/finance/product-integration`
- `/finance/customer-vendor`

Purpose:
- Operational finance flows and focused transaction setup pages.

### C) `expenses/*` (expense lifecycle)
Examples:
- `/expenses`
- `/expenses/submit`
- `/expenses/approvals`
- `/expenses/vendors`
- `/expenses/payments`
- `/expenses/tax`
- `/expenses/analytics`
- `/expenses/reports`

Purpose:
- Expense submission, approvals, vendor/payment/tax views.

### D) `reports/*`
Examples:
- `/reports`
- `/reports/finance`

Purpose:
- Financial reports shell (GST liability, P&L and report export flows).

### E) `billing/*`
Examples:
- `/billing/invoices`
- `/billing/payments`
- `/billing/receipts`
- `/billing/reports`

Purpose:
- Billing-focused UI and report views.

### F) `management-reports/*`
Examples:
- `/management-reports`
- `/management-reports/builder`

Purpose:
- Management dashboard/report-builder UX (partially scaffolded).

### G) API routes (`app/api/*`)
Proxy groups:
- `/api/financial/*`
- `/api/v1/*`
- `/api/hr/*`
- `/api/jts/*`
- `/api/analytics/*`
- `/api/auth/refresh`

Local utility routes:
- `/api/forecasting`
- `/api/budgets`
- `/api/health`

Purpose:
- Same-origin proxying to backend domains with auth + tenant forwarding.

---

## 3) Access Control Model

Access is enforced in multiple layers:

## A) Request-level (middleware)
- `middleware.ts` protects non-public routes.
- Static assets and `/api/*` are excluded.
- Token extraction supports:
  - cookies (`access_token`, `auth-token`)
  - `Authorization` header
  - query token fallback for shell handoff
- Unauthenticated users are redirected to shell login.

File:
- `packages/financial-mfe/middleware.ts`

## B) UI-level permission checks
- `ProtectedComponent` wraps shared permission guard logic (`ProtectedByPermissions`).
- Strong explicit check exists on main `/financial` page.
- Not all pages are currently wrapped with page-level guards.

Files:
- `packages/financial-mfe/components/auth/ProtectedComponent.tsx`
- `packages/financial-mfe/app/financial/page.tsx`

## C) Tenant and auth context
- Root layout enforces tenant-aware app context.
- API helpers forward `Authorization` + `X-Tenant-Id`.
- Header-vs-cookie token reconciliation exists for stale token cases.

Files:
- `packages/financial-mfe/app/layout.tsx`
- `packages/financial-mfe/lib/api-route-helpers.ts`

---

## 4) Navigation and User Flow

## A) Shell to Financial MFE flow
- Module is designed for shell embedding/base-path routing.
- `NavigationContextHandler` processes shell token/context params on client side.
- URL cleanup is done after token/context handling.

Files:
- `packages/financial-mfe/components/NavigationContextHandler.tsx`
- `packages/financial-mfe/lib/financial-mfe-base-path.ts`
- `packages/financial-mfe/next.config.js`

## B) Internal navigation
- Major internal hub is `/financial` with broad sidebar-driven links.
- Separate domain layouts exist for `finance` and `expenses`.
- Reports section has dedicated shell/tab layout.

Representative files:
- `packages/financial-mfe/app/financial/page.tsx`
- `packages/financial-mfe/app/finance/layout.tsx`
- `packages/financial-mfe/app/expenses/layout.tsx`
- `packages/financial-mfe/app/reports/layout.tsx`

## C) Back-to-shell behavior
- Some pages/components use session referrer + fallback shell URL for back navigation.

File:
- `packages/financial-mfe/components/ui/back-button.tsx`

---

## 5) What Users Can Do by Page Cluster

## `financial/*`
- Browse finance dashboard and KPIs.
- Navigate accounting trees, journals, receivables/payables.
- Access treasury, tax/TDS, compliance, settings, and report areas.

## `finance/*`
- Work with ledger/account-head structures.
- Perform transaction-type and journal-entry workflows.
- Access product/customer-vendor integration UIs.

## `expenses/*`
- Submit expenses.
- Review approvals.
- Manage vendor/payment/tax related screens.
- Review expense analytics/reports.

## `reports/finance`
- Access finance report dashboards and exports (GST/P&L flows).

## `billing/*`
- View invoice/payment/receipt/report screens for billing operations.

## `management-reports/*`
- Access management reporting dashboard and report-builder UI (currently partial).

---

## 6) Data and API Flow Pattern

Typical data flow pattern:

1. UI page calls hook/core API helper.
2. Helper calls same-origin route (`/api/...`) using auth-aware fetch.
3. Next route proxies to upstream backend (`/api/financial/...`, `/api/v1/...`, etc.).
4. Response mapped back into page model.

Important helpers:
- `fetchWithBrowserAuth` (shared)
- `financialMfeApiUrl` (base-path safe route building)

Files:
- `packages/financial-mfe/core/api/*`
- `packages/financial-mfe/lib/financial-mfe-base-path.ts`
- `packages/financial-mfe/app/api/*`

---

## 7) Current Known Gaps and Risks

The module is broad, but some sections are still scaffolded:

- Several pages use mock or demo data (especially analytics/management/report-like screens).
- Some screens still use placeholder actions (`alert(...)`) rather than real mutation APIs.
- Reports include development fallback mocks for missing upstream routes.
- Permission coverage is uneven (strong in some pages, implicit in others).
- Possible route consistency risk in management reports navigation pathing.

Operational impact:
- QA should treat selected areas as UI-complete but backend-integration-in-progress.

---

## 8) Important File Reference Index

Core app:
- `packages/financial-mfe/app/layout.tsx`
- `packages/financial-mfe/app/page.tsx`
- `packages/financial-mfe/middleware.ts`

Security/auth/navigation:
- `packages/financial-mfe/components/NavigationContextHandler.tsx`
- `packages/financial-mfe/components/auth/ProtectedComponent.tsx`
- `packages/financial-mfe/lib/api-route-helpers.ts`
- `packages/financial-mfe/lib/financial-mfe-base-path.ts`

Major page groups:
- `packages/financial-mfe/app/financial/*`
- `packages/financial-mfe/app/finance/*`
- `packages/financial-mfe/app/expenses/*`
- `packages/financial-mfe/app/reports/*`
- `packages/financial-mfe/app/billing/*`
- `packages/financial-mfe/app/management-reports/*`

API proxy layer:
- `packages/financial-mfe/app/api/financial/[[...path]]/route.ts`
- `packages/financial-mfe/app/api/v1/[[...path]]/route.ts`
- `packages/financial-mfe/app/api/analytics/[[...path]]/route.ts`
- `packages/financial-mfe/app/api/auth/refresh/route.ts`

---

## 9) Suggested Next Documentation (optional)

For deeper team alignment, create follow-up docs:

- page-by-page API contract matrix
- role/permission matrix by route
- mock-to-real migration tracker
- QA smoke test checklist by cluster

---

## 10) Runtime Boot Flow (Detailed)

This is the exact execution flow when a user opens Financial MFE.

1. Request enters `financial-mfe` host and path.
2. `middleware.ts` executes first.
   - Static files and `/api/*` are bypassed.
   - Non-public routes require token validation.
   - If invalid/missing token -> redirect to shell login with return URL.
3. App Router resolves route and `app/layout.tsx` mounts providers:
   - `NavigationContextHandler` (client token/context hydration)
   - `TenantProvider`
   - `PermissionProvider`
   - `QueryProvider`
   - `GlobalThemeProvider`
4. `NavigationContextHandler` processes query params:
   - `token`, `refreshToken`, `user`, and navigation context params
   - stores token/user context
   - syncs auth store
   - cleans URL (`history.replaceState`)
5. Page component mounts and reads auth/tenant context.
6. Page-level fetches call `fetchWithBrowserAuth` + base-path-safe URL helpers.
7. Next API proxies (`app/api/*`) forward request to upstream backend with:
   - `Authorization`
   - `X-Tenant-Id`
   - optional company headers

---

## 11) Authentication, Session, and Token Flows

## 11.1 Middleware auth gate
- File: `packages/financial-mfe/middleware.ts`
- Validates route access before React render.
- Accepts token from cookies/header/query fallback.
- Protects UI pages; API routes are excluded from middleware and validated inside handlers.

## 11.2 Shell token handoff
- File: `packages/financial-mfe/components/NavigationContextHandler.tsx`
- Supports legacy and SDK navigation params.
- Writes access/refresh/user payload into shared token storage.
- Synchronizes Zustand auth state to avoid blank/guest UI states after cross-module navigation.

## 11.3 Refresh token flow
- API: `app/api/auth/refresh/route.ts`
- Refresh manager from shared library calls same-origin `/api/auth/refresh`.
- Route tries multiple backend refresh endpoints for compatibility.
- Returns normalized token shape back to frontend.

## 11.4 Tenant propagation
- File: `packages/financial-mfe/lib/api-route-helpers.ts`
- Tenant ID is read from:
  - header first
  - JWT payload fallback
- API routes forward normalized tenant to backend.

---

## 12) Navigation and Layout Flows by Section

## 12.1 Financial hub (`/financial`)
- Main module index and route launcher.
- Combines:
  - top-level finance widgets/cards
  - deep route list to financial and finance submodules
  - selected shell handoff links
- Uses explicit permission guard via `ProtectedComponent`.

## 12.2 Finance sub-layout (`/finance/*`)
- File: `app/finance/layout.tsx`
- Provides side navigation for operational finance routes.
- Flow:
  - user enters any `/finance/*` route
  - layout persists, page content swaps
  - navigation controls are local to finance submodule

## 12.3 Expenses sub-layout (`/expenses/*`)
- File: `app/expenses/layout.tsx`
- Includes:
  - left nav for expenses workflow
  - top bar with logged-in user info
  - per-page detail area
- Flow:
  - common shell remains fixed
  - each expenses page loads inside same structural frame

## 12.4 Reports sub-layout (`/reports/*`)
- File: `app/reports/layout.tsx`
- Hosts finance reports tabs and shared controls.
- Focus on filtered report rendering + export actions.

---

## 13) API Proxy Flow Details

Financial MFE primarily uses same-origin proxies to avoid CORS and centralize auth forwarding.

## 13.1 `api/financial/[[...path]]`
- Proxy target: backend financial domain (`/api/financial/*`)
- Use cases: financial reports/revenue/expenses domain calls

## 13.2 `api/v1/[[...path]]`
- Proxy target: backend `/api/v1/*`
- Use cases: cross-domain task/structured API surfaces

## 13.3 `api/analytics/[[...path]]`
- Proxy target: backend analytics routes
- Use cases: reporting dashboards and drilldowns

## 13.4 `api/hr/[[...path]]` and `api/jts/[[...path]]`
- Cross-domain bridges from finance UI to HR/JTS services

## 13.5 Local utility APIs
- `api/forecasting/route.ts`
- `api/budgets/route.ts`
- `api/health/route.ts`
- These contain local utility/dev behavior in addition to upstream integrations.

---

## 14) Detailed Page Cluster Flows

This section describes **how users move inside each cluster** and what type of implementation currently exists.

## 14.1 Expenses cluster (`/expenses/*`)

### `/expenses`
- Role-aware overview behavior (employee/manager patterns).
- Shows summary cards and links to submit/approval/vendor/payment views.

### `/expenses/submit`
- Expense creation form flow.
- Contains category/amount/vendor/invoice/payment fields.
- Current state: form-heavy UI with partial backend wiring in some paths.

### `/expenses/approvals`
- Review/approval queue style interface.
- Manager-facing approval operations.
- Current state: mixture of real and placeholder behavior depending on action.

### `/expenses/vendors`
- Vendor listing + filter + create flow.
- Recently upgraded with:
  - API-backed list fetch
  - step-based create vendor flow under `features/vendor/*`
  - validation and duplicate-name guard

### `/expenses/payments`, `/expenses/tax`, `/expenses/analytics`, `/expenses/reports`
- Reporting/monitoring and operations support pages.
- Current state: varying degrees of real API integration and static/mock scaffolding.

## 14.2 Financial cluster (`/financial/*`)

The broadest route group. Typical flow pattern:

- user lands on `/financial`
- selects domain lane:
  - accounting (`accounts`, `ledger`, `journal*`)
  - payable/receivable
  - treasury/banking
  - tax/TDS
  - budgeting/risk/compliance
  - reports
- page renders section-specific table/cards/forms
- many sections are visual-complete; some rely on mock values/placeholders

Notable sub-areas:

- `journal-entries/*` includes multi-state lanes (draft/pending/approved/rejected/recurring/reports).
- `tds/*` includes vendors/entry/challan/returns/reports subflows.
- `reports/*` includes PL, trial balance, income statement, cash-flow, etc.

## 14.3 Finance cluster (`/finance/*`)

Operational lane for:
- ledger
- account-heads
- transaction-types
- journal-entry
- tax-tracking
- customer-vendor
- product-integration

`/finance/product-integration` currently acts as stock-adjacent view, but full stock entry ownership is not implemented here.

## 14.4 Billing cluster (`/billing/*`)

Includes invoice/payment/receipt/reports routes.
Flow is UI-driven with table/filter patterns; backend depth varies by page.

## 14.5 Management reports (`/management-reports/*`)

- Dashboard page + custom builder page
- Builder exposes report dimensions and save/preview actions
- Current state includes placeholder/alert behaviors in parts of the flow

---

## 15) Complete Route Inventory (Current App Surface)

The following is the discovered route-page surface in `app/**/page.tsx` (grouped and abbreviated by domain for readability).

## 15.1 Root and generic
- `/`
- `/dashboard`
- `/accounts`
- `/transactions`
- `/invoices`

## 15.2 Finance domain (`/finance/*`)
- `/finance`
- `/finance/ledger`
- `/finance/account-heads`
- `/finance/journal-entry`
- `/finance/reports`
- `/finance/transaction-types`
- `/finance/tax-tracking`
- `/finance/customer-vendor`
- `/finance/product-integration`
- `/finance/settings`

## 15.3 Expenses domain (`/expenses/*`)
- `/expenses`
- `/expenses/submit`
- `/expenses/approvals`
- `/expenses/vendors`
- `/expenses/payments`
- `/expenses/tax`
- `/expenses/analytics`
- `/expenses/reports`

## 15.4 Reports domain (`/reports/*`)
- `/reports`
- `/reports/finance`

## 15.5 Billing domain (`/billing/*`)
- `/billing/invoices`
- `/billing/payments`
- `/billing/receipts`
- `/billing/reports`

## 15.6 Management Reports (`/management-reports/*`)
- `/management-reports`
- `/management-reports/builder`

## 15.7 Tax management (`/tax-management/*`)
- `/tax-management`
- `/tax-management/reports`
- `/tax-management/states`
- `/tax-management/gst-rates`
- `/tax-management/gst-rates/create`
- `/tax-management/hsn-codes`
- `/tax-management/integration`
- `/tax-management/mobile`

## 15.8 Profit and loss area (`/profit-loss/*`)
- `/profit-loss`
- `/profit-loss/pl-analytics`
- `/profit-loss/revenue-tracking`
- `/profit-loss/period-reporting`
- `/profit-loss/operating-expenses`
- `/profit-loss/pl-statements`
- `/profit-loss/cogs-calculation`
- `/profit-loss/margin-calculations`

## 15.9 Financial mega-domain (`/financial/*`) - representative groups

### Core
- `/financial`
- `/financial/dashboard`
- `/financial/accounts`
- `/financial/ledger`
- `/financial/journal`
- `/financial/payments`
- `/financial/expenses`
- `/financial/settings`

### Accounts / accounting depth
- `/financial/chart-of-accounts`
- `/financial/account-hierarchy`
- `/financial/account-validation`
- `/financial/accounts-payable`
- `/financial/accounts-receivable`
- `/financial/aged-payables`
- `/financial/aged-receivables`

### Reporting depth
- `/financial/reports`
- `/financial/reports/pl`
- `/financial/reports/profit-loss`
- `/financial/reports/trial-balance`
- `/financial/reports/balance-sheet`
- `/financial/reports/income-statement`
- `/financial/reports/cash-flow`

### Treasury / banking
- `/financial/treasury`
- `/financial/treasury/add`
- `/financial/treasury/[id]`
- `/financial/treasury/edit/[id]`
- `/financial/banking`
- `/financial/bank-reconciliation`
- `/financial/petty-cash`

### Budgeting and analysis
- `/financial/budget`
- `/financial/budgets`
- `/financial/budget-dashboard`
- `/financial/budget-creation`
- `/financial/budget-management`
- `/financial/budget-settings`
- `/financial/budget-vs-actual`
- `/financial/capital-budgeting`
- `/financial/variance-analysis`
- `/financial/risk`

### Tax and TDS
- `/financial/taxes`
- `/financial/tax-management`
- `/financial/tax-management/gst`
- `/financial/tax-management/income-tax`
- `/financial/tax-management/tds`
- `/financial/tds`
- `/financial/tds/entry`
- `/financial/tds/entry/194c`
- `/financial/tds/vendors`
- `/financial/tds/vendors/verify`
- `/financial/tds/challans`
- `/financial/tds/returns`
- `/financial/tds/reports`
- `/financial/tds/mobile`

### Journal entries subflow
- `/financial/journal-entries`
- `/financial/journal-entries/create`
- `/financial/journal-entries/drafts`
- `/financial/journal-entries/pending`
- `/financial/journal-entries/approved`
- `/financial/journal-entries/rejected`
- `/financial/journal-entries/approvals`
- `/financial/journal-entries/recurring`
- `/financial/journal-entries/audit-trail`
- `/financial/journal-entries/reports`
- `/financial/journal-entries/auto`
- `/financial/journal-entries/mobile`

### Other specialized pages
- `/financial/revenue`
- `/financial/invoicing`
- `/financial/income`
- `/financial/pl`
- `/financial/pl-statements`
- `/financial/profit-loss`
- `/financial/trial-balance`
- `/financial/balance-sheet`
- `/financial/cash-flow`
- `/financial/asset-management`
- `/financial/compliance`
- `/financial/consolidation`
- `/financial/cost-center`
- `/financial/payroll`
- `/financial/forecasting`
- `/financial/settings/gst-configuration`
- `/financial/settings/bulk-operations`
- `/financial/expenses/submit`
- `/financial/expenses/approvals`
- `/financial/expenses/vendors`

---

## 16) Feature Readiness Classification (Practical)

To help planning and QA, classify pages into three maturity types:

- `Type A - API-wired (operational)`:
  - critical reports/proxy-backed flows
  - updated vendors list/create flow
- `Type B - mixed (partly real, partly stub)`:
  - many operational pages where reads may be real but action handlers are partial
- `Type C - scaffold/placeholder`:
  - pages with static mock cards, alert handlers, or coming-soon states

Note:
- classification should be periodically refreshed as routes are actively evolving.

---

## 17) QA End-to-End Flow Checklist (In-Depth)

For each release cycle, execute the following deep checks:

1. Auth handoff from shell to financial route with token in URL.
2. Middleware redirect behavior when token missing/expired.
3. Refresh token behavior and no infinite refresh loops.
4. Tenant header forwarding on all proxy routes.
5. `/financial` permission gate behavior for allowed/denied users.
6. Navigation integrity for `financial`, `finance`, and `expenses` layouts.
7. Expense submit happy path and validation errors.
8. Vendor list load, filter, and step-based create flow.
9. Reports load with expected entitlement toggles.
10. API 401/403/404/500 surface proper user messages (not silent failures).
11. No hydration mismatches for user identity widgets.
12. Back-to-shell behavior from embedded routes.

---

## 18) Engineering Notes and Recommended Next Actions

For a fully production-aligned module:

1. Build and maintain page-level permission matrix across all critical routes.
2. Replace remaining placeholder mutations with real API integrations.
3. Standardize API response envelopes across all proxy-backed pages.
4. Add route-level ownership tags (finance/expenses/reports/billing) for maintainability.
5. Generate automated route catalog in CI to detect accidental route drift.
6. Add smoke tests for top 20 business-critical routes.

---

## 19) Finance Domain Model and Flow Matrix (As-Built)

This section captures **current code behavior**, not ideal target architecture.

## 19.1 Entities (important fields only)

### Expense
- Primary UI definitions:
  - `app/expenses/submit/page.tsx`
  - `app/expenses/page.tsx`
  - `app/expenses/approvals/page.tsx`
- Important fields observed:
  - `expenseNumber`, `employee`, `department`, `submissionDate`, `dueDate`
  - `category`, `amount`, `description`
  - `vendor`, `invoiceNumber`, `invoiceDate`, `purchaseOrder`
  - `paymentMethod`, `paymentDate`, `paymentReference`
  - `taxExempt`, attachments
- Linked to:
  - vendor: **yes** (UI field)
  - user/employee: **yes**
  - department: **yes**
- Has payment? **UI-level yes** (linked payment fields), backend-coupled flow currently partial.
- Has ledger entry? **not automatically wired in current code**.

### Invoice
- Primary UI definitions:
  - `app/billing/invoices/page.tsx`
  - `app/financial/accounts-receivable/page.tsx` (AR invoice-rich model)
- Important fields observed:
  - `invoiceNumber`, `customer`, `amount`, `status`, `dueDate`, `createdDate`
  - `description`, `customerEmail`, `customerPhone`
  - AR page includes richer invoice/payment records and statuses.
- Linked to:
  - customer: **yes**
  - sales source: **not explicitly wired**
- Creates receivable? **Conceptually yes in AR screens**, but no guaranteed end-to-end mutation chain in UI code.
- Payment flow? **Displayed/managed in payment pages**, but not strictly transactional end-to-end from invoice create.

### Payment
- Primary UI definitions:
  - `app/expenses/payments/page.tsx`
  - `app/billing/payments/page.tsx`
  - `app/financial/payments/page.tsx` (placeholder content)
- Important fields observed:
  - `paymentId`, `amount`, `status`, `date`, `method`, `reference`
  - In billing: links include `invoiceNumber`, `customer`
  - In expenses: links include `vendor`, `description`
- Types:
  - vendor payment (expenses/payments)
  - customer invoice payment (billing/payments)
  - generic financial payments (financial/payments placeholder)
- Linked to what:
  - invoices (billing)
  - vendors/expenses (expenses)
  - no unified payment entity layer in current UI.

### Vendor (very important)
- Defined in:
  - `app/expenses/vendors/page.tsx` (API-backed list + step-based create modal)
  - `features/vendor/*` (new create-vendor architecture)
  - `app/finance/customer-vendor/page.tsx` (separate customer/vendor integration page; mock-based)
  - `app/financial/tds/vendors/page.tsx` (TDS vendor lane)
  - `app/financial/expenses/vendors/page.tsx` (parallel route)
- Used in:
  - expense submit selection
  - vendor management screens
  - TDS vendor workflows
- Shared across modules?
  - **UI duplicates exist**, but not yet unified behind one canonical vendor store/service.

### Journal Entry
- Primary UI definitions:
  - `app/financial/journal-entries/create/page.tsx`
  - `app/financial/journal-entries/*` state lanes
  - `app/financial/ledger/page.tsx` (ledger view)
- Important fields observed:
  - header: `entryNumber`, `entryDate`, `entryType`, `reference`, `description`
  - governance: `department`, `costCenter`, `approvalRequired`, `approver`, `tags`, attachments
  - lines: `accountCode`, `accountName`, `debit`, `credit`, `description`, `type`
- Auto-generated or manual?
  - Current create flow is **manual UI entry** with balancing checks.
- Triggered from where?
  - quick action on `/financial`
  - direct route `/financial/journal-entries/create`

---

## 19.2 API Structure (current frontend-consumed endpoints)

Important: many finance business pages still use local/mock state. Real endpoint usage is concentrated in report/vendor/proxy flows.

### Finance proxy APIs (route handlers)
- `GET|POST|PUT|PATCH|DELETE /api/financial/*` -> upstream financial backend proxy
- `GET|POST|PUT|PATCH|DELETE /api/v1/*` -> upstream v1 backend proxy
- `GET|POST|PUT|PATCH|DELETE /api/analytics/*` -> upstream analytics proxy
- `GET|POST|PUT|PATCH|DELETE /api/hr/*` -> upstream HR proxy
- `GET|POST|PUT|PATCH|DELETE /api/jts/*` -> upstream JTS proxy
- `POST /api/auth/refresh` -> auth refresh proxy

### Functional endpoints used from frontend code
- Vendor:
  - `GET /api/financial/vendors` (list attempt)
  - `GET /api/v1/vendors` (list fallback)
  - `POST /api/v1/vendors` (create preferred in service layer)
  - `POST /api/financial/vendors` (create fallback)
- Reports/analytics examples:
  - `GET /api/analytics/inventory/lens-power-stock`
  - `GET /api/analytics/inventory/cl-stock`
  - `GET /api/analytics/inventory/dead-stock`
  - `GET /api/analytics/vendor/scorecard`
  - `GET /api/analytics/vendor/return-pending`
  - `GET /api/financial/reports/gst-liability`
  - `GET /api/financial/reports/pl`
- Stores:
  - `GET /api/hr/stores?limit=200`

### Which route calls which API (key examples)
- `/expenses/vendors`
  - calls vendor list/create endpoints above
- `/reports/finance` and reports hooks
  - call analytics and financial report endpoints listed above
- `/financial/revenue`
  - uses `/api/financial/revenue` and `/api/financial/revenue/summary`
- `/financial` dashboard-like pages
  - mostly local state/mock sections; not all actions tied to APIs

---

## 19.3 Current Flows (real behavior today)

### Expense flow (current)
User -> `/expenses/submit` form -> click submit/save draft -> currently `alert(...)` success only in this page.  
Approval screen (`/expenses/approvals`) is currently mock workflow with local state and action alerts.  
Payment screen (`/expenses/payments`) displays payment tracking UI with local dataset.  
Ledger posting from expense is **not automatically wired** in current code paths.

### Invoice flow (current)
Invoice list/filters/status shown in `/billing/invoices` using local state.  
Create/view/edit/send handlers are placeholders in current file (function stubs).  
AR page (`/financial/accounts-receivable`) models receivable states and payment records in-page, but end-to-end mutation coupling is partial.  
Receivable/payment/ledger chain is represented conceptually, not fully transaction-wired across all billing routes.

### Payment flow (current)
Billing payments page and expenses payments page both render rich tracking UIs from local datasets.  
`/financial/payments` currently shows placeholder content container.  
No single canonical “record payment -> propagate everywhere” service flow is fully enforced across these three surfaces.

---

## 19.4 State Machines (as currently present in code)

### Expense states (observed)
- in `/expenses/page`: `approved | pending | rejected`
- in `/expenses/approvals`: approval-level states `completed | current | waiting | not_required`
- draft/submitted/paid lifecycle is partially represented by UI labels, not a strict centralized state machine.

### Invoice states (observed)
- in `/billing/invoices`: `draft | sent | paid | overdue | cancelled`
- in `/financial/accounts-receivable`: includes `draft | sent | paid | overdue | partial | cancelled`

### Payment states (observed)
- in `/expenses/payments`: `paid | pending | failed`
- in `/billing/payments`: `completed | pending | failed | refunded`

Conclusion:
- state enums differ by page cluster; a unified canonical state model is not yet fully consolidated.

---

## 19.5 Entry Points (UI actions -> routes)

From `/financial` quick actions and side navigation:

- Create Expense -> `/expenses/submit`
- Create Invoice -> `/billing/invoices/create` (configured link; route currently not found in app pages)
- Record Payment -> `/financial/payments`
- Create Journal -> `/financial/journal-entries/create`

Additional navigation:

- Ledger -> `/financial/ledger` and `/finance/ledger`
- Vendor views -> `/expenses/vendors`, `/finance/customer-vendor`, `/financial/tds/vendors`

---

## 19.6 Duplication Mapping (confirmed)

### Vendor appears in:
- `/expenses/vendors`
- `/finance/customer-vendor`
- `/financial/tds/vendors`
- `/financial/expenses/vendors`
- plus expense submit page vendor selector

### Payment appears in:
- `/expenses/payments`
- `/billing/payments`
- `/financial/payments`

### Ledger appears in:
- `/financial/ledger`
- `/finance/ledger`

### Invoice appears in:
- `/billing/invoices`
- `/financial/accounts-receivable`

Implication:
- multiple overlapping UIs exist for same business objects; consolidation plan is recommended.

---

## 19.7 Backend Ownership (current observable model)

- Frontend is built to use shared backend API base via proxy route handlers in this MFE.
- Domain calls route through:
  - `/api/financial/*`
  - `/api/v1/*`
  - `/api/analytics/*`
  - `/api/hr/*`
  - `/api/jts/*`
- This indicates a **shared API platform with domain namespaces**, rather than a completely isolated finance-only backend in frontend integration terms.

---

## 19.8 Event System vs Direct Coupling

Current observable implementation in `financial-mfe` is primarily:

- direct API coupling (request/response)
- local UI state + mock data in many pages

No explicit frontend event bus or domain event pipeline (e.g., `expense_created`, pub/sub stream) is evident in this module code.

---

## 20) Final confirmations (as-built + recommended direction)

These four items are written for **alignment with the current codebase** in `financial-mfe` (and how it relates to `inventory-mfe`). “As-built” is what the repo does today; “Decision” is the recommended product/engineering stance so backend and frontend converge.

### 20.1 Entity ownership (very important)

**As-built (who owns the UI and primary flows today)**

| Entity | Primary owner in this repo | Evidence / notes |
|--------|----------------------------|-------------------|
| **Expense** | **Financial MFE** | `app/expenses/*` (submit, approvals, list patterns). Submit/approve paths are still largely local/mock or `alert`-driven; not a single hardened API contract across all expense screens. |
| **Invoice (billing / AR)** | **Financial MFE** | `app/billing/invoices`, `app/financial/accounts-receivable` — invoice shapes and statuses live here. |
| **Payment** | **Financial MFE (fragmented)** | Three surfaces: `app/expenses/payments`, `app/billing/payments`, `app/financial/payments` (placeholder). No one canonical “Payment” module in code. |
| **Vendor** | **Financial MFE (fragmented)** | Stronger operational path: `app/expenses/vendors` + `features/vendor/*` (API-backed list/create). Also: `app/finance/customer-vendor`, `app/financial/tds/vendors`, `app/financial/expenses/vendors` — overlapping concepts, different payloads. |
| **Journal entry** | **Financial MFE** | `app/financial/journal-entries/*`, especially `create` — manual lines, balancing in UI. |
| **Ledger (read UX)** | **Financial MFE** | `app/financial/ledger`, `app/finance/ledger` — presentation-heavy; not the same as backend GL ownership. |
| **Inventory / stock / PO (operational)** | **Inventory MFE** | Canonical stock list/mutations: `app/inventory`, `core/api`, `hooks`. Purchase domain surface: `inventory-mfe` `app/purchase/*`. |

**Decision (what backend should enforce, and frontend should converge to)**

- **One backend service per aggregate** (Expense, Invoice, Payment, Vendor, JournalEntry, LedgerPosting) with stable IDs and APIs.
- **Financial MFE** remains the home for **accounting-facing** entities: expense (employee/AP), invoice/AR, payment recording that hits GL, journal entry, official vendor master used for AP/TDS where applicable.
- **Inventory MFE** remains the home for **supply-chain** entities: SKU/stock, warehouse movements, **purchase orders / GRN** that drive inventory — with **references** into finance (AP, payment requests) rather than duplicating full payment/ledger logic in the browser.

---

### 20.2 Purchase ownership (inventory vs finance)

**As-built**

- **Inventory MFE** exposes a large **purchase** route tree under `/purchase/*` (orders, vendors, receipts, etc.) — this is the natural place for **operational procurement** in the monorepo layout.
- **Financial MFE** includes a **purchase order field on the expense form** (`purchaseOrder` in `app/expenses/submit/page.tsx`) — that is a **finance-side expense attribute** (often a reference string), not the same thing as the full PO lifecycle in Inventory.
- The **Financial hub** (`app/financial/page.tsx`) links users into both expense and broader finance areas; it does not replace Inventory’s `/purchase/*` tree.

**Decision**

- **Operational purchase (PO creation, GRN, goods receipt, vendor selection for buying stock)** → **Inventory MFE** (and backend **procurement/inventory** bounded context) should be treated as **system of record** for that workflow.
- **Financial recognition (AP accrual, vendor bill, payment, GL posting)** → **Financial MFE** + **finance backend** should be **system of record** for money and ledger impact.
- The **expense form’s `purchaseOrder` field** should be treated as a **reference/link** to a procurement document (when integrated), not as the definition of the PO itself.

---

### 20.3 Payment centralization decision

**As-built**

- **Expense payments UI**: `app/expenses/payments` — vendor-centric mock/list UX, statuses `paid | pending | failed`.
- **Billing payments UI**: `app/billing/payments` — invoice/customer-centric mock/list UX, statuses `completed | pending | failed | refunded`.
- **Financial payments**: `app/financial/payments` — placeholder card (“content goes here”) inside `Layout`.
- There is **no shared payment module** or single mutation path across these routes in the frontend today.

**Decision**

- **Centralize on one backend “Payment” aggregate** (single create/settle API, single id scheme) and **one primary UI surface** in Financial MFE (recommend evolving `/financial/payments` into the real hub, or a new `/finance/payments` with feature parity).
- Treat **/expenses/payments** and **/billing/payments** as **filtered views** (vendor AP vs customer AR) over the same payment API — or explicitly deprecate one after parity.
- **Inventory MFE** should not grow a third canonical “record payment” flow; purchase-side actions should call **finance APIs** (payment request / AP settlement) when stock receipt triggers payment.

---

### 20.4 Ledger automation decision

**As-built**

- **Journal entries** are created through a **manual** multi-step UI (`app/financial/journal-entries/create/page.tsx`) with debit/credit lines and balance checks in the client.
- **Ledger** pages (`app/financial/ledger`, `app/finance/ledger`) show **static / illustrative** transaction rows in the current implementation — they are not wired as live GL consumers in the same way as `core/api` report fetches.
- **Expense submit** does **not** call a ledger or journal API on success today — it uses `alert(...)` only.
- There is **no in-repo frontend event bus** (no `expense_created` handler that posts journals).

**Decision**

- **Ledger truth is backend-owned.** The UI should read GL via dedicated read APIs; journal creation should post to backend and return posted entry ids.
- **Automation** (e.g. “expense approved → journal draft/post”, “invoice paid → AR clearance”) should be implemented as **backend workflows** (sagas, outbox, or domain services), not duplicated ad hoc in each MFE.
- **Frontend rule:** MFEs call **explicit APIs** (`POST /journal-entries`, `POST /payments`, etc.); they do **not** infer ledger state locally beyond optimistic UI.

---

**Summary line for stakeholders**

- **Entities:** finance UI owns money + accounting surfaces; inventory UI owns stock + procurement surfaces; overlaps (vendor/payment) need **one backend contract** and **fewer duplicate pages**.
- **Purchase:** Inventory for **doing** the buy/receive; Finance for **recording** money and GL.
- **Payments:** Must **centralize** — current code is split three ways.
- **Ledger:** Must be **backend-automated or explicit journal API** — current code is manual journal + non-live ledger samples, not end-to-end automation.


