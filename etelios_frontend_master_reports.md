# Etelios Frontend — Master Reports

Generated 2026-05-11 from `etelios_frontend_index.csv` (2,241 files) + `etelios_frontend_deep_audit.md` (655 tier 1 entries).

## MASTER REPORT 0 — Executive Summary

_Generated 2026-05-11 after auditing 2,241 source files and producing 655 tier 1 deep entries plus 20 manual deep-reads of the most security-critical files._

### Headline numbers

| Metric | Value |
|---|---:|
| Total TypeScript/JavaScript source files audited | 2,241 |
| Total page routes (Next.js `app/**/page.tsx`) | 910 |
| Total API endpoint mentions in code | 612 |
| Forms (files with `useForm` or `*Form*` naming) | 27 |
| Components under `/components/` | 257 |
| Average page completeness score (out of 5) | **0.59 / 5** |
| Pages scoring 5/5 | **0** |
| Pages scoring 4/5 | ~5 |
| Pages scoring 0/5 | ~620 of 910 (~68%) |

### Feature health distribution (by mock-indicator count)

| Bucket | Files | % | Meaning |
|---|---:|---:|---|
| Clean (0 signals) | 1,474 | 65.8% | No mocks/TODOs/console.log/alerts detected — utility code, types, real services |
| Partial (1 signal) | 559 | 24.9% | One mock signal — usually a TODO or a single console.log |
| Mock (2 signals) | 137 | 6.1% | Likely mock-driven |
| Skeleton (3+ signals) | 71 | 3.2% | Multiple mock indicators — UI shells with no real data flow |

The mock/skeleton count looks small (~9%) until you filter to pages only — among the **910 page files**, the orphan rate (page exists, zero API calls, has mock signals) is **468 / 910 ≈ 51%**.

---

### Top 10 most complete features (built + connected end-to-end)

These are the parts of the platform where you can ship a feature today without backend rework.

| # | Feature | Files | Status notes |
|---|---|---|---|
| 1 | **Optical orders workflow** (list, detail, create, status update, payment, cancel) | `packages/sales-mfe/{app/pos/optical/orders/**, core/api/salesOpticalOrdersApi.ts, hooks/useOpticalOrder*}` | The single best-built domain. 7 endpoints, real BFF proxy, real timeouts, real error envelopes. |
| 2 | **Auth login + cookie flow** | `packages/shell/{middleware.ts, app/auth/login/LoginForm.tsx, app/api/auth/login/route.ts, lib/shell-auth-login-proxy.ts}` | Real backend, HttpOnly cookies, refresh-token recovery, MFE token broadcast. |
| 3 | **Tenant isolation guard** | `packages/shared/src/contexts/TenantContext.tsx` + `lib/tenant-resolver.ts` | Security-paranoid, multi-tab consistency, periodic re-validation, single-flight refresh. |
| 4 | **Auth store + bootstrap** | `packages/shared/src/stores/authStore.ts` | Synchronous bootstrap, tenant validation on rehydrate, mock-token rejection. |
| 5 | **Customer domain API + hooks** (we built this in this session) | `packages/shared/src/api/customers.ts`, `hooks/useCustomers.ts` | Canonical type, 4 CRUD functions, React Query hooks. Used by 9 pages after consolidation. |
| 6 | **Sales-mfe BFF proxy** | `packages/sales-mfe/app/api/sales/[[...path]]/route.ts` | Failover, timeout, header injection, status-code-aware retry. Template for other MFEs. |
| 7 | **Sales customer pages** (list + detail + create) | `packages/sales-mfe/app/{customers, sales/customers/[id], sales/customers/new}/page.tsx` | We wired these to the shared customers API + hooks in this session. |
| 8 | **POS products catalog** | `packages/sales-mfe/app/pos/products/page.tsx` + new shared products API + new BFF proxy | We wired this in this session. |
| 9 | **fetchWithBrowserAuth + tokenManager** | `packages/shared/src/lib/{fetch-with-browser-auth.ts, browser-api-headers.ts, auth/tokenManager.ts}` | The network-auth foundation. ~150 lines underpinning every authenticated fetch. |
| 10 | **Sales orders create flow** (POST → `/api/sales/orders`) | `packages/sales-mfe/app/sales/orders/create/page.tsx` | Has real form submit, real navigation, validated against backend. |

---

### Top 10 most "built but disconnected" features (high value to connect)

Pages with hundreds of lines of UI built but **zero API calls** and 4+ mock indicators. Connecting these is mostly form-binding to existing or near-existing backends.

| # | URL | File | Lines | Domain | Effort |
|---|---|---|---:|---|---|
| 1 | `/financial/treasury/[id]` | `financial-mfe/app/financial/treasury/[id]/page.tsx` | 725 | Treasury | Med — needs treasury endpoint |
| 2 | `/inventory/reports` | `inventory-mfe/app/inventory/reports/page.tsx` | 658 | Inventory | Med — needs reports endpoint |
| 3 | `/notifications/scheduling` | `shell/app/notifications/scheduling/page.tsx` | 621 | Notifications | Med — needs scheduler API |
| 4 | `/inventory/search` | `inventory-mfe/app/inventory/search/page.tsx` | 602 | Inventory | Low — search endpoint likely exists |
| 5 | `/sales/quotes/[id]/edit` | `sales-mfe/app/sales/quotes/[id]/edit/page.tsx` | 570 | Sales | Low — `/api/sales/quotes/[id]` PATCH |
| 6 | `/erp/config` | `inventory-mfe/app/erp/config/page.tsx` | 531 | ERP | Unknown — define endpoint first |
| 7 | `/notifications/templates` | `shell/app/notifications/templates/page.tsx` | 513 | Notifications | Med — template CRUD |
| 8 | `/inventory/low-stock` | `inventory-mfe/app/inventory/low-stock/page.tsx` | 512 | Inventory | Low — derive from products?stock<10 |
| 9 | `/erp/logs` | `inventory-mfe/app/erp/logs/page.tsx` | 499 | ERP | Unknown |
| 10 | `/erp/mapping` | `inventory-mfe/app/erp/mapping/page.tsx` | 369 | ERP | Unknown |

Note: every one of these has **hardcoded data + visible UI**. Connecting them is form-binding plus an endpoint, not a redesign.

---

### Top 5 security concerns

1. **Middleware dev fallback returns `{ id: 'dev-user', role: 'admin', email: 'dev@localhost' }`** when backend is unreachable AND `NODE_ENV !== 'production'`. Two locations: `shell/middleware.ts:253,325` and `shared/src/lib/auth-redirect.ts:239,295`. Any staging environment with a misconfigured `NODE_ENV` becomes wide open. **Recommended fix**: replace with explicit "Backend unreachable, sign in again" error.

2. **`NEXT_PUBLIC_DISABLE_AUTO_LOGOUT_ON_REFRESH_FAILURE` defaults to TRUE** (no auto-logout) in `TenantContext.tsx:33-35`. Comment labels it `TEMP SAFEGUARD`. If never reverted, expired-token users get a half-functional UI instead of being signed out. **Recommended fix**: flip default after root cause is fixed; add ticket reference.

3. **Mock-token detection is string-prefix based**: `token.startsWith('mock_')` / `token.includes('mock')`. Any real JWT with the string "mock" anywhere in its payload (e.g. an email `mock.user@company.com` could end up in a claim) would be rejected. Conversely, a forged token named anything else slips through this specific check (other checks still apply, but this one is weak by design). **Recommended fix**: tighten to validate JWT signature server-side, never client-side.

4. **Two `validateJWTToken()` implementations diverged**: `shell/middleware.ts` tries 4 candidate endpoints; `shared/src/lib/auth-redirect.ts` tries 1. A user passing middleware validation may fail the shared validator (or vice versa). **Recommended fix**: consolidate to one implementation in shared, called from both edges.

5. **localStorage tokens are XSS-readable**: the canonical access token is stored in `localStorage['access_token']` AND mirrored to `sessionStorage`. While HttpOnly cookies (set by `app/api/auth/login/route.ts`) protect against XSS reads, the localStorage mirror does not. Any `<script>` injection on any MFE page exfiltrates the token. **Recommended fix**: rely on HttpOnly cookies as the only token source; remove localStorage mirroring. (Major refactor — `tokenManager.ts` is used by 50+ files.)

---

### Top 5 architectural problems

1. **Two competing API patterns**: optical orders / products go through same-origin BFF proxy (`/api/sales/*`, `/api/products/*` → middleware injects auth → proxy forwards). Customers go direct cross-origin (`fetchWithBrowserAuth(NEXT_PUBLIC_API_BASE_URL/api/crm/customers)`). Both work but inconsistent — affects CORS config, auth header flow, env config. **Pick one.** CLAUDE.md documents the BFF pattern as the convention; customers needs to retrofit.

2. **`getApiBaseUrl` duplicated 3 times** (hrms-mfe, financial-mfe, sales-mfe lib files). **`getApiUrl(endpoint)` duplicated 4 times** (hrms, sales, crm, admin). All semantically identical. Should live in `@etelios/shared/lib/api-config`.

3. **Entity types duplicated heavily**: `Employee` defined in **17 files** despite a canonical version in `packages/shared/src/services/organization/types.ts` that nothing imports. `Vendor`, `JournalEntry` (now consolidated in shared), `Customer` (now consolidated in shared) — same pattern. The Customer consolidation we did in this session reduced 9 duplicates to one shared import; Employee needs the same treatment.

4. **yup installed, 0 users; zod installed, 1 user**: both validation libraries are in the root `package.json` dependencies. Neither is meaningfully used. Most forms use ad-hoc `if (!field) errors[field] = ...` validation. Two dead dependencies + no validation framework standard.

5. **17 files have `Employee` interface, 6 have `Customer`/`Vendor`/`JournalEntry`, 4 have `getApiUrl`** — the codebase has clear copy-paste patterns where new MFEs got bootstrapped by duplicating shapes from existing ones. **There's no enforcement** (linter, CI check, codeowners) preventing this drift from continuing.

---

### Recommended first 3 things to fix (in priority order)

**1. Kill the middleware dev fallback (`{ id: 'dev-user', role: 'admin' }`)** — 1 hour of work, eliminates a security hole in every non-production environment. Replace both occurrences (middleware.ts and auth-redirect.ts) with `return null` and let the caller redirect to login. The minor dev-UX cost of having to start the backend is worth the security gain.

**2. Decide and retrofit the API pattern** (same-origin BFF proxy vs. direct cross-origin). Either:
- Migrate `shared/api/customers.ts` to call `/api/customers` and create the proxy in each MFE that uses it (per CLAUDE.md convention), OR
- Document that direct cross-origin is the new convention and migrate `salesOpticalOrdersApi` away from the BFF.

Pick one. The current dual pattern means new contributors don't know which to use. Doing this now also unblocks proper CORS configuration on the gateway.

**3. Consolidate the `Employee` interface** the same way we did Customer in this session. 17 duplicates → 1 shared import + extension types where needed. ~4-6 hours of mechanical work. Removes a whole class of "this field is named X here but Y there" bugs.

After these three, the next tier is: replace `alert()`-based validation (26 files) with a real form library, consolidate the 4 `getApiUrl` duplicates, and write the `journal-entries` BFF proxy in financial-mfe (the shared API exists but no proxy serves it).

---

### Honest overall platform readiness score

**45 / 100**

Breakdown:

| Area | Score |
|---|---:|
| Auth + tenant isolation (when it works) | 75 / 100 |
| Security posture (incl. dev fallbacks, temp safeguards) | 50 / 100 |
| Network layer (fetchWithBrowserAuth, BFF proxies) | 70 / 100 |
| Shared library (types, hooks, components) | 65 / 100 |
| Optical POS domain (the flagship) | 80 / 100 |
| Sales orders + quotes + customer pages | 55 / 100 |
| Inventory / warehouse | 25 / 100 |
| HRMS / payroll / attendance | 35 / 100 |
| Finance / accounting | 30 / 100 |
| Admin / tenant management | 30 / 100 |
| CRM dashboard + features | 35 / 100 |
| Notifications | 20 / 100 |
| Forms + validation | 15 / 100 |
| Error handling / loading states | 30 / 100 |
| Type safety in practice | 50 / 100 |
| Documentation / architectural clarity | 55 / 100 |

**Verdict**: the infrastructure is good — the auth/tenant/middleware/store layer is genuinely well-engineered (in some places, paranoidly so). The data layer is half-built — some domains (optical orders) are exemplary, most domains (~65% of pages) are UI shells with hardcoded data. The platform can ship a focused MVP today around **POS + optical orders + customer management**. Everything else needs either backend work or significant frontend wiring before it goes to real users.

---


---

## REPORT 1 — MFE Architecture Overview

### packages/shared
- **Purpose**: Cross-MFE library: shared types, utilities, API clients, components, hooks, contexts
- **Framework**: TS lib (no Next.js)
- **Total files**: 136
- **Pages (Next.js routes)**: 0
- **Components**: 29
- **Hooks files**: 11
- **Total API calls (fetch+useQuery+useMutation+axios)**: 28
- **Files with ≥2 mock indicators**: 1

### packages/shell
- **Purpose**: Main shell — authentication, dashboards, attendance, navigation, microservice orchestration
- **Framework**: Next.js 15
- **Total files**: 544
- **Pages (Next.js routes)**: 201
- **Components**: 71
- **Hooks files**: 26
- **Total API calls (fetch+useQuery+useMutation+axios)**: 209
- **Files with ≥2 mock indicators**: 44

### packages/admin-mfe
- **Purpose**: Tenant management, super-admin platform, users, roles, integrations
- **Framework**: Next.js 15
- **Total files**: 167
- **Pages (Next.js routes)**: 73
- **Components**: 16
- **Hooks files**: 3
- **Total API calls (fetch+useQuery+useMutation+axios)**: 48
- **Files with ≥2 mock indicators**: 9

### packages/crm-mfe
- **Purpose**: Customer CRM, leads, opportunities, campaigns, loyalty
- **Framework**: Next.js 15
- **Total files**: 118
- **Pages (Next.js routes)**: 63
- **Components**: 18
- **Hooks files**: 3
- **Total API calls (fetch+useQuery+useMutation+axios)**: 8
- **Files with ≥2 mock indicators**: 8

### packages/financial-mfe
- **Purpose**: Expenses, journal entries, vendors, ledger, treasury, tax management
- **Framework**: Next.js 15
- **Total files**: 239
- **Pages (Next.js routes)**: 134
- **Components**: 41
- **Hooks files**: 6
- **Total API calls (fetch+useQuery+useMutation+axios)**: 41
- **Files with ≥2 mock indicators**: 28

### packages/hrms-mfe
- **Purpose**: HR, payroll, attendance, JTS (Job Tracking), training, recruitment
- **Framework**: Next.js 15
- **Total files**: 648
- **Pages (Next.js routes)**: 224
- **Components**: 50
- **Hooks files**: 32
- **Total API calls (fetch+useQuery+useMutation+axios)**: 338
- **Files with ≥2 mock indicators**: 51

### packages/inventory-mfe
- **Purpose**: Stock, purchase orders, GRN, warehouse, optical inventory, assets
- **Framework**: Next.js 15
- **Total files**: 211
- **Pages (Next.js routes)**: 127
- **Components**: 34
- **Hooks files**: 2
- **Total API calls (fetch+useQuery+useMutation+axios)**: 9
- **Files with ≥2 mock indicators**: 45

### packages/sales-mfe
- **Purpose**: Optical POS, sales orders, quotes, billing, retail storefront
- **Framework**: Next.js 15
- **Total files**: 178
- **Pages (Next.js routes)**: 88
- **Components**: 30
- **Hooks files**: 7
- **Total API calls (fetch+useQuery+useMutation+axios)**: 18
- **Files with ≥2 mock indicators**: 22

---

## REPORT 2 — Complete Route Map

| MFE | URL Path | Page File | Has Auth Guard | API Calls | Mock Signals |
|---|---|---|---|---:|---:|
| admin-mfe | `/activity-log` | app/activity-log/page.tsx | no | 0 | 1 |
| admin-mfe | `/analytics` | app/analytics/page.tsx | no | 0 | 0 |
| admin-mfe | `/audit` | app/audit/page.tsx | no | 0 | 1 |
| admin-mfe | `/billing` | app/billing/page.tsx | no | 0 | 1 |
| admin-mfe | `/domain-mapping` | app/domain-mapping/page.tsx | no | 0 | 1 |
| admin-mfe | `/employees` | app/employees/page.tsx | no | 0 | 0 |
| admin-mfe | `/employees/[id]/edit` | app/employees/[id]/edit/page.tsx | no | 0 | 4 |
| admin-mfe | `/integration/analytics` | app/integration/analytics/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/apis` | app/integration/apis/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/custom` | app/integration/custom/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/deployment` | app/integration/deployment/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/docs` | app/integration/docs/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/errors` | app/integration/errors/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/monitoring` | app/integration/monitoring/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/performance` | app/integration/performance/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/security` | app/integration/security/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/sync` | app/integration/sync/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/testing` | app/integration/testing/page.tsx | no | 0 | 1 |
| admin-mfe | `/integration/third-party` | app/integration/third-party/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/troubleshooting` | app/integration/troubleshooting/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/versions` | app/integration/versions/page.tsx | no | 0 | 0 |
| admin-mfe | `/integration/webhooks` | app/integration/webhooks/page.tsx | no | 0 | 0 |
| admin-mfe | `/login-analytics` | app/login-analytics/page.tsx | no | 0 | 1 |
| admin-mfe | `/platform/companies` | app/platform/companies/page.tsx | no | 0 | 1 |
| admin-mfe | `/platform/companies/[companyId]/billing` | app/platform/companies/[companyId]/billing/page.tsx | no | 0 | 3 |
| admin-mfe | `/platform/companies/[companyId]/limits` | app/platform/companies/[companyId]/limits/page.tsx | no | 0 | 2 |
| admin-mfe | `/platform/companies/[companyId]/overview` | app/platform/companies/[companyId]/overview/page.tsx | no | 0 | 1 |
| admin-mfe | `/platform/companies/[companyId]/usage` | app/platform/companies/[companyId]/usage/page.tsx | no | 0 | 2 |
| admin-mfe | `/platform/companies/new` | app/platform/companies/new/page.tsx | no | 0 | 3 |
| admin-mfe | `/reports` | app/reports/page.tsx | no | 0 | 2 |
| admin-mfe | `/reports/[id]` | app/reports/[id]/page.tsx | no | 0 | 3 |
| admin-mfe | `/secure-login` | app/secure-login/page.tsx | no | 0 | 0 |
| admin-mfe | `/security` | app/security/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/access` | app/security/access/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/audit` | app/security/audit/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/compliance` | app/security/compliance/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/dashboard` | app/security/dashboard/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/data-protection` | app/security/data-protection/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/encryption` | app/security/encryption/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/incidents` | app/security/incidents/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/monitoring` | app/security/monitoring/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/penetration` | app/security/penetration/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/policies` | app/security/policies/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/reporting` | app/security/reporting/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/risk` | app/security/risk/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/threats` | app/security/threats/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/training` | app/security/training/page.tsx | no | 0 | 0 |
| admin-mfe | `/security/vulnerabilities` | app/security/vulnerabilities/page.tsx | no | 0 | 0 |
| admin-mfe | `/settings` | app/settings/page.tsx | no | 0 | 1 |
| admin-mfe | `/super-admin` | app/super-admin/page.tsx | no | 1 | 1 |
| admin-mfe | `/system` | app/system/page.tsx | no | 0 | 1 |
| admin-mfe | `/system/audit` | app/system/audit/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/backup` | app/system/backup/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/backup-schedule` | app/system/backup-schedule/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/configuration` | app/system/configuration/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/health-check` | app/system/health-check/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/integrations` | app/system/integrations/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/licensing` | app/system/licensing/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/logs` | app/system/logs/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/maintenance` | app/system/maintenance/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/monitoring` | app/system/monitoring/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/patches` | app/system/patches/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/performance` | app/system/performance/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/restore-points` | app/system/restore-points/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/security` | app/system/security/page.tsx | no | 0 | 0 |
| admin-mfe | `/system/updates` | app/system/updates/page.tsx | no | 0 | 0 |
| admin-mfe | `/tenant-branding` | app/tenant-branding/page.tsx | no | 0 | 1 |
| admin-mfe | `/tenants` | app/tenants/page.tsx | no | 0 | 0 |
| admin-mfe | `/tenants/[id]` | app/tenants/[id]/page.tsx | no | 0 | 0 |
| admin-mfe | `/tenants/[id]/branding` | app/tenants/[id]/branding/page.tsx | no | 0 | 2 |
| admin-mfe | `/tenants/new` | app/tenants/new/page.tsx | no | 0 | 0 |
| admin-mfe | `/theme-customizer` | app/theme-customizer/page.tsx | no | 0 | 1 |
| admin-mfe | `/theme-manager` | app/theme-manager/page.tsx | no | 0 | 2 |
| crm-mfe | `/activities` | app/activities/page.tsx | no | 0 | 0 |
| crm-mfe | `/analytics` | app/analytics/page.tsx | no | 0 | 1 |
| crm-mfe | `/appointments` | app/appointments/page.tsx | no | 0 | 1 |
| crm-mfe | `/appointments/all` | app/appointments/all/page.tsx | no | 0 | 1 |
| crm-mfe | `/appointments/analytics` | app/appointments/analytics/page.tsx | no | 0 | 0 |
| crm-mfe | `/appointments/schedule` | app/appointments/schedule/page.tsx | no | 0 | 0 |
| crm-mfe | `/appointments/today` | app/appointments/today/page.tsx | no | 0 | 1 |
| crm-mfe | `/automation` | app/automation/page.tsx | no | 0 | 0 |
| crm-mfe | `/calendar` | app/calendar/page.tsx | no | 0 | 1 |
| crm-mfe | `/campaigns` | app/campaigns/page.tsx | no | 0 | 1 |
| crm-mfe | `/campaigns/all` | app/campaigns/all/page.tsx | no | 0 | 1 |
| crm-mfe | `/campaigns/analytics` | app/campaigns/analytics/page.tsx | no | 0 | 1 |
| crm-mfe | `/campaigns/email` | app/campaigns/email/page.tsx | no | 0 | 1 |
| crm-mfe | `/campaigns/sms` | app/campaigns/sms/page.tsx | no | 0 | 1 |
| crm-mfe | `/campaigns/social` | app/campaigns/social/page.tsx | no | 0 | 1 |
| crm-mfe | `/communication` | app/communication/page.tsx | no | 0 | 1 |
| crm-mfe | `/communication/analytics` | app/communication/analytics/page.tsx | no | 0 | 0 |
| crm-mfe | `/communication/compose` | app/communication/compose/page.tsx | no | 0 | 1 |
| crm-mfe | `/communications` | app/communications/page.tsx | no | 0 | 0 |
| crm-mfe | `/contacts` | app/contacts/page.tsx | no | 0 | 1 |
| crm-mfe | `/conversion` | app/conversion/page.tsx | no | 0 | 1 |
| crm-mfe | `/customers` | app/customers/page.tsx | no | 0 | 0 |
| crm-mfe | `/customers/[id]` | app/customers/[id]/page.tsx | no | 0 | 1 |
| crm-mfe | `/customers/active` | app/customers/active/page.tsx | no | 0 | 0 |
| crm-mfe | `/customers/add` | app/customers/add/page.tsx | no | 0 | 1 |
| crm-mfe | `/customers/all` | app/customers/all/page.tsx | no | 0 | 2 |
| crm-mfe | `/customers/analytics` | app/customers/analytics/page.tsx | no | 0 | 1 |
| crm-mfe | `/customers/new` | app/customers/new/page.tsx | no | 1 | 2 |
| crm-mfe | `/customers/segments` | app/customers/segments/page.tsx | no | 0 | 2 |
| crm-mfe | `/customers/settings` | app/customers/settings/page.tsx | no | 0 | 0 |
| crm-mfe | `/customers/vip` | app/customers/vip/page.tsx | no | 0 | 0 |
| crm-mfe | `/dashboard` | app/dashboard/page.tsx | no | 0 | 0 |
| crm-mfe | `/engagement` | app/engagement/page.tsx | no | 0 | 1 |
| crm-mfe | `/family` | app/family/page.tsx | no | 0 | 1 |
| crm-mfe | `/feedback` | app/feedback/page.tsx | no | 0 | 0 |
| crm-mfe | `/leads` | app/leads/page.tsx | no | 0 | 1 |
| crm-mfe | `/leads/hot` | app/leads/hot/page.tsx | no | 0 | 1 |
| crm-mfe | `/loyalty` | app/loyalty/page.tsx | no | 0 | 1 |
| crm-mfe | `/loyalty/analytics` | app/loyalty/analytics/page.tsx | no | 0 | 1 |
| crm-mfe | `/loyalty/members` | app/loyalty/members/page.tsx | no | 0 | 1 |
| crm-mfe | `/loyalty/offers` | app/loyalty/offers/page.tsx | no | 0 | 1 |
| crm-mfe | `/loyalty/program` | app/loyalty/program/page.tsx | no | 0 | 1 |
| crm-mfe | `/loyalty/referral` | app/loyalty/referral/page.tsx | no | 0 | 1 |
| crm-mfe | `/loyalty/rewards` | app/loyalty/rewards/page.tsx | no | 0 | 1 |
| crm-mfe | `/loyalty/settings` | app/loyalty/settings/page.tsx | no | 0 | 1 |
| crm-mfe | `/meetings` | app/meetings/page.tsx | no | 0 | 1 |
| crm-mfe | `/meetings/rooms` | app/meetings/rooms/page.tsx | no | 0 | 1 |
| crm-mfe | `/notes` | app/notes/page.tsx | no | 0 | 0 |
| crm-mfe | `/opportunities` | app/opportunities/page.tsx | no | 0 | 1 |
| crm-mfe | `/pipeline` | app/pipeline/page.tsx | no | 0 | 1 |
| crm-mfe | `/reports` | app/reports/page.tsx | no | 0 | 0 |
| crm-mfe | `/reports/analytics` | app/reports/analytics/page.tsx | no | 0 | 0 |
| crm-mfe | `/reports/custom` | app/reports/custom/page.tsx | no | 0 | 1 |
| crm-mfe | `/reports/export` | app/reports/export/page.tsx | no | 0 | 1 |
| crm-mfe | `/reports/forecasting` | app/reports/forecasting/page.tsx | no | 0 | 2 |
| crm-mfe | `/reports/performance` | app/reports/performance/page.tsx | no | 0 | 1 |
| crm-mfe | `/reports/scheduling` | app/reports/scheduling/page.tsx | no | 0 | 1 |
| crm-mfe | `/reports/settings` | app/reports/settings/page.tsx | no | 0 | 0 |
| crm-mfe | `/scoring` | app/scoring/page.tsx | no | 0 | 1 |
| crm-mfe | `/segments` | app/segments/page.tsx | no | 0 | 0 |
| crm-mfe | `/surveys` | app/surveys/page.tsx | no | 0 | 0 |
| crm-mfe | `/tasks` | app/tasks/page.tsx | no | 0 | 0 |
| crm-mfe | `/wallet` | app/wallet/page.tsx | no | 0 | 1 |
| financial-mfe | `/accounts` | app/accounts/page.tsx | no | 0 | 0 |
| financial-mfe | `/billing/invoices` | app/billing/invoices/page.tsx | no | 0 | 1 |
| financial-mfe | `/billing/payments` | app/billing/payments/page.tsx | no | 0 | 1 |
| financial-mfe | `/billing/receipts` | app/billing/receipts/page.tsx | no | 0 | 1 |
| financial-mfe | `/billing/reports` | app/billing/reports/page.tsx | no | 0 | 1 |
| financial-mfe | `/dashboard` | app/dashboard/page.tsx | no | 0 | 2 |
| financial-mfe | `/expenses` | app/expenses/page.tsx | no | 0 | 1 |
| financial-mfe | `/expenses/analytics` | app/expenses/analytics/page.tsx | no | 0 | 1 |
| financial-mfe | `/expenses/approvals` | app/expenses/approvals/page.tsx | no | 0 | 2 |
| financial-mfe | `/expenses/payments` | app/expenses/payments/page.tsx | no | 0 | 2 |
| financial-mfe | `/expenses/reports` | app/expenses/reports/page.tsx | no | 0 | 2 |
| financial-mfe | `/expenses/submit` | app/expenses/submit/page.tsx | no | 0 | 2 |
| financial-mfe | `/expenses/tax` | app/expenses/tax/page.tsx | no | 0 | 1 |
| financial-mfe | `/expenses/vendors` | app/expenses/vendors/page.tsx | no | 0 | 0 |
| financial-mfe | `/finance` | app/finance/page.tsx | no | 0 | 0 |
| financial-mfe | `/finance/account-heads` | app/finance/account-heads/page.tsx | no | 0 | 1 |
| financial-mfe | `/finance/customer-vendor` | app/finance/customer-vendor/page.tsx | no | 0 | 1 |
| financial-mfe | `/finance/journal-entry` | app/finance/journal-entry/page.tsx | no | 0 | 1 |
| financial-mfe | `/finance/ledger` | app/finance/ledger/page.tsx | no | 0 | 1 |
| financial-mfe | `/finance/product-integration` | app/finance/product-integration/page.tsx | no | 0 | 1 |
| financial-mfe | `/finance/reports` | app/finance/reports/page.tsx | no | 0 | 1 |
| financial-mfe | `/finance/settings` | app/finance/settings/page.tsx | no | 0 | 0 |
| financial-mfe | `/finance/tax-tracking` | app/finance/tax-tracking/page.tsx | no | 0 | 1 |
| financial-mfe | `/finance/transaction-types` | app/finance/transaction-types/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial` | app/financial/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/account-hierarchy` | app/financial/account-hierarchy/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/account-validation` | app/financial/account-validation/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/accounts` | app/financial/accounts/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/accounts-payable` | app/financial/accounts-payable/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/accounts-receivable` | app/financial/accounts-receivable/page.tsx | no | 6 | 2 |
| financial-mfe | `/financial/aged-payables` | app/financial/aged-payables/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/aged-receivables` | app/financial/aged-receivables/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/asset-management` | app/financial/asset-management/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/audit` | app/financial/audit/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/balance-sheet` | app/financial/balance-sheet/page.tsx | no | 0 | 2 |
| financial-mfe | `/financial/bank-reconciliation` | app/financial/bank-reconciliation/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/banking` | app/financial/banking/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/budget` | app/financial/budget/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/budget-creation` | app/financial/budget-creation/page.tsx | no | 0 | 2 |
| financial-mfe | `/financial/budget-dashboard` | app/financial/budget-dashboard/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/budget-management` | app/financial/budget-management/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/budget-settings` | app/financial/budget-settings/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/budget-vs-actual` | app/financial/budget-vs-actual/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/budgeting` | app/financial/budgeting/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/budgets` | app/financial/budgets/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/capital-budgeting` | app/financial/capital-budgeting/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/cash-flow` | app/financial/cash-flow/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/chart-of-accounts` | app/financial/chart-of-accounts/page.tsx | no | 0 | 3 |
| financial-mfe | `/financial/compliance` | app/financial/compliance/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/consolidation` | app/financial/consolidation/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/cost-center` | app/financial/cost-center/page.tsx | no | 0 | 2 |
| financial-mfe | `/financial/dashboard` | app/financial/dashboard/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/expenses` | app/financial/expenses/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/expenses/approvals` | app/financial/expenses/approvals/page.tsx | no | 0 | 2 |
| financial-mfe | `/financial/expenses/submit` | app/financial/expenses/submit/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/expenses/vendors` | app/financial/expenses/vendors/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/forecasting` | app/financial/forecasting/page.tsx | no | 0 | 2 |
| financial-mfe | `/financial/income` | app/financial/income/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/invoicing` | app/financial/invoicing/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/journal` | app/financial/journal/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/journal-entries` | app/financial/journal-entries/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/approvals` | app/financial/journal-entries/approvals/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/approved` | app/financial/journal-entries/approved/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/audit-trail` | app/financial/journal-entries/audit-trail/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/auto` | app/financial/journal-entries/auto/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/create` | app/financial/journal-entries/create/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/drafts` | app/financial/journal-entries/drafts/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/mobile` | app/financial/journal-entries/mobile/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/pending` | app/financial/journal-entries/pending/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/recurring` | app/financial/journal-entries/recurring/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/rejected` | app/financial/journal-entries/rejected/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/journal-entries/reports` | app/financial/journal-entries/reports/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/ledger` | app/financial/ledger/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/ledger/add-entry` | app/financial/ledger/add-entry/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/payments` | app/financial/payments/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/payroll` | app/financial/payroll/page.tsx | no | 0 | 3 |
| financial-mfe | `/financial/petty-cash` | app/financial/petty-cash/page.tsx | no | 0 | 2 |
| financial-mfe | `/financial/pl` | app/financial/pl/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/pl-statements` | app/financial/pl-statements/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/profit-loss` | app/financial/profit-loss/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/reports` | app/financial/reports/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/reports/balance-sheet` | app/financial/reports/balance-sheet/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/reports/cash-flow` | app/financial/reports/cash-flow/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/reports/income-statement` | app/financial/reports/income-statement/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/reports/pl` | app/financial/reports/pl/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/reports/profit-loss` | app/financial/reports/profit-loss/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/reports/trial-balance` | app/financial/reports/trial-balance/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/revenue` | app/financial/revenue/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/risk` | app/financial/risk/page.tsx | no | 0 | 2 |
| financial-mfe | `/financial/settings` | app/financial/settings/page.tsx | no | 1 | 2 |
| financial-mfe | `/financial/settings/bulk-operations` | app/financial/settings/bulk-operations/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/settings/gst-configuration` | app/financial/settings/gst-configuration/page.tsx | no | 0 | 2 |
| financial-mfe | `/financial/tax-management` | app/financial/tax-management/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tax-management/gst` | app/financial/tax-management/gst/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tax-management/income-tax` | app/financial/tax-management/income-tax/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tax-management/tds` | app/financial/tax-management/tds/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/taxes` | app/financial/taxes/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/tds` | app/financial/tds/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tds/challans` | app/financial/tds/challans/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tds/entry` | app/financial/tds/entry/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tds/entry/194c` | app/financial/tds/entry/194c/page.tsx | no | 0 | 0 |
| financial-mfe | `/financial/tds/mobile` | app/financial/tds/mobile/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tds/reports` | app/financial/tds/reports/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tds/returns` | app/financial/tds/returns/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tds/vendors` | app/financial/tds/vendors/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/tds/vendors/verify` | app/financial/tds/vendors/verify/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/treasury` | app/financial/treasury/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/treasury/[id]` | app/financial/treasury/[id]/page.tsx | no | 0 | 4 |
| financial-mfe | `/financial/treasury/add` | app/financial/treasury/add/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/treasury/edit/[id]` | app/financial/treasury/edit/[id]/page.tsx | no | 0 | 3 |
| financial-mfe | `/financial/trial-balance` | app/financial/trial-balance/page.tsx | no | 0 | 1 |
| financial-mfe | `/financial/variance-analysis` | app/financial/variance-analysis/page.tsx | no | 0 | 1 |
| financial-mfe | `/invoices` | app/invoices/page.tsx | no | 0 | 1 |
| financial-mfe | `/management-reports` | app/management-reports/page.tsx | no | 0 | 2 |
| financial-mfe | `/management-reports/builder` | app/management-reports/builder/page.tsx | no | 0 | 1 |
| financial-mfe | `/profit-loss` | app/profit-loss/page.tsx | no | 0 | 1 |
| financial-mfe | `/profit-loss/cogs-calculation` | app/profit-loss/cogs-calculation/page.tsx | no | 0 | 1 |
| financial-mfe | `/profit-loss/margin-calculations` | app/profit-loss/margin-calculations/page.tsx | no | 0 | 1 |
| financial-mfe | `/profit-loss/operating-expenses` | app/profit-loss/operating-expenses/page.tsx | no | 0 | 1 |
| financial-mfe | `/profit-loss/period-reporting` | app/profit-loss/period-reporting/page.tsx | no | 0 | 1 |
| financial-mfe | `/profit-loss/pl-analytics` | app/profit-loss/pl-analytics/page.tsx | no | 0 | 0 |
| financial-mfe | `/profit-loss/pl-statements` | app/profit-loss/pl-statements/page.tsx | no | 0 | 0 |
| financial-mfe | `/profit-loss/revenue-tracking` | app/profit-loss/revenue-tracking/page.tsx | no | 0 | 0 |
| financial-mfe | `/reports` | app/reports/page.tsx | no | 0 | 0 |
| financial-mfe | `/reports/finance` | app/reports/finance/page.tsx | no | 0 | 0 |
| financial-mfe | `/tax-management` | app/tax-management/page.tsx | no | 0 | 1 |
| financial-mfe | `/tax-management/gst-rates` | app/tax-management/gst-rates/page.tsx | no | 0 | 2 |
| financial-mfe | `/tax-management/gst-rates/create` | app/tax-management/gst-rates/create/page.tsx | no | 0 | 2 |
| financial-mfe | `/tax-management/hsn-codes` | app/tax-management/hsn-codes/page.tsx | no | 0 | 2 |
| financial-mfe | `/tax-management/integration` | app/tax-management/integration/page.tsx | no | 0 | 2 |
| financial-mfe | `/tax-management/mobile` | app/tax-management/mobile/page.tsx | no | 0 | 1 |
| financial-mfe | `/tax-management/reports` | app/tax-management/reports/page.tsx | no | 0 | 2 |
| financial-mfe | `/tax-management/states` | app/tax-management/states/page.tsx | no | 0 | 2 |
| financial-mfe | `/transactions` | app/transactions/page.tsx | no | 0 | 0 |
| hrms-mfe | `/attendance` | src/app/attendance/page.tsx | yes | 0 | 1 |
| hrms-mfe | `/attendance/[id]` | src/app/attendance/[id]/page.tsx | no | 0 | 0 |
| hrms-mfe | `/attendance/[id]/edit` | src/app/attendance/[id]/edit/page.tsx | no | 0 | 1 |
| hrms-mfe | `/attendance/approvals` | src/app/attendance/approvals/page.tsx | no | 0 | 1 |
| hrms-mfe | `/attendance/bulk` | src/app/attendance/bulk/page.tsx | no | 0 | 1 |
| hrms-mfe | `/attendance/history` | src/app/attendance/history/page.tsx | no | 0 | 0 |
| hrms-mfe | `/attendance/list` | src/app/attendance/list/page.tsx | no | 0 | 2 |
| hrms-mfe | `/attendance/mark` | src/app/attendance/mark/page.tsx | no | 0 | 1 |
| hrms-mfe | `/attendance/reports` | src/app/attendance/reports/page.tsx | no | 1 | 2 |
| hrms-mfe | `/attendance/settings` | src/app/attendance/settings/page.tsx | no | 0 | 1 |
| hrms-mfe | `/audit` | src/app/audit/page.tsx | no | 2 | 0 |
| hrms-mfe | `/benefits` | src/app/benefits/page.tsx | no | 1 | 1 |
| hrms-mfe | `/benefits/add` | src/app/benefits/add/page.tsx | no | 0 | 0 |
| hrms-mfe | `/benefits/analytics` | src/app/benefits/analytics/page.tsx | no | 1 | 1 |
| hrms-mfe | `/benefits/edit/[id]` | src/app/benefits/edit/[id]/page.tsx | no | 1 | 0 |
| hrms-mfe | `/benefits/enroll` | src/app/benefits/enroll/page.tsx | no | 0 | 0 |
| hrms-mfe | `/benefits/list` | src/app/benefits/list/page.tsx | no | 0 | 1 |
| hrms-mfe | `/benefits/self-service` | src/app/benefits/self-service/page.tsx | no | 0 | 2 |
| hrms-mfe | `/benefits/view/[id]` | src/app/benefits/view/[id]/page.tsx | no | 1 | 0 |
| hrms-mfe | `/compliance` | src/app/compliance/page.tsx | no | 0 | 0 |
| hrms-mfe | `/compliance/assign` | src/app/compliance/assign/page.tsx | no | 0 | 1 |
| hrms-mfe | `/compliance/audit` | src/app/compliance/audit/page.tsx | no | 0 | 2 |
| hrms-mfe | `/compliance/policies` | src/app/compliance/policies/page.tsx | no | 0 | 1 |
| hrms-mfe | `/compliance/policies/[id]` | src/app/compliance/policies/[id]/page.tsx | no | 0 | 1 |
| hrms-mfe | `/compliance/policies/[id]/edit` | src/app/compliance/policies/[id]/edit/page.tsx | no | 0 | 1 |
| hrms-mfe | `/compliance/policies/create` | src/app/compliance/policies/create/page.tsx | no | 0 | 1 |
| hrms-mfe | `/compliance/reports` | src/app/compliance/reports/page.tsx | no | 0 | 1 |
| hrms-mfe | `/compliance/settings` | src/app/compliance/settings/page.tsx | no | 0 | 1 |
| hrms-mfe | `/compliance/tracking` | src/app/compliance/tracking/page.tsx | no | 0 | 1 |
| hrms-mfe | `/employees` | src/app/employees/page.tsx | yes | 1 | 2 |
| hrms-mfe | `/employees/[id]` | src/app/employees/[id]/page.tsx | no | 0 | 0 |
| hrms-mfe | `/employees/[id]/edit` | src/app/employees/[id]/edit/page.tsx | no | 1 | 4 |
| hrms-mfe | `/employees/add` | src/app/employees/add/page.tsx | no | 0 | 2 |
| hrms-mfe | `/employees/new` | src/app/employees/new/page.tsx | no | 0 | 1 |
| hrms-mfe | `/employees/onboarding` | src/app/employees/onboarding/page.tsx | no | 0 | 1 |
| hrms-mfe | `/employees/onboarding/bulk` | src/app/employees/onboarding/bulk/page.tsx | no | 1 | 0 |
| hrms-mfe | `/employees/onboarding/step1` | src/app/employees/onboarding/step1/page.tsx | no | 4 | 2 |
| hrms-mfe | `/employees/onboarding/step2` | src/app/employees/onboarding/step2/page.tsx | no | 0 | 2 |
| hrms-mfe | `/employees/onboarding/step3` | src/app/employees/onboarding/step3/page.tsx | no | 0 | 1 |
| hrms-mfe | `/employees/onboarding/step4` | src/app/employees/onboarding/step4/page.tsx | no | 0 | 3 |
| hrms-mfe | `/employees/onboarding/step5` | src/app/employees/onboarding/step5/page.tsx | no | 0 | 2 |
| hrms-mfe | `/fnf` | src/app/fnf/page.tsx | no | 1 | 0 |
| hrms-mfe | `/fnf/[id]` | src/app/fnf/[id]/page.tsx | no | 1 | 0 |
| hrms-mfe | `/fnf/create` | src/app/fnf/create/page.tsx | no | 0 | 1 |
| hrms-mfe | `/hr/assets` | src/app/hr/assets/page.tsx | no | 1 | 0 |
| hrms-mfe | `/hr/attendance` | src/app/hr/attendance/page.tsx | no | 1 | 0 |
| hrms-mfe | `/hr/attendance/check-in` | src/app/hr/attendance/check-in/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/benefits` | src/app/hr/benefits/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/compensation` | src/app/hr/compensation/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/compliance` | src/app/hr/compliance/page.tsx | no | 0 | 1 |
| hrms-mfe | `/hr/config/workday` | src/app/hr/config/workday/page.tsx | no | 0 | 1 |
| hrms-mfe | `/hr/departments` | src/app/hr/departments/page.tsx | no | 0 | 3 |
| hrms-mfe | `/hr/departments/[id]` | src/app/hr/departments/[id]/page.tsx | no | 0 | 1 |
| hrms-mfe | `/hr/departments/[id]/edit` | src/app/hr/departments/[id]/edit/page.tsx | no | 0 | 1 |
| hrms-mfe | `/hr/departments/create` | src/app/hr/departments/create/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/documents` | src/app/hr/documents/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/employee-self-service` | src/app/hr/employee-self-service/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/employees` | src/app/hr/employees/page.tsx | no | 1 | 1 |
| hrms-mfe | `/hr/leave/approve/[id]` | src/app/hr/leave/approve/[id]/page.tsx | no | 0 | 1 |
| hrms-mfe | `/hr/leave/approved` | src/app/hr/leave/approved/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/bulk-approve` | src/app/hr/leave/bulk-approve/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/calendar` | src/app/hr/leave/calendar/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/dashboard` | src/app/hr/leave/dashboard/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/expiring-balance` | src/app/hr/leave/expiring-balance/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/holidays` | src/app/hr/leave/holidays/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/holidays/new` | src/app/hr/leave/holidays/new/page.tsx | no | 0 | 1 |
| hrms-mfe | `/hr/leave/notifications` | src/app/hr/leave/notifications/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/on-leave` | src/app/hr/leave/on-leave/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/pending` | src/app/hr/leave/pending/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/policies` | src/app/hr/leave/policies/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/policies/types/[id]/edit` | src/app/hr/leave/policies/types/[id]/edit/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/policies/types/new` | src/app/hr/leave/policies/types/new/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/rejected` | src/app/hr/leave/rejected/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/reports` | src/app/hr/leave/reports/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/leave/workflow` | src/app/hr/leave/workflow/page.tsx | no | 0 | 1 |
| hrms-mfe | `/hr/manager-self-service` | src/app/hr/manager-self-service/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/onboarding` | src/app/hr/onboarding/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/org-chart` | src/app/hr/org-chart/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/performance` | src/app/hr/performance/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/recruitment` | src/app/hr/recruitment/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/reports` | src/app/hr/reports/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/stores` | src/app/hr/stores/page.tsx | no | 2 | 1 |
| hrms-mfe | `/hr/succession` | src/app/hr/succession/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/supervision/workday` | src/app/hr/supervision/workday/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/time-tracking` | src/app/hr/time-tracking/page.tsx | no | 5 | 0 |
| hrms-mfe | `/hr/training` | src/app/hr/training/page.tsx | no | 0 | 0 |
| hrms-mfe | `/hr/transfers` | src/app/hr/transfers/page.tsx | no | 1 | 0 |
| hrms-mfe | `/incentive` | src/app/incentive/page.tsx | no | 1 | 0 |
| hrms-mfe | `/incentive/[id]` | src/app/incentive/[id]/page.tsx | no | 1 | 0 |
| hrms-mfe | `/incentive/claim` | src/app/incentive/claim/page.tsx | no | 0 | 2 |
| hrms-mfe | `/incentive/clawback` | src/app/incentive/clawback/page.tsx | no | 0 | 1 |
| hrms-mfe | `/incentive/create` | src/app/incentive/create/page.tsx | no | 0 | 0 |
| hrms-mfe | `/incentive/create-department` | src/app/incentive/create-department/page.tsx | no | 0 | 2 |
| hrms-mfe | `/incentive/create-performance` | src/app/incentive/create-performance/page.tsx | no | 0 | 2 |
| hrms-mfe | `/incentive/my-claims` | src/app/incentive/my-claims/page.tsx | no | 0 | 0 |
| hrms-mfe | `/leaves` | src/app/leaves/page.tsx | no | 0 | 0 |
| hrms-mfe | `/leaves/[id]` | src/app/leaves/[id]/page.tsx | no | 0 | 0 |
| hrms-mfe | `/leaves/applications` | src/app/leaves/applications/page.tsx | no | 0 | 1 |
| hrms-mfe | `/leaves/apply` | src/app/leaves/apply/page.tsx | no | 0 | 1 |
| hrms-mfe | `/leaves/balance` | src/app/leaves/balance/page.tsx | no | 0 | 1 |
| hrms-mfe | `/leaves/calendar` | src/app/leaves/calendar/page.tsx | no | 0 | 1 |
| hrms-mfe | `/leaves/dashboard` | src/app/leaves/dashboard/page.tsx | no | 0 | 1 |
| hrms-mfe | `/letters` | src/app/letters/page.tsx | no | 0 | 2 |
| hrms-mfe | `/letters/[id]` | src/app/letters/[id]/page.tsx | no | 0 | 1 |
| hrms-mfe | `/letters/[id]/edit` | src/app/letters/[id]/edit/page.tsx | no | 0 | 1 |
| hrms-mfe | `/my-workday` | src/app/my-workday/page.tsx | no | 0 | 1 |
| hrms-mfe | `/payroll` | src/app/payroll/page.tsx | no | 3 | 0 |
| hrms-mfe | `/payroll/analytics` | src/app/payroll/analytics/page.tsx | no | 0 | 1 |
| hrms-mfe | `/payroll/analytics/compare` | src/app/payroll/analytics/compare/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/approvals` | src/app/payroll/approvals/page.tsx | no | 1 | 1 |
| hrms-mfe | `/payroll/deductions/manage` | src/app/payroll/deductions/manage/page.tsx | yes | 0 | 1 |
| hrms-mfe | `/payroll/employees` | src/app/payroll/employees/page.tsx | no | 0 | 1 |
| hrms-mfe | `/payroll/employees/[id]/salary` | src/app/payroll/employees/[id]/salary/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/locked` | src/app/payroll/locked/page.tsx | no | 1 | 0 |
| hrms-mfe | `/payroll/payslips` | src/app/payroll/payslips/page.tsx | no | 0 | 1 |
| hrms-mfe | `/payroll/payslips/[id]/preview` | src/app/payroll/payslips/[id]/preview/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/payslips/preview` | src/app/payroll/payslips/preview/page.tsx | no | 0 | 1 |
| hrms-mfe | `/payroll/payslips/print/all` | src/app/payroll/payslips/print/all/page.tsx | no | 0 | 2 |
| hrms-mfe | `/payroll/payslips/send` | src/app/payroll/payslips/send/page.tsx | no | 0 | 2 |
| hrms-mfe | `/payroll/payslips/send/all` | src/app/payroll/payslips/send/all/page.tsx | no | 0 | 3 |
| hrms-mfe | `/payroll/performance/preview` | src/app/payroll/performance/preview/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/process` | src/app/payroll/process/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/process/[id]` | src/app/payroll/process/[id]/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/process/preview` | src/app/payroll/process/preview/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/reports` | src/app/payroll/reports/page.tsx | no | 3 | 1 |
| hrms-mfe | `/payroll/review` | src/app/payroll/review/page.tsx | no | 0 | 1 |
| hrms-mfe | `/payroll/salaries` | src/app/payroll/salaries/page.tsx | no | 0 | 1 |
| hrms-mfe | `/payroll/salaries/add` | src/app/payroll/salaries/add/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/salaries/preview/adjustments` | src/app/payroll/salaries/preview/adjustments/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/salaries/preview/deductions` | src/app/payroll/salaries/preview/deductions/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/salaries/preview/deductions/add` | src/app/payroll/salaries/preview/deductions/add/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/salaries/preview/edit` | src/app/payroll/salaries/preview/edit/page.tsx | no | 0 | 0 |
| hrms-mfe | `/payroll/self-service` | src/app/payroll/self-service/page.tsx | no | 0 | 2 |
| hrms-mfe | `/payroll/settings` | src/app/payroll/settings/page.tsx | no | 0 | 1 |
| hrms-mfe | `/performance` | src/app/performance/page.tsx | no | 0 | 2 |
| hrms-mfe | `/performance/admin` | src/app/performance/admin/page.tsx | no | 0 | 3 |
| hrms-mfe | `/performance/admin/employees/[id]` | src/app/performance/admin/employees/[id]/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/admin/incentive-structure` | src/app/performance/admin/incentive-structure/page.tsx | no | 0 | 2 |
| hrms-mfe | `/performance/admin/notifications` | src/app/performance/admin/notifications/page.tsx | no | 0 | 1 |
| hrms-mfe | `/performance/admin/reporting` | src/app/performance/admin/reporting/page.tsx | no | 0 | 2 |
| hrms-mfe | `/performance/admin/review-cycles` | src/app/performance/admin/review-cycles/page.tsx | no | 0 | 2 |
| hrms-mfe | `/performance/admin/rules` | src/app/performance/admin/rules/page.tsx | no | 0 | 2 |
| hrms-mfe | `/performance/admin/settings` | src/app/performance/admin/settings/page.tsx | no | 0 | 1 |
| hrms-mfe | `/performance/admin/stores/[id]` | src/app/performance/admin/stores/[id]/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/analytics` | src/app/performance/analytics/page.tsx | no | 0 | 1 |
| hrms-mfe | `/performance/calibration` | src/app/performance/calibration/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/coaching` | src/app/performance/coaching/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/dashboard` | src/app/performance/dashboard/page.tsx | no | 0 | 1 |
| hrms-mfe | `/performance/development` | src/app/performance/development/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/employee` | src/app/performance/employee/page.tsx | no | 1 | 1 |
| hrms-mfe | `/performance/feedback` | src/app/performance/feedback/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/goals` | src/app/performance/goals/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/hr` | src/app/performance/hr/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/improvement` | src/app/performance/improvement/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/incentives` | src/app/performance/incentives/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/kpis` | src/app/performance/kpis/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/me` | src/app/performance/me/page.tsx | no | 3 | 0 |
| hrms-mfe | `/performance/mentoring` | src/app/performance/mentoring/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/recognition` | src/app/performance/recognition/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/reports` | src/app/performance/reports/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/reviews` | src/app/performance/reviews/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/role-selector` | src/app/performance/role-selector/page.tsx | no | 0 | 1 |
| hrms-mfe | `/performance/succession` | src/app/performance/succession/page.tsx | no | 0 | 0 |
| hrms-mfe | `/performance/trends` | src/app/performance/trends/page.tsx | no | 0 | 0 |
| hrms-mfe | `/recruitment` | src/app/recruitment/page.tsx | no | 0 | 2 |
| hrms-mfe | `/recruitment/analytics` | src/app/recruitment/analytics/page.tsx | no | 0 | 1 |
| hrms-mfe | `/recruitment/applications` | src/app/recruitment/applications/page.tsx | no | 0 | 2 |
| hrms-mfe | `/recruitment/applications/[id]` | src/app/recruitment/applications/[id]/page.tsx | no | 0 | 2 |
| hrms-mfe | `/recruitment/candidates/search` | src/app/recruitment/candidates/search/page.tsx | no | 0 | 2 |
| hrms-mfe | `/recruitment/decisions` | src/app/recruitment/decisions/page.tsx | no | 0 | 2 |
| hrms-mfe | `/recruitment/interviews` | src/app/recruitment/interviews/page.tsx | no | 0 | 2 |
| hrms-mfe | `/recruitment/interviews/schedule` | src/app/recruitment/interviews/schedule/page.tsx | no | 0 | 3 |
| hrms-mfe | `/recruitment/jobs` | src/app/recruitment/jobs/page.tsx | no | 0 | 2 |
| hrms-mfe | `/recruitment/jobs/create` | src/app/recruitment/jobs/create/page.tsx | no | 0 | 2 |
| hrms-mfe | `/recruitment/offers` | src/app/recruitment/offers/page.tsx | no | 0 | 2 |
| hrms-mfe | `/recruitment/settings` | src/app/recruitment/settings/page.tsx | no | 0 | 3 |
| hrms-mfe | `/reports` | src/app/reports/page.tsx | no | 0 | 0 |
| hrms-mfe | `/reports/hr-jts` | src/app/reports/hr-jts/page.tsx | yes | 0 | 0 |
| hrms-mfe | `/roster` | src/app/roster/page.tsx | no | 1 | 1 |
| hrms-mfe | `/roster/settings` | src/app/roster/settings/page.tsx | no | 0 | 0 |
| hrms-mfe | `/roster/unified` | src/app/roster/unified/page.tsx | no | 1 | 1 |
| hrms-mfe | `/roster/workforce` | src/app/roster/workforce/page.tsx | no | 0 | 1 |
| hrms-mfe | `/settings` | src/app/settings/page.tsx | no | 0 | 2 |
| hrms-mfe | `/settings/permission-matrix` | src/app/settings/permission-matrix/page.tsx | no | 0 | 0 |
| hrms-mfe | `/sla/alerts` | src/app/sla/alerts/page.tsx | no | 0 | 1 |
| hrms-mfe | `/sla/config` | src/app/sla/config/page.tsx | no | 0 | 2 |
| hrms-mfe | `/statutory` | src/app/statutory/page.tsx | no | 1 | 0 |
| hrms-mfe | `/statutory/deductions` | src/app/statutory/deductions/page.tsx | no | 0 | 2 |
| hrms-mfe | `/statutory/form-16` | src/app/statutory/form-16/page.tsx | no | 0 | 1 |
| hrms-mfe | `/statutory/generate/[type]` | src/app/statutory/generate/[type]/page.tsx | no | 0 | 1 |
| hrms-mfe | `/statutory/my-documents` | src/app/statutory/my-documents/page.tsx | no | 1 | 2 |
| hrms-mfe | `/stores` | src/app/stores/page.tsx | no | 0 | 3 |
| hrms-mfe | `/stores/[id]` | src/app/stores/[id]/page.tsx | no | 0 | 1 |
| hrms-mfe | `/stores/[id]/edit` | src/app/stores/[id]/edit/page.tsx | no | 0 | 2 |
| hrms-mfe | `/tasks` | src/app/tasks/page.tsx | no | 0 | 1 |
| hrms-mfe | `/tasks/[id]` | src/app/tasks/[id]/page.tsx | no | 0 | 0 |
| hrms-mfe | `/tasks/analytics` | src/app/tasks/analytics/page.tsx | no | 0 | 0 |
| hrms-mfe | `/tasks/approvals` | src/app/tasks/approvals/page.tsx | no | 0 | 0 |
| hrms-mfe | `/tasks/board` | src/app/tasks/board/page.tsx | no | 0 | 1 |
| hrms-mfe | `/tasks/create` | src/app/tasks/create/page.tsx | yes | 2 | 0 |
| hrms-mfe | `/tasks/founder-console` | src/app/tasks/founder-console/page.tsx | no | 0 | 0 |
| hrms-mfe | `/tasks/policy` | src/app/tasks/policy/page.tsx | no | 0 | 0 |
| hrms-mfe | `/tasks/review-queue` | src/app/tasks/review-queue/page.tsx | no | 0 | 0 |
| hrms-mfe | `/tasks/review/[id]` | src/app/tasks/review/[id]/page.tsx | no | 0 | 0 |
| hrms-mfe | `/tasks/reviews` | src/app/tasks/reviews/page.tsx | no | 0 | 0 |
| hrms-mfe | `/tasks/self` | src/app/tasks/self/page.tsx | no | 1 | 0 |
| hrms-mfe | `/test-api` | src/app/test-api/page.tsx | no | 0 | 1 |
| hrms-mfe | `/test-css` | src/app/test-css/page.tsx | no | 0 | 0 |
| hrms-mfe | `/test-routes` | src/app/test-routes/page.tsx | no | 1 | 2 |
| hrms-mfe | `/training` | src/app/training/page.tsx | no | 0 | 0 |
| hrms-mfe | `/training/assign` | src/app/training/assign/page.tsx | no | 0 | 0 |
| hrms-mfe | `/training/certifications` | src/app/training/certifications/page.tsx | no | 0 | 0 |
| hrms-mfe | `/training/create` | src/app/training/create/page.tsx | no | 0 | 3 |
| hrms-mfe | `/training/learner` | src/app/training/learner/page.tsx | no | 0 | 1 |
| hrms-mfe | `/training/learner/[id]` | src/app/training/learner/[id]/page.tsx | no | 0 | 1 |
| hrms-mfe | `/training/learner/[id]/certificate` | src/app/training/learner/[id]/certificate/page.tsx | no | 0 | 1 |
| hrms-mfe | `/training/learner/[id]/quiz` | src/app/training/learner/[id]/quiz/page.tsx | no | 0 | 1 |
| hrms-mfe | `/training/programs` | src/app/training/programs/page.tsx | no | 0 | 1 |
| hrms-mfe | `/training/progress` | src/app/training/progress/page.tsx | no | 0 | 1 |
| hrms-mfe | `/training/reports` | src/app/training/reports/page.tsx | no | 0 | 1 |
| hrms-mfe | `/training/settings` | src/app/training/settings/page.tsx | no | 0 | 0 |
| hrms-mfe | `/training/track` | src/app/training/track/page.tsx | no | 0 | 1 |
| hrms-mfe | `/transfers` | src/app/transfers/page.tsx | no | 0 | 1 |
| hrms-mfe | `/workforce/workday` | src/app/workforce/workday/page.tsx | no | 0 | 2 |
| inventory-mfe | `/add-item` | app/add-item/page.tsx | no | 0 | 0 |
| inventory-mfe | `/analytics` | app/analytics/page.tsx | no | 0 | 2 |
| inventory-mfe | `/asset-register` | app/asset-register/page.tsx | no | 0 | 1 |
| inventory-mfe | `/asset-register/acknowledge` | app/asset-register/acknowledge/page.tsx | no | 0 | 0 |
| inventory-mfe | `/asset-register/documents` | app/asset-register/documents/page.tsx | no | 0 | 1 |
| inventory-mfe | `/asset-register/issue-asset` | app/asset-register/issue-asset/page.tsx | no | 0 | 0 |
| inventory-mfe | `/asset-register/recovery` | app/asset-register/recovery/page.tsx | no | 0 | 1 |
| inventory-mfe | `/asset-register/reports` | app/asset-register/reports/page.tsx | no | 0 | 1 |
| inventory-mfe | `/asset-register/return-asset` | app/asset-register/return-asset/page.tsx | no | 0 | 0 |
| inventory-mfe | `/assets` | app/assets/page.tsx | no | 0 | 2 |
| inventory-mfe | `/assets/[id]` | app/assets/[id]/page.tsx | no | 0 | 0 |
| inventory-mfe | `/assets/assign` | app/assets/assign/page.tsx | no | 0 | 0 |
| inventory-mfe | `/assets/maintenance` | app/assets/maintenance/page.tsx | no | 0 | 2 |
| inventory-mfe | `/assets/mobile` | app/assets/mobile/page.tsx | no | 0 | 2 |
| inventory-mfe | `/assets/reports` | app/assets/reports/page.tsx | no | 0 | 3 |
| inventory-mfe | `/assets/search` | app/assets/search/page.tsx | no | 0 | 2 |
| inventory-mfe | `/categories` | app/categories/page.tsx | no | 0 | 0 |
| inventory-mfe | `/dashboard` | app/dashboard/page.tsx | no | 0 | 2 |
| inventory-mfe | `/erp` | app/erp/page.tsx | no | 0 | 3 |
| inventory-mfe | `/erp/aging` | app/erp/aging/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/analytics` | app/erp/analytics/page.tsx | no | 0 | 3 |
| inventory-mfe | `/erp/brands` | app/erp/brands/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/categories` | app/erp/categories/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/config` | app/erp/config/page.tsx | no | 0 | 4 |
| inventory-mfe | `/erp/dashboard` | app/erp/dashboard/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/inventory/stock/[id]/edit` | app/erp/inventory/stock/[id]/edit/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/logs` | app/erp/logs/page.tsx | no | 0 | 4 |
| inventory-mfe | `/erp/mapping` | app/erp/mapping/page.tsx | no | 0 | 4 |
| inventory-mfe | `/erp/mobile` | app/erp/mobile/page.tsx | no | 0 | 3 |
| inventory-mfe | `/erp/products` | app/erp/products/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/reports` | app/erp/reports/page.tsx | no | 0 | 3 |
| inventory-mfe | `/erp/stock` | app/erp/stock/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/stock-aging` | app/erp/stock-aging/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/sync` | app/erp/sync/page.tsx | no | 0 | 3 |
| inventory-mfe | `/erp/transfers` | app/erp/transfers/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/transfers/[id]` | app/erp/transfers/[id]/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/transfers/create` | app/erp/transfers/create/page.tsx | no | 0 | 0 |
| inventory-mfe | `/erp/variants` | app/erp/variants/page.tsx | no | 0 | 0 |
| inventory-mfe | `/inventory` | app/inventory/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory-management` | app/inventory-management/page.tsx | no | 0 | 2 |
| inventory-mfe | `/inventory-management/add-item` | app/inventory-management/add-item/page.tsx | no | 0 | 2 |
| inventory-mfe | `/inventory-management/analytics` | app/inventory-management/analytics/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory-management/charts` | app/inventory-management/charts/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory-management/low-stock` | app/inventory-management/low-stock/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory-management/mobile` | app/inventory-management/mobile/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory-management/product-master` | app/inventory-management/product-master/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory-management/product-variants` | app/inventory-management/product-variants/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory-management/reports` | app/inventory-management/reports/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory-management/search-filter` | app/inventory-management/search-filter/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory/add` | app/inventory/add/page.tsx | no | 0 | 2 |
| inventory-mfe | `/inventory/adjustments` | app/inventory/adjustments/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/analytics` | app/inventory/analytics/page.tsx | no | 0 | 2 |
| inventory-mfe | `/inventory/assembly` | app/inventory/assembly/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/barcode` | app/inventory/barcode/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/categories` | app/inventory/categories/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/compliance` | app/inventory/compliance/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/cycle-count` | app/inventory/cycle-count/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/disassembly` | app/inventory/disassembly/page.tsx | no | 0 | 0 |
| inventory-mfe | `/inventory/edit/[id]` | app/inventory/edit/[id]/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory/forecasting` | app/inventory/forecasting/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/low-stock` | app/inventory/low-stock/page.tsx | no | 0 | 4 |
| inventory-mfe | `/inventory/mobile` | app/inventory/mobile/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/product-master` | app/inventory/product-master/page.tsx | no | 0 | 0 |
| inventory-mfe | `/inventory/purchase-orders` | app/inventory/purchase-orders/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/reports` | app/inventory/reports/page.tsx | no | 0 | 4 |
| inventory-mfe | `/inventory/search` | app/inventory/search/page.tsx | no | 0 | 4 |
| inventory-mfe | `/inventory/serial-numbers` | app/inventory/serial-numbers/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/stock-movement` | app/inventory/stock-movement/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/supplier-performance` | app/inventory/supplier-performance/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/suppliers` | app/inventory/suppliers/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/transfers` | app/inventory/transfers/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/valuation` | app/inventory/valuation/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/variants` | app/inventory/variants/page.tsx | no | 0 | 0 |
| inventory-mfe | `/inventory/view/[id]` | app/inventory/view/[id]/page.tsx | no | 0 | 1 |
| inventory-mfe | `/inventory/warehouse` | app/inventory/warehouse/page.tsx | no | 0 | 3 |
| inventory-mfe | `/inventory/warehouse/[id]` | app/inventory/warehouse/[id]/page.tsx | no | 0 | 0 |
| inventory-mfe | `/inventory/warehouse/[id]/edit` | app/inventory/warehouse/[id]/edit/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/analytics` | app/logistics/analytics/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/compliance` | app/logistics/compliance/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/costs` | app/logistics/costs/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/documents` | app/logistics/documents/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/drivers` | app/logistics/drivers/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/fleet` | app/logistics/fleet/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/fuel` | app/logistics/fuel/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/insurance` | app/logistics/insurance/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/inventory` | app/logistics/inventory/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/maintenance` | app/logistics/maintenance/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/routes` | app/logistics/routes/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/service` | app/logistics/service/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/shipping` | app/logistics/shipping/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/tracking` | app/logistics/tracking/page.tsx | no | 0 | 0 |
| inventory-mfe | `/logistics/warehouse` | app/logistics/warehouse/page.tsx | no | 0 | 0 |
| inventory-mfe | `/low-stock` | app/low-stock/page.tsx | no | 0 | 1 |
| inventory-mfe | `/mobile` | app/mobile/page.tsx | no | 0 | 1 |
| inventory-mfe | `/prescriptions` | app/prescriptions/page.tsx | no | 0 | 2 |
| inventory-mfe | `/product-master` | app/product-master/page.tsx | no | 0 | 1 |
| inventory-mfe | `/products` | app/products/page.tsx | no | 0 | 2 |
| inventory-mfe | `/purchase/analytics` | app/purchase/analytics/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/approvals` | app/purchase/approvals/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/budget` | app/purchase/budget/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/catalog` | app/purchase/catalog/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/compliance` | app/purchase/compliance/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/contracts` | app/purchase/contracts/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/dashboard` | app/purchase/dashboard/page.tsx | no | 0 | 2 |
| inventory-mfe | `/purchase/forecasting` | app/purchase/forecasting/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/grn/create` | app/purchase/grn/create/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/invoices/create` | app/purchase/invoices/create/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/negotiations` | app/purchase/negotiations/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/orders` | app/purchase/orders/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/orders/[id]/edit` | app/purchase/orders/[id]/edit/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/orders/create` | app/purchase/orders/create/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/payments/create` | app/purchase/payments/create/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/performance` | app/purchase/performance/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/receipts` | app/purchase/receipts/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/returns` | app/purchase/returns/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/suppliers` | app/purchase/suppliers/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/vendors` | app/purchase/vendors/page.tsx | no | 0 | 0 |
| inventory-mfe | `/purchase/vendors/create` | app/purchase/vendors/create/page.tsx | no | 0 | 0 |
| inventory-mfe | `/reports` | app/reports/page.tsx | no | 0 | 0 |
| inventory-mfe | `/reports/inventory` | app/reports/inventory/page.tsx | no | 0 | 0 |
| inventory-mfe | `/reports/lab` | app/reports/lab/page.tsx | no | 0 | 0 |
| inventory-mfe | `/reports/vendor` | app/reports/vendor/page.tsx | no | 0 | 0 |
| inventory-mfe | `/search-filter` | app/search-filter/page.tsx | no | 0 | 0 |
| inventory-mfe | `/stock` | app/stock/page.tsx | no | 0 | 1 |
| inventory-mfe | `/suppliers` | app/suppliers/page.tsx | no | 0 | 1 |
| inventory-mfe | `/variants` | app/variants/page.tsx | no | 0 | 1 |
| inventory-mfe | `/warehouse` | app/warehouse/page.tsx | no | 0 | 1 |
| sales-mfe | `/analytics` | app/analytics/page.tsx | no | 0 | 1 |
| sales-mfe | `/customers` | app/customers/page.tsx | no | 0 | 0 |
| sales-mfe | `/incentive/dashboard` | app/incentive/dashboard/page.tsx | no | 0 | 1 |
| sales-mfe | `/orders` | app/orders/page.tsx | no | 1 | 1 |
| sales-mfe | `/orders/[id]` | app/orders/[id]/page.tsx | no | 0 | 3 |
| sales-mfe | `/pos` | app/pos/page.tsx | no | 0 | 0 |
| sales-mfe | `/pos/billing` | app/pos/billing/page.tsx | no | 0 | 3 |
| sales-mfe | `/pos/customers` | app/pos/customers/page.tsx | no | 1 | 2 |
| sales-mfe | `/pos/dashboard` | app/pos/dashboard/page.tsx | no | 0 | 2 |
| sales-mfe | `/pos/gst-invoices` | app/pos/gst-invoices/page.tsx | no | 0 | 2 |
| sales-mfe | `/pos/invoice/[id]` | app/pos/invoice/[id]/page.tsx | no | 0 | 1 |
| sales-mfe | `/pos/lab-jobs` | app/pos/lab-jobs/page.tsx | no | 0 | 0 |
| sales-mfe | `/pos/lab-jobs/[id]` | app/pos/lab-jobs/[id]/page.tsx | no | 0 | 3 |
| sales-mfe | `/pos/offline-queue` | app/pos/offline-queue/page.tsx | no | 0 | 0 |
| sales-mfe | `/pos/optical/orders` | app/pos/optical/orders/page.tsx | no | 0 | 0 |
| sales-mfe | `/pos/optical/orders/[id]` | app/pos/optical/orders/[id]/page.tsx | no | 0 | 1 |
| sales-mfe | `/pos/optical/orders/new` | app/pos/optical/orders/new/page.tsx | no | 0 | 1 |
| sales-mfe | `/pos/payment` | app/pos/payment/page.tsx | no | 0 | 3 |
| sales-mfe | `/pos/print-templates` | app/pos/print-templates/page.tsx | no | 0 | 0 |
| sales-mfe | `/pos/products` | app/pos/products/page.tsx | no | 0 | 1 |
| sales-mfe | `/pos/receipt` | app/pos/receipt/page.tsx | no | 0 | 2 |
| sales-mfe | `/pos/register` | app/pos/register/page.tsx | no | 0 | 2 |
| sales-mfe | `/pos/reports` | app/pos/reports/page.tsx | no | 0 | 1 |
| sales-mfe | `/pos/reports/daily` | app/pos/reports/daily/page.tsx | no | 0 | 1 |
| sales-mfe | `/pos/returns` | app/pos/returns/page.tsx | no | 0 | 3 |
| sales-mfe | `/products` | app/products/page.tsx | no | 0 | 2 |
| sales-mfe | `/promotions` | app/promotions/page.tsx | no | 0 | 1 |
| sales-mfe | `/reports` | app/reports/page.tsx | no | 0 | 0 |
| sales-mfe | `/reports/sales` | app/reports/sales/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/analytics` | app/retail/analytics/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/catalog` | app/retail/catalog/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/ecommerce` | app/retail/ecommerce/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/gift-cards` | app/retail/gift-cards/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/inventory` | app/retail/inventory/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/layout` | app/retail/layout/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/loyalty` | app/retail/loyalty/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/multi-channel` | app/retail/multi-channel/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/pos` | app/retail/pos/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/promotions` | app/retail/promotions/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/returns` | app/retail/returns/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/seasonal` | app/retail/seasonal/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/service` | app/retail/service/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/stores` | app/retail/stores/page.tsx | no | 0 | 0 |
| sales-mfe | `/retail/vendors` | app/retail/vendors/page.tsx | no | 0 | 0 |
| sales-mfe | `/returns` | app/returns/page.tsx | no | 0 | 3 |
| sales-mfe | `/sales` | app/sales/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/analytics` | app/sales/analytics/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/approvals` | app/sales/approvals/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/commissions` | app/sales/commissions/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/competitors` | app/sales/competitors/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/contracts` | app/sales/contracts/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/contracts/[id]` | app/sales/contracts/[id]/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/contracts/[id]/edit` | app/sales/contracts/[id]/edit/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/contracts/create` | app/sales/contracts/create/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/customers` | app/sales/customers/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/customers/[id]` | app/sales/customers/[id]/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/customers/new` | app/sales/customers/new/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/dashboard` | app/sales/dashboard/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/discounts` | app/sales/discounts/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/forecasting` | app/sales/forecasting/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/fulfillment` | app/sales/fulfillment/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/invoices` | app/sales/invoices/page.tsx | no | 0 | 3 |
| sales-mfe | `/sales/leads` | app/sales/leads/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/leads/create` | app/sales/leads/create/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/mobile` | app/sales/mobile/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/opportunities` | app/sales/opportunities/page.tsx | no | 0 | 2 |
| sales-mfe | `/sales/orders` | app/sales/orders/page.tsx | no | 1 | 1 |
| sales-mfe | `/sales/orders/[id]` | app/sales/orders/[id]/page.tsx | no | 0 | 2 |
| sales-mfe | `/sales/orders/create` | app/sales/orders/create/page.tsx | no | 0 | 3 |
| sales-mfe | `/sales/payments` | app/sales/payments/page.tsx | no | 0 | 2 |
| sales-mfe | `/sales/products` | app/sales/products/page.tsx | no | 0 | 3 |
| sales-mfe | `/sales/promotions` | app/sales/promotions/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/purchase-orders` | app/sales/purchase-orders/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/quotes` | app/sales/quotes/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/quotes/[id]` | app/sales/quotes/[id]/page.tsx | no | 0 | 3 |
| sales-mfe | `/sales/quotes/[id]/edit` | app/sales/quotes/[id]/edit/page.tsx | no | 0 | 4 |
| sales-mfe | `/sales/quotes/create` | app/sales/quotes/create/page.tsx | no | 0 | 2 |
| sales-mfe | `/sales/reports` | app/sales/reports/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/returns` | app/sales/returns/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/team` | app/sales/team/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/team/[id]` | app/sales/team/[id]/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/team/[id]/edit` | app/sales/team/[id]/edit/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/team/create` | app/sales/team/create/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/territories` | app/sales/territories/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/territories/[id]` | app/sales/territories/[id]/page.tsx | no | 0 | 0 |
| sales-mfe | `/sales/territories/[id]/edit` | app/sales/territories/[id]/edit/page.tsx | no | 0 | 1 |
| sales-mfe | `/sales/territories/create` | app/sales/territories/create/page.tsx | no | 0 | 1 |
| sales-mfe | `/storefront` | app/storefront/page.tsx | no | 0 | 1 |
| shell | `/access-denied` | app/access-denied/page.tsx | no | 0 | 0 |
| shell | `/activity` | app/activity/page.tsx | no | 0 | 1 |
| shell | `/admin` | app/admin/page.tsx | no | 0 | 0 |
| shell | `/admin/activities` | app/admin/activities/page.tsx | no | 0 | 0 |
| shell | `/admin/analytics` | app/admin/analytics/page.tsx | no | 0 | 0 |
| shell | `/admin/audit` | app/admin/audit/page.tsx | no | 0 | 0 |
| shell | `/admin/backup` | app/admin/backup/page.tsx | no | 0 | 0 |
| shell | `/admin/companies` | app/admin/companies/page.tsx | yes | 0 | 1 |
| shell | `/admin/modules` | app/admin/modules/page.tsx | no | 0 | 0 |
| shell | `/admin/permissions` | app/admin/permissions/page.tsx | yes | 0 | 0 |
| shell | `/admin/settings` | app/admin/settings/page.tsx | no | 0 | 0 |
| shell | `/admin/super-admin` | app/admin/super-admin/page.tsx | yes | 0 | 0 |
| shell | `/admin/users` | app/admin/users/page.tsx | no | 0 | 0 |
| shell | `/analytics` | app/analytics/page.tsx | no | 0 | 0 |
| shell | `/api-health` | app/api-health/page.tsx | no | 0 | 0 |
| shell | `/api-tester` | app/api-tester/page.tsx | no | 0 | 0 |
| shell | `/attendance` | app/attendance/page.tsx | no | 0 | 0 |
| shell | `/attendance/[...path]` | app/attendance/[...path]/page.tsx | no | 0 | 1 |
| shell | `/attendance/list` | app/attendance/list/page.tsx | no | 0 | 0 |
| shell | `/attendance/reports` | app/attendance/reports/page.tsx | no | 0 | 0 |
| shell | `/audit` | app/audit/page.tsx | no | 0 | 0 |
| shell | `/audit/[...path]` | app/audit/[...path]/page.tsx | no | 0 | 0 |
| shell | `/auth/2fa` | app/auth/2fa/page.tsx | no | 0 | 1 |
| shell | `/auth/activity` | app/auth/activity/page.tsx | no | 0 | 2 |
| shell | `/auth/analytics` | app/auth/analytics/page.tsx | no | 0 | 1 |
| shell | `/auth/change-password` | app/auth/change-password/page.tsx | yes | 1 | 0 |
| shell | `/auth/forgot-password` | app/auth/forgot-password/page.tsx | no | 0 | 1 |
| shell | `/auth/login` | app/auth/login/page.tsx | no | 0 | 0 |
| shell | `/auth/profile` | app/auth/profile/page.tsx | no | 0 | 2 |
| shell | `/auth/register` | app/auth/register/page.tsx | no | 0 | 2 |
| shell | `/auth/roles` | app/auth/roles/page.tsx | no | 0 | 3 |
| shell | `/auth/security` | app/auth/security/page.tsx | no | 0 | 2 |
| shell | `/auth/users` | app/auth/users/page.tsx | no | 0 | 3 |
| shell | `/benefits` | app/benefits/page.tsx | no | 0 | 0 |
| shell | `/benefits/[...path]` | app/benefits/[...path]/page.tsx | no | 0 | 0 |
| shell | `/benefits/list` | app/benefits/list/page.tsx | no | 0 | 0 |
| shell | `/catalog/products` | app/catalog/products/page.tsx | no | 0 | 1 |
| shell | `/company-overview` | app/company-overview/page.tsx | yes | 0 | 1 |
| shell | `/compliance` | app/compliance/page.tsx | no | 0 | 0 |
| shell | `/compliance/[...path]` | app/compliance/[...path]/page.tsx | no | 0 | 0 |
| shell | `/compliance/policies` | app/compliance/policies/page.tsx | no | 0 | 0 |
| shell | `/compliance/reports` | app/compliance/reports/page.tsx | no | 0 | 0 |
| shell | `/crm` | app/crm/page.tsx | no | 0 | 0 |
| shell | `/crm/[...path]` | app/crm/[...path]/page.tsx | no | 0 | 1 |
| shell | `/crm/appointments/calendar` | app/crm/appointments/calendar/page.tsx | no | 0 | 1 |
| shell | `/customer-dashboard` | app/customer-dashboard/page.tsx | no | 0 | 0 |
| shell | `/customer/orders` | app/customer/orders/page.tsx | no | 0 | 0 |
| shell | `/customer/wallet` | app/customer/wallet/page.tsx | no | 0 | 1 |
| shell | `/dashboard` | app/dashboard/page.tsx | yes | 11 | 3 |
| shell | `/dashboard-overview` | app/dashboard-overview/page.tsx | no | 0 | 0 |
| shell | `/dashboard/admin` | app/dashboard/admin/page.tsx | no | 0 | 0 |
| shell | `/dashboard/employee` | app/dashboard/employee/page.tsx | no | 0 | 0 |
| shell | `/dashboard/finance` | app/dashboard/finance/page.tsx | no | 0 | 0 |
| shell | `/dashboard/finance-head` | app/dashboard/finance-head/page.tsx | no | 0 | 0 |
| shell | `/dashboard/finance-manager` | app/dashboard/finance-manager/page.tsx | no | 0 | 0 |
| shell | `/dashboard/finance-staff` | app/dashboard/finance-staff/page.tsx | no | 0 | 0 |
| shell | `/dashboard/hr` | app/dashboard/hr/page.tsx | no | 0 | 0 |
| shell | `/dashboard/hr-head` | app/dashboard/hr-head/page.tsx | no | 0 | 0 |
| shell | `/dashboard/hr-manager` | app/dashboard/hr-manager/page.tsx | no | 0 | 0 |
| shell | `/dashboard/hr-staff` | app/dashboard/hr-staff/page.tsx | no | 0 | 0 |
| shell | `/dashboard/inventory-head` | app/dashboard/inventory-head/page.tsx | no | 0 | 0 |
| shell | `/dashboard/manager` | app/dashboard/manager/page.tsx | no | 0 | 0 |
| shell | `/dashboard/sales-manager` | app/dashboard/sales-manager/page.tsx | no | 0 | 0 |
| shell | `/dashboard/sales-staff` | app/dashboard/sales-staff/page.tsx | no | 0 | 0 |
| shell | `/dashboard/store-manager` | app/dashboard/store-manager/page.tsx | no | 0 | 0 |
| shell | `/dashboard/store-staff` | app/dashboard/store-staff/page.tsx | no | 0 | 0 |
| shell | `/dashboard/superadmin` | app/dashboard/superadmin/page.tsx | no | 0 | 0 |
| shell | `/documents` | app/documents/page.tsx | yes | 0 | 0 |
| shell | `/employee-dashboard` | app/employee-dashboard/page.tsx | no | 0 | 0 |
| shell | `/employees` | app/employees/page.tsx | no | 0 | 0 |
| shell | `/employees/[...path]` | app/employees/[...path]/page.tsx | no | 0 | 0 |
| shell | `/finance` | app/finance/page.tsx | no | 0 | 0 |
| shell | `/finance/invoices` | app/finance/invoices/page.tsx | no | 0 | 1 |
| shell | `/financial` | app/financial/page.tsx | no | 0 | 0 |
| shell | `/financial/[...path]` | app/financial/[...path]/page.tsx | no | 0 | 1 |
| shell | `/fnf` | app/fnf/page.tsx | no | 0 | 0 |
| shell | `/fnf/[...path]` | app/fnf/[...path]/page.tsx | no | 0 | 0 |
| shell | `/forgot-password` | app/forgot-password/page.tsx | no | 0 | 2 |
| shell | `/grocery/batch-expiry` | app/grocery/batch-expiry/page.tsx | no | 0 | 1 |
| shell | `/grocery/weighted-items` | app/grocery/weighted-items/page.tsx | no | 0 | 1 |
| shell | `/hr` | app/hr/page.tsx | no | 0 | 1 |
| shell | `/hr-test` | app/hr-test/page.tsx | no | 0 | 0 |
| shell | `/hr/[...path]` | app/hr/[...path]/page.tsx | no | 0 | 1 |
| shell | `/hrms/[[...path]]` | app/hrms/[[...path]]/page.tsx | no | 0 | 0 |
| shell | `/incentive` | app/incentive/page.tsx | no | 0 | 0 |
| shell | `/incentive/[...path]` | app/incentive/[...path]/page.tsx | no | 0 | 0 |
| shell | `/inventory` | app/inventory/page.tsx | no | 0 | 0 |
| shell | `/inventory/[...path]` | app/inventory/[...path]/page.tsx | no | 0 | 1 |
| shell | `/leaves` | app/leaves/page.tsx | no | 0 | 0 |
| shell | `/leaves/[...path]` | app/leaves/[...path]/page.tsx | no | 0 | 1 |
| shell | `/leaves/applications` | app/leaves/applications/page.tsx | no | 0 | 0 |
| shell | `/leaves/calendar` | app/leaves/calendar/page.tsx | no | 0 | 0 |
| shell | `/leaves/dashboard` | app/leaves/dashboard/page.tsx | no | 0 | 0 |
| shell | `/letters` | app/letters/page.tsx | no | 0 | 0 |
| shell | `/letters/[...path]` | app/letters/[...path]/page.tsx | no | 0 | 0 |
| shell | `/medical` | app/medical/page.tsx | no | 0 | 0 |
| shell | `/medical/doctors` | app/medical/doctors/page.tsx | no | 0 | 1 |
| shell | `/medical/patients` | app/medical/patients/page.tsx | no | 0 | 1 |
| shell | `/modules` | app/modules/page.tsx | no | 0 | 1 |
| shell | `/monitoring` | app/monitoring/page.tsx | no | 0 | 1 |
| shell | `/monitoring/alerts` | app/monitoring/alerts/page.tsx | no | 0 | 3 |
| shell | `/monitoring/applications` | app/monitoring/applications/page.tsx | no | 0 | 2 |
| shell | `/monitoring/dashboard` | app/monitoring/dashboard/page.tsx | no | 0 | 2 |
| shell | `/monitoring/database` | app/monitoring/database/page.tsx | no | 0 | 2 |
| shell | `/monitoring/infrastructure` | app/monitoring/infrastructure/page.tsx | no | 0 | 2 |
| shell | `/monitoring/logs` | app/monitoring/logs/page.tsx | no | 0 | 3 |
| shell | `/monitoring/metrics` | app/monitoring/metrics/page.tsx | no | 0 | 1 |
| shell | `/monitoring/performance` | app/monitoring/performance/page.tsx | no | 0 | 2 |
| shell | `/monitoring/reports` | app/monitoring/reports/page.tsx | no | 0 | 2 |
| shell | `/monitoring/settings` | app/monitoring/settings/page.tsx | no | 0 | 2 |
| shell | `/my-account` | app/my-account/page.tsx | yes | 0 | 0 |
| shell | `/notifications` | app/notifications/page.tsx | yes | 0 | 1 |
| shell | `/notifications/analytics` | app/notifications/analytics/page.tsx | no | 0 | 1 |
| shell | `/notifications/history` | app/notifications/history/page.tsx | no | 0 | 3 |
| shell | `/notifications/history/[id]` | app/notifications/history/[id]/page.tsx | no | 0 | 2 |
| shell | `/notifications/integration` | app/notifications/integration/page.tsx | no | 0 | 3 |
| shell | `/notifications/reports` | app/notifications/reports/page.tsx | no | 0 | 3 |
| shell | `/notifications/scheduling` | app/notifications/scheduling/page.tsx | no | 0 | 4 |
| shell | `/notifications/send` | app/notifications/send/page.tsx | no | 0 | 3 |
| shell | `/notifications/settings` | app/notifications/settings/page.tsx | no | 0 | 3 |
| shell | `/notifications/templates` | app/notifications/templates/page.tsx | no | 0 | 4 |
| shell | `/optical` | app/optical/page.tsx | no | 0 | 1 |
| shell | `/optical/lens-wizard` | app/optical/lens-wizard/page.tsx | no | 0 | 1 |
| shell | `/optical/lims` | app/optical/lims/page.tsx | no | 0 | 1 |
| shell | `/optical/rx-capture` | app/optical/rx-capture/page.tsx | no | 0 | 0 |
| shell | `/orders` | app/orders/page.tsx | no | 0 | 0 |
| shell | `/orders/[...path]` | app/orders/[...path]/page.tsx | no | 0 | 0 |
| shell | `/payroll` | app/payroll/page.tsx | no | 0 | 0 |
| shell | `/payroll/[...path]` | app/payroll/[...path]/page.tsx | no | 0 | 0 |
| shell | `/payroll/payslips` | app/payroll/payslips/page.tsx | no | 0 | 0 |
| shell | `/payroll/process` | app/payroll/process/page.tsx | no | 0 | 0 |
| shell | `/payroll/reports` | app/payroll/reports/page.tsx | no | 0 | 0 |
| shell | `/payroll/salaries` | app/payroll/salaries/page.tsx | no | 0 | 0 |
| shell | `/performance` | app/performance/page.tsx | no | 0 | 0 |
| shell | `/performance/[...path]` | app/performance/[...path]/page.tsx | no | 0 | 0 |
| shell | `/performance/admin` | app/performance/admin/page.tsx | no | 0 | 0 |
| shell | `/performance/goals` | app/performance/goals/page.tsx | no | 0 | 0 |
| shell | `/performance/hr` | app/performance/hr/page.tsx | no | 0 | 0 |
| shell | `/performance/reviews` | app/performance/reviews/page.tsx | no | 0 | 0 |
| shell | `/pos/[...path]` | app/pos/[...path]/page.tsx | no | 0 | 0 |
| shell | `/prescriptions` | app/prescriptions/page.tsx | no | 0 | 0 |
| shell | `/procurement/purchase-orders` | app/procurement/purchase-orders/page.tsx | no | 0 | 1 |
| shell | `/procurement/purchase-orders/create` | app/procurement/purchase-orders/create/page.tsx | no | 0 | 2 |
| shell | `/profile` | app/profile/page.tsx | no | 0 | 0 |
| shell | `/purchase/[...path]` | app/purchase/[...path]/page.tsx | no | 0 | 1 |
| shell | `/qsr/combos` | app/qsr/combos/page.tsx | no | 0 | 2 |
| shell | `/qsr/kitchen-display` | app/qsr/kitchen-display/page.tsx | no | 0 | 1 |
| shell | `/qsr/table-service` | app/qsr/table-service/page.tsx | no | 0 | 2 |
| shell | `/recruitment` | app/recruitment/page.tsx | no | 0 | 0 |
| shell | `/recruitment/[...path]` | app/recruitment/[...path]/page.tsx | no | 0 | 0 |
| shell | `/recruitment/applications` | app/recruitment/applications/page.tsx | no | 0 | 0 |
| shell | `/recruitment/interviews` | app/recruitment/interviews/page.tsx | no | 0 | 0 |
| shell | `/recruitment/jobs` | app/recruitment/jobs/page.tsx | no | 0 | 0 |
| shell | `/register` | app/register/page.tsx | no | 1 | 0 |
| shell | `/reports` | app/reports/page.tsx | no | 0 | 1 |
| shell | `/reports/hub` | app/reports/hub/page.tsx | no | 0 | 0 |
| shell | `/reset-password` | app/reset-password/page.tsx | no | 0 | 1 |
| shell | `/roster` | app/roster/page.tsx | no | 0 | 0 |
| shell | `/roster/[...path]` | app/roster/[...path]/page.tsx | no | 0 | 0 |
| shell | `/sales` | app/sales/page.tsx | no | 0 | 0 |
| shell | `/sales/[...path]` | app/sales/[...path]/page.tsx | no | 0 | 1 |
| shell | `/sales/prescriptions` | app/sales/prescriptions/page.tsx | no | 0 | 0 |
| shell | `/settings` | app/settings/page.tsx | no | 0 | 0 |
| shell | `/smart-analytics` | app/smart-analytics/page.tsx | no | 0 | 0 |
| shell | `/statutory` | app/statutory/page.tsx | no | 0 | 0 |
| shell | `/statutory/[...path]` | app/statutory/[...path]/page.tsx | no | 0 | 0 |
| shell | `/store-dashboard` | app/store-dashboard/page.tsx | yes | 0 | 0 |
| shell | `/storefront` | app/storefront/page.tsx | no | 0 | 1 |
| shell | `/storefront/cart` | app/storefront/cart/page.tsx | no | 0 | 0 |
| shell | `/storefront/products` | app/storefront/products/page.tsx | no | 0 | 0 |
| shell | `/storefront/products/[id]` | app/storefront/products/[id]/page.tsx | no | 0 | 1 |
| shell | `/stores` | app/stores/page.tsx | no | 0 | 0 |
| shell | `/stores/[...path]` | app/stores/[...path]/page.tsx | no | 0 | 0 |
| shell | `/super-admin` | app/super-admin/page.tsx | yes | 0 | 0 |
| shell | `/tenant-admin` | app/tenant-admin/page.tsx | yes | 0 | 2 |
| shell | `/tenant-admin/settings` | app/tenant-admin/settings/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/analytics` | app/tenant-admin/settings/analytics/page.tsx | no | 0 | 0 |
| shell | `/tenant-admin/settings/backup` | app/tenant-admin/settings/backup/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/billing` | app/tenant-admin/settings/billing/page.tsx | no | 0 | 0 |
| shell | `/tenant-admin/settings/branches` | app/tenant-admin/settings/branches/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/branding` | app/tenant-admin/settings/branding/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/company` | app/tenant-admin/settings/company/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/compliance` | app/tenant-admin/settings/compliance/page.tsx | no | 0 | 0 |
| shell | `/tenant-admin/settings/isolation` | app/tenant-admin/settings/isolation/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/migration` | app/tenant-admin/settings/migration/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/onboarding` | app/tenant-admin/settings/onboarding/page.tsx | no | 0 | 0 |
| shell | `/tenant-admin/settings/organizations` | app/tenant-admin/settings/organizations/page.tsx | no | 0 | 0 |
| shell | `/tenant-admin/settings/restore` | app/tenant-admin/settings/restore/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/roles` | app/tenant-admin/settings/roles/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/scaling` | app/tenant-admin/settings/scaling/page.tsx | no | 0 | 0 |
| shell | `/tenant-admin/settings/security` | app/tenant-admin/settings/security/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/usage` | app/tenant-admin/settings/usage/page.tsx | no | 0 | 0 |
| shell | `/tenant-admin/settings/users` | app/tenant-admin/settings/users/page.tsx | no | 0 | 1 |
| shell | `/tenant-admin/settings/users/new` | app/tenant-admin/settings/users/new/page.tsx | no | 0 | 1 |
| shell | `/training` | app/training/page.tsx | no | 0 | 0 |
| shell | `/training/[...path]` | app/training/[...path]/page.tsx | no | 0 | 0 |
| shell | `/training/programs` | app/training/programs/page.tsx | no | 0 | 0 |
| shell | `/training/progress` | app/training/progress/page.tsx | no | 0 | 0 |
| shell | `/training/reports` | app/training/reports/page.tsx | no | 0 | 0 |
| shell | `/transfers` | app/transfers/page.tsx | no | 0 | 0 |
| shell | `/transfers/[...path]` | app/transfers/[...path]/page.tsx | no | 0 | 0 |

Total pages: **910**

---

## REPORT 3 — Component Inventory

| MFE | Component File | Exports | API Calls | Mock Signals |
|---|---|---|---:|---:|
| admin-mfe | components/GlobalThemeProvider.tsx | GlobalThemeProvider, useGlobalTheme | 0 | 0 |
| admin-mfe | components/GlobalThemeToggle.tsx | GlobalThemeToggle, SimpleGlobalThemeToggle | 0 | 0 |
| admin-mfe | components/layout/AdminLayout.tsx | default:AdminLayout | 0 | 0 |
| admin-mfe | components/layout/Layout.tsx | default:Layout | 0 | 0 |
| admin-mfe | components/layout/TenantDashboardSidebar.tsx | default:TenantDashboardSidebar | 0 | 1 |
| admin-mfe | components/NavigationContextHandler.tsx | NavigationContextHandler | 0 | 1 |
| admin-mfe | components/shared/DataGrid.tsx | default:DataGrid | 0 | 0 |
| admin-mfe | components/ui/badge.tsx | BadgeProps, Badge, badgeVariants | 0 | 0 |
| admin-mfe | components/ui/button.tsx | ButtonProps, Button, buttonVariants | 0 | 0 |
| admin-mfe | components/ui/card.tsx | Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent | 0 | 0 |
| admin-mfe | components/ui/checkbox.tsx | CheckboxProps, Checkbox | 0 | 0 |
| admin-mfe | components/ui/input.tsx | InputProps, Input | 0 | 0 |
| admin-mfe | components/ui/label.tsx | Label | 0 | 0 |
| admin-mfe | components/ui/select.tsx | Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, Sel | 0 | 0 |
| admin-mfe | components/ui/switch.tsx | Switch | 0 | 0 |
| admin-mfe | components/ui/tabs.tsx | Tabs, TabsList, TabsTrigger, TabsContent | 0 | 0 |
| crm-mfe | components/auth/ProtectedComponent.tsx | default:ProtectedComponent, ProtectedComponentProps | 0 | 0 |
| crm-mfe | components/GlobalThemeProvider.tsx | GlobalThemeProvider, useGlobalTheme | 0 | 0 |
| crm-mfe | components/GlobalThemeToggle.tsx | GlobalThemeToggle, SimpleGlobalThemeToggle | 0 | 0 |
| crm-mfe | components/layout/AdminLayout.tsx | default:AdminLayout | 0 | 0 |
| crm-mfe | components/layout/Layout.tsx | default:Layout | 0 | 0 |
| crm-mfe | components/NavigationContextHandler.tsx | NavigationContextHandler | 0 | 1 |
| crm-mfe | components/SimpleLayout.tsx | default:SimpleLayout | 0 | 0 |
| crm-mfe | components/ui/badge.tsx | BadgeProps, Badge, badgeVariants | 0 | 0 |
| crm-mfe | components/ui/button.tsx | ButtonProps, Button, buttonVariants | 0 | 0 |
| crm-mfe | components/ui/card.tsx | Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent | 0 | 0 |
| crm-mfe | components/ui/checkbox.tsx | Checkbox | 0 | 0 |
| crm-mfe | components/ui/dialog.tsx | Dialog, DialogPortal, DialogOverlay, DialogClose, DialogTrigger, DialogContent,  | 0 | 0 |
| crm-mfe | components/ui/input.tsx | InputProps, Input | 0 | 0 |
| crm-mfe | components/ui/label.tsx | Label | 0 | 0 |
| crm-mfe | components/ui/select.tsx | Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, Sel | 0 | 0 |
| crm-mfe | components/ui/table.tsx | Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, Tabl | 0 | 0 |
| crm-mfe | components/ui/tabs.tsx | Tabs, TabsList, TabsTrigger, TabsContent | 0 | 0 |
| crm-mfe | components/ui/textarea.tsx | Textarea | 0 | 0 |
| financial-mfe | components/auth/ProtectedComponent.tsx | default:ProtectedComponent, ProtectedComponentProps | 0 | 0 |
| financial-mfe | components/GlobalThemeProvider.tsx | GlobalThemeProvider, useGlobalTheme | 0 | 0 |
| financial-mfe | components/GlobalThemeToggle.tsx | GlobalThemeToggle, SimpleGlobalThemeToggle | 0 | 0 |
| financial-mfe | components/layout/AdminLayout.tsx | default:AdminLayout | 0 | 0 |
| financial-mfe | components/layout/FinancialSidebar.tsx | default:FinancialSidebar | 0 | 1 |
| financial-mfe | components/layout/Layout.tsx | default:Layout | 0 | 1 |
| financial-mfe | components/NavigationContextHandler.tsx | NavigationContextHandler | 0 | 1 |
| financial-mfe | components/SimpleLayout.tsx | default:SimpleLayout | 0 | 0 |
| financial-mfe | components/ui/back-button.tsx | default:BackButton | 0 | 0 |
| financial-mfe | components/ui/badge.tsx | BadgeProps, Badge, badgeVariants | 0 | 0 |
| financial-mfe | components/ui/button.tsx | ButtonProps, Button, buttonVariants | 0 | 0 |
| financial-mfe | components/ui/card.tsx | Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent | 0 | 0 |
| financial-mfe | components/ui/checkbox.tsx | Checkbox | 0 | 0 |
| financial-mfe | components/ui/dialog.tsx | Dialog, DialogPortal, DialogOverlay, DialogClose, DialogTrigger, DialogContent,  | 0 | 0 |
| financial-mfe | components/ui/dropdown-menu.tsx | DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, Dropdo | 0 | 0 |
| financial-mfe | components/ui/input.tsx | InputProps, Input | 0 | 0 |
| financial-mfe | components/ui/label.tsx | Label | 0 | 0 |
| financial-mfe | components/ui/select.tsx | Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, Sel | 0 | 0 |
| financial-mfe | components/ui/switch.tsx | Switch | 0 | 0 |
| financial-mfe | components/ui/tabs.tsx | Tabs, TabsList, TabsTrigger, TabsContent | 0 | 0 |
| financial-mfe | components/ui/textarea.tsx | TextareaProps, Textarea | 0 | 0 |
| financial-mfe | features/vendor/components/Stepper.tsx | default:Stepper | 0 | 0 |
| financial-mfe | features/vendor/components/steps/BasicDetails.tsx | default:BasicDetails | 0 | 0 |
| financial-mfe | features/vendor/components/steps/BusinessTerms.tsx | default:BusinessTerms | 0 | 0 |
| financial-mfe | features/vendor/components/steps/ContactDetails.tsx | default:ContactDetails | 0 | 0 |
| financial-mfe | features/vendor/components/steps/ReviewSubmit.tsx | default:ReviewSubmit | 0 | 0 |
| financial-mfe | features/vendor/components/steps/SupplyDetails.tsx | default:SupplyDetails | 0 | 0 |
| financial-mfe | features/vendor/components/steps/SystemConfig.tsx | default:SystemConfig | 0 | 0 |
| financial-mfe | features/vendor/components/VendorForm.tsx | default:VendorForm | 0 | 0 |
| hrms-mfe | src/app/employees/components/EmployeesTable.tsx | EmployeeRow, EmployeesTable | 0 | 0 |
| hrms-mfe | src/app/roster/workforce/components/EnvironmentSwitcher.tsx | EnvironmentSwitcher | 0 | 0 |
| hrms-mfe | src/app/roster/workforce/components/JobsTab.tsx | JobsTab | 0 | 1 |
| hrms-mfe | src/app/roster/workforce/components/LeaveTab.tsx | LeaveTab | 0 | 0 |
| hrms-mfe | src/app/roster/workforce/components/PerformanceTab.tsx | PerformanceTab | 0 | 2 |
| hrms-mfe | src/app/roster/workforce/components/RosterTab.tsx | RosterTab | 0 | 0 |
| hrms-mfe | src/components/app-providers/HrmsAppProviders.tsx | HrmsAppProviders | 0 | 0 |
| hrms-mfe | src/components/AppLayout.tsx | default:AppLayout | 0 | 0 |
| hrms-mfe | src/components/attendance/PunchInSelfieThumb.tsx | PunchInSelfieThumb | 1 | 0 |
| hrms-mfe | src/components/attendance/ReverseGeocodeCell.tsx | ReverseGeocodeCell | 0 | 0 |
| hrms-mfe | src/components/auth/ProtectedComponent.tsx | default:ProtectedComponent, ProtectedComponentProps | 0 | 0 |
| hrms-mfe | src/components/BackButton.tsx | default:BackButton | 0 | 0 |
| hrms-mfe | src/components/EmployeeLayout.tsx | default:EmployeeLayout | 0 | 0 |
| hrms-mfe | src/components/GlobalThemeProvider.tsx | GlobalThemeProvider, useGlobalTheme | 0 | 0 |
| hrms-mfe | src/components/GlobalThemeToggle.tsx | GlobalThemeToggle, SimpleGlobalThemeToggle | 0 | 0 |
| hrms-mfe | src/components/HRMSLayout.tsx | default:HRMSLayout | 0 | 0 |
| hrms-mfe | src/components/jts/ConfirmActionModal.tsx | ConfirmActionModal | 0 | 0 |
| hrms-mfe | src/components/jts/jts-states.tsx | JtsEmptyState, JtsErrorState | 0 | 0 |
| hrms-mfe | src/components/jts/JtsHubNav.tsx | JtsHubNav | 0 | 1 |
| hrms-mfe | src/components/jts/JtsToaster.tsx | JtsToaster | 0 | 0 |
| hrms-mfe | src/components/jts/PromptActionModal.tsx | PromptActionModal | 0 | 0 |
| hrms-mfe | src/components/jts/TaskDetailTabs.tsx | TaskDetailTabsProps, TaskDetailTabs | 0 | 0 |
| hrms-mfe | src/components/jts/TaskLifecycleActions.tsx | TaskLifecycleActionsProps, TaskLifecycleActions | 0 | 0 |
| hrms-mfe | src/components/jts/TaskManagerExtrasCard.tsx | TaskManagerExtrasCardProps, TaskManagerExtrasCard | 0 | 0 |
| hrms-mfe | src/components/jts/WorkflowHintsCard.tsx | WorkflowHintsCard | 0 | 0 |
| hrms-mfe | src/components/layout/AdminLayout.tsx | default:AdminLayout | 0 | 0 |
| hrms-mfe | src/components/layout/Layout.tsx | default:Layout | 0 | 0 |
| hrms-mfe | src/components/Navbar.tsx | default:Navbar | 0 | 2 |
| hrms-mfe | src/components/Navigation.tsx | default:Navigation, Navigation | 0 | 0 |
| hrms-mfe | src/components/NavigationContextHandler.tsx | NavigationContextHandler | 1 | 1 |
| hrms-mfe | src/components/RealTimeDeductions.tsx | default:RealTimeDeductions | 1 | 0 |
| hrms-mfe | src/components/Sidebar.tsx | default:Sidebar | 0 | 1 |
| hrms-mfe | src/components/ThemeProvider.tsx | ThemeProvider, useTheme | 0 | 0 |
| hrms-mfe | src/components/TokenHandler.tsx | TokenHandler | 0 | 1 |
| hrms-mfe | src/components/ui/badge.tsx | BadgeProps, Badge, badgeVariants | 0 | 0 |
| hrms-mfe | src/components/ui/button.tsx | ButtonProps, Button, buttonVariants | 0 | 0 |
| hrms-mfe | src/components/ui/card.tsx | Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent | 0 | 0 |
| hrms-mfe | src/components/ui/checkbox.tsx | Checkbox | 0 | 0 |
| hrms-mfe | src/components/ui/dialog.tsx | Dialog, DialogPortal, DialogOverlay, DialogClose, DialogTrigger, DialogContent,  | 0 | 0 |
| hrms-mfe | src/components/ui/input.tsx | InputProps, Input | 0 | 0 |
| hrms-mfe | src/components/ui/label.tsx | Label | 0 | 0 |
| hrms-mfe | src/components/ui/Modal.tsx | Modal | 0 | 0 |
| hrms-mfe | src/components/ui/progress.tsx | Progress | 0 | 0 |
| hrms-mfe | src/components/ui/radio-group.tsx | RadioGroup, RadioGroupItem | 0 | 0 |
| hrms-mfe | src/components/ui/select.tsx | Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, Sel | 0 | 0 |
| hrms-mfe | src/components/ui/switch.tsx | Switch | 0 | 0 |
| hrms-mfe | src/components/ui/tabs.tsx | Tabs, TabsList, TabsTrigger, TabsContent | 0 | 0 |
| hrms-mfe | src/components/ui/textarea.tsx | TextareaProps, Textarea | 0 | 0 |
| hrms-mfe | src/features/dashboard/components/HrManagementModulesGrid.tsx | HrDashboardModuleTile, HrManagementModulesGrid | 0 | 0 |
| hrms-mfe | src/features/tasks/components/TaskSummaryCards.tsx | TaskSummaryCards | 0 | 1 |
| inventory-mfe | components/auth/ProtectedComponent.tsx | default:ProtectedComponent, ProtectedComponentProps | 0 | 0 |
| inventory-mfe | components/GlobalThemeProvider.tsx | GlobalThemeProvider, useGlobalTheme | 0 | 0 |
| inventory-mfe | components/GlobalThemeToggle.tsx | GlobalThemeToggle, SimpleGlobalThemeToggle | 0 | 0 |
| inventory-mfe | components/InventoryClientLayout.tsx | default:InventoryClientLayout | 0 | 1 |
| inventory-mfe | components/layout/AdminLayout.tsx | default:AdminLayout | 0 | 0 |
| inventory-mfe | components/layout/Layout.tsx | default:Layout | 0 | 0 |
| inventory-mfe | components/NavigationContextHandler.tsx | NavigationContextHandler | 0 | 1 |
| inventory-mfe | components/shared/DataGrid.tsx | default:DataGrid | 0 | 0 |
| inventory-mfe | components/ThemeProvider.tsx | ThemeProvider, useTheme | 0 | 0 |
| inventory-mfe | components/ui/badge.tsx | BadgeProps, Badge, badgeVariants | 0 | 0 |
| inventory-mfe | components/ui/button.tsx | ButtonProps, Button, buttonVariants | 0 | 0 |
| inventory-mfe | components/ui/card.tsx | Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent | 0 | 0 |
| inventory-mfe | components/ui/checkbox.tsx | Checkbox | 0 | 0 |
| inventory-mfe | components/ui/dialog.tsx | Dialog, DialogPortal, DialogOverlay, DialogClose, DialogTrigger, DialogContent,  | 0 | 0 |
| inventory-mfe | components/ui/input.tsx | InputProps, Input | 0 | 0 |
| inventory-mfe | components/ui/label.tsx | Label | 0 | 0 |
| inventory-mfe | components/ui/select.tsx | Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, Sel | 0 | 0 |
| inventory-mfe | components/ui/table.tsx | Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, Tabl | 0 | 0 |
| inventory-mfe | components/ui/tabs.tsx | Tabs, TabsList, TabsTrigger, TabsContent | 0 | 0 |
| inventory-mfe | components/ui/textarea.tsx | TextareaProps, Textarea | 0 | 0 |
| sales-mfe | components/GlobalThemeProvider.tsx | GlobalThemeProvider, useGlobalTheme | 0 | 0 |
| sales-mfe | components/GlobalThemeToggle.tsx | GlobalThemeToggle, SimpleGlobalThemeToggle | 0 | 0 |
| sales-mfe | components/layout/AdminLayout.tsx | default:AdminLayout | 0 | 0 |
| sales-mfe | components/layout/Layout.tsx | default:Layout | 0 | 0 |
| sales-mfe | components/layout/SalesSidebar.tsx | default:SalesSidebar | 0 | 1 |
| sales-mfe | components/layout/TopNavbar.tsx | default:TopNavbar | 0 | 0 |
| sales-mfe | components/NavigationContextHandler.tsx | NavigationContextHandler | 0 | 1 |
| sales-mfe | components/optical/OrderStatusBadge.tsx | OrderStatusBadge | 0 | 0 |
| sales-mfe | components/optical/OrderStatusTimeline.tsx | OrderStatusTimeline | 0 | 0 |
| sales-mfe | components/optical/PaymentSplitInput.tsx | PaymentSplitInput | 0 | 0 |
| sales-mfe | components/optical/PaymentStatusBadge.tsx | PaymentStatusBadge | 0 | 0 |
| sales-mfe | components/optical/PrescriptionInput.tsx | PrescriptionInput | 0 | 1 |
| sales-mfe | components/optical/StockStatusBadge.tsx | StockStatusBadge | 0 | 0 |
| sales-mfe | components/pos/AddCustomerForm.tsx | AddCustomerForm | 0 | 0 |
| sales-mfe | components/pos/CustomerSearchModal.tsx | CustomerSearchModal | 0 | 1 |
| sales-mfe | components/pos/PrescriptionForm.tsx | PrescriptionForm | 0 | 0 |
| sales-mfe | components/SimpleLayout.tsx | default:SimpleLayout | 0 | 0 |
| sales-mfe | components/ui/badge.tsx | BadgeProps, Badge, badgeVariants | 0 | 0 |
| sales-mfe | components/ui/button.tsx | ButtonProps, Button, buttonVariants | 0 | 0 |
| sales-mfe | components/ui/card.tsx | Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent | 0 | 0 |
| sales-mfe | components/ui/input.tsx | InputProps, Input | 0 | 0 |
| sales-mfe | components/ui/label.tsx | Label | 0 | 0 |
| sales-mfe | components/ui/modal.tsx | Modal | 0 | 0 |
| sales-mfe | components/ui/textarea.tsx | TextareaProps, Textarea | 0 | 0 |
| shared | src/components/AIChatbot.tsx | default:AIChatbot, Message | 1 | 2 |
| shared | src/components/auth/PermissionWrapper.tsx | PermissionWrapper, PermissionWrapperProps | 0 | 0 |
| shared | src/components/auth/ProtectedByPermissions.tsx | ProtectedByPermissionsProps, ProtectedByPermissions | 0 | 0 |
| shared | src/components/ErrorBoundary.tsx | ErrorBoundary | 0 | 0 |
| shared | src/components/forms/form-field.tsx | TextFieldProps, TextareaFieldProps, TextField, TextareaField | 0 | 0 |
| shared | src/components/GlobalThemeToggle.tsx | GlobalThemeToggle, SimpleGlobalThemeToggle | 0 | 0 |
| shared | src/components/HiddenAdminAccess.tsx | HiddenAdminAccess | 0 | 0 |
| shared | src/components/jts/escalation-badge.tsx | EscalationLevel, EscalationBadgeProps, EscalationBadge | 0 | 0 |
| shared | src/components/jts/sla-indicator.tsx | SLAStatus, SLAIndicatorProps, SLAChipProps, SLAIndicator, SLAChip | 0 | 0 |
| shared | src/components/jts/status-badge.tsx | TaskStatus, StatusBadgeProps, StatusBadge | 0 | 0 |
| shared | src/components/jts/task-table.tsx | TaskRow, TaskTableProps, TaskTable | 0 | 0 |
| shared | src/components/layout/UnifiedLayout.tsx | UnifiedLayout | 0 | 0 |
| shared | src/components/navigation/CrossModuleLink.tsx | CrossModuleLink | 0 | 0 |
| shared | src/components/navigation/UnifiedSidebar.tsx | UnifiedSidebar | 0 | 0 |
| shared | src/components/OptimizedImage.tsx | OptimizedImage, AvatarImage, HeroImage | 0 | 0 |
| shared | src/components/ui/badge.tsx | BadgeProps, Badge | 0 | 0 |
| shared | src/components/ui/Button.tsx | ButtonProps, Button | 0 | 0 |
| shared | src/components/ui/card.tsx | CardProps, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter | 0 | 0 |
| shared | src/components/ui/checkbox.tsx | Checkbox | 0 | 0 |
| shared | src/components/ui/DatePicker.tsx | DatePickerProps, DatePicker | 0 | 0 |
| shared | src/components/ui/DateTimePicker.tsx | DateTimePickerProps, DateTimePicker | 0 | 0 |
| shared | src/components/ui/input.tsx | InputProps, Input | 0 | 0 |
| shared | src/components/ui/label.tsx | Label | 0 | 0 |
| shared | src/components/ui/Modal.tsx | ModalProps, Modal | 0 | 0 |
| shared | src/components/ui/page-transition.tsx | PageTransitionProps, PageTransition | 0 | 0 |
| shared | src/components/ui/select.tsx | Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, Sel | 0 | 0 |
| shared | src/components/ui/Table.tsx | Column, TableProps, Table | 0 | 0 |
| shared | src/components/ui/tabs.tsx | Tabs, TabsList, TabsTrigger, TabsContent | 0 | 0 |
| shared | src/components/ui/TimePicker.tsx | TimePickerProps, TimePicker | 0 | 0 |
| shell | __tests__/components/DataGrid.test.tsx |  | 0 | 2 |
| shell | app/components/ServiceWorkerRegistration.tsx | ServiceWorkerRegistration | 0 | 0 |
| shell | components/admin/ModuleManagement.tsx | default:ModuleManagement | 2 | 2 |
| shell | components/admin/UserManagement.tsx | default:UserManagement | 0 | 2 |
| shell | components/ai/BusinessBrain.tsx | default:BusinessBrain | 0 | 3 |
| shell | components/ai/SmartAnalytics.tsx | default:SmartAnalytics | 0 | 3 |
| shell | components/ai/SmartNotifications.tsx | default:SmartNotifications | 0 | 0 |
| shell | components/analytics/CompleteAnalytics.tsx | default:CompleteAnalytics | 0 | 1 |
| shell | components/analytics/ModuleAnalytics.tsx | default:ModuleAnalytics | 0 | 1 |
| shell | components/auth/ProtectedComponent.tsx | default:ProtectedComponent, useProtectedComponentGate | 0 | 0 |
| shell | components/auth/RoleBasedLogin.tsx | default:RoleBasedLogin | 0 | 1 |
| shell | components/dashboard/DynamicDashboard.tsx | default:DynamicDashboard | 0 | 1 |
| shell | components/dashboard/ExecutiveDashboard.tsx | default:ExecutiveDashboard | 0 | 1 |
| shell | components/dashboard/SalesEntryForm.tsx | SalesEntryFormProps, SalesEntryForm | 0 | 1 |
| shell | components/dashboard/WidgetRenderer.tsx | default:WidgetRenderer | 0 | 1 |
| shell | components/GeofenceWarning.tsx | GeofenceWarning, GeofenceStatusBadge | 0 | 0 |
| shell | components/layout/AdminLayout.tsx | default:AdminLayout | 0 | 0 |
| shell | components/layout/AdminNavbar.tsx | default:AdminNavbar | 0 | 1 |
| shell | components/layout/AdminSidebar.tsx | default:AdminSidebar | 0 | 2 |
| shell | components/layout/DesktopLayout.tsx | default:DesktopLayout | 0 | 0 |
| shell | components/layout/EnhancedLayout.tsx | default:EnhancedLayout | 0 | 1 |
| shell | components/layout/Layout.tsx | default:Layout | 0 | 0 |
| shell | components/layout/Navbar.tsx | default:Navbar | 0 | 1 |
| shell | components/layout/ResponsiveLayout.tsx | default:ResponsiveLayout, MobilePageLayout, ResponsiveSection, ResponsiveGridLay | 0 | 0 |
| shell | components/layout/Sidebar.tsx | default:Sidebar | 0 | 2 |
| shell | components/layout/SimpleSidebar.tsx | default:SimpleSidebar | 0 | 2 |
| shell | components/mfe-redirects/HrmsSegmentCatchAll.tsx | HrmsSegmentCatchAll | 0 | 0 |
| shell | components/mfe-redirects/SalesSubpathCatchAll.tsx | SalesSubpathCatchAll | 0 | 0 |
| shell | components/Navigation.tsx | default:Navigation | 0 | 0 |
| shell | components/navigation/CommandPalette.tsx | default:CommandPalette | 0 | 0 |
| shell | components/navigation/CompleteModuleNavigation.tsx | default:CompleteModuleNavigation | 0 | 1 |
| shell | components/navigation/GlobalSearch.tsx | default:GlobalSearch | 0 | 0 |
| shell | components/navigation/QuickActionsBar.tsx | default:QuickActionsBar | 0 | 1 |
| shell | components/navigation/SmartBreadcrumbs.tsx | default:SmartBreadcrumbs | 0 | 0 |
| shell | components/NoSSR.tsx | default:NoSSR | 0 | 0 |
| shell | components/RealTimeDeductions.tsx | default:RealTimeDeductions | 0 | 0 |
| shell | components/reports/FinancialReportsIframe.tsx | FinancialReportsIframe | 0 | 0 |
| shell | components/SessionsTimeline.tsx | SessionsTimeline, SessionsSummary | 0 | 0 |
| shell | components/shared/DataGrid.tsx | default:DataGrid | 0 | 0 |
| shell | components/shared/EntityDrawer.tsx | default:EntityDrawer, ProductDrawer, OrderDrawer, CustomerDrawer | 0 | 0 |
| shell | components/shared/NotificationCenter.tsx | default:NotificationCenter, useNotifications | 0 | 1 |
| shell | components/shared/SmartSearch.tsx | default:SmartSearch | 0 | 0 |
| shell | components/shared/Timeline.tsx | default:Timeline | 0 | 0 |
| shell | components/ShellProviders.tsx | ShellProviders | 0 | 0 |
| shell | components/ShellRouteLoading.tsx | ShellRouteLoading | 0 | 0 |
| shell | components/ui/badge.tsx | BadgeProps, Badge, badgeVariants | 0 | 0 |
| shell | components/ui/button.stories.tsx | default:meta, Default, Outline, Ghost, WithIcon, Gradient, IconOnly, Large, Disa | 0 | 0 |
| shell | components/ui/button.tsx | ButtonProps, Button, buttonVariants | 0 | 0 |
| shell | components/ui/card.tsx | Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent | 0 | 0 |
| shell | components/ui/checkbox.tsx | CheckboxProps, Checkbox | 0 | 0 |
| shell | components/ui/dialog.tsx | Dialog, DialogPortal, DialogOverlay, DialogClose, DialogTrigger, DialogContent,  | 0 | 0 |
| shell | components/ui/input.tsx | InputProps, Input | 0 | 0 |
| shell | components/ui/label.tsx | Label | 0 | 0 |
| shell | components/ui/modal.tsx | Modal | 0 | 0 |
| shell | components/ui/ResponsiveCard.tsx | ResponsiveCard, ResponsiveCardHeader, ResponsiveCardContent, ResponsiveCardFoote | 0 | 0 |
| shell | components/ui/ResponsiveContainer.tsx | default:ResponsiveContainer, ResponsiveGrid, ResponsiveFlex, ResponsiveText, Res | 0 | 0 |
| shell | components/ui/ResponsiveDataDisplay.tsx | ResponsiveDataList, ResponsiveStatsGrid, ResponsiveTimeline, ResponsiveProgressB | 0 | 0 |
| shell | components/ui/ResponsiveForm.tsx | ResponsiveForm, ResponsiveFormGroup, ResponsiveInput, ResponsiveTextarea, Respon | 0 | 0 |
| shell | components/ui/ResponsiveModal.tsx | ResponsiveModal, ResponsiveModalHeader, ResponsiveModalContent, ResponsiveModalF | 0 | 0 |
| shell | components/ui/ResponsiveNavigation.tsx | ResponsiveNavigation, ResponsiveNavigationItem, ResponsiveDropdownMenu, Responsi | 0 | 0 |
| shell | components/ui/ResponsiveTable.tsx | ResponsiveTable, ResponsiveTableHeader, ResponsiveTableBody, ResponsiveTableRow, | 0 | 0 |
| shell | components/ui/select.tsx | Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, Sel | 0 | 0 |
| shell | components/ui/simple-select.tsx | default:SimpleSelect | 0 | 0 |
| shell | components/ui/switch.tsx | Switch | 0 | 0 |
| shell | components/ui/table.tsx | Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, Tabl | 0 | 0 |
| shell | components/ui/tabs.tsx | Tabs, TabsList, TabsTrigger, TabsContent | 0 | 0 |
| shell | components/ui/textarea.tsx | TextareaProps, Textarea | 0 | 0 |
| shell | components/ui/theme-aware-select.tsx | Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, Sel | 0 | 0 |
| shell | components/ui/theme-aware-table.tsx | Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, Tabl | 0 | 0 |
| shell | components/ui/ThemeToggle.tsx | default:ThemeToggle, SimpleThemeToggle | 0 | 1 |
| shell | components/ui/TimeIndicator.tsx | default:TimeIndicator | 0 | 0 |

Total components: **257**

---

## REPORT 4 — API Endpoint Catalog

| # | MFE | Endpoint | File | Mock Signals |
|--:|---|---|---|---:|
| 1 | shared | `/api/crm` | src/api/customers.ts | 0 |
| 2 | shared | `/api/journal-entries` | src/api/journalEntry.ts | 0 |
| 3 | shared | `/api/journal-entries/${encodeURIComponent(id)}` | src/api/journalEntry.ts | 0 |
| 4 | shared | `/api/products` | src/api/products.ts | 0 |
| 5 | shared | `/api/products/${encodeURIComponent(id)}` | src/api/products.ts | 0 |
| 6 | shared | `/api/chat` | src/components/AIChatbot.tsx | 2 |
| 7 | shared | `/api/health` | src/lib/api-client.ts | 1 |
| 8 | shared | `/api/*` | src/lib/auth/hrmsAppBasePath.ts | 0 |
| 9 | shared | `/api/auth/refresh` | src/lib/auth/hrmsAppBasePath.ts | 0 |
| 10 | shared | `/api/permission/user/${id}` | src/lib/permission-sync.ts | 0 |
| 11 | shared | `/api/auth/login` | src/lib/permissions.ts | 0 |
| 12 | shared | `/api/` | src/lib/service-worker.ts | 1 |
| 13 | shell | `/api/permission/user/${encodeURIComponent(selectedUserId)}/overrides` | app/admin/permissions/page.tsx | 0 |
| 14 | shell | `/api/` | app/api/auth/refresh/route.ts | 1 |
| 15 | shell | `/api/permission/...` | app/api/permission/[[...path]]/route.ts | 0 |
| 16 | shell | `/api/api/...` | app/api/permission/[[...path]]/route.ts | 0 |
| 17 | shell | `/api/` | app/api/permission/[[...path]]/route.ts | 0 |
| 18 | shell | `/api/attendance/today?employeeId=${employeeId}&date=${date}` | app/api-tester/page.tsx | 0 |
| 19 | shell | `/api/attendance/stats?employeeId=${employeeId}` | app/api-tester/page.tsx | 0 |
| 20 | shell | `/api/attendance?employeeId=${employeeId}&date=${date}` | app/api-tester/page.tsx | 0 |
| 21 | shell | `/api/hr/time-tracking?employeeId=${employeeId}&date=${date}` | app/api-tester/page.tsx | 0 |
| 22 | shell | `/api/roster?employeeId=${employeeId}&date=${date}` | app/api-tester/page.tsx | 0 |
| 23 | shell | `/api/hr/performance/me` | app/api-tester/page.tsx | 0 |
| 24 | shell | `/api/attendance/leave/balances` | app/api-tester/page.tsx | 0 |
| 25 | shell | `/api/payroll/preview?employeeId=${employeeId}` | app/api-tester/page.tsx | 0 |
| 26 | shell | `/api/auth/profile` | app/api-tester/page.tsx | 0 |
| 27 | shell | `/api/chat` | app/dashboard/AIChatbotExample.tsx | 0 |
| 28 | shell | `/api/custom-chat` | app/dashboard/AIChatbotExample.tsx | 0 |
| 29 | shell | `/api/users` | app/monitoring/performance/page.tsx | 2 |
| 30 | shell | `/api/orders` | app/monitoring/performance/page.tsx | 2 |
| 31 | shell | `/api/products` | app/monitoring/performance/page.tsx | 2 |
| 32 | shell | `/api/reports` | app/monitoring/performance/page.tsx | 2 |
| 33 | shell | `/api/search` | app/monitoring/performance/page.tsx | 2 |
| 34 | shell | `/api/tenant/analytics` | app/tenant-admin/settings/analytics/page.tsx | 0 |
| 35 | shell | `/api/tenant/backup` | app/tenant-admin/settings/backup/page.tsx | 1 |
| 36 | shell | `/api/tenant/backup/${backup.id}/download` | app/tenant-admin/settings/backup/page.tsx | 1 |
| 37 | shell | `/api/tenant/billing` | app/tenant-admin/settings/billing/page.tsx | 0 |
| 38 | shell | `/api/tenant/branches` | app/tenant-admin/settings/branches/page.tsx | 1 |
| 39 | shell | `/api/tenant/branches/${branchId}` | app/tenant-admin/settings/branches/page.tsx | 1 |
| 40 | shell | `/api/tenant/branding` | app/tenant-admin/settings/branding/page.tsx | 1 |
| 41 | shell | `/api/tenants/company` | app/tenant-admin/settings/company/page.tsx | 1 |
| 42 | shell | `/api/tenant/compliance` | app/tenant-admin/settings/compliance/page.tsx | 0 |
| 43 | shell | `/api/tenant/isolation` | app/tenant-admin/settings/isolation/page.tsx | 1 |
| 44 | shell | `/api/tenant/migration` | app/tenant-admin/settings/migration/page.tsx | 1 |
| 45 | shell | `/api/tenant/onboarding` | app/tenant-admin/settings/onboarding/page.tsx | 0 |
| 46 | shell | `/api/tenant/organizations` | app/tenant-admin/settings/organizations/page.tsx | 0 |
| 47 | shell | `/api/tenant/backup` | app/tenant-admin/settings/restore/page.tsx | 1 |
| 48 | shell | `/api/tenant/restore` | app/tenant-admin/settings/restore/page.tsx | 1 |
| 49 | shell | `/api/tenant/roles` | app/tenant-admin/settings/roles/page.tsx | 1 |
| 50 | shell | `/api/tenant/roles/${roleId}` | app/tenant-admin/settings/roles/page.tsx | 1 |
| 51 | shell | `/api/tenant/scaling` | app/tenant-admin/settings/scaling/page.tsx | 0 |
| 52 | shell | `/api/tenant/security` | app/tenant-admin/settings/security/page.tsx | 1 |
| 53 | shell | `/api/tenant/usage` | app/tenant-admin/settings/usage/page.tsx | 0 |
| 54 | shell | `/api/tenant/users` | app/tenant-admin/settings/users/new/page.tsx | 1 |
| 55 | shell | `/api/tenant/users` | app/tenant-admin/settings/users/page.tsx | 1 |
| 56 | shell | `/api/tenant/users/${userId}` | app/tenant-admin/settings/users/page.tsx | 1 |
| 57 | shell | `/api/tenant/users/${userId}/suspend` | app/tenant-admin/settings/users/page.tsx | 1 |
| 58 | shell | `/api/chat` | components/layout/AdminLayout.tsx | 0 |
| 59 | shell | `/api/admin/tenants` | core/api/shellAdminCompaniesModel.ts | 0 |
| 60 | shell | `/api/admin/tenants` | core/api/shellAdminCompaniesMutationsApi.ts | 0 |
| 61 | shell | `/api/admin/tenants` | core/api/shellAdminCompaniesReadsApi.ts | 0 |
| 62 | shell | `/api/admin/modules/assign` | core/api/shellAdminModulesAssignMutationsApi.ts | 0 |
| 63 | shell | `/api/admin/modules/assign?${qs}` | core/api/shellAdminModulesAssignMutationsApi.ts | 0 |
| 64 | shell | `/api/admin/tenants` | core/api/shellAdminTenantsMutationsApi.ts | 0 |
| 65 | shell | `/api/admin/tenants/${encodeURIComponent(tenantId)}` | core/api/shellAdminTenantsMutationsApi.ts | 0 |
| 66 | shell | `/api/admin/tenants` | core/api/shellAdminTenantsReadsApi.ts | 0 |
| 67 | shell | `/api/auth/login` | core/api/shellAuthFormsApi.ts | 0 |
| 68 | shell | `/api/auth/register` | core/api/shellAuthFormsApi.ts | 0 |
| 69 | shell | `/api/auth/change-password` | core/api/shellAuthFormsApi.ts | 0 |
| 70 | shell | `/api/documents` | core/api/shellDocumentsModel.ts | 0 |
| 71 | shell | `/api/documents` | core/api/shellDocumentsReadsApi.ts | 0 |
| 72 | shell | `/api/v1/notifications/me?limit=50` | core/api/shellNotificationInboxReadsApi.ts | 0 |
| 73 | shell | `/api/v1/notifications?limit=50` | core/api/shellNotificationInboxReadsApi.ts | 0 |
| 74 | shell | `/api/admin/notifications?limit=30` | core/api/shellNotificationInboxReadsApi.ts | 0 |
| 75 | shell | `/api/v1/notifications/${encodeURIComponent(notificationId)}/read` | core/api/shellNotificationInboxWritesApi.ts | 0 |
| 76 | shell | `/api/v1/notifications/me/read-all` | core/api/shellNotificationInboxWritesApi.ts | 0 |
| 77 | shell | `/api/payroll/salary/deductions?${search}` | core/api/shellPayrollDeductionsReadsApi.ts | 0 |
| 78 | shell | `/api/permission/users?page=${page}&limit=${pageSize}` | core/api/shellPermissionsReadsApi.ts | 0 |
| 79 | shell | `/api/tenant/users` | core/api/shellPermissionsReadsApi.ts | 0 |
| 80 | shell | `/api/permission/catalog` | core/api/shellPermissionsReadsApi.ts | 0 |
| 81 | shell | `/api/permission/user/${encodeURIComponent(userId)}` | core/api/shellPermissionsReadsApi.ts | 0 |
| 82 | shell | `/api/permission/user/${encodeURIComponent(userId)}/overrides` | core/api/shellPermissionsWritesApi.ts | 0 |
| 83 | shell | `/api/permission/user/${encodeURIComponent(userId)}/reset` | core/api/shellPermissionsWritesApi.ts | 0 |
| 84 | shell | `/api/permission/user/${encodeURIComponent(userId)}/escalation-preview` | core/api/shellPermissionsWritesApi.ts | 0 |
| 85 | shell | `/api/auth/me` | core/api/shellProfileReadsApi.ts | 0 |
| 86 | shell | `/api/dashboard/store-manager` | core/api/shellStoreDashboardReadsApi.ts | 0 |
| 87 | shell | `/api/dashboard/store-staff` | core/api/shellStoreDashboardReadsApi.ts | 0 |
| 88 | shell | `/api/tenants/${encodeURIComponent(id)}/widget-config` | core/api/shellTenantWidgetConfigReadsApi.ts | 0 |
| 89 | shell | `/api/payroll/employees?search=${encodeURIComponent(q)}&limit=5` | core/api/shellUniversalSearchReadsApi.ts | 0 |
| 90 | shell | `/api/customers?search=${encodeURIComponent(q)}&limit=5` | core/api/shellUniversalSearchReadsApi.ts | 0 |
| 91 | shell | `/api/products?search=${encodeURIComponent(q)}&limit=5` | core/api/shellUniversalSearchReadsApi.ts | 0 |
| 92 | shell | `/api/orders?search=${encodeURIComponent(q)}&limit=5` | core/api/shellUniversalSearchReadsApi.ts | 0 |
| 93 | shell | `/api/users` | core/api/shellUsersMutationsApi.ts | 0 |
| 94 | shell | `/api/users/${encodeURIComponent(userId)}` | core/api/shellUsersMutationsApi.ts | 0 |
| 95 | shell | `/api/dashboard/stats` | core/api/tenantDashboardReadsApi.ts | 0 |
| 96 | shell | `/api/dashboard/top-performers` | core/api/tenantDashboardReadsApi.ts | 0 |
| 97 | shell | `/api/dashboard/top-sales` | core/api/tenantDashboardReadsApi.ts | 0 |
| 98 | shell | `/api/dashboard/recent-activities` | core/api/tenantDashboardReadsApi.ts | 0 |
| 99 | shell | `/api/auth/login` | e2e/auth-login-contract-qa.spec.ts | 0 |
| 100 | shell | `/api/permission/user/${encodeURIComponent(vars.userId)}/overrides` | hooks/useShellPermissionMutations.ts | 0 |
| 101 | shell | `/api/permission/user/${encodeURIComponent(vars.userId)}/reset` | hooks/useShellPermissionMutations.ts | 0 |
| 102 | shell | `/api/attendance/today?employeeId=${encodeURIComponent(employeeId)}&date=${encodeURIComponent(date)}` | lib/api/workforceApi.ts | 2 |
| 103 | shell | `/api/attendance/today?employeeId=${encodeURIComponent(employeeId)}` | lib/api/workforceApi.ts | 2 |
| 104 | shell | `/api/attendance?employeeId=${employeeId}&date=${date}` | lib/api/workforceApi.ts | 2 |
| 105 | shell | `/api/attendance/check-in` | lib/api/workforceApi.ts | 2 |
| 106 | shell | `/api/attendance/${attendanceId}` | lib/api/workforceApi.ts | 2 |
| 107 | shell | `/api/attendance/check-out` | lib/api/workforceApi.ts | 2 |
| 108 | shell | `/api/attendance/stats?employeeId=${employeeId}` | lib/api/workforceApi.ts | 2 |
| 109 | shell | `/api/attendance/track-location` | lib/api/workforceApi.ts | 2 |
| 110 | shell | `/api/hr/dashboard` | lib/api/workforceApi.ts | 2 |
| 111 | shell | `/api/hr/time-tracking?employeeId=${employeeId}&date=${date}` | lib/api/workforceApi.ts | 2 |
| 112 | shell | `/api/hr/time-tracking/start` | lib/api/workforceApi.ts | 2 |
| 113 | shell | `/api/hr/time-tracking/${timerId}/stop` | lib/api/workforceApi.ts | 2 |
| 114 | shell | `/api/hr/time-tracking/${timerId}/pause` | lib/api/workforceApi.ts | 2 |
| 115 | shell | `/api/roster?employeeId=${employeeId}&date=${date}` | lib/api/workforceApi.ts | 2 |
| 116 | shell | `/api/tasks?employeeId=${employeeId}&status=${status}` | lib/api/workforceApi.ts | 2 |
| 117 | shell | `/api/tasks?employeeId=${employeeId}` | lib/api/workforceApi.ts | 2 |
| 118 | shell | `/api/tasks/${taskId}/accept` | lib/api/workforceApi.ts | 2 |
| 119 | shell | `/api/leaves/balance?employeeId=${employeeId}` | lib/api/workforceApi.ts | 2 |
| 120 | shell | `/api/leaves/applications?employeeId=${employeeId}` | lib/api/workforceApi.ts | 2 |
| 121 | shell | `/api/hr/performance/me/metrics?period=${period}` | lib/api/workforceApi.ts | 2 |
| 122 | shell | `/api/payroll/preview?employeeId=${employeeId}` | lib/api/workforceApi.ts | 2 |
| 123 | shell | `/api/payroll/deductions?employeeId=${employeeId}` | lib/api/workforceApi.ts | 2 |
| 124 | shell | `/api/sales/daily-entry` | lib/api/workforceApi.ts | 2 |
| 125 | shell | `/api/sales/employee/today` | lib/api/workforceApi.ts | 2 |
| 126 | shell | `/api/sales/employee/end-day` | lib/api/workforceApi.ts | 2 |
| 127 | shell | `/api/` | lib/api-client.ts | 1 |
| 128 | shell | `/api/${endpoint}` | lib/api-client.ts | 1 |
| 129 | shell | `/api/dashboard/` | lib/api-client.ts | 1 |
| 130 | shell | `/api/health` | lib/api-client.ts | 1 |
| 131 | shell | `/api/health` | lib/api-health-checker.ts | 0 |
| 132 | shell | `/api/` | lib/auth-service.ts | 1 |
| 133 | shell | `/api/auth` | lib/microservice-registry.ts | 1 |
| 134 | shell | `/api/hr` | lib/microservice-registry.ts | 1 |
| 135 | shell | `/api/transfers` | lib/microservice-registry.ts | 1 |
| 136 | shell | `/api/hr-letter` | lib/microservice-registry.ts | 1 |
| 137 | shell | `/api/attendance` | lib/microservice-registry.ts | 1 |
| 138 | shell | `/api/payroll` | lib/microservice-registry.ts | 1 |
| 139 | shell | `/api/crm` | lib/microservice-registry.ts | 1 |
| 140 | shell | `/api/inventory` | lib/microservice-registry.ts | 1 |
| 141 | shell | `/api/sales` | lib/microservice-registry.ts | 1 |
| 142 | shell | `/api/financial` | lib/microservice-registry.ts | 1 |
| 143 | shell | `/api/` | lib/microservice-registry.ts | 1 |
| 144 | shell | `/api/hr/` | lib/microservice-registry.ts | 1 |
| 145 | shell | `/api/procurement` | lib/procurement-api.ts | 0 |
| 146 | shell | `/api/auth/profile` | lib/shell-auth-me-proxy.ts | 0 |
| 147 | shell | `/api/` | lib/shell-bff-dashboard-top-performers-proxy.ts | 1 |
| 148 | shell | `/api/hr/*` | lib/shell-bff-hr-catchall-proxy.ts | 0 |
| 149 | shell | `/api/dashboard/{role}` | lib/shell-bff-json-relay.ts | 0 |
| 150 | shell | `/api/dashboard/hr` | lib/shell-bff-json-relay.ts | 0 |
| 151 | shell | `/api/health` | middleware.ts | 1 |
| 152 | shell | `/api/` | middleware.ts | 1 |
| 153 | shell | `/api/auth/change-password` | middleware.ts | 1 |
| 154 | shell | `/api/` | next.config.js | 1 |
| 155 | shell | `/api/:path*` | next.config.js | 1 |
| 156 | shell | `/api/:path*` | next.config.optimized.js | 1 |
| 157 | shell | `/api/` | public/sw.js | 0 |
| 158 | shell | `/api/permission/user/${uid}` | scripts/test-permission-apis.mjs | 1 |
| 159 | shell | `/api/permission/catalog` | scripts/test-permission-apis.mjs | 1 |
| 160 | shell | `/api/permission/users?page=1&limit=20` | scripts/test-permission-apis.mjs | 1 |
| 161 | shell | `/api/permission/user/${uid}/escalation-preview` | scripts/test-permission-apis.mjs | 1 |
| 162 | shell | `/api/permission/user/${uid}/overrides` | scripts/test-permission-apis.mjs | 1 |
| 163 | shell | `/api/permission/user/${uid}/reset` | scripts/test-permission-apis.mjs | 1 |
| 164 | crm-mfe | `/api/customers` | app/customers/new/page.tsx | 2 |
| 165 | crm-mfe | `/api/` | lib/api-config.ts | 0 |
| 166 | crm-mfe | `/api/` | middleware.ts | 0 |
| 167 | sales-mfe | `/api/` | app/api/financial/[[...path]]/route.ts | 0 |
| 168 | sales-mfe | `/api/sales/orders` | app/orders/page.tsx | 1 |
| 169 | sales-mfe | `/api/financial/reports/pl` | app/reports/sales/page.tsx | 0 |
| 170 | sales-mfe | `/api/contracts/${contractId}` | app/sales/contracts/[id]/edit/page.tsx | 1 |
| 171 | sales-mfe | `/api/contracts/${contractId}` | app/sales/contracts/[id]/page.tsx | 0 |
| 172 | sales-mfe | `/api/contracts` | app/sales/contracts/create/page.tsx | 1 |
| 173 | sales-mfe | `/api/contracts?${params.toString()}` | app/sales/contracts/page.tsx | 0 |
| 174 | sales-mfe | `/api/contracts/${contractId}` | app/sales/contracts/page.tsx | 0 |
| 175 | sales-mfe | `/api/leads` | app/sales/leads/create/page.tsx | 1 |
| 176 | sales-mfe | `/api/leads?${params.toString()}` | app/sales/leads/page.tsx | 0 |
| 177 | sales-mfe | `/api/leads/${leadId}` | app/sales/leads/page.tsx | 0 |
| 178 | sales-mfe | `/api/leads/${leadId}/convert` | app/sales/leads/page.tsx | 0 |
| 179 | sales-mfe | `/api/products?search=${encodeURIComponent(searchTerm)}&limit=10` | app/sales/orders/create/page.tsx | 3 |
| 180 | sales-mfe | `/api/orders` | app/sales/orders/create/page.tsx | 3 |
| 181 | sales-mfe | `/api/sales/orders` | app/sales/orders/page.tsx | 1 |
| 182 | sales-mfe | `/api/payments?${params}` | app/sales/payments/page.tsx | 2 |
| 183 | sales-mfe | `/api/payments/import` | app/sales/payments/page.tsx | 2 |
| 184 | sales-mfe | `/api/payments/export?${params}` | app/sales/payments/page.tsx | 2 |
| 185 | sales-mfe | `/api/payments` | app/sales/payments/page.tsx | 2 |
| 186 | sales-mfe | `/api/payments/${selectedPayment.id}` | app/sales/payments/page.tsx | 2 |
| 187 | sales-mfe | `/api/payments/${payment.id}/send-receipt` | app/sales/payments/page.tsx | 2 |
| 188 | sales-mfe | `/api/inventory/items` | app/sales/products/page.tsx | 3 |
| 189 | sales-mfe | `/api/inventory/items/${productToDelete.id}` | app/sales/products/page.tsx | 3 |
| 190 | sales-mfe | `/api/sales/quotes` | app/sales/quotes/create/page.tsx | 2 |
| 191 | sales-mfe | `/api/territories/${territoryId}` | app/sales/territories/[id]/edit/page.tsx | 1 |
| 192 | sales-mfe | `/api/territories/${territoryId}` | app/sales/territories/[id]/page.tsx | 0 |
| 193 | sales-mfe | `/api/territories` | app/sales/territories/create/page.tsx | 1 |
| 194 | sales-mfe | `/api/sales/optical-orders${qs(filters)}` | core/api/salesOpticalOrdersApi.ts | 0 |
| 195 | sales-mfe | `/api/sales/optical-orders/${encodeURIComponent(id)}` | core/api/salesOpticalOrdersApi.ts | 0 |
| 196 | sales-mfe | `/api/sales/optical-orders` | core/api/salesOpticalOrdersApi.ts | 0 |
| 197 | sales-mfe | `/api/sales/optical-orders/${encodeURIComponent(orderId)}/status` | core/api/salesOpticalOrdersApi.ts | 0 |
| 198 | sales-mfe | `/api/sales/optical-orders/${encodeURIComponent(orderId)}/payment` | core/api/salesOpticalOrdersApi.ts | 0 |
| 199 | sales-mfe | `/api/sales/optical-orders/${encodeURIComponent(orderId)}/cancel` | core/api/salesOpticalOrdersApi.ts | 0 |
| 200 | sales-mfe | `/api/territories/${territoryId}` | core/api/salesTerritoriesMutationsApi.ts | 0 |
| 201 | sales-mfe | `/api/territories` | core/api/salesTerritoriesReadsApi.ts | 0 |
| 202 | sales-mfe | `/api/territories?${params.toString()}` | core/api/salesTerritoriesReadsApi.ts | 0 |
| 203 | sales-mfe | `/api/sales/*` | hooks/useCreateOrder.ts | 0 |
| 204 | sales-mfe | `/api/` | lib/api-config.ts | 0 |
| 205 | sales-mfe | `/api/` | lib/inventory-upstream-url.ts | 0 |
| 206 | sales-mfe | `/api/` | lib/sales-upstream-url.ts | 0 |
| 207 | sales-mfe | `/api/` | middleware.ts | 0 |
| 208 | inventory-mfe | `/api/` | app/api/auth/refresh/route.ts | 0 |
| 209 | inventory-mfe | `/api/analytics/inventory/lens-power-stock` | app/reports/_hooks/useInventoryReports.ts | 0 |
| 210 | inventory-mfe | `/api/analytics/inventory/cl-stock` | app/reports/_hooks/useInventoryReports.ts | 0 |
| 211 | inventory-mfe | `/api/analytics/inventory/dead-stock` | app/reports/_hooks/useInventoryReports.ts | 0 |
| 212 | inventory-mfe | `/api/analytics/inventory/audit-mismatches` | app/reports/_hooks/useInventoryReports.ts | 0 |
| 213 | inventory-mfe | `/api/analytics/inventory/damage` | app/reports/_hooks/useInventoryReports.ts | 0 |
| 214 | inventory-mfe | `/api/analytics/lab/pending` | app/reports/_hooks/useLabReports.ts | 0 |
| 215 | inventory-mfe | `/api/analytics/lab/delay` | app/reports/_hooks/useLabReports.ts | 0 |
| 216 | inventory-mfe | `/api/analytics/lab/qc-rejections` | app/reports/_hooks/useLabReports.ts | 0 |
| 217 | inventory-mfe | `/api/analytics/lab/breakage-value` | app/reports/_hooks/useLabReports.ts | 0 |
| 218 | inventory-mfe | `/api/analytics/vendor/scorecard` | app/reports/_hooks/useVendorReports.ts | 0 |
| 219 | inventory-mfe | `/api/analytics/vendor/return-pending` | app/reports/_hooks/useVendorReports.ts | 0 |
| 220 | inventory-mfe | `/api/analytics/inventory/audit-mismatches` | app/reports/inventory/_components/AuditMismatchAccordion.tsx | 0 |
| 221 | inventory-mfe | `/api/analytics/inventory/cl-stock` | app/reports/inventory/_components/CLStockTable.tsx | 0 |
| 222 | inventory-mfe | `/api/analytics/inventory/damage` | app/reports/inventory/_components/DamageTable.tsx | 0 |
| 223 | inventory-mfe | `/api/analytics/inventory/dead-stock` | app/reports/inventory/_components/DeadStockTable.tsx | 0 |
| 224 | inventory-mfe | `/api/analytics/inventory/lens-power-stock` | app/reports/inventory/_components/LensPowerHeatmap.tsx | 1 |
| 225 | inventory-mfe | `/api/analytics/lab/breakage-value` | app/reports/lab/_components/BreakageValueChart.tsx | 0 |
| 226 | inventory-mfe | `/api/analytics/lab/delay` | app/reports/lab/_components/DelayAnalysisChart.tsx | 0 |
| 227 | inventory-mfe | `/api/analytics/lab/pending` | app/reports/lab/_components/LabKanbanSummary.tsx | 0 |
| 228 | inventory-mfe | `/api/analytics/lab/qc-rejections` | app/reports/lab/_components/QCRejectionChart.tsx | 0 |
| 229 | inventory-mfe | `/api/analytics/vendor/return-pending` | app/reports/vendor/_components/ReturnsPendingTable.tsx | 0 |
| 230 | inventory-mfe | `/api/analytics/vendor/scorecard` | app/reports/vendor/_components/VendorScorecard.tsx | 0 |
| 231 | inventory-mfe | `/api/hr/stores` | core/api/reportStoresReadsApi.ts | 0 |
| 232 | inventory-mfe | `/api/hr/stores?limit=200&page=1` | core/api/reportStoresReadsApi.ts | 0 |
| 233 | inventory-mfe | `/api/erp` | lib/api/erp.ts | 0 |
| 234 | inventory-mfe | `/api/inventory` | lib/api/inventory-service.ts | 0 |
| 235 | inventory-mfe | `/api/inventory/product-types` | lib/api/inventory-service.ts | 0 |
| 236 | inventory-mfe | `/api/inventory/brands` | lib/api/inventory-service.ts | 0 |
| 237 | inventory-mfe | `/api/inventory/shapes` | lib/api/inventory-service.ts | 0 |
| 238 | inventory-mfe | `/api/inventory/materials` | lib/api/inventory-service.ts | 0 |
| 239 | inventory-mfe | `/api/inventory/product-masters` | lib/api/inventory-service.ts | 0 |
| 240 | inventory-mfe | `/api/inventory` | lib/api/inventory.ts | 0 |
| 241 | inventory-mfe | `/api/` | lib/config/api-config.ts | 1 |
| 242 | inventory-mfe | `/api/inventory` | lib/config/api-config.ts | 1 |
| 243 | inventory-mfe | `/api/` | middleware.ts | 0 |
| 244 | hrms-mfe | `/api/` | middleware.ts | 1 |
| 245 | hrms-mfe | `/api/:path*` | next.config.js | 1 |
| 246 | hrms-mfe | `/api/admin/permissions/assign` | src/app/api/admin/permissions/assign/route.ts | 0 |
| 247 | hrms-mfe | `/api/` | src/app/api/auth/refresh/route.ts | 0 |
| 248 | hrms-mfe | `/api/hr/employees/bulk-import/validate` | src/app/api/employees/bulk-import/route.ts | 1 |
| 249 | hrms-mfe | `/api/` | src/app/api/financial/[[...path]]/route.ts | 0 |
| 250 | hrms-mfe | `/api/hr/employees/bulk-import/validate` | src/app/api/hr/employees/bulk-import/route.ts | 1 |
| 251 | hrms-mfe | `/api/` | src/app/api/hr/gates/[[...path]]/route.ts | 0 |
| 252 | hrms-mfe | `/api/jts/*` | src/app/api/jts/[[...path]]/route.ts | 0 |
| 253 | hrms-mfe | `/api/v1/jts/*` | src/app/api/jts/[[...path]]/route.ts | 0 |
| 254 | hrms-mfe | `/api/api/jts/...` | src/app/api/jts/tasks/route.ts | 1 |
| 255 | hrms-mfe | `/api/payroll/analytics/download/${Date.now()}` | src/app/api/payroll/analytics/route.ts | 1 |
| 256 | hrms-mfe | `/api/` | src/app/api/payroll/process/route.ts | 0 |
| 257 | hrms-mfe | `/api/` | src/app/api/payroll-workflow/[[...path]]/route.ts | 0 |
| 258 | hrms-mfe | `/api/` | src/app/api/permission/[[...path]]/route.ts | 0 |
| 259 | hrms-mfe | `/api/notifications/send` | src/app/api/roster/route.ts | 1 |
| 260 | hrms-mfe | `/api/attendance` | src/app/api/roster/sync-attendance/route.ts | 0 |
| 261 | hrms-mfe | `/api/hr/roster/bulk` | src/app/api/roster/upload/route.ts | 0 |
| 262 | hrms-mfe | `/api/notifications/send` | src/app/api/roster/upload/route.ts | 0 |
| 263 | hrms-mfe | `/api/v1/notifications/*` | src/app/api/v1/notifications/[[...path]]/route.ts | 0 |
| 264 | hrms-mfe | `/api/roster?date=${date}&employeeId=${employeeId}` | src/app/api/workday/unified/route.ts | 0 |
| 265 | hrms-mfe | `/api/attendance?date=${date}&employeeId=${employeeId}` | src/app/api/workday/unified/route.ts | 0 |
| 266 | hrms-mfe | `/api/hr/time-tracking?employeeId=${employeeId}&date=${date}` | src/app/api/workday/unified/route.ts | 0 |
| 267 | hrms-mfe | `/api/attendance` | src/app/api/workday/unified/route.ts | 0 |
| 268 | hrms-mfe | `/api/roster/sync-attendance` | src/app/api/workday/unified/route.ts | 0 |
| 269 | hrms-mfe | `/api/hr/time-tracking/${timer.id}/stop` | src/app/api/workday/unified/route.ts | 0 |
| 270 | hrms-mfe | `/api/attendance/${attendanceId}` | src/app/api/workday/unified/route.ts | 0 |
| 271 | hrms-mfe | `/api/hr/time-tracking/start` | src/app/api/workday/unified/route.ts | 0 |
| 272 | hrms-mfe | `/api/hr/time-tracking/${data.timerId}/stop` | src/app/api/workday/unified/route.ts | 0 |
| 273 | hrms-mfe | `/api/attendance/today` | src/app/attendance/AttendanceDashboardClient.tsx | 1 |
| 274 | hrms-mfe | `/api/attendance` | src/app/attendance/AttendanceDashboardClient.tsx | 1 |
| 275 | hrms-mfe | `/api/attendance/stats` | src/app/attendance/AttendanceDashboardClient.tsx | 1 |
| 276 | hrms-mfe | `/api/attendance/clock-in` | src/app/attendance/AttendanceDashboardClient.tsx | 1 |
| 277 | hrms-mfe | `/api/attendance/check-out` | src/app/attendance/AttendanceDashboardClient.tsx | 1 |
| 278 | hrms-mfe | `/api/attendance/${resolvedParams.id}` | src/app/attendance/[id]/edit/page.tsx | 1 |
| 279 | hrms-mfe | `/api/attendance/${attendanceId}` | src/app/attendance/[id]/page.tsx | 0 |
| 280 | hrms-mfe | `/api/hr/employees/${encodeURIComponent(empId)}` | src/app/attendance/[id]/page.tsx | 0 |
| 281 | hrms-mfe | `/api/attendance/leave` | src/app/attendance/approvals/page.tsx | 1 |
| 282 | hrms-mfe | `/api/attendance/leave/approve` | src/app/attendance/approvals/page.tsx | 1 |
| 283 | hrms-mfe | `/api/attendance/bulk` | src/app/attendance/bulk/page.tsx | 1 |
| 284 | hrms-mfe | `/api/attendance` | src/app/attendance/list/page.tsx | 2 |
| 285 | hrms-mfe | `/api/attendance/bulk` | src/app/attendance/list/page.tsx | 2 |
| 286 | hrms-mfe | `/api/hr/employees` | src/app/attendance/mark/page.tsx | 1 |
| 287 | hrms-mfe | `/api/attendance` | src/app/attendance/mark/page.tsx | 1 |
| 288 | hrms-mfe | `/api/attendance/today` | src/app/attendance/page.tsx | 1 |
| 289 | hrms-mfe | `/api/attendance` | src/app/attendance/page.tsx | 1 |
| 290 | hrms-mfe | `/api/attendance/stats` | src/app/attendance/page.tsx | 1 |
| 291 | hrms-mfe | `/api/hr/employees` | src/app/attendance/page.tsx | 1 |
| 292 | hrms-mfe | `/api/attendance/clock-in` | src/app/attendance/page.tsx | 1 |
| 293 | hrms-mfe | `/api/attendance/check-out` | src/app/attendance/page.tsx | 1 |
| 294 | hrms-mfe | `/api/attendance/reports` | src/app/attendance/reports/page.tsx | 2 |
| 295 | hrms-mfe | `/api/attendance/reports?${params}` | src/app/attendance/reports/page.tsx | 2 |
| 296 | hrms-mfe | `/api/attendance/settings` | src/app/attendance/settings/page.tsx | 1 |
| 297 | hrms-mfe | `/api/benefits` | src/app/benefits/add/page.tsx | 0 |
| 298 | hrms-mfe | `/api/benefits?id=${benefitId}` | src/app/benefits/edit/[id]/page.tsx | 0 |
| 299 | hrms-mfe | `/api/benefits/${benefitId}` | src/app/benefits/edit/[id]/page.tsx | 0 |
| 300 | hrms-mfe | `/api/benefits/enrollment` | src/app/benefits/enroll/page.tsx | 0 |
| 301 | hrms-mfe | `/api/benefits?id=${benefitId}` | src/app/benefits/view/[id]/page.tsx | 0 |
| 302 | hrms-mfe | `/api/compliance/assignments` | src/app/compliance/assign/page.tsx | 1 |
| 303 | hrms-mfe | `/api/compliance/policies/${policyId}` | src/app/compliance/policies/[id]/edit/page.tsx | 1 |
| 304 | hrms-mfe | `/api/compliance/policies/${policyId}` | src/app/compliance/policies/[id]/page.tsx | 1 |
| 305 | hrms-mfe | `/api/compliance/policies` | src/app/compliance/policies/create/page.tsx | 1 |
| 306 | hrms-mfe | `/api/compliance/policies/${policyId}` | src/app/compliance/policies/page.tsx | 1 |
| 307 | hrms-mfe | `/api/compliance/settings` | src/app/compliance/settings/page.tsx | 1 |
| 308 | hrms-mfe | `/api/compliance/assignments/${item.id}` | src/app/compliance/tracking/page.tsx | 1 |
| 309 | hrms-mfe | `/api/stores` | src/app/employees/[id]/edit/page.tsx | 4 |
| 310 | hrms-mfe | `/api/hr/departments` | src/app/employees/[id]/edit/page.tsx | 4 |
| 311 | hrms-mfe | `/api/hr/employees` | src/app/employees/[id]/edit/page.tsx | 4 |
| 312 | hrms-mfe | `/api/hr/employees/${resolvedParams.id}` | src/app/employees/[id]/edit/page.tsx | 4 |
| 313 | hrms-mfe | `/api/documents/upload` | src/app/employees/[id]/edit/page.tsx | 4 |
| 314 | hrms-mfe | `/api/hr/employees/:id` | src/app/employees/[id]/page.tsx | 0 |
| 315 | hrms-mfe | `/api/hr/employees/${resolvedParams.id}` | src/app/employees/[id]/page.tsx | 0 |
| 316 | hrms-mfe | `/api/permission/user/${employee.id}/overrides` | src/app/employees/[id]/page.tsx | 0 |
| 317 | hrms-mfe | `/api/permission/user/${employee.id}/reset` | src/app/employees/[id]/page.tsx | 0 |
| 318 | hrms-mfe | `/api/permission/catalog` | src/app/employees/[id]/page.tsx | 0 |
| 319 | hrms-mfe | `/api/hr/employees` | src/app/employees/new/page.tsx | 1 |
| 320 | hrms-mfe | `/api/hr/employees/bulk-import` | src/app/employees/onboarding/bulk/page.tsx | 0 |
| 321 | hrms-mfe | `/api/hr/employees/bulk-import/process` | src/app/employees/onboarding/bulk/page.tsx | 0 |
| 322 | hrms-mfe | `/api/hr/onboarding/draft` | src/app/employees/onboarding/step1/page.tsx | 2 |
| 323 | hrms-mfe | `/api/hr/employees/bulk-actions` | src/app/employees/page.tsx | 2 |
| 324 | hrms-mfe | `/api/hr/employees/export` | src/app/employees/page.tsx | 2 |
| 325 | hrms-mfe | `/api/hr/employees/email` | src/app/employees/page.tsx | 2 |
| 326 | hrms-mfe | `/api/employees/${employeeId}` | src/app/employees/page.tsx | 2 |
| 327 | hrms-mfe | `/api/hr/fnf` | src/app/fnf/create/page.tsx | 1 |
| 328 | hrms-mfe | `/api/hr/fnf/${caseId}/approve` | src/app/fnf/page.tsx | 0 |
| 329 | hrms-mfe | `/api/hr/fnf/${caseId}/payout` | src/app/fnf/page.tsx | 0 |
| 330 | hrms-mfe | `/api/workday/config` | src/app/hr/config/workday/page.tsx | 1 |
| 331 | hrms-mfe | `/api/hr/departments/${deptId}` | src/app/hr/departments/[id]/edit/page.tsx | 1 |
| 332 | hrms-mfe | `/api/hr/departments` | src/app/hr/departments/create/page.tsx | 0 |
| 333 | hrms-mfe | `/api/hr/departments/${deptId}` | src/app/hr/departments/page.tsx | 3 |
| 334 | hrms-mfe | `/api/employees/${employeeId}` | src/app/hr/employees/page.tsx | 1 |
| 335 | hrms-mfe | `/api/hr/leaves/bulk-action` | src/app/hr/leave/bulk-approve/page.tsx | 0 |
| 336 | hrms-mfe | `/api/hr/holidays` | src/app/hr/leave/holidays/new/page.tsx | 1 |
| 337 | hrms-mfe | `/api/hr/leave/notification-settings` | src/app/hr/leave/notifications/page.tsx | 0 |
| 338 | hrms-mfe | `/api/hr/policies/leave/types` | src/app/hr/leave/policies/types/[id]/edit/page.tsx | 0 |
| 339 | hrms-mfe | `/api/hr/policies/leave/types/${encodeURIComponent(typeId)}` | src/app/hr/leave/policies/types/[id]/edit/page.tsx | 0 |
| 340 | hrms-mfe | `/api/hr/leave/workflow` | src/app/hr/leave/workflow/page.tsx | 1 |
| 341 | hrms-mfe | `/api/hr/employees?limit=200&page=1` | src/app/hr/org-chart/page.tsx | 0 |
| 342 | hrms-mfe | `/api/hr/stores/${store.id}` | src/app/hr/stores/page.tsx | 1 |
| 343 | hrms-mfe | `/api/hr/time-tracking` | src/app/hr/time-tracking/page.tsx | 0 |
| 344 | hrms-mfe | `/api/hr/time-tracking/stats` | src/app/hr/time-tracking/page.tsx | 0 |
| 345 | hrms-mfe | `/api/hr/time-tracking/start` | src/app/hr/time-tracking/page.tsx | 0 |
| 346 | hrms-mfe | `/api/hr/time-tracking/${entryId}/stop` | src/app/hr/time-tracking/page.tsx | 0 |
| 347 | hrms-mfe | `/api/hr/time-tracking/${id}` | src/app/hr/time-tracking/page.tsx | 0 |
| 348 | hrms-mfe | `/api/transfers` | src/app/hr/transfers/page.tsx | 0 |
| 349 | hrms-mfe | `/api/documents/upload` | src/app/incentive/claim/page.tsx | 2 |
| 350 | hrms-mfe | `/api/hr/incentive/claims` | src/app/incentive/claim/page.tsx | 2 |
| 351 | hrms-mfe | `/api/hr/clawback/apply` | src/app/incentive/clawback/page.tsx | 1 |
| 352 | hrms-mfe | `/api/hr/incentive/claims` | src/app/incentive/create/page.tsx | 0 |
| 353 | hrms-mfe | `/api/hr/incentive/claims` | src/app/incentive/create-department/page.tsx | 2 |
| 354 | hrms-mfe | `/api/hr/incentive/claims` | src/app/incentive/create-performance/page.tsx | 2 |
| 355 | hrms-mfe | `/api/hr/incentive/claims/${claimId}/approve` | src/app/incentive/page.tsx | 0 |
| 356 | hrms-mfe | `/api/leaves/balance` | src/app/leaves/apply/page.tsx | 1 |
| 357 | hrms-mfe | `/api/hr/employees` | src/app/leaves/apply/page.tsx | 1 |
| 358 | hrms-mfe | `/api/attendance/leave` | src/app/leaves/apply/page.tsx | 1 |
| 359 | hrms-mfe | `/api/hr/leave/mark-today` | src/app/leaves/apply/page.tsx | 1 |
| 360 | hrms-mfe | `/api/attendance/leave/approve` | src/app/leaves/page.tsx | 0 |
| 361 | hrms-mfe | `/api/letters/${letterId}` | src/app/letters/[id]/edit/page.tsx | 1 |
| 362 | hrms-mfe | `/api/letters/${letterId}` | src/app/letters/[id]/page.tsx | 1 |
| 363 | hrms-mfe | `/api/letters` | src/app/letters/page.tsx | 2 |
| 364 | hrms-mfe | `/api/attendance/clock-in` | src/app/my-workday/page.tsx | 1 |
| 365 | hrms-mfe | `/api/roster/sync-attendance` | src/app/my-workday/page.tsx | 1 |
| 366 | hrms-mfe | `/api/hr/time-tracking/${activeTimer.id}/stop` | src/app/my-workday/page.tsx | 1 |
| 367 | hrms-mfe | `/api/attendance/check-out` | src/app/my-workday/page.tsx | 1 |
| 368 | hrms-mfe | `/api/payroll/approvals` | src/app/payroll/approvals/page.tsx | 1 |
| 369 | hrms-mfe | `/api/payroll/salary/deductions` | src/app/payroll/deductions/manage/page.tsx | 1 |
| 370 | hrms-mfe | `/api/payroll/locked` | src/app/payroll/locked/page.tsx | 0 |
| 371 | hrms-mfe | `/api/payroll/payslips` | src/app/payroll/payslips/page.tsx | 1 |
| 372 | hrms-mfe | `/api/payroll/process` | src/app/payroll/process/preview/page.tsx | 0 |
| 373 | hrms-mfe | `/api/payroll/reports?${params}` | src/app/payroll/reports/page.tsx | 1 |
| 374 | hrms-mfe | `/api/payroll/reports` | src/app/payroll/reports/page.tsx | 1 |
| 375 | hrms-mfe | `/api/payroll/salary/preview` | src/app/payroll/salaries/add/page.tsx | 0 |
| 376 | hrms-mfe | `/api/payroll/salary/deductions` | src/app/payroll/salaries/preview/adjustments/page.tsx | 0 |
| 377 | hrms-mfe | `/api/payroll/salary/deductions` | src/app/payroll/salaries/preview/deductions/add/page.tsx | 0 |
| 378 | hrms-mfe | `/api/payroll/salary/deductions` | src/app/payroll/salaries/preview/deductions/page.tsx | 0 |
| 379 | hrms-mfe | `/api/payroll/salary/preview` | src/app/payroll/salaries/preview/edit/page.tsx | 0 |
| 380 | hrms-mfe | `/api/hr/performance/data?employeeId=${employeeId}&type=all` | src/app/performance/employee/page.tsx | 1 |
| 381 | hrms-mfe | `/api/analytics/hr/attendance-payroll` | src/app/reports/_hooks/useHRJTSReports.ts | 0 |
| 382 | hrms-mfe | `/api/analytics/jts/productivity` | src/app/reports/_hooks/useHRJTSReports.ts | 0 |
| 383 | hrms-mfe | `/api/analytics/lab/technician-breakage` | src/app/reports/_hooks/useHRJTSReports.ts | 0 |
| 384 | hrms-mfe | `/api/roster` | src/app/roster/page.tsx | 1 |
| 385 | hrms-mfe | `/api/roster?id=${id}` | src/app/roster/page.tsx | 1 |
| 386 | hrms-mfe | `/api/roster/upload` | src/app/roster/page.tsx | 1 |
| 387 | hrms-mfe | `/api/roster/sync-attendance` | src/app/roster/page.tsx | 1 |
| 388 | hrms-mfe | `/api/roster/settings` | src/app/roster/settings/page.tsx | 0 |
| 389 | hrms-mfe | `/api/roster/upload` | src/app/roster/unified/page.tsx | 1 |
| 390 | hrms-mfe | `/api/performance?environment=${environment}` | src/app/roster/workforce/components/PerformanceTab.tsx | 2 |
| 391 | hrms-mfe | `/api/roster` | src/app/roster/workforce/page.tsx | 1 |
| 392 | hrms-mfe | `/api/roster/settings` | src/app/settings/page.tsx | 2 |
| 393 | hrms-mfe | `/api/attendance/settings` | src/app/settings/page.tsx | 2 |
| 394 | hrms-mfe | `/api/settings` | src/app/settings/page.tsx | 2 |
| 395 | hrms-mfe | `/api/permission/user/${selectedUserId}/overrides` | src/app/settings/permission-matrix/page.tsx | 0 |
| 396 | hrms-mfe | `/api/permission/user/${selectedUserId}/reset` | src/app/settings/permission-matrix/page.tsx | 0 |
| 397 | hrms-mfe | `/api/hr/statutory/pf` | src/app/statutory/generate/[type]/page.tsx | 1 |
| 398 | hrms-mfe | `/api/hr/statutory/esi` | src/app/statutory/generate/[type]/page.tsx | 1 |
| 399 | hrms-mfe | `/api/hr/statutory/tds` | src/app/statutory/generate/[type]/page.tsx | 1 |
| 400 | hrms-mfe | `/api/hr/statutory/form16` | src/app/statutory/generate/[type]/page.tsx | 1 |
| 401 | hrms-mfe | `/api/hr/statutory/lwf` | src/app/statutory/generate/[type]/page.tsx | 1 |
| 402 | hrms-mfe | `/api/hr/statutory/pf` | src/app/statutory/page.tsx | 0 |
| 403 | hrms-mfe | `/api/hr/statutory/esi` | src/app/statutory/page.tsx | 0 |
| 404 | hrms-mfe | `/api/hr/statutory/tds` | src/app/statutory/page.tsx | 0 |
| 405 | hrms-mfe | `/api/hr/statutory/form16` | src/app/statutory/page.tsx | 0 |
| 406 | hrms-mfe | `/api/hr/statutory/lwf` | src/app/statutory/page.tsx | 0 |
| 407 | hrms-mfe | `/api/hr/statutory/validate` | src/app/statutory/page.tsx | 0 |
| 408 | hrms-mfe | `/api/hr/stores/${storeId}` | src/app/stores/[id]/edit/page.tsx | 2 |
| 409 | hrms-mfe | `/api/hr/stores/${storeId}` | src/app/stores/[id]/page.tsx | 1 |
| 410 | hrms-mfe | `/api/hr/stores` | src/app/stores/page.tsx | 3 |
| 411 | hrms-mfe | `/api/hr/stores/${storeId}` | src/app/stores/page.tsx | 3 |
| 412 | hrms-mfe | `/api/hr/employees?limit=200&page=1` | src/app/tasks/board/page.tsx | 1 |
| 413 | hrms-mfe | `/api/hr/employees?limit=200&page=1` | src/app/tasks/create/page.tsx | 0 |
| 414 | hrms-mfe | `/api/employees?limit=200&page=1` | src/app/tasks/create/page.tsx | 0 |
| 415 | hrms-mfe | `/api/training/progress/stats` | src/app/test-api/page.tsx | 1 |
| 416 | hrms-mfe | `/api/attendance/stats` | src/app/test-api/page.tsx | 1 |
| 417 | hrms-mfe | `/api/training/programs` | src/app/test-api/page.tsx | 1 |
| 418 | hrms-mfe | `/api/attendance` | src/app/test-api/page.tsx | 1 |
| 419 | hrms-mfe | `/api/training/progress` | src/app/training/track/page.tsx | 1 |
| 420 | hrms-mfe | `/api/transfers` | src/app/transfers/page.tsx | 1 |
| 421 | hrms-mfe | `/api/transfers/${transferId}/approve` | src/app/transfers/page.tsx | 1 |
| 422 | hrms-mfe | `/api/transfers/${transferId}/reject` | src/app/transfers/page.tsx | 1 |
| 423 | hrms-mfe | `/api/transfers/${transferId}/cancel` | src/app/transfers/page.tsx | 1 |
| 424 | hrms-mfe | `/api/payroll/salary/deductions?${params}` | src/components/RealTimeDeductions.tsx | 0 |
| 425 | hrms-mfe | `/api/...` | src/components/attendance/PunchInSelfieThumb.tsx | 0 |
| 426 | hrms-mfe | `/api/` | src/components/attendance/PunchInSelfieThumb.tsx | 0 |
| 427 | hrms-mfe | `/api/attendance/selfie-image` | src/components/attendance/PunchInSelfieThumb.tsx | 0 |
| 428 | hrms-mfe | `/api/attendance/history` | src/core/api/attendanceApi.ts | 0 |
| 429 | hrms-mfe | `/api/attendance/summary` | src/core/api/attendanceApi.ts | 0 |
| 430 | hrms-mfe | `/api/attendance/leave` | src/core/api/attendanceLeaveListApi.ts | 0 |
| 431 | hrms-mfe | `/api/attendance` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 432 | hrms-mfe | `/api/roster` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 433 | hrms-mfe | `/api/roster/settings` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 434 | hrms-mfe | `/api/attendance/today` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 435 | hrms-mfe | `/api/attendance/summary` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 436 | hrms-mfe | `/api/attendance/reports` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 437 | hrms-mfe | `/api/attendance/stats` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 438 | hrms-mfe | `/api/hr/time-tracking` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 439 | hrms-mfe | `/api/leaves` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 440 | hrms-mfe | `/api/performance` | src/core/api/attendanceRosterTimeApi.ts | 0 |
| 441 | hrms-mfe | `/api/hr/audit-logs` | src/core/api/auditReadsApi.ts | 0 |
| 442 | hrms-mfe | `/api/hr/audit/verify-consistency` | src/core/api/auditReadsApi.ts | 0 |
| 443 | hrms-mfe | `/api/benefits/stats` | src/core/api/benefitsHomeReadsApi.ts | 0 |
| 444 | hrms-mfe | `/api/benefits/activity` | src/core/api/benefitsHomeReadsApi.ts | 0 |
| 445 | hrms-mfe | `/api/benefits/pending-tasks` | src/core/api/benefitsHomeReadsApi.ts | 0 |
| 446 | hrms-mfe | `/api/benefits/analytics` | src/core/api/benefitsHomeReadsApi.ts | 0 |
| 447 | hrms-mfe | `/api/benefits/enrollment` | src/core/api/benefitsHomeReadsApi.ts | 0 |
| 448 | hrms-mfe | `/api/benefits` | src/core/api/benefitsListApi.ts | 0 |
| 449 | hrms-mfe | `/api/compliance/stats` | src/core/api/complianceReadsApi.ts | 0 |
| 450 | hrms-mfe | `/api/compliance/assignments` | src/core/api/complianceReadsApi.ts | 0 |
| 451 | hrms-mfe | `/api/compliance/policies` | src/core/api/complianceReadsApi.ts | 0 |
| 452 | hrms-mfe | `/api/compliance/policies/${policyId}` | src/core/api/complianceReadsApi.ts | 0 |
| 453 | hrms-mfe | `/api/hrms/dashboard/stats` | src/core/api/dashboardHrmsApi.ts | 0 |
| 454 | hrms-mfe | `/api/hrms/dashboard/recent-activities` | src/core/api/dashboardHrmsApi.ts | 0 |
| 455 | hrms-mfe | `/api/hrms/dashboard/departments` | src/core/api/dashboardHrmsApi.ts | 0 |
| 456 | hrms-mfe | `/api/hr/fnf` | src/core/api/fnfIncentiveReadsApi.ts | 0 |
| 457 | hrms-mfe | `/api/hr/fnf/${encodeURIComponent(caseId)}` | src/core/api/fnfIncentiveReadsApi.ts | 0 |
| 458 | hrms-mfe | `/api/hr/incentive/claims` | src/core/api/fnfIncentiveReadsApi.ts | 0 |
| 459 | hrms-mfe | `/api/hr/incentive/claims/${encodeURIComponent(claimId)}` | src/core/api/fnfIncentiveReadsApi.ts | 0 |
| 460 | hrms-mfe | `/api/hr/assets` | src/core/api/hrAssetsReadsApi.ts | 0 |
| 461 | hrms-mfe | `/api/hr/departments/${deptId}` | src/core/api/hrDepartmentsClientApi.ts | 0 |
| 462 | hrms-mfe | `/api/hr/departments` | src/core/api/hrDepartmentsClientApi.ts | 0 |
| 463 | hrms-mfe | `/api/hr/employees` | src/core/api/hrEmployeesApi.ts | 0 |
| 464 | hrms-mfe | `/api/hr/employees` | src/core/api/hrEmployeesListApi.ts | 0 |
| 465 | hrms-mfe | `/api/hr/leaves` | src/core/api/hrLeaveDashboardApi.ts | 0 |
| 466 | hrms-mfe | `/api/hr/leave/reports` | src/core/api/hrLeaveExtraReadsApi.ts | 0 |
| 467 | hrms-mfe | `/api/hr/leave/workflow` | src/core/api/hrLeaveExtraReadsApi.ts | 0 |
| 468 | hrms-mfe | `/api/hr/leave/notification-settings` | src/core/api/hrLeaveExtraReadsApi.ts | 0 |
| 469 | hrms-mfe | `/api/hr/leave-requests/${encodeURIComponent(leaveId)}` | src/core/api/hrLeaveExtraReadsApi.ts | 0 |
| 470 | hrms-mfe | `/api/attendance/leave/balances` | src/core/api/hrLeaveExtraReadsApi.ts | 0 |
| 471 | hrms-mfe | `/api/hr/holidays` | src/core/api/hrLeaveHolidayCalendarApi.ts | 0 |
| 472 | hrms-mfe | `/api/hr/leave/blackout` | src/core/api/hrLeaveHolidayCalendarApi.ts | 0 |
| 473 | hrms-mfe | `/api/hr/leaves` | src/core/api/hrLeavesListApi.ts | 0 |
| 474 | hrms-mfe | `/api/hr/employees` | src/core/api/hrManagerTeamApi.ts | 0 |
| 475 | hrms-mfe | `/api/hr/policies/leave` | src/core/api/hrPoliciesApi.ts | 0 |
| 476 | hrms-mfe | `/api/hr/recruitment/jobs` | src/core/api/hrRecruitmentApi.ts | 0 |
| 477 | hrms-mfe | `/api/hr/recruitment/candidates` | src/core/api/hrRecruitmentApi.ts | 0 |
| 478 | hrms-mfe | `/api/hr/recruitment/interviews` | src/core/api/hrRecruitmentApi.ts | 0 |
| 479 | hrms-mfe | `/api/hr/stores/${storeId}` | src/core/api/hrStoreByIdApi.ts | 0 |
| 480 | hrms-mfe | `/api/hr/stores` | src/core/api/hrStoresApi.ts | 0 |
| 481 | hrms-mfe | `/api/hr/incentive/my-claims` | src/core/api/incentiveMyClaimsApi.ts | 0 |
| 482 | hrms-mfe | `/api/payroll/approvals` | src/core/api/payrollApprovalsApi.ts | 0 |
| 483 | hrms-mfe | `/api/payroll/employees` | src/core/api/payrollEmployeesPageApi.ts | 0 |
| 484 | hrms-mfe | `/api/payroll/summary/:month/:year` | src/core/api/payrollMonthSummaryApi.ts | 0 |
| 485 | hrms-mfe | `/api/payroll/summary/${monthNum}/${yearNum}` | src/core/api/payrollMonthSummaryApi.ts | 0 |
| 486 | hrms-mfe | `/api/payroll/payslips` | src/core/api/payrollPayslipsApi.ts | 0 |
| 487 | hrms-mfe | `/api/hr/employees` | src/core/api/payrollProcessPageApi.ts | 0 |
| 488 | hrms-mfe | `/api/payroll/summary/${monthNum}/${yearNum}` | src/core/api/payrollProcessPageApi.ts | 0 |
| 489 | hrms-mfe | `/api/payroll/summary/${monthNum}/${yearNum}` | src/core/api/payrollReviewPageApi.ts | 0 |
| 490 | hrms-mfe | `/api/payroll/employees` | src/core/api/payrollReviewPageApi.ts | 0 |
| 491 | hrms-mfe | `/api/payroll/salary/employee/:id` | src/core/api/payrollSalaryApi.ts | 0 |
| 492 | hrms-mfe | `/api/payroll/salary/employee/${employeeId}` | src/core/api/payrollSalaryApi.ts | 0 |
| 493 | hrms-mfe | `/api/payroll/salary/deductions` | src/core/api/payrollSalaryDeductionsApi.ts | 0 |
| 494 | hrms-mfe | `/api/payroll/salary/preview` | src/core/api/payrollSalaryPreviewReadsApi.ts | 0 |
| 495 | hrms-mfe | `/api/payroll/salary/adjustments` | src/core/api/payrollSalaryPreviewReadsApi.ts | 0 |
| 496 | hrms-mfe | `/api/payroll-workflow/cycle/:ref` | src/core/api/payrollWorkflowCycleApi.ts | 0 |
| 497 | hrms-mfe | `/api/hr/performance/analytics` | src/core/api/performanceReadsApi.ts | 0 |
| 498 | hrms-mfe | `/api/hr/performance/reviews` | src/core/api/performanceReadsApi.ts | 0 |
| 499 | hrms-mfe | `/api/hr/performance/me/metrics` | src/core/api/performanceReadsApi.ts | 0 |
| 500 | hrms-mfe | `/api/hr/performance/me/trends` | src/core/api/performanceReadsApi.ts | 0 |
| 501 | hrms-mfe | `/api/hr/performance/me/peers` | src/core/api/performanceReadsApi.ts | 0 |
| 502 | hrms-mfe | `/api/hrms/dashboard/stats` | src/core/api/performanceReadsApi.ts | 0 |
| 503 | hrms-mfe | `/api/hr/stores` | src/core/api/performanceReadsApi.ts | 0 |
| 504 | hrms-mfe | `/api/permission/catalog` | src/core/api/permissionMatrixApi.ts | 0 |
| 505 | hrms-mfe | `/api/permission/users` | src/core/api/permissionMatrixApi.ts | 0 |
| 506 | hrms-mfe | `/api/permission/user/${id}` | src/core/api/permissionMatrixApi.ts | 0 |
| 507 | hrms-mfe | `/api/permission/user/${id}/escalation-preview` | src/core/api/permissionMatrixApi.ts | 0 |
| 508 | hrms-mfe | `/api/permission/user/${id}/overrides` | src/core/api/permissionMatrixApi.ts | 0 |
| 509 | hrms-mfe | `/api/permission/user/${id}/reset` | src/core/api/permissionMatrixApi.ts | 0 |
| 510 | hrms-mfe | `/api/reports` | src/core/api/reportsLettersPayrollReportsApi.ts | 0 |
| 511 | hrms-mfe | `/api/payroll/reports` | src/core/api/reportsLettersPayrollReportsApi.ts | 0 |
| 512 | hrms-mfe | `/api/letters` | src/core/api/reportsLettersPayrollReportsApi.ts | 0 |
| 513 | hrms-mfe | `/api/letters/${letterId}/preview` | src/core/api/reportsLettersPayrollReportsApi.ts | 0 |
| 514 | hrms-mfe | `/api/attendance/stats` | src/core/api/rosterUnifiedProfileApi.ts | 0 |
| 515 | hrms-mfe | `/api/performance` | src/core/api/rosterUnifiedProfileApi.ts | 0 |
| 516 | hrms-mfe | `/api/leaves` | src/core/api/rosterUnifiedProfileApi.ts | 0 |
| 517 | hrms-mfe | `/api/settings` | src/core/api/settingsBranchesApi.ts | 0 |
| 518 | hrms-mfe | `/api/branches` | src/core/api/settingsBranchesApi.ts | 0 |
| 519 | hrms-mfe | `/api/statutory/my-documents` | src/core/api/statutoryApi.ts | 0 |
| 520 | hrms-mfe | `/api/hr/statutory/my-documents` | src/core/api/statutoryHrReadsApi.ts | 0 |
| 521 | hrms-mfe | `/api/hr/statutory/deductions` | src/core/api/statutoryHrReadsApi.ts | 0 |
| 522 | hrms-mfe | `/api/hr/statutory/exports` | src/core/api/statutoryHrReadsApi.ts | 0 |
| 523 | hrms-mfe | `/api/hr/statutory/form-16` | src/core/api/statutoryHrReadsApi.ts | 0 |
| 524 | hrms-mfe | `/api/hr/statutory/form-16/${encodeURIComponent(financialYear)}` | src/core/api/statutoryHrReadsApi.ts | 0 |
| 525 | hrms-mfe | `/api/training/progress/stats` | src/core/api/trainingProgressApi.ts | 0 |
| 526 | hrms-mfe | `/api/training/progress` | src/core/api/trainingProgressApi.ts | 0 |
| 527 | hrms-mfe | `/api/training/reports` | src/core/api/trainingReadsApi.ts | 0 |
| 528 | hrms-mfe | `/api/training/programs` | src/core/api/trainingReadsApi.ts | 0 |
| 529 | hrms-mfe | `/api/transfers` | src/core/api/transfersReadsApi.ts | 0 |
| 530 | hrms-mfe | `/api/workday/config` | src/core/api/workdayConfigReadsApi.ts | 0 |
| 531 | hrms-mfe | `/api/jts/…` | src/lib/api/jts-client.ts | 0 |
| 532 | hrms-mfe | `/api/jts/tasks` | src/lib/api/jts-client.ts | 0 |
| 533 | hrms-mfe | `/api/jts/recurrence-rules` | src/lib/api/jts-client.ts | 0 |
| 534 | hrms-mfe | `/api/` | src/lib/api-client-standardized.ts | 1 |
| 535 | hrms-mfe | `/api/hr/${url}` | src/lib/api-client-standardized.ts | 1 |
| 536 | hrms-mfe | `/api/hr/employees` | src/lib/api-client-standardized.ts | 1 |
| 537 | hrms-mfe | `/api/` | src/lib/api-config-helper.ts | 0 |
| 538 | hrms-mfe | `/api/hr` | src/lib/api-config.ts | 0 |
| 539 | hrms-mfe | `/api/payroll` | src/lib/api-config.ts | 0 |
| 540 | hrms-mfe | `/api/attendance` | src/lib/api-config.ts | 0 |
| 541 | hrms-mfe | `/api/financial` | src/lib/api-config.ts | 0 |
| 542 | hrms-mfe | `/api/` | src/lib/api-utils-optimized.ts | 0 |
| 543 | hrms-mfe | `/api/` | src/lib/api-utils.ts | 1 |
| 544 | hrms-mfe | `/api/hr/${url}` | src/lib/api-utils.ts | 1 |
| 545 | hrms-mfe | `/api/hr/employees` | src/lib/api-utils.ts | 1 |
| 546 | hrms-mfe | `/api/hr/departments` | src/lib/api-utils.ts | 1 |
| 547 | hrms-mfe | `/api/training` | src/lib/config/training-api-config.ts | 0 |
| 548 | hrms-mfe | `/api/hr/...` | src/lib/hr-leave-type-upstream.ts | 0 |
| 549 | hrms-mfe | `/api/jts/self-tasks` | src/lib/jts-create-self-task-proxy.ts | 0 |
| 550 | hrms-mfe | `/api/jts/tasks/self` | src/lib/jts-create-self-task-proxy.ts | 0 |
| 551 | hrms-mfe | `/api/jts/tasks/self-tasks` | src/lib/jts-create-self-task-proxy.ts | 0 |
| 552 | hrms-mfe | `/api/financial/*` | src/lib/services/financial-api.ts | 0 |
| 553 | hrms-mfe | `/api/financial` | src/lib/services/financial-api.ts | 0 |
| 554 | hrms-mfe | `/api/auth/register` | src/lib/services/onboarding-api.ts | 1 |
| 555 | hrms-mfe | `/api/hr/employees` | src/lib/services/onboarding-api.ts | 1 |
| 556 | hrms-mfe | `/api/hr/employees?${params.toString()}` | src/lib/services/onboarding-api.ts | 1 |
| 557 | hrms-mfe | `/api/hr/employees/${employeeId}` | src/lib/services/onboarding-api.ts | 1 |
| 558 | hrms-mfe | `/api/documents/upload` | src/lib/services/onboarding-api.ts | 1 |
| 559 | hrms-mfe | `/api/hr/employees/${employeeId}/assign-role` | src/lib/services/onboarding-api.ts | 1 |
| 560 | hrms-mfe | `/api/hr/employees/${employeeId}/status` | src/lib/services/onboarding-api.ts | 1 |
| 561 | hrms-mfe | `/api/hr/onboarding/work-details` | src/lib/services/onboarding-api.ts | 1 |
| 562 | hrms-mfe | `/api/financial/payroll/posting` | src/lib/services/payroll-api.ts | 0 |
| 563 | hrms-mfe | `/api/payroll-workflow/*` | src/lib/services/payroll-workflow-api.ts | 0 |
| 564 | hrms-mfe | `/api/payroll-workflow` | src/lib/services/payroll-workflow-api.ts | 0 |
| 565 | hrms-mfe | `/api/hr/gates/employee-master?${q}` | src/lib/services/payroll-workflow-api.ts | 0 |
| 566 | hrms-mfe | `/api/hr/gates/attendance-leave?${q}` | src/lib/services/payroll-workflow-api.ts | 0 |
| 567 | hrms-mfe | `/api/payroll/validation?${q}` | src/lib/services/payroll-workflow-api.ts | 0 |
| 568 | hrms-mfe | `/api/` | src/middleware.ts | 1 |
| 569 | financial-mfe | `/api/` | app/api/analytics/[[...path]]/route.ts | 0 |
| 570 | financial-mfe | `/api/` | app/api/auth/refresh/route.ts | 0 |
| 571 | financial-mfe | `/api/` | app/api/financial/[[...path]]/route.ts | 0 |
| 572 | financial-mfe | `/api/` | app/api/hr/[[...path]]/route.ts | 0 |
| 573 | financial-mfe | `/api/` | app/api/jts/[[...path]]/route.ts | 0 |
| 574 | financial-mfe | `/api/` | app/api/v1/[[...path]]/route.ts | 0 |
| 575 | financial-mfe | `/api/financial/vendors` | app/expenses/vendors/page.tsx | 0 |
| 576 | financial-mfe | `/api/v1/vendors` | app/expenses/vendors/page.tsx | 0 |
| 577 | financial-mfe | `/api/financial/settings` | app/financial/settings/page.tsx | 2 |
| 578 | financial-mfe | `/api/treasury/${id}` | app/financial/treasury/[id]/page.tsx | 4 |
| 579 | financial-mfe | `/api/financial/reports/gst-liability` | app/reports/finance/_components/GSTLiabilityTable.tsx | 0 |
| 580 | financial-mfe | `/api/financial/reports/gst-liability` | app/reports/finance/page.tsx | 0 |
| 581 | financial-mfe | `/api/financial/reports/pl` | app/reports/finance/page.tsx | 0 |
| 582 | financial-mfe | `/api/financial/expenses?employeeId=${encodeURIComponent(employeeId)}` | core/api/financialEmployeeExpensesReadsApi.ts | 0 |
| 583 | financial-mfe | `/api/financial/revenue${qs(filters)}` | core/api/financialRevenueReadsApi.ts | 0 |
| 584 | financial-mfe | `/api/financial/revenue/summary${qs(filters)}` | core/api/financialRevenueReadsApi.ts | 0 |
| 585 | financial-mfe | `/api/analytics/vendor/return-pending/${encodeURIComponent(returnId)}/resolve` | core/api/reportsMutationsApi.ts | 0 |
| 586 | financial-mfe | `/api/jts/tasks/${encodeURIComponent(taskId)}/complete` | core/api/reportsMutationsApi.ts | 0 |
| 587 | financial-mfe | `/api/v1/tasks` | core/api/reportsMutationsApi.ts | 0 |
| 588 | financial-mfe | `/api/v1/tasks` | core/api/reportsReadsApi.ts | 0 |
| 589 | financial-mfe | `/api/hr/stores?limit=200` | core/api/reportsStoresApi.ts | 0 |
| 590 | financial-mfe | `/api/v1/vendors` | features/vendor/services/vendorService.ts | 0 |
| 591 | financial-mfe | `/api/financial/vendors` | features/vendor/services/vendorService.ts | 0 |
| 592 | financial-mfe | `/api/` | lib/api-config-helper.ts | 0 |
| 593 | financial-mfe | `/api/*` | lib/financial-mfe-base-path.ts | 0 |
| 594 | financial-mfe | `/api/financial/expenses` | lib/financial-mfe-base-path.ts | 0 |
| 595 | financial-mfe | `/api/` | middleware.ts | 0 |
| 596 | admin-mfe | `/api/tenants/${resolvedParams.companyId}` | app/platform/companies/[companyId]/overview/page.tsx | 1 |
| 597 | admin-mfe | `/api/auth/verify-token` | app/secure-login/page.tsx | 0 |
| 598 | admin-mfe | `/api/auth/change-password` | app/security/page.tsx | 0 |
| 599 | admin-mfe | `/api/tenants` | core/api/adminTenantsReadsApi.ts | 0 |
| 600 | admin-mfe | `/api/admin` | lib/api.ts | 0 |
| 601 | admin-mfe | `/api/hr` | lib/api.ts | 0 |
| 602 | admin-mfe | `/api/platform/metrics` | lib/api.ts | 0 |
| 603 | admin-mfe | `/api/tenants?${queryParams.toString()}` | lib/api.ts | 0 |
| 604 | admin-mfe | `/api/tenants` | lib/api.ts | 0 |
| 605 | admin-mfe | `/api/users?${queryParams.toString()}` | lib/api.ts | 0 |
| 606 | admin-mfe | `/api/system/alerts` | lib/api.ts | 0 |
| 607 | admin-mfe | `/api/activities?limit=${limit}` | lib/api.ts | 0 |
| 608 | admin-mfe | `/api/analytics?timeRange=${timeRange}` | lib/api.ts | 0 |
| 609 | admin-mfe | `/api/system/health` | lib/api.ts | 0 |
| 610 | admin-mfe | `/api/system/alerts` | lib/services/metrics.service.ts | 1 |
| 611 | admin-mfe | `/api/activities` | lib/services/metrics.service.ts | 1 |
| 612 | admin-mfe | `/api/` | middleware.ts | 1 |

Total unique endpoint mentions: **612**

---

## REPORT 5 — State Management Map

### Stores (Zustand/state) and Contexts

| MFE | File | Type | Exports | Lines |
|---|---|---|---|---:|
| admin-mfe | app/providers/QueryProvider.tsx | Provider | QueryProvider | 24 |
| crm-mfe | app/providers/QueryProvider.tsx | Provider | QueryProvider | 24 |
| financial-mfe | app/providers/QueryProvider.tsx | Provider | QueryProvider | 24 |
| hrms-mfe | src/app/api/hr/stores/[id]/route.ts | Store | GET, PUT, DELETE | 302 |
| hrms-mfe | src/app/api/hr/stores/route.ts | Store | GET, POST | 426 |
| hrms-mfe | src/app/api/stores/route.ts | Store | GET | 170 |
| hrms-mfe | src/app/hr/stores/page.tsx | Store | default:StoreManagementPage | 300 |
| hrms-mfe | src/app/performance/admin/stores/[id]/page.tsx | Store | default:StoreDetailPage | 151 |
| hrms-mfe | src/app/providers/ClientOnlyProviders.tsx | Provider | ClientOnlyProviders | 10 |
| hrms-mfe | src/app/providers/QueryProvider.tsx | Provider | QueryProvider | 29 |
| hrms-mfe | src/app/stores/[id]/edit/page.tsx | Store | default:StoreEditPage | 575 |
| hrms-mfe | src/app/stores/[id]/page.tsx | Store | default:StoreViewPage | 267 |
| hrms-mfe | src/app/stores/page.tsx | Store | default:StoreManagementPage | 1022 |
| inventory-mfe | app/api/hr/stores/route.ts | Store | GET | 103 |
| inventory-mfe | app/providers/QueryProvider.tsx | Provider | QueryProvider | 24 |
| sales-mfe | app/providers/QueryProvider.tsx | Provider | QueryProvider | 24 |
| sales-mfe | app/retail/stores/page.tsx | Store | default:StoreManagementPage | 193 |
| shared | src/contexts/TenantContext.tsx | Context | TenantProvider, useTenantContext, useTenantId, useTenantIdSafe | 463 |
| shared | src/providers/PermissionProvider.tsx | Provider | PermissionProvider | 41 |
| shared | src/stores/authStore.ts | Store | User, useAuthStore, syncAuthFromBrowserStorageIfNeeded, useAuth | 465 |
| shared | src/stores/index.ts | Store |  | 14 |
| shared | src/stores/timer-store.ts | Store | ActiveTimerState, useTimerStore | 25 |
| shell | app/providers/QueryProvider.tsx | Provider | QueryProvider | 29 |
| shell | app/stores/[...path]/page.tsx | Store | default:StoresCatchAllPage | 6 |
| shell | app/stores/page.tsx | Store | default:StoresRedirect | 7 |
| shell | context/NotificationContext.tsx | Context | NotificationProvider, useNotificationContext | 125 |
| shell | contexts/ThemeContext.tsx | Context | ThemeProvider, useTheme | 151 |
| shell | contexts/ThemeManagerContext.tsx | Context | ThemeManagerProvider, useThemeManager, useThemeStyles, ThemedElement | 213 |
| shell | providers/WorkforceMockProvider.tsx | Provider | workforceMockProvider, WorkforceMockProvider | 460 |

### Files with useQuery / useMutation

Total: **89** files use React Query.

- useQuery only: 73
- useMutation only: 12
- Both: 4

---

## REPORT 6 — Domain Real vs Mock vs Skeleton

| Domain | Total Files | Pages | API Calls | Mock-Heavy (≥2) | Real% | Mock% |
|---|---:|---:|---:|---:|---:|---:|
| HRMS / Employees / Attendance | 648 | 226 | 335 | 52 | 92% | 8% |
| Shell / Navigation / Layout | 504 | 189 | 176 | 37 | 93% | 7% |
| Finance / Accounting | 214 | 123 | 38 | 27 | 87% | 13% |
| Inventory / Stock / Warehouse | 210 | 128 | 9 | 45 | 79% | 21% |
| POS / Sales / Billing | 181 | 87 | 18 | 20 | 89% | 11% |
| Admin / User Management | 148 | 62 | 43 | 5 | 97% | 3% |
| CRM / Customers / Leads | 129 | 71 | 9 | 10 | 92% | 8% |
| Other | 101 | 0 | 26 | 1 | 99% | 1% |
| Auth & Auth Guards | 64 | 14 | 40 | 8 | 88% | 13% |
| Procurement / Vendors / PO | 15 | 4 | 1 | 0 | 100% | 0% |
| JTS / Tasks / Escalations | 11 | 0 | 0 | 0 | 100% | 0% |
| Analytics / Reports / Charts | 9 | 5 | 1 | 2 | 78% | 22% |
| Settings / Configuration | 3 | 0 | 0 | 0 | 100% | 0% |
| Notifications / Alerts | 3 | 0 | 3 | 0 | 100% | 0% |
| Payroll | 1 | 1 | 0 | 1 | 0% | 100% |

---

## REPORT 7 — Disconnected & Orphaned Features

_Heuristic: page files with zero API calls AND zero useQuery/useMutation AND mock_signals ≥ 1 — likely built UI not yet connected to backend._

| MFE | URL | File | Lines | Mock Indicators |
|---|---|---|---:|---:|
| shell | `/notifications/scheduling` | app/notifications/scheduling/page.tsx | 621 | 4 |
| shell | `/notifications/templates` | app/notifications/templates/page.tsx | 513 | 4 |
| sales-mfe | `/sales/quotes/[id]/edit` | app/sales/quotes/[id]/edit/page.tsx | 570 | 4 |
| inventory-mfe | `/erp/config` | app/erp/config/page.tsx | 531 | 4 |
| inventory-mfe | `/erp/logs` | app/erp/logs/page.tsx | 499 | 4 |
| inventory-mfe | `/erp/mapping` | app/erp/mapping/page.tsx | 369 | 4 |
| inventory-mfe | `/inventory/low-stock` | app/inventory/low-stock/page.tsx | 512 | 4 |
| inventory-mfe | `/inventory/reports` | app/inventory/reports/page.tsx | 658 | 4 |
| inventory-mfe | `/inventory/search` | app/inventory/search/page.tsx | 602 | 4 |
| financial-mfe | `/financial/treasury/[id]` | app/financial/treasury/[id]/page.tsx | 725 | 4 |
| admin-mfe | `/employees/[id]/edit` | app/employees/[id]/edit/page.tsx | 369 | 4 |
| shell | `/auth/roles` | app/auth/roles/page.tsx | 361 | 3 |
| shell | `/auth/users` | app/auth/users/page.tsx | 235 | 3 |
| shell | `/monitoring/alerts` | app/monitoring/alerts/page.tsx | 396 | 3 |
| shell | `/monitoring/logs` | app/monitoring/logs/page.tsx | 293 | 3 |
| shell | `/notifications/history` | app/notifications/history/page.tsx | 287 | 3 |
| shell | `/notifications/integration` | app/notifications/integration/page.tsx | 329 | 3 |
| shell | `/notifications/reports` | app/notifications/reports/page.tsx | 292 | 3 |
| shell | `/notifications/send` | app/notifications/send/page.tsx | 415 | 3 |
| shell | `/notifications/settings` | app/notifications/settings/page.tsx | 550 | 3 |
| sales-mfe | `/orders/[id]` | app/orders/[id]/page.tsx | 336 | 3 |
| sales-mfe | `/pos/billing` | app/pos/billing/page.tsx | 680 | 3 |
| sales-mfe | `/pos/lab-jobs/[id]` | app/pos/lab-jobs/[id]/page.tsx | 458 | 3 |
| sales-mfe | `/pos/payment` | app/pos/payment/page.tsx | 513 | 3 |
| sales-mfe | `/pos/returns` | app/pos/returns/page.tsx | 601 | 3 |
| sales-mfe | `/returns` | app/returns/page.tsx | 377 | 3 |
| sales-mfe | `/sales/invoices` | app/sales/invoices/page.tsx | 1257 | 3 |
| sales-mfe | `/sales/orders/create` | app/sales/orders/create/page.tsx | 845 | 3 |
| sales-mfe | `/sales/products` | app/sales/products/page.tsx | 607 | 3 |
| sales-mfe | `/sales/quotes/[id]` | app/sales/quotes/[id]/page.tsx | 622 | 3 |
| inventory-mfe | `/assets/reports` | app/assets/reports/page.tsx | 411 | 3 |
| inventory-mfe | `/erp/analytics` | app/erp/analytics/page.tsx | 425 | 3 |
| inventory-mfe | `/erp/mobile` | app/erp/mobile/page.tsx | 464 | 3 |
| inventory-mfe | `/erp` | app/erp/page.tsx | 590 | 3 |
| inventory-mfe | `/erp/reports` | app/erp/reports/page.tsx | 399 | 3 |
| inventory-mfe | `/erp/sync` | app/erp/sync/page.tsx | 447 | 3 |
| inventory-mfe | `/inventory/adjustments` | app/inventory/adjustments/page.tsx | 953 | 3 |
| inventory-mfe | `/inventory/assembly` | app/inventory/assembly/page.tsx | 992 | 3 |
| inventory-mfe | `/inventory/barcode` | app/inventory/barcode/page.tsx | 952 | 3 |
| inventory-mfe | `/inventory/categories` | app/inventory/categories/page.tsx | 701 | 3 |
| inventory-mfe | `/inventory/compliance` | app/inventory/compliance/page.tsx | 1093 | 3 |
| inventory-mfe | `/inventory/cycle-count` | app/inventory/cycle-count/page.tsx | 951 | 3 |
| inventory-mfe | `/inventory/forecasting` | app/inventory/forecasting/page.tsx | 913 | 3 |
| inventory-mfe | `/inventory/mobile` | app/inventory/mobile/page.tsx | 567 | 3 |
| inventory-mfe | `/inventory/purchase-orders` | app/inventory/purchase-orders/page.tsx | 939 | 3 |
| inventory-mfe | `/inventory/serial-numbers` | app/inventory/serial-numbers/page.tsx | 998 | 3 |
| inventory-mfe | `/inventory/stock-movement` | app/inventory/stock-movement/page.tsx | 923 | 3 |
| inventory-mfe | `/inventory/supplier-performance` | app/inventory/supplier-performance/page.tsx | 974 | 3 |
| inventory-mfe | `/inventory/suppliers` | app/inventory/suppliers/page.tsx | 682 | 3 |
| inventory-mfe | `/inventory/transfers` | app/inventory/transfers/page.tsx | 966 | 3 |
| inventory-mfe | `/inventory/valuation` | app/inventory/valuation/page.tsx | 914 | 3 |
| inventory-mfe | `/inventory/warehouse` | app/inventory/warehouse/page.tsx | 841 | 3 |
| hrms-mfe | `/employees/onboarding/step4` | src/app/employees/onboarding/step4/page.tsx | 697 | 3 |
| hrms-mfe | `/hr/departments` | src/app/hr/departments/page.tsx | 608 | 3 |
| hrms-mfe | `/payroll/payslips/send/all` | src/app/payroll/payslips/send/all/page.tsx | 547 | 3 |
| hrms-mfe | `/performance/admin` | src/app/performance/admin/page.tsx | 524 | 3 |
| hrms-mfe | `/recruitment/interviews/schedule` | src/app/recruitment/interviews/schedule/page.tsx | 673 | 3 |
| hrms-mfe | `/recruitment/settings` | src/app/recruitment/settings/page.tsx | 710 | 3 |
| hrms-mfe | `/stores` | src/app/stores/page.tsx | 1022 | 3 |
| hrms-mfe | `/training/create` | src/app/training/create/page.tsx | 925 | 3 |
| financial-mfe | `/financial/chart-of-accounts` | app/financial/chart-of-accounts/page.tsx | 3692 | 3 |
| financial-mfe | `/financial/payroll` | app/financial/payroll/page.tsx | 349 | 3 |
| financial-mfe | `/financial/treasury/edit/[id]` | app/financial/treasury/edit/[id]/page.tsx | 334 | 3 |
| admin-mfe | `/platform/companies/[companyId]/billing` | app/platform/companies/[companyId]/billing/page.tsx | 292 | 3 |
| admin-mfe | `/platform/companies/new` | app/platform/companies/new/page.tsx | 714 | 3 |
| admin-mfe | `/reports/[id]` | app/reports/[id]/page.tsx | 298 | 3 |
| shell | `/auth/activity` | app/auth/activity/page.tsx | 239 | 2 |
| shell | `/auth/profile` | app/auth/profile/page.tsx | 268 | 2 |
| shell | `/auth/register` | app/auth/register/page.tsx | 548 | 2 |
| shell | `/auth/security` | app/auth/security/page.tsx | 402 | 2 |
| shell | `/forgot-password` | app/forgot-password/page.tsx | 337 | 2 |
| shell | `/monitoring/applications` | app/monitoring/applications/page.tsx | 268 | 2 |
| shell | `/monitoring/dashboard` | app/monitoring/dashboard/page.tsx | 223 | 2 |
| shell | `/monitoring/database` | app/monitoring/database/page.tsx | 314 | 2 |
| shell | `/monitoring/infrastructure` | app/monitoring/infrastructure/page.tsx | 457 | 2 |
| shell | `/monitoring/performance` | app/monitoring/performance/page.tsx | 356 | 2 |
| shell | `/monitoring/reports` | app/monitoring/reports/page.tsx | 325 | 2 |
| shell | `/monitoring/settings` | app/monitoring/settings/page.tsx | 291 | 2 |
| shell | `/notifications/history/[id]` | app/notifications/history/[id]/page.tsx | 508 | 2 |
| shell | `/procurement/purchase-orders/create` | app/procurement/purchase-orders/create/page.tsx | 746 | 2 |

Total orphans flagged: **468** (showing top 80 by mock-signal count)

---

## REPORT 8 — Forms Inventory

_Files with `Form` in name OR `useForm` (react-hook-form) OR `yupResolver`/`zodResolver`._

| MFE | File | Lines | API Calls | Mock Signals |
|---|---|---:|---:|---:|
| admin-mfe | lib/platform-super-admin-token.ts | 25 | 0 | 0 |
| financial-mfe | features/vendor/components/steps/BasicDetails.tsx | 44 | 0 | 0 |
| financial-mfe | features/vendor/components/steps/BusinessTerms.tsx | 39 | 0 | 0 |
| financial-mfe | features/vendor/components/steps/ContactDetails.tsx | 36 | 0 | 0 |
| financial-mfe | features/vendor/components/steps/SupplyDetails.tsx | 48 | 0 | 0 |
| financial-mfe | features/vendor/components/steps/SystemConfig.tsx | 45 | 0 | 0 |
| financial-mfe | features/vendor/components/VendorForm.tsx | 142 | 0 | 0 |
| hrms-mfe | src/app/performance/me/PerformanceMeTrendsChart.tsx | 33 | 0 | 0 |
| hrms-mfe | src/app/roster/workforce/components/PerformanceTab.tsx | 177 | 0 | 2 |
| hrms-mfe | src/app/roster/workforce/utils/dataTransformers.ts | 214 | 0 | 0 |
| hrms-mfe | src/core/api/performanceReadsApi.ts | 61 | 0 | 0 |
| hrms-mfe | src/lib/jts-formatters.ts | 71 | 0 | 0 |
| hrms-mfe | src/lib/types/performance.types.ts | 161 | 0 | 0 |
| sales-mfe | components/pos/AddCustomerForm.tsx | 122 | 0 | 0 |
| sales-mfe | components/pos/PrescriptionForm.tsx | 327 | 0 | 0 |
| shared | src/components/forms/form-field.tsx | 112 | 0 | 0 |
| shared | src/lib/format-attendance.ts | 58 | 0 | 0 |
| shared | src/lib/performance-monitor.ts | 206 | 1 | 0 |
| shared | src/utils/field-transformer.ts | 112 | 0 | 0 |
| shell | app/auth/login/LoginForm.tsx | 569 | 0 | 2 |
| shell | components/dashboard/SalesEntryForm.tsx | 283 | 0 | 1 |
| shell | components/ui/ResponsiveForm.tsx | 393 | 0 | 0 |
| shell | core/api/shellAuthFormsApi.ts | 50 | 3 | 0 |
| shell | lib/performance.ts | 210 | 0 | 2 |
| shell | lib/shell-bff-dashboard-top-performers-proxy.ts | 195 | 1 | 1 |
| shell | widgets/PerformanceGamifiedWidget.tsx | 370 | 0 | 2 |
| shell | widgets/PerformanceMiniCard.tsx | 125 | 0 | 0 |

Total form files: **27**

---

## REPORT 9 — Shared Component Library (packages/shared/src)

| File | Type | Exports | Lines |
|---|---|---|---:|
| api/customers.ts | API | CustomerType, Gender, CustomerActivityStatus, CustomerInput, Customer, fetchCustomers, fetchCustomer | 195 |
| api/journalEntry.ts | API | JournalEntryType, JournalEntryStatus, JournalLine, JournalEntry, fetchJournalEntries, fetchJournalEn | 171 |
| api/products.ts | API | ProductStatus, Product, fetchProducts, fetchProductById | 126 |
| components/AIChatbot.tsx | Component | default:AIChatbot, Message | 661 |
| components/auth/PermissionWrapper.tsx | Component | PermissionWrapper, PermissionWrapperProps | 50 |
| components/auth/ProtectedByPermissions.tsx | Component | ProtectedByPermissionsProps, ProtectedByPermissions | 111 |
| components/ErrorBoundary.tsx | Component | ErrorBoundary | 85 |
| components/forms/form-field.tsx | Component | TextFieldProps, TextareaFieldProps, TextField, TextareaField | 112 |
| components/forms/index.ts | Component |  | 3 |
| components/GlobalThemeToggle.tsx | Component | GlobalThemeToggle, SimpleGlobalThemeToggle | 80 |
| components/HiddenAdminAccess.tsx | Component | HiddenAdminAccess | 285 |
| components/index.ts | Component | ErrorBoundary, GlobalThemeToggle, SimpleGlobalThemeToggle, OptimizedImage, AvatarImage, HeroImage, H | 9 |
| components/jts/escalation-badge.tsx | Component | EscalationLevel, EscalationBadgeProps, EscalationBadge | 62 |
| components/jts/index.ts | Component |  | 6 |
| components/jts/sla-indicator.tsx | Component | SLAStatus, SLAIndicatorProps, SLAChipProps, SLAIndicator, SLAChip | 176 |
| components/jts/status-badge.tsx | Component | TaskStatus, StatusBadgeProps, StatusBadge | 71 |
| components/jts/task-table.tsx | Component | TaskRow, TaskTableProps, TaskTable | 296 |
| components/layout/index.ts | Component | UnifiedLayout | 7 |
| components/layout/UnifiedLayout.tsx | Component | UnifiedLayout | 83 |
| components/navigation/CrossModuleLink.tsx | Component | CrossModuleLink | 46 |
| components/navigation/index.ts | Component | CrossModuleLink, UnifiedSidebar | 8 |
| components/navigation/UnifiedSidebar.tsx | Component | UnifiedSidebar | 252 |
| components/OptimizedImage.tsx | Component | OptimizedImage, AvatarImage, HeroImage | 175 |
| components/ui/badge.tsx | Component | BadgeProps, Badge | 35 |
| components/ui/button-variants.ts | Component | buttonVariants | 39 |
| components/ui/Button.tsx | Component | ButtonProps, Button | 77 |
| components/ui/card.tsx | Component | CardProps, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter | 70 |
| components/ui/checkbox.tsx | Component | Checkbox | 31 |
| components/ui/DatePicker.tsx | Component | DatePickerProps, DatePicker | 96 |
| components/ui/DateTimePicker.tsx | Component | DateTimePickerProps, DateTimePicker | 85 |
| components/ui/index.ts | Component | Button, buttonVariants, ButtonProps, Input, Label, Card, CardHeader, CardFooter, CardTitle, CardDesc | 28 |
| components/ui/input.tsx | Component | InputProps, Input | 53 |
| components/ui/label.tsx | Component | Label | 24 |
| components/ui/Modal.tsx | Component | ModalProps, Modal | 115 |
| components/ui/page-transition.tsx | Component | PageTransitionProps, PageTransition | 54 |
| components/ui/select.tsx | Component | Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectLabel, SelectItem, SelectSepar | 192 |
| components/ui/Table.tsx | Component | Column, TableProps, Table | 137 |
| components/ui/tabs.tsx | Component | Tabs, TabsList, TabsTrigger, TabsContent | 56 |
| components/ui/TimePicker.tsx | Component | TimePickerProps, TimePicker | 77 |
| config/cache-config.ts | Config | default:CACHE_CONFIG, CACHE_CONFIG, CACHE_INVALIDATION_RULES, getCacheConfig, getCacheInvalidationTa | 236 |
| config/rate-limit-config.ts | Config | default:RATE_LIMIT_CONFIG, RATE_LIMIT_CONFIG, ROLE_MULTIPLIERS, applyRoleMultiplier, getRateLimitCon | 216 |
| config/routes.ts | Config | RouteConfig, ROUTE_CONFIG, getRoutesForRole, hasRouteAccess, getRouteByPath | 449 |
| contexts/TenantContext.tsx | Context | TenantProvider, useTenantContext, useTenantId, useTenantIdSafe | 463 |
| design/index.ts | Theme |  | 3 |
| design/tokens.ts | Theme | tokens, statusColorMap, slaColorMap, performanceColorMap | 98 |
| hooks/index.ts | Hook |  | 8 |
| hooks/useAuth.ts | Hook | AuthState, useAuth | 54 |
| hooks/useAuthClient.ts | Hook | useAuthClient, AuthState | 39 |
| hooks/useAuthReady.ts | Hook | useAuthReady | 60 |
| hooks/useAuthReadyClient.ts | Hook | useAuthReadyClient | 21 |
| hooks/useCustomers.ts | Hook | customersQueryKeys, useCustomers, useCustomer, useCreateCustomer, useDeleteCustomer, Customer, Custo | 70 |
| hooks/useGlobalTheme.ts | Hook | useGlobalTheme | 149 |
| hooks/useLazyLoad.ts | Hook | useLazyLoad, preloadComponent | 37 |
| hooks/useOptimizedFetch.ts | Hook | useOptimizedFetch | 104 |
| hooks/usePermissions.ts | Hook | usePermissions | 47 |
| hooks/useProducts.ts | Hook | productsQueryKeys, useProducts, useProduct, Product | 42 |
| index.ts | Other | useGlobalTheme, useLazyLoad, useOptimizedFetch, useAuthReady, useAuthReadyClient, usePermissions, us | 115 |
| lib/api-cache.ts | Util | default:apiCache, apiCache, cachedFetch | 142 |
| lib/api-client.ts | Util | default:apiClient, apiUtils, checkAPIHealth, apiClient | 563 |
| lib/api-error-classifier.test.ts | Util |  | 32 |
| lib/api-error-classifier.ts | Util | ClassifiedError, classifyError, isNetworkError, isRetryableError | 193 |
| lib/api-error-handler.ts | Util | ErrorHandlerOptions, handleApiError, processApiResponse | 158 |
| lib/api-response-handler.ts | Util | ResponseHandlerOptions, handleApiResponse, processSuccessResponse | 134 |
| lib/attendance-request-sanitize.ts | Util | stripEmptyStringGpsFields | 16 |
| lib/auth-redirect.ts | Util | getShellLoginUrl, redirectToShellLogin, isTokenFormatValid, validateJWTToken | 306 |
| lib/auth/hrmsAppBasePath.ts | Util | getHrmsAppBasePath | 21 |
| lib/auth/refreshManager.ts | Util | RefreshFailureReason, RefreshResult, extractAccessTokenFromRefreshPayload, extractRefreshTokenFromRe | 207 |
| lib/auth/tokenManager.ts | Util | ACCESS_TOKEN_STORAGE_KEYS, getAccessToken, getAccessTokenForCrossOriginHandoff, setAccessToken, getR | 185 |
| lib/backend-token-exchange.ts | Util | exchangeCodeForTokens, hasExchangeCode, getExchangeCode, removeExchangeCodeFromUrl | 122 |
| lib/browser-api-headers.ts | Util | getBrowserApiHeaders | 51 |
| lib/cache-manager.ts | Util | CacheOptions, CacheStats, RedisCache, MemoryCache, MultiTierCache, CACHE_TTL, CACHE_PREFIX | 558 |
| lib/circuit-breaker.ts | Util | default:CircuitBreaker, CircuitState, CircuitBreakerConfig, CircuitBreakerStats, CircuitBreakerError | 320 |
| lib/cross-module-navigation.ts | Util | getModuleUrl, buildModuleUrl, buildModuleAbsoluteUrl, navigateToModule, getModuleReferrer, navigateB | 270 |
| lib/fetch-with-browser-auth.ts | Util | fetchWithBrowserAuth | 37 |
| lib/format-attendance.ts | Util | toDisplayTime, toDisplayLocation, safeAttendanceDisplay | 58 |
| lib/hrms-nav-access.ts | Util | NavTier, NavUserLike, getNavTierFromRole, getNavTier, getNavTierForUser, canSeeNavItem | 120 |
| lib/index.ts | Util | apiClient, apiUtils, checkAPIHealth | 21 |
| lib/jts/build-task-list-query.ts | Util | TaskListFilterInput, appendTaskListFilters | 58 |
| lib/jts/domain-contract.ts | Util | JTS_TASK_STATUSES, JtsTaskStatus, JTS_TASK_PRIORITIES, JtsTaskPriority, JTS_TASK_SOURCES, JtsTaskSou | 349 |
| lib/jts/index.ts | Util | resolveJtsBaseUrl, appendTaskListFilters, type TaskListFilterInput, JTS_DEFAULT_TRANSITION_MATRIX, f | 18 |
| lib/jts/permission-matrix.ts | Util | JTS_DEFAULT_PERMISSION_MATRIX, isActionAllowed, mergePermissionMatrix | 125 |
| lib/jts/resolve-jts-base-url.ts | Util | resolveJtsBaseUrl | 23 |
| lib/jts/transition-guards.ts | Util | JtsTransitionRule, JTS_DEFAULT_TRANSITION_MATRIX, CanTransitionContext, findTransitionRules, canTran | 96 |
| lib/migration-helpers.ts | Util | getAuthToken, getUser, getRefreshToken, isAuthenticated, waitForAuthReady | 73 |
| lib/navigation-sdk.ts | Util | NavigationIntent, MFEModule, NavigationContext, NavigationEvent, NAV_PARAMS, NavigationContextManage | 581 |
| lib/performance-monitor.ts | Util | default:performanceMonitor, PerformanceMetrics, performanceMonitor | 206 |
| lib/permission-sync.ts | Util | refreshEffectivePermissionsFromBackend, ensureEffectivePermissionsLoaded | 135 |
| lib/permissions.test.ts | Util |  | 139 |
| lib/permissions.ts | Util | parseEffectiveCodesFromPermissionPayload, parsePermRevFromPermissionPayload, parseEffectiveCodesFrom | 452 |
| lib/rate-limiter.ts | Util | RateLimitConfig, RateLimitResult, RedisRateLimiter, MemoryRateLimiter, MultiTierRateLimiter, getRate | 338 |
| lib/rbac.test.ts | Util |  | 14 |
| lib/rbac.ts | Util | PermissionAction, PermissionResource, Permission, UserRole, getPermissionsForRole, canAccess | 57 |
| lib/redis-client.ts | Util | getRedisClient, isRedisConnected, closeRedis, testRedisConnection | 131 |
| lib/report-hub-catalog.ts | Util | ReportHubPresentation, ReportHubCatalogEntry, REPORT_HUB_CATALOG, reportHubShellPath | 133 |
| lib/request-queue.ts | Util | default:RequestQueue, RequestPriority, QueuedRequest, QueueStats, RequestQueue, getGlobalQueue, enqu | 297 |
| lib/secure-token-transfer.ts | Util | storeTokenWithCode, exchangeCodeForToken, removeCodeFromUrl, hasCodeInUrl, getCodeFromUrl | 205 |
| lib/sentry-config.ts | Util | initSentry | 56 |
| lib/service-worker.ts | Util | registerServiceWorker, unregisterServiceWorker | 234 |
| lib/shell-referrer-from-permissions.ts | Util | BrowserStoredUser, hydrateUserPermissionsFromBrowserStorage, resolveShellReferrerUrl, isShellMfeRedi | 109 |
| lib/tenant-resolver.test.ts | Util |  | 21 |
| lib/tenant-resolver.ts | Util | TenantInfo, TenantResolutionError, TenantResolverError, normalizeTenantIdValue, extractTenantIdFromC | 257 |
| lib/token-transfer.ts | Util | getTokenBroadcastChannel, transferTokenToMFE, receiveTokenFromMFE | 216 |
| middleware/cache-middleware.ts | Middleware | default:createCacheMiddleware, CacheControl, CacheMiddlewareOptions, createCacheMiddleware, cacheStr | 254 |
| middleware/rate-limit-middleware.ts | Middleware | default:createRateLimitMiddleware, RateLimitMiddlewareOptions, createRateLimitMiddleware, rateLimitS | 136 |
| providers/PermissionProvider.tsx | Provider | PermissionProvider | 41 |
| services/dashboard/index.ts | Service | WidgetRegistry, initializeDefaultWidgets, DashboardWidget | 9 |
| services/dashboard/widget-registry.ts | Service | DashboardWidget, WidgetRegistry, initializeDefaultWidgets | 190 |
| services/index.ts | Service |  | 4 |
| services/organization/cache.service.ts | Service | CacheEntry, OrganizationCacheService | 234 |
| services/organization/department.service.ts | Service | DepartmentService | 356 |
| services/organization/employee.service.ts | Service | EmployeeService | 460 |
| services/organization/hierarchy.service.ts | Service | HierarchyService | 480 |
| services/organization/index.ts | Service | DepartmentService, EmployeeService, HierarchyService, OrganizationValidationService, OrganizationCac | 27 |
| services/organization/types.ts | Service | Department, Employee, OrgNode, OrgHierarchy, ValidationResult, DepartmentCreateData, EmployeeCreateD | 133 |
| services/organization/validation.service.ts | Service | OrganizationValidationService | 338 |
| stores/authStore.ts | Store | User, useAuthStore, syncAuthFromBrowserStorageIfNeeded, useAuth | 465 |
| stores/index.ts | Store |  | 14 |
| stores/timer-store.ts | Store | ActiveTimerState, useTimerStore | 25 |
| themes/defaultTheme.ts | Theme | defaultTheme, themePresets | 178 |
| themes/index.ts | Theme | cssVariableManager | 10 |
| themes/ThemeProvider.tsx | Theme | ThemeProvider, useTheme, useThemeColors, useThemeBranding | 204 |
| themes/themeService.ts | Theme | ThemeService, themeService | 201 |
| themes/types.ts | Theme | TenantTheme, ThemeColors, ThemeBranding, ThemeTypography, ThemeContextValue, ThemePreset | 96 |
| types/index.ts | Types |  | 5 |
| types/module.ts | Types | ModuleType | 8 |
| utils/attendance-work-profile.ts | Util | WORK_MODES, WorkMode, ATTENDANCE_POLICIES, AttendancePolicy, WORK_MODE_LABELS, ATTENDANCE_POLICY_LAB | 75 |
| utils/cn.ts | Util | cn | 7 |
| utils/cssVariables.ts | Util | CSSVariableManager, cssVariableManager | 235 |
| utils/exportCsv.ts | Util | downloadCSV | 34 |
| utils/field-transformer.ts | Util | default:transformOnboardingData, transformWorkDetails, transformStatutoryInfo, transformBankAccount, | 112 |
| utils/index.ts | Util | cn, downloadCSV | 8 |
| utils/phone-utils.ts | Util | formatPhoneNumber, validatePhoneNumber, getPhoneDigits, isInternationalFormat, toInternationalFormat | 131 |
| utils/react-optimization.ts | Util | memoizeComponent, useExpensiveComputation, useStableCallback, useDebounce, useThrottle | 80 |

Total shared files: **133**

---

## REPORT 10 — Hidden Gems

_Files with high API call count (≥5) — these are heavyweight service modules likely doing more than the UI exposes._

| MFE | File | API Calls | Lines |
|---|---|---:|---:|
| financial-mfe | app/reports/hooks/useReportsQueries.ts | 21 | 242 |
| shell | app/dashboard/page.tsx | 11 | 2003 |
| shell | hooks/useTenantManagement.ts | 9 | 175 |
| admin-mfe | hooks/useAdminReads.ts | 9 | 111 |
| shared | src/themes/themeService.ts | 8 | 201 |
| shell | lib/auth-service.ts | 8 | 583 |
| hrms-mfe | src/app/api/hrms/dashboard/stats/route.ts | 6 | 318 |
| financial-mfe | app/financial/accounts-receivable/page.tsx | 6 | 1515 |
| hrms-mfe | src/app/api/roster/route.ts | 5 | 577 |
| hrms-mfe | src/app/hr/time-tracking/page.tsx | 5 | 800 |

_Also: files with 50+ exports — likely barrel modules that may re-export disconnected features._

| MFE | File | Export Count | Lines |
|---|---|---:|---:|
| hrms-mfe | src/core/api/index.ts | 144 | 158 |
| shared | src/index.ts | 73 | 115 |

---

## REPORT 11 — Technical Debt & Inconsistencies

### 11A — Validation libraries (yup vs zod)

- **yup users**: 0 files
- **zod users**: 1 files

| MFE | yup | zod |
|---|---:|---:|
| shared | 0 | 0 |
| shell | 0 | 0 |
| admin-mfe | 0 | 0 |
| crm-mfe | 0 | 0 |
| financial-mfe | 0 | 1 |
| hrms-mfe | 0 | 0 |
| inventory-mfe | 0 | 0 |
| sales-mfe | 0 | 0 |

### 11B — Naming inconsistencies

Already identified earlier in this session:
- `Customer` interface: was duplicated across 9 files (consolidated to shared)
- `Employee` interface: duplicated across 17 files (canonical exists in shared/services/organization/types.ts but unused)
- `Vendor` interface: 4 definitions, none canonical
- `JournalEntry` interface: was duplicated across 3 files (consolidated to shared)
- `getApiBaseUrl` / `getBackendApiUrl`: 3 duplicate definitions (hrms-mfe, financial-mfe, sales-mfe)
- `getApiUrl(endpoint)`: 4 duplicate definitions (hrms-mfe, sales-mfe, crm-mfe, admin-mfe)

### 11C — Duplicate components

Files with the same basename in 2+ packages:

| Basename | Count | Packages |
|---|---:|---|
| loading.tsx | 17 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| eslint.config.mjs | 8 | shared, shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| badge.tsx | 8 | shared, shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| card.tsx | 8 | shared, shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| input.tsx | 8 | shared, shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| label.tsx | 8 | shared, shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| middleware.ts | 8 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| _app.js | 8 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| _error.js | 8 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| GlobalThemeToggle.tsx | 7 | shared, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| checkbox.tsx | 7 | shared, shell, crm-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| select.tsx | 7 | shared, shell, crm-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| tabs.tsx | 7 | shared, shell, crm-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| error.tsx | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| not-found.tsx | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| QueryProvider.tsx | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| AdminLayout.tsx | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| Layout.tsx | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| button.tsx | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| queryKeys.ts | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| utils.ts | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| next.config.js | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| postcss.config.js | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| server.js | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| tailwind.config.js | 7 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| textarea.tsx | 6 | shell, crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe |
| queryDefaults.ts | 6 | shell, crm-mfe, sales-mfe, inventory-mfe, financial-mfe, admin-mfe |
| GlobalThemeProvider.tsx | 6 | crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| NavigationContextHandler.tsx | 6 | crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |
| navigation-helpers.ts | 6 | crm-mfe, sales-mfe, inventory-mfe, hrms-mfe, financial-mfe, admin-mfe |

### 11D — Missing error handling

Files with API calls but no detected error handler (no try/catch, no .catch). Run grep separately to verify; rough indicator: api_call_count > 0 AND no occurrence of `catch` in source.

### 11E — Missing loading states

Files using useQuery without referencing `isLoading` (heuristic).

### 11F — Missing auth guards on routes

Pages with no detected auth guard: **893**

| MFE | URL | File |
|---|---|---|
| shell | `/access-denied` | app/access-denied/page.tsx |
| shell | `/activity` | app/activity/page.tsx |
| shell | `/admin/activities` | app/admin/activities/page.tsx |
| shell | `/admin/analytics` | app/admin/analytics/page.tsx |
| shell | `/admin/audit` | app/admin/audit/page.tsx |
| shell | `/admin/backup` | app/admin/backup/page.tsx |
| shell | `/admin/modules` | app/admin/modules/page.tsx |
| shell | `/admin` | app/admin/page.tsx |
| shell | `/admin/settings` | app/admin/settings/page.tsx |
| shell | `/admin/users` | app/admin/users/page.tsx |
| shell | `/analytics` | app/analytics/page.tsx |
| shell | `/api-health` | app/api-health/page.tsx |
| shell | `/api-tester` | app/api-tester/page.tsx |
| shell | `/attendance/[...path]` | app/attendance/[...path]/page.tsx |
| shell | `/attendance/list` | app/attendance/list/page.tsx |
| shell | `/attendance` | app/attendance/page.tsx |
| shell | `/attendance/reports` | app/attendance/reports/page.tsx |
| shell | `/audit/[...path]` | app/audit/[...path]/page.tsx |
| shell | `/audit` | app/audit/page.tsx |
| shell | `/auth/2fa` | app/auth/2fa/page.tsx |
| shell | `/auth/activity` | app/auth/activity/page.tsx |
| shell | `/auth/analytics` | app/auth/analytics/page.tsx |
| shell | `/auth/forgot-password` | app/auth/forgot-password/page.tsx |
| shell | `/auth/login` | app/auth/login/page.tsx |
| shell | `/auth/profile` | app/auth/profile/page.tsx |
| shell | `/auth/register` | app/auth/register/page.tsx |
| shell | `/auth/roles` | app/auth/roles/page.tsx |
| shell | `/auth/security` | app/auth/security/page.tsx |
| shell | `/auth/users` | app/auth/users/page.tsx |
| shell | `/benefits/[...path]` | app/benefits/[...path]/page.tsx |
| shell | `/benefits/list` | app/benefits/list/page.tsx |
| shell | `/benefits` | app/benefits/page.tsx |
| shell | `/catalog/products` | app/catalog/products/page.tsx |
| shell | `/compliance/[...path]` | app/compliance/[...path]/page.tsx |
| shell | `/compliance` | app/compliance/page.tsx |
| shell | `/compliance/policies` | app/compliance/policies/page.tsx |
| shell | `/compliance/reports` | app/compliance/reports/page.tsx |
| shell | `/crm/[...path]` | app/crm/[...path]/page.tsx |
| shell | `/crm/appointments/calendar` | app/crm/appointments/calendar/page.tsx |
| shell | `/crm` | app/crm/page.tsx |
| shell | `/customer/orders` | app/customer/orders/page.tsx |
| shell | `/customer/wallet` | app/customer/wallet/page.tsx |
| shell | `/customer-dashboard` | app/customer-dashboard/page.tsx |
| shell | `/dashboard/admin` | app/dashboard/admin/page.tsx |
| shell | `/dashboard/employee` | app/dashboard/employee/page.tsx |
| shell | `/dashboard/finance` | app/dashboard/finance/page.tsx |
| shell | `/dashboard/finance-head` | app/dashboard/finance-head/page.tsx |
| shell | `/dashboard/finance-manager` | app/dashboard/finance-manager/page.tsx |
| shell | `/dashboard/finance-staff` | app/dashboard/finance-staff/page.tsx |
| shell | `/dashboard/hr` | app/dashboard/hr/page.tsx |
| shell | `/dashboard/hr-head` | app/dashboard/hr-head/page.tsx |
| shell | `/dashboard/hr-manager` | app/dashboard/hr-manager/page.tsx |
| shell | `/dashboard/hr-staff` | app/dashboard/hr-staff/page.tsx |
| shell | `/dashboard/inventory-head` | app/dashboard/inventory-head/page.tsx |
| shell | `/dashboard/manager` | app/dashboard/manager/page.tsx |
| shell | `/dashboard/sales-manager` | app/dashboard/sales-manager/page.tsx |
| shell | `/dashboard/sales-staff` | app/dashboard/sales-staff/page.tsx |
| shell | `/dashboard/store-manager` | app/dashboard/store-manager/page.tsx |
| shell | `/dashboard/store-staff` | app/dashboard/store-staff/page.tsx |
| shell | `/dashboard/superadmin` | app/dashboard/superadmin/page.tsx |

(showing first 60 of 893)

### 11G — console.log presence

Files with console.log: **217**. Total calls: **753**

Top 30 noisiest files:

| MFE | File | Count |
|---|---|---:|
| hrms-mfe | src/features/dashboard/HrmsDashboardPage.tsx | 30 |
| hrms-mfe | src/app/api/hr/departments/route.ts | 26 |
| hrms-mfe | src/app/employees/page.tsx | 26 |
| hrms-mfe | src/app/employees/onboarding/step5/page.tsx | 23 |
| hrms-mfe | src/lib/services/onboarding-api.ts | 16 |
| hrms-mfe | src/app/api/hrms/dashboard/recent-activities/route.ts | 15 |
| hrms-mfe | src/app/api/hrms/dashboard/stats/route.ts | 15 |
| shell | lib/shell-auth-login-proxy.ts | 12 |
| hrms-mfe | src/app/api/hr/stores/route.ts | 11 |
| hrms-mfe | src/app/employees/[id]/edit/page.tsx | 11 |
| shell | components/dashboard/WidgetRenderer.tsx | 9 |
| hrms-mfe | src/app/api/hr/stores/[id]/route.ts | 9 |
| hrms-mfe | src/components/NavigationContextHandler.tsx | 9 |
| shared | src/lib/navigation-sdk.ts | 8 |
| shared | src/lib/redis-client.ts | 8 |
| hrms-mfe | src/app/api/payroll/salary/deductions/route.ts | 8 |
| admin-mfe | app/api/tenants/[id]/route.ts | 8 |
| hrms-mfe | src/app/api/hr/departments/[id]/route.ts | 7 |
| financial-mfe | scripts/test-financial-pl-report.mjs | 7 |
| admin-mfe | app/api/tenants/route.ts | 7 |
| admin-mfe | middleware.ts | 7 |
| shell | app/api/attendance/route.ts | 6 |
| shell | lib/auth-service.ts | 6 |
| shell | widgets/TasksJobsWidget.tsx | 6 |
| crm-mfe | components/NavigationContextHandler.tsx | 6 |
| sales-mfe | components/NavigationContextHandler.tsx | 6 |
| inventory-mfe | components/NavigationContextHandler.tsx | 6 |
| hrms-mfe | src/app/api/employees/[id]/route.ts | 6 |
| hrms-mfe | src/app/api/hr/employees/[id]/assign-role/route.ts | 6 |
| hrms-mfe | src/app/api/hr/employees/[id]/route.ts | 6 |

### 11H — alert() presence (likely placeholder for real UX)

Files with alert(): **206**

| MFE | File | Count |
|---|---|---:|
| financial-mfe | app/financial/chart-of-accounts/page.tsx | 44 |
| hrms-mfe | src/app/employees/page.tsx | 20 |
| sales-mfe | app/sales/orders/create/page.tsx | 16 |
| sales-mfe | app/sales/payments/page.tsx | 13 |
| hrms-mfe | src/app/attendance/AttendanceDashboardClient.tsx | 12 |
| hrms-mfe | src/app/attendance/page.tsx | 12 |
| hrms-mfe | src/app/recruitment/interviews/page.tsx | 11 |
| hrms-mfe | src/app/recruitment/offers/page.tsx | 11 |
| hrms-mfe | src/app/attendance/approvals/page.tsx | 10 |
| hrms-mfe | src/app/attendance/list/page.tsx | 10 |
| hrms-mfe | src/app/recruitment/applications/page.tsx | 10 |
| hrms-mfe | src/app/employees/onboarding/step5/page.tsx | 9 |
| hrms-mfe | src/app/training/create/page.tsx | 9 |
| financial-mfe | app/financial/trial-balance/page.tsx | 9 |
| shell | app/dashboard/page.tsx | 8 |
| inventory-mfe | app/dashboard/page.tsx | 8 |
| inventory-mfe | app/inventory/page.tsx | 8 |
| hrms-mfe | src/app/employees/onboarding/step3/page.tsx | 8 |
| hrms-mfe | src/app/employees/onboarding/step4/page.tsx | 8 |
| hrms-mfe | src/app/recruitment/candidates/search/page.tsx | 8 |
| hrms-mfe | src/app/recruitment/jobs/page.tsx | 8 |
| hrms-mfe | src/app/stores/page.tsx | 8 |
| shell | widgets/CheckInWidget.tsx | 7 |
| inventory-mfe | app/inventory/reports/page.tsx | 7 |
| hrms-mfe | src/app/attendance/reports/page.tsx | 7 |
| hrms-mfe | src/app/compliance/policies/[id]/page.tsx | 7 |
| hrms-mfe | src/app/compliance/policies/create/page.tsx | 7 |
| hrms-mfe | src/app/hr/stores/page.tsx | 7 |
| hrms-mfe | src/app/payroll/self-service/page.tsx | 7 |
| hrms-mfe | src/app/sla/alerts/page.tsx | 7 |
| hrms-mfe | src/app/training/programs/page.tsx | 7 |
| shell | app/monitoring/reports/page.tsx | 6 |
| shell | app/monitoring/settings/page.tsx | 6 |
| shell | components/admin/UserManagement.tsx | 6 |
| hrms-mfe | src/app/attendance/settings/page.tsx | 6 |
| hrms-mfe | src/app/benefits/self-service/page.tsx | 6 |
| hrms-mfe | src/app/compliance/policies/[id]/edit/page.tsx | 6 |
| hrms-mfe | src/app/my-workday/page.tsx | 6 |
| hrms-mfe | src/app/payroll/payslips/send/all/page.tsx | 6 |
| hrms-mfe | src/app/stores/[id]/edit/page.tsx | 6 |
| shell | app/monitoring/alerts/page.tsx | 5 |
| shell | app/monitoring/database/page.tsx | 5 |
| shell | app/monitoring/logs/page.tsx | 5 |
| sales-mfe | app/pos/returns/page.tsx | 5 |
| hrms-mfe | src/app/compliance/assign/page.tsx | 5 |
| hrms-mfe | src/app/incentive/create-performance/page.tsx | 5 |
| hrms-mfe | src/app/letters/[id]/edit/page.tsx | 5 |
| financial-mfe | app/financial/balance-sheet/page.tsx | 5 |
| financial-mfe | app/financial/payroll/page.tsx | 5 |
| shell | app/notifications/history/[id]/page.tsx | 4 |

### 11I — TypeScript escape hatches (`: any`, `as any`, `@ts-ignore`, `@ts-nocheck`)

Files: **294**

| MFE | Files using any/ts-ignore |
|---|---:|
| shared | 28 |
| shell | 65 |
| admin-mfe | 19 |
| crm-mfe | 1 |
| financial-mfe | 19 |
| hrms-mfe | 135 |
| inventory-mfe | 17 |
| sales-mfe | 10 |

### 11J — Dead code / TODOs

Files with TODO/FIXME/HACK: **26**

By package:

| MFE | TODO/FIXME/HACK Files |
|---|---:|
| shared | 0 |
| shell | 1 |
| admin-mfe | 7 |
| crm-mfe | 3 |
| financial-mfe | 0 |
| hrms-mfe | 4 |
| inventory-mfe | 0 |
| sales-mfe | 11 |

---

## REPORT 12 — Feature Completeness Scorecard

_Scoring per page: +1 has real API call, +1 no mock signals, +1 has auth guard, +1 has useQuery (modern data fetching), +1 has error handling pattern (we detect via try/catch presence — see 11D)._

_Pages only. Score /5._

| MFE | URL | Score | API | No Mock | Auth | useQuery | Error |
|---|---|---:|:---:|:---:|:---:|:---:|:---:|
| shell | `/activity` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/attendance/[...path]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/auth/2fa` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/auth/activity` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/auth/analytics` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/auth/forgot-password` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/auth/profile` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/auth/register` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/auth/roles` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/auth/security` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/auth/users` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/catalog/products` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/crm/[...path]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/crm/appointments/calendar` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/customer/wallet` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/finance/invoices` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/financial/[...path]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/forgot-password` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/grocery/batch-expiry` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/grocery/weighted-items` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/hr/[...path]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/hr` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/inventory/[...path]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/leaves/[...path]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/medical/doctors` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/medical/patients` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/modules` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/alerts` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/applications` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/dashboard` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/database` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/infrastructure` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/logs` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/metrics` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/performance` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/reports` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/monitoring/settings` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/notifications/analytics` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/notifications/history/[id]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/notifications/history` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/notifications/integration` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/notifications/reports` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/notifications/scheduling` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/notifications/send` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/notifications/settings` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/notifications/templates` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/optical/lens-wizard` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/optical/lims` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/optical` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/procurement/purchase-orders/create` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/procurement/purchase-orders` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/purchase/[...path]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/qsr/combos` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/qsr/kitchen-display` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/qsr/table-service` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/reports` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/reset-password` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/sales/[...path]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/storefront` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/storefront/products/[id]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/backup` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/branches` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/branding` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/company` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/isolation` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/migration` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/restore` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/roles` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/security` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/users/new` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| shell | `/tenant-admin/settings/users` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/analytics` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/appointments/all` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/appointments` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/appointments/today` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/calendar` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/campaigns/all` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/campaigns/analytics` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/campaigns/email` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/campaigns` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/campaigns/sms` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/campaigns/social` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/communication/compose` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/communication` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/contacts` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/conversion` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/customers/[id]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/customers/add` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/customers/analytics` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/customers/segments` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/family` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/leads/hot` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/leads` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/loyalty/analytics` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/loyalty/members` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/loyalty/offers` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/loyalty` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/loyalty/program` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/loyalty/referral` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/loyalty/rewards` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/loyalty/settings` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/meetings` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/meetings/rooms` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/opportunities` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/pipeline` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/reports/custom` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/reports/export` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/reports/forecasting` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/reports/performance` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/reports/scheduling` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/scoring` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| crm-mfe | `/wallet` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| sales-mfe | `/analytics` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| sales-mfe | `/incentive/dashboard` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| sales-mfe | `/orders/[id]` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| sales-mfe | `/pos/billing` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| sales-mfe | `/pos/dashboard` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |
| sales-mfe | `/pos/gst-invoices` | 0/5 | ✗ | ✗ | ✗ | ✗ | ✗ |

_(Showing 120 lowest-scoring pages of 910 total. Average score: **0.59/5**)_


**Score distribution across all 910 pages:**

| Score | Count | % |
|---:|---:|---:|
| 5/5 | 0 | 0.0% |
| 4/5 | 12 | 1.3% |
| 3/5 | 8 | 0.9% |
| 2/5 | 22 | 2.4% |
| 1/5 | 419 | 46.0% |
| 0/5 | 449 | 49.3% |

---

## End of Master Reports

Files referenced:
- `etelios_frontend_index.csv` — 2,241 files indexed
- `etelios_frontend_deep_audit.md` — 655 tier 1 deep entries
- `etelios_frontend_priority.txt` — full priority file list

---

# BUSINESS MODULE MAP
Generated by reading actual page files across all 8 MFEs.
Purpose: identify what business capabilities have been built, what exists beyond the blueprint, and what the blueprint describes that has not been built yet.

---

═══════════════════════════════════════════
MFE: packages/shell
PURPOSE: The orchestration shell — authentication, role-based dashboards, attendance, multi-tenant admin, notifications, cross-MFE navigation.
TOTAL MODULES FOUND: 18
═══════════════════════════════════════════

──────────────────────────────────────────
MODULE: Authentication & Session
DOMAIN: Auth / Identity
──────────────────────────────────────────
WHAT IT DOES: End-to-end auth — login, register, forgot/reset password, change password, role management, user activity tracking, security analytics, JWT refresh flow. The user lands here first and any 401 from any MFE bounces back to /auth/login.
PAGES: /auth/login, /auth/register, /auth/forgot-password, /auth/reset-password, /auth/change-password, /auth/users, /auth/roles, /auth/activity, /auth/analytics, /auth/security, /auth/me
KEY FEATURES BUILT: HttpOnly-cookie session, refresh-token recovery, tenant resolution from JWT, redirect-to-login chain with returnUrl, dev fallback user (security concern), multi-tab token-change reload, single-flight refresh, "must change password" enforcement.
DATA: users, roles, permissions, sessions, login activity logs.
FORMS: LoginForm (email/password/rememberMe/tenantId? → /api/auth/login), RegisterForm (→ /api/auth/register), ChangePassword (→ /api/auth/change-password).
CONNECTIONS: middleware.ts gates every protected route; authStore broadcasts user to all MFEs; tenantContext re-validates every 30s.
IN ETELIOS CONSTITUTION: YES
STATUS: Pages COMPLETE / Forms COMPLETE / API REAL / **Overall: COMPLETE (with security caveats — see Report 0)**

──────────────────────────────────────────
MODULE: Role-Based Dashboards
DOMAIN: Command Center (intended) / Per-role landing
──────────────────────────────────────────
WHAT IT DOES: A bank of 18 role-specific dashboard pages — each role lands on a tailored overview when they log in. Roles include employee, hr-staff, hr-manager, hr-head, hr (generic), manager, sales-staff, sales-manager, top-sales, finance-staff, finance-manager, finance-head, finance, inventory-head, store-staff, store-manager, admin, superadmin.
PAGES: /dashboard, /dashboard/{employee, manager, admin, superadmin, hr, hr-staff, hr-manager, hr-head, finance, finance-staff, finance-manager, finance-head, sales-staff, sales-manager, top-sales, store-staff, store-manager, inventory-head}
KEY FEATURES BUILT: One page per role, each with hardcoded stat cards, charts, and quick-action grids. Routing chooses landing path post-login based on user.role (per `shellBffDashboardRoleUrls()`).
DATA: dashboard stats per role.
FORMS: none
CONNECTIONS: Selected by `getShellDashboardUrlForStoredUser()` after login.
IN ETELIOS CONSTITUTION: PARTIAL — constitution describes "Command Center"; this is the per-role landing layer beneath it.
STATUS: Pages PARTIAL (built, mostly hardcoded stats) / Forms N/A / API MOCK or NONE / **Overall: MOCK** (UI shells with hand-typed metrics)
🆕 EXTRA FEATURE: 18 different role landing pages is unusual — most apps have 1-3. May be over-engineered relative to actual role taxonomy.

──────────────────────────────────────────
MODULE: Tenant Administration
DOMAIN: Multi-outlet Governance / Tenant Settings
──────────────────────────────────────────
WHAT IT DOES: Per-tenant configuration surface — settings sub-modules for users, roles, branches (multi-outlet), organizations, compliance, scaling, isolation, billing, branding, backup/restore, migration, security, usage, company info, analytics, onboarding.
PAGES: /tenant-admin, /tenant-admin/settings/{users, roles, branches, organizations, compliance, scaling, isolation, billing, branding, backup, restore, migration, security, usage, company, analytics, onboarding}
KEY FEATURES BUILT: 19 sub-settings panels under /tenant-admin/settings/*.
DATA: tenant metadata, role definitions, branch lists, billing info, backup snapshots.
FORMS: Various per-panel forms (mostly UI shells; submission patterns vary).
CONNECTIONS: Each sub-panel hits its own `/api/tenant/{topic}` route (shell BFF).
IN ETELIOS CONSTITUTION: YES — "Multi-outlet Governance"
STATUS: Pages PARTIAL / Forms PARTIAL / API some REAL (admin/*) some MOCK / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Notifications Center
DOMAIN: Notification System
──────────────────────────────────────────
WHAT IT DOES: Notification scheduling, templates, history, send-now, settings, integration with external providers, reports.
PAGES: /notifications/{history, history/[id], scheduling, send, settings, templates, integration, reports}
KEY FEATURES BUILT: Template CRUD shell, schedule list, history viewer, sender form, integration config. 621 lines on scheduling page suggests substantial UI.
DATA: notification templates, scheduled jobs, history records.
FORMS: SendNotificationForm, TemplateEditForm, ScheduleForm (all → /api/notifications/* TBD; most are MOCK)
CONNECTIONS: shell core notification context (NotificationContext.tsx); socket.io optional (NotificationProvider).
IN ETELIOS CONSTITUTION: YES — "Notification System"
STATUS: Pages PARTIAL / Forms MOCK / API MOSTLY NONE / **Overall: SKELETON+** (lots of UI, no backend wiring)

──────────────────────────────────────────
MODULE: Operational Monitoring
DOMAIN: Operational Analytics / Observability
──────────────────────────────────────────
WHAT IT DOES: 11 monitoring pages — system dashboards, alerts, logs viewer. Likely surfacing infrastructure/health for ops users.
PAGES: /monitoring/{dashboard, alerts, logs, ...}
KEY FEATURES BUILT: Charts, alert lists, log table.
DATA: metric series, alert events, log records.
FORMS: minimal
CONNECTIONS: Likely consumes /api/health, /api/admin/audit, /api/dashboard/* endpoints.
IN ETELIOS CONSTITUTION: PARTIAL — "Operational Analytics" mentioned; specifics not.
STATUS: Pages PARTIAL / API MOSTLY MOCK / **Overall: MOCK**
🆕 EXTRA FEATURE: 11 monitoring pages is more than the constitution describes — operational console may have been over-built.

──────────────────────────────────────────
MODULE: Platform Admin (System / Security / Integration)
DOMAIN: Admin / Platform Governance
──────────────────────────────────────────
WHAT IT DOES: Three peer sub-modules — admin (users/roles/permissions/audit/backup/companies/modules/activities/analytics), system, security. The /admin/* surface in shell overlaps with admin-mfe but is shell-resident.
PAGES: /admin/{users, super-admin, settings, permissions, modules, companies, backup, audit, analytics, activities}
KEY FEATURES BUILT: User CRUD shell, role/permission management UI, module assignment, audit trail viewer, backup-restore, analytics.
DATA: users, roles, permissions, audit events, module enablements.
FORMS: UserForm, RoleForm, ModuleAssignForm (most → /api/admin/* — some real, some mock)
CONNECTIONS: Significant overlap with admin-mfe; both surfaces exist.
IN ETELIOS CONSTITUTION: YES — admin functions are foundational
STATUS: Pages PARTIAL / Forms PARTIAL / API MIXED / **Overall: PARTIAL**
⚠️ Duplicate surface: shell/admin and admin-mfe both exist. One should be primary.

──────────────────────────────────────────
MODULE: Attendance (shell-side)
DOMAIN: HRMS / Attendance
──────────────────────────────────────────
WHAT IT DOES: Clock-in/out widget (the home-screen "punch in" widget), attendance history, location/selfie capture, manager approvals (forwarded from hrms-mfe).
PAGES: /attendance + widgets (AttendanceWidget, CheckInWidget on dashboards)
KEY FEATURES BUILT: GPS clock-in, location/selfie metadata, attendance summary stats, today widget. Shell proxies through `/api/attendance/*` to hrms-service.
DATA: attendance sessions, GPS coords, selfie URLs.
FORMS: ClockIn form (geolocation + optional selfie), Leave request form.
CONNECTIONS: Proxies to hrms-mfe attendance domain via shell's `/api/attendance/*` route handlers.
IN ETELIOS CONSTITUTION: YES
STATUS: Pages COMPLETE / Forms COMPLETE / API REAL / **Overall: COMPLETE**

──────────────────────────────────────────
MODULE: Leaves (shell-side)
DOMAIN: HRMS / Leave
──────────────────────────────────────────
WHAT IT DOES: 5 routes for leave balance, applications, approvals.
PAGES: /leaves, /leaves/{balance, applications, approve, history, my}
KEY FEATURES BUILT: Leave balance summary, apply form, approval queue.
CONNECTIONS: Proxies to hrms-mfe leaves domain via shell's `/api/leaves/*` route handlers.
IN ETELIOS CONSTITUTION: YES
STATUS: Pages PARTIAL / Forms PARTIAL / API REAL via proxy / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Performance & Reviews (shell-side)
DOMAIN: HRMS / Performance
──────────────────────────────────────────
WHAT IT DOES: 6 routes for performance reviews, goals, feedback, employee performance view.
PAGES: /performance, /performance/{goals, reviews, feedback, employee/[id]}
KEY FEATURES BUILT: Review viewer, goals tracking.
CONNECTIONS: hrms-mfe `/api/hr/performance/*` via proxy.
IN ETELIOS CONSTITUTION: YES
STATUS: Pages PARTIAL / API MOCK / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Recruitment (shell-side)
DOMAIN: HRMS / Recruitment
──────────────────────────────────────────
WHAT IT DOES: 5 routes — jobs, applications, candidates, interviews, hire decisions.
CONNECTIONS: Proxies to hrms-mfe recruitment.
IN CONSTITUTION: YES
STATUS: PARTIAL / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Training (shell-side)
DOMAIN: HRMS / Training
──────────────────────────────────────────
WHAT IT DOES: 5 routes — programs, learners, certificates, progress, reports.
IN CONSTITUTION: YES
STATUS: PARTIAL / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Storefront (shell-side)
DOMAIN: E-commerce / Customer-facing
──────────────────────────────────────────
WHAT IT DOES: 4 routes — storefront landing, products listing, product detail, cart.
PAGES: /storefront, /storefront/products, /storefront/products/[id], /storefront/cart
KEY FEATURES BUILT: Product grid, cart UI, checkout shell.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE: Customer-facing storefront in the shell isn't part of the blueprint — it's a B2C surface.
STATUS: Pages MOCK / Forms MOCK / API NONE / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Optical (shell-side)
DOMAIN: Optical
──────────────────────────────────────────
WHAT IT DOES: 4 routes including /optical/lens-wizard — an optical-specific lens selection wizard (mock data).
IN CONSTITUTION: YES (optical is the core vertical)
STATUS: MOCK / **Overall: MOCK**
🆕 EXTRA FEATURE: lens-wizard exists in shell but the real optical-orders flow is in sales-mfe — duplicate surface.

──────────────────────────────────────────
MODULE: Medical / QSR (shell-side)
DOMAIN: Vertical-specific
──────────────────────────────────────────
WHAT IT DOES: /medical/{patients, doctors, appointments?} + /qsr/{combos, menu, ...}. Two industry verticals beyond Optical.
PAGES: 3 medical routes + 3 qsr routes
IN CONSTITUTION: NO 🆕 EXTRA FEATURE: Multi-vertical SaaS aspiration (Medical clinics + QSR restaurants + Optical) is not documented in the constitution.
STATUS: MOCK / **Overall: SKELETON**

──────────────────────────────────────────
MODULE: Compliance (shell-side)
DOMAIN: Compliance / Audit
──────────────────────────────────────────
WHAT IT DOES: 4 routes around compliance tracking, audit prep.
IN CONSTITUTION: PARTIAL (audit trail mentioned)
STATUS: PARTIAL / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Stores (shell-side)
DOMAIN: Multi-outlet Governance
──────────────────────────────────────────
WHAT IT DOES: 2 routes — store list, store detail (catch-all). Routes for managing physical retail locations.
PAGES: /stores, /stores/[...path]
IN CONSTITUTION: YES
STATUS: PARTIAL / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Transfers (shell-side)
DOMAIN: Workforce / Multi-outlet
──────────────────────────────────────────
WHAT IT DOES: 2 routes — employee transfer between locations.
IN CONSTITUTION: PARTIAL
STATUS: MOCK

──────────────────────────────────────────
MODULE: Reports & Statutory (shell-side)
DOMAIN: Reporting / Compliance
──────────────────────────────────────────
WHAT IT DOES: /reports, /statutory pages for cross-MFE report aggregation.
IN CONSTITUTION: YES
STATUS: PARTIAL / **Overall: SKELETON**

═══════════════════════════════════════════
MFE: packages/hrms-mfe
PURPOSE: The HR microservice surface — payroll, attendance, employees, leaves, performance, recruitment, training, compliance, JTS tasks.
TOTAL MODULES FOUND: 18
═══════════════════════════════════════════

──────────────────────────────────────────
MODULE: Employee Master
DOMAIN: HRMS / Workforce
──────────────────────────────────────────
WHAT IT DOES: Employee directory + per-employee profile (basic info, employment, salary, documents, performance history, transfers). 17 of the 43 /hr/* routes are leave-related; 12 routes start with /employees.
PAGES: /employees, /employees/[id], /employees/[id]/edit, /employees/new, plus /hr/employees, /hr/onboarding, /hr/org-chart, /hr/documents
KEY FEATURES BUILT: Employee table with filters, profile viewer with tabs (personal/employment/documents/performance), add-employee wizard, org-chart visualization, onboarding flow.
DATA: Employee records (17 duplicate Employee interfaces in code — see Report 11B).
FORMS: AddEmployeeForm, EditEmployeeForm — multi-step with validation.
IN CONSTITUTION: YES
STATUS: Pages COMPLETE / Forms PARTIAL / API MIXED — some real /api/hr/employees calls, some mock / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Attendance Management
DOMAIN: HRMS / Attendance
──────────────────────────────────────────
WHAT IT DOES: 10 attendance routes — list, approvals, bulk operations, mark, reports, edit. Manager approval flow for missed/late punches.
PAGES: /attendance, /attendance/{[id]/edit, approvals, bulk, list, mark, reports}
KEY FEATURES BUILT: Daily attendance grid, bulk approval, GPS verification UI, selfie viewer, manager approval queue with bulk-approve.
DATA: AttendanceRecord (3 different shapes in code — see Report 11B).
FORMS: ApproveAttendanceForm, BulkMarkForm.
CONNECTIONS: Shell proxies attendance widget; HRMS owns the data layer.
IN CONSTITUTION: YES
STATUS: Pages COMPLETE / Forms PARTIAL / API MIXED / **Overall: PARTIAL** (real reads, some writes mocked — multiple `.backup` files suggest active refactor)

──────────────────────────────────────────
MODULE: Payroll Processing
DOMAIN: HRMS / Payroll
──────────────────────────────────────────
WHAT IT DOES: 28 payroll routes — salaries, deductions, payslips (generate/send/print/per-employee), components (allowances/bonuses), preview, runs, settings.
PAGES: /payroll, /payroll/{salaries, deductions, deductions/manage, payslips, payslips/[id], payslips/send/all, payslips/print/all, components, preview, ...}
KEY FEATURES BUILT: Salary table per employee, deduction config, payslip generation, bulk-send-email, bulk-print PDF, preview before payroll run, component management (allowances/bonuses/reimbursements).
DATA: EmployeeSalary, payslip records, deduction rules.
FORMS: SalarySetForm, DeductionsForm (per employee), PayrollRunForm.
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / Forms PARTIAL / API REAL for reads (salaries, components) / **Overall: PARTIAL** — bulk-print/send-all pages flagged as mock

──────────────────────────────────────────
MODULE: Performance & Goals
DOMAIN: HRMS / Performance
──────────────────────────────────────────
WHAT IT DOES: 30 performance routes — performance reviews, goals, KRAs, 360-feedback, admin reporting.
PAGES: /performance, /performance/{admin, admin/reporting, employee, goals, reviews, kra, 360, ...}
KEY FEATURES BUILT: Review form, goal-setting workflow, 360-feedback collection, admin dashboards.
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / Forms PARTIAL / API MIXED / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Training & Learning
DOMAIN: HRMS / Training
──────────────────────────────────────────
WHAT IT DOES: 13 routes — programs, learners, progress, certificates, assignments, reports.
PAGES: /training, /training/{learner/[id], learner/[id]/certificate, programs, progress, reports, ...}
KEY FEATURES BUILT: Program catalog, learner enrollment, certificate generator, progress tracking.
FORMS: AssignTrainingForm.
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / API MIXED — `/api/training/assignments/route.ts` is mock per index / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: JTS / Tasks
DOMAIN: JTS / Tasks (constitution-named)
──────────────────────────────────────────
WHAT IT DOES: 12 task routes — task board, escalations, JTS-specific subroutes.
PAGES: /tasks, /tasks/{board, escalations, ...}
KEY FEATURES BUILT: Task board (kanban), escalation badge component (from shared/jts), SLA indicator, task table. Backend route `/api/jts/escalations/console`.
DATA: Tasks, SLA timers, escalation events.
IN CONSTITUTION: YES — "JTS / Task System" and "Escalation System" are first-class concepts.
STATUS: Pages PARTIAL / API some REAL (jts/escalations/console exists) / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Recruitment
DOMAIN: HRMS / Recruitment
──────────────────────────────────────────
WHAT IT DOES: 12 routes — jobs, applications, candidates, interview scheduling, decisions, offers.
PAGES: /recruitment, /recruitment/{applications, decisions, ...}
KEY FEATURES BUILT: Application tracker, interview scheduler, decision workflow.
IN CONSTITUTION: YES
STATUS: PARTIAL / **Overall: MOCK** (decisions page flagged mock-heavy)

──────────────────────────────────────────
MODULE: Compliance & Statutory
DOMAIN: HRMS / Compliance
──────────────────────────────────────────
WHAT IT DOES: 10 compliance routes + 5 statutory routes — PF/ESI/PT/IT compliance, statutory deductions, Form 16, audit reports.
PAGES: /compliance, /statutory/{deductions, form-16, [...path]}
KEY FEATURES BUILT: Compliance dashboards, statutory deduction tables, Form 16 generator.
IN CONSTITUTION: YES (audit trail)
STATUS: Pages PARTIAL / Forms MOCK / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Incentive / Compensation
DOMAIN: HRMS / Compensation
──────────────────────────────────────────
WHAT IT DOES: 8 routes — performance/department incentive programs, create/manage.
PAGES: /incentive/{create-performance, create-department, ...}
IN CONSTITUTION: PARTIAL
STATUS: PARTIAL / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Benefits
DOMAIN: HRMS / Benefits
──────────────────────────────────────────
WHAT IT DOES: 8 routes — benefit plans, enrollment, eligibility.
PAGES: /benefits/{enroll, ...}
IN CONSTITUTION: YES
STATUS: PARTIAL / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Leaves
DOMAIN: HRMS / Leave
──────────────────────────────────────────
WHAT IT DOES: 7 routes — leave types, balance, requests, approvals, history.
PAGES: /leaves
KEY FEATURES BUILT: Leave application form with calendar picker, balance display, approval queue.
DATA: LeaveRequest.
FORMS: ApplyLeaveForm.
IN CONSTITUTION: YES
STATUS: COMPLETE for read-only flows / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Workforce Roster
DOMAIN: HRMS / Roster
──────────────────────────────────────────
WHAT IT DOES: 4 roster routes — workforce performance, unified roster across stores.
PAGES: /roster, /roster/{workforce, unified}
KEY FEATURES BUILT: Roster grid by store/department, performance tab embedded.
IN CONSTITUTION: PARTIAL
STATUS: MOCK / **Overall: MOCK** (WorkforceMockProvider exists)

──────────────────────────────────────────
MODULE: SLA Management
DOMAIN: JTS / SLA
──────────────────────────────────────────
WHAT IT DOES: 2 SLA routes — likely tied to JTS escalation timers.
IN CONSTITUTION: YES (JTS escalations)
STATUS: SKELETON

──────────────────────────────────────────
MODULE: Letters & Documents
DOMAIN: HRMS / Documents
──────────────────────────────────────────
WHAT IT DOES: 3 letter generation routes (offer letter, experience letter, etc.).
IN CONSTITUTION: NO 🆕 EXTRA FEATURE: HR letter generation workflow not in blueprint.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Full and Final Settlement (FnF)
DOMAIN: HRMS / Exit
──────────────────────────────────────────
WHAT IT DOES: 3 FnF routes for exit/separation calculation.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE
STATUS: MOCK

──────────────────────────────────────────
MODULE: Stores / Outlets (HRMS-side)
DOMAIN: Multi-outlet Governance
──────────────────────────────────────────
WHAT IT DOES: 3 routes for store-employee mapping.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Transfers (HRMS-side)
DOMAIN: Workforce
──────────────────────────────────────────
WHAT IT DOES: 1 transfers route.
STATUS: MOCK

──────────────────────────────────────────
MODULE: My Workday (Employee Self-Service)
DOMAIN: HRMS / ESS
──────────────────────────────────────────
WHAT IT DOES: My-workday landing page — personal daily view for an employee (today's attendance, pending tasks, leave balance).
IN CONSTITUTION: PARTIAL (employee self-service implied)
STATUS: MOCK

═══════════════════════════════════════════
MFE: packages/inventory-mfe
PURPOSE: Stock, warehouse, purchase orders, ERP sync, optical inventory, assets.
TOTAL MODULES FOUND: 13
═══════════════════════════════════════════

──────────────────────────────────────────
MODULE: Inventory Operations
DOMAIN: Inventory / Stock
──────────────────────────────────────────
WHAT IT DOES: 29 /inventory/* routes — adjustments, assembly/disassembly, barcode, categories, compliance, cycle-count, forecasting, low-stock, purchase-orders, reports, search, serial-numbers, stock-movement, supplier-performance, suppliers, transfers, valuation, warehouse, variants.
PAGES: 29 routes
KEY FEATURES BUILT: Stock adjustment forms, cycle-count workflow, barcode scanner UI, low-stock alerts, transfer between warehouses, valuation report (FIFO/LIFO/Avg), serial-number tracking, supplier scorecard.
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / API MOSTLY MOCK / **Overall: MOCK** — most pages flagged with 4+ mock signals

──────────────────────────────────────────
MODULE: Purchase Management
DOMAIN: Procurement / PO
──────────────────────────────────────────
WHAT IT DOES: 21 /purchase/* routes — purchase orders (create/list/detail), GRN, vendors, payments, dashboard.
PAGES: /purchase, /purchase/{orders, vendors, payments, grn, dashboard, ...}
KEY FEATURES BUILT: PO create form with line items, GRN entry, vendor master, payment tracking, PO dashboard.
DATA: PurchaseOrder, Vendor (4 duplicate Vendor interfaces — see Report 11C), GRN.
FORMS: CreatePOForm, GRNForm, VendorForm (UNRELATED vendor form has TS errors, untracked).
IN CONSTITUTION: YES
STATUS: PARTIAL / **Overall: MOCK**

──────────────────────────────────────────
MODULE: ERP Integration
DOMAIN: Integration / ERP Sync
──────────────────────────────────────────
WHAT IT DOES: 20 /erp/* routes — analytics, config, logs, mapping, mobile, reports, sync. Bridge between Etelios inventory and external ERP systems.
PAGES: /erp, /erp/{analytics, config, logs, mapping, mobile, reports, sync}
KEY FEATURES BUILT: Mapping configuration UI (field/entity mapping), sync logs viewer, sync status dashboard, mobile sync.
IN CONSTITUTION: PARTIAL (integration mentioned, ERP-specific not)
STATUS: Pages PARTIAL / API NONE / **Overall: SKELETON+** (lots of UI, no real backend)
🆕 EXTRA FEATURE: A full ERP-integration module is more ambitious than the blueprint describes.

──────────────────────────────────────────
MODULE: Logistics
DOMAIN: Inventory / Logistics
──────────────────────────────────────────
WHAT IT DOES: 15 logistics routes — shipments, deliveries, returns, returns-in.
IN CONSTITUTION: PARTIAL
STATUS: MOCK / **Overall: SKELETON**

──────────────────────────────────────────
MODULE: Asset Register
DOMAIN: Inventory / Assets
──────────────────────────────────────────
WHAT IT DOES: 7 /asset-register/* + 7 /assets/* routes — fixed asset register, asset issue/return, maintenance, depreciation.
PAGES: /asset-register, /asset-register/{documents, issue-asset, return-asset}, /assets/{maintenance, reports, search, mobile}
KEY FEATURES BUILT: Asset list with depreciation, issue-to-employee workflow, return tracking, maintenance schedule.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE: Full asset management not in blueprint.
STATUS: Pages PARTIAL / API has `/api/assets/[id]/route.ts`, `/api/asset-assignments/route.ts`, `/api/maintenance-records/route.ts` (all flagged mock) / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Inventory Management (legacy/duplicate)
DOMAIN: Inventory
──────────────────────────────────────────
WHAT IT DOES: 10 routes at /inventory-management/* — duplicate of /inventory module.
PAGES: /inventory-management
IN CONSTITUTION: NO ⚠️ DUPLICATE: appears to be a parallel module to /inventory; only one should exist.
STATUS: MOCK / **Overall: SKELETON**

──────────────────────────────────────────
MODULE: Reports (inventory)
DOMAIN: Reports
──────────────────────────────────────────
WHAT IT DOES: 4 inventory report routes.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Product Master / Catalog
DOMAIN: Inventory / Catalog
──────────────────────────────────────────
WHAT IT DOES: Product CRUD + variant management + categories.
PAGES: /products, /product-master, /variants, /categories
STATUS: MOCK (use shared products API for migration)

──────────────────────────────────────────
MODULE: Optical Prescriptions
DOMAIN: Optical
──────────────────────────────────────────
WHAT IT DOES: /prescriptions page — likely lens prescription master data.
IN CONSTITUTION: YES (optical core)
STATUS: MOCK

──────────────────────────────────────────
MODULE: Warehouse Management
DOMAIN: Inventory
──────────────────────────────────────────
WHAT IT DOES: 1 main /warehouse + sub-routes.
IN CONSTITUTION: YES
STATUS: MOCK

──────────────────────────────────────────
MODULE: Stock Movement / Suppliers / Misc
DOMAIN: Inventory
──────────────────────────────────────────
WHAT IT DOES: /stock, /suppliers, /search-filter, /low-stock, /add-item, /mobile, /analytics, /dashboard.
STATUS: MOCK across the board.

═══════════════════════════════════════════
MFE: packages/financial-mfe
PURPOSE: Accounting, journal entries, tax (GST/TDS), expenses, treasury, budgeting, banking, ledger, reports.
TOTAL MODULES FOUND: 22 (highest module count of any MFE)
═══════════════════════════════════════════

──────────────────────────────────────────
MODULE: General Ledger / Journal Entries
DOMAIN: Finance / Accounting
──────────────────────────────────────────
WHAT IT DOES: 12 journal-entries sub-routes + 2 /ledger routes. Manual entries, approval workflow, posting, audit trail, reversals. Double-entry accounting page (/finance/journal-entry) supports balanced debits/credits.
PAGES: /financial/journal-entries, /financial/journal-entries/{reports, audit-trail, ...}, /finance/journal-entry
KEY FEATURES BUILT: Multi-line journal form (debit/credit/account/description), balance enforcement (totalDebit == totalCredit), submit-for-approval workflow, status states (DRAFT/PENDING/APPROVED/POSTED/REJECTED/REVERSED).
DATA: JournalEntry (consolidated to shared in this session), JournalLine.
FORMS: JournalEntryForm with dynamic line addition, balance validation.
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / Forms PARTIAL — Submit-for-approval lacks onClick handler per CLAUDE.md note / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Tax Management (GST + TDS)
DOMAIN: Finance / Tax
──────────────────────────────────────────
WHAT IT DOES: 9 TDS routes + 8 tax-management routes (GST rates, HSN codes, integration, reports, states). TDS vendor list, deduction records, returns filing prep.
PAGES: /financial/tds/{vendors, ...}, /financial/tax-management/{gst-rates, hsn-codes, integration, reports, states}
KEY FEATURES BUILT: GST rate config, HSN code master, TDS vendor management, returns prep dashboard.
IN CONSTITUTION: YES
STATUS: PARTIAL / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Expense Management
DOMAIN: Finance / Expenses
──────────────────────────────────────────
WHAT IT DOES: 8 expense routes — submit expense, approval queue, analytics, reports, vendors, payments.
PAGES: /expenses, /expenses/{submit, approvals, vendors, vendors/payments, analytics, reports}
KEY FEATURES BUILT: Expense submission form with receipt upload, approval queue with bulk approve, expense analytics charts.
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / Forms BROKEN per CLAUDE.md ("Expense submit pages call alert() instead of real API"; "Expense approval buttons call alert() instead of real API") / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Profit & Loss / Income Statements
DOMAIN: Finance / Reporting
──────────────────────────────────────────
WHAT IT DOES: 8 P&L routes — P&L statement, variance, monthly summary.
PAGES: /financial/{profit-loss, pl, pl-statements}, /profit-loss
STATUS: PARTIAL / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Budgeting
DOMAIN: Finance / Budget
──────────────────────────────────────────
WHAT IT DOES: 6+ budgeting routes — creation, dashboard, vs-actual, settings, management.
PAGES: /financial/{budget, budgeting, budgets, budget-creation, budget-dashboard, budget-management, budget-settings, budget-vs-actual, capital-budgeting}
KEY FEATURES BUILT: Budget plan creator, vs-actual chart, multi-tier budgets (department/cost-center).
IN CONSTITUTION: PARTIAL
STATUS: MOCK / **Overall: MOCK**

──────────────────────────────────────────
MODULE: Treasury & Cash Management
DOMAIN: Finance / Treasury
──────────────────────────────────────────
WHAT IT DOES: 4 treasury routes — instruments, positions, treasury detail (725-line page flagged top disconnected).
PAGES: /financial/treasury, /financial/treasury/[id], /financial/treasury/edit/[id]
IN CONSTITUTION: PARTIAL
STATUS: MOCK / **Overall: SKELETON+** (top disconnected feature — 725 lines, no API)

──────────────────────────────────────────
MODULE: Reports (Finance)
DOMAIN: Reporting
──────────────────────────────────────────
WHAT IT DOES: 7 /financial/reports/* + 2 /reports + 2 /management-reports. The reports hook (useReportsQueries.ts) has 21 API calls — top hidden gem.
PAGES: /financial/reports
KEY FEATURES BUILT: Multiple report categories — vendor scorecard, return pending, AR aging, AP aging, attendance payroll, financial summary. Uses React Query heavily.
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / API REAL (the 21-call hook is real!) / **Overall: PARTIAL** — the data layer is real, UI may be incomplete

──────────────────────────────────────────
MODULE: Banking & Reconciliation
DOMAIN: Finance / Banking
──────────────────────────────────────────
WHAT IT DOES: /financial/banking, /financial/bank-reconciliation.
IN CONSTITUTION: PARTIAL
STATUS: MOCK

──────────────────────────────────────────
MODULE: AR / AP (Accounts Receivable & Payable)
DOMAIN: Finance / Accounting
──────────────────────────────────────────
WHAT IT DOES: AR + AP + aged-receivables + aged-payables + account-validation + accounts.
PAGES: /financial/{accounts-receivable, accounts-payable, aged-receivables, aged-payables, account-validation, accounts}
KEY FEATURES BUILT: Aging buckets, invoice list, payment tracking.
IN CONSTITUTION: YES
STATUS: PARTIAL (accounts-receivable page is in top API-heavy list with 6 calls) / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Cash Flow / Balance Sheet
DOMAIN: Finance / Reporting
──────────────────────────────────────────
WHAT IT DOES: /financial/{cash-flow, balance-sheet, trial-balance}.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Petty Cash
DOMAIN: Finance / Cash
──────────────────────────────────────────
WHAT IT DOES: /financial/petty-cash — small-cash transactions.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Customer & Vendor (Finance lens)
DOMAIN: Finance / Counterparties
──────────────────────────────────────────
WHAT IT DOES: /finance/customer-vendor — combined view of AR (customers) + AP (vendors). Uses local FinancialCustomer extending shared Customer (we did this in session).
PAGES: /finance/customer-vendor
STATUS: PARTIAL — connected to shared customer type / **Overall: PARTIAL (mock data)**

──────────────────────────────────────────
MODULE: Cost Center / Department Accounting
DOMAIN: Finance / Cost Allocation
──────────────────────────────────────────
WHAT IT DOES: /financial/cost-center, /financial/account-hierarchy, /financial/consolidation.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Forecasting & Variance
DOMAIN: Finance / Planning
──────────────────────────────────────────
WHAT IT DOES: /financial/forecasting, /financial/variance-analysis.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Risk & Compliance
DOMAIN: Finance / Risk
──────────────────────────────────────────
WHAT IT DOES: /financial/risk, /financial/compliance.
IN CONSTITUTION: PARTIAL
STATUS: MOCK

──────────────────────────────────────────
MODULE: Audit Trail (Finance)
DOMAIN: Audit
──────────────────────────────────────────
WHAT IT DOES: /financial/audit, /financial/journal-entries/audit-trail.
IN CONSTITUTION: YES — "Audit Trail" is constitution-named
STATUS: PARTIAL — journal-entries audit-trail is real-ish

──────────────────────────────────────────
MODULE: Asset Management (Finance)
DOMAIN: Finance / Asset Accounting
──────────────────────────────────────────
WHAT IT DOES: /financial/asset-management — depreciation accounting (overlaps with inventory-mfe asset-register).
IN CONSTITUTION: NO
STATUS: MOCK
⚠️ DUPLICATE: Asset register exists in both inventory-mfe and financial-mfe with different framing.

──────────────────────────────────────────
MODULE: Settings (Finance)
DOMAIN: Settings
──────────────────────────────────────────
WHAT IT DOES: /financial/settings (3 sub-routes).
STATUS: MOCK

──────────────────────────────────────────
MODULE: Income & Revenue
DOMAIN: Finance
──────────────────────────────────────────
WHAT IT DOES: /financial/income, /financial/revenue, /financial/invoicing, /invoices.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Payments & Payroll (Finance)
DOMAIN: Finance
──────────────────────────────────────────
WHAT IT DOES: /financial/payments, /financial/payroll, /financial/journal.
STATUS: MOCK
⚠️ DUPLICATE PAYROLL: payroll exists in BOTH hrms-mfe (28 routes) and financial-mfe (1 route) — likely the financial copy is just the GL posting view.

──────────────────────────────────────────
MODULE: Billing
DOMAIN: Finance / Billing
──────────────────────────────────────────
WHAT IT DOES: 4 /billing routes — invoices, payments, recurring.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Dashboard (Finance)
DOMAIN: Reporting
──────────────────────────────────────────
WHAT IT DOES: /dashboard, /financial/dashboard — KPI cards, recent activity, charts.
STATUS: MOCK

═══════════════════════════════════════════
MFE: packages/sales-mfe
PURPOSE: Optical POS, sales orders, quotes, billing, retail storefront, returns, customer management.
TOTAL MODULES FOUND: 11
═══════════════════════════════════════════

──────────────────────────────────────────
MODULE: Optical POS (FLAGSHIP — Most Complete in Repo)
DOMAIN: Optical / POS
──────────────────────────────────────────
WHAT IT DOES: The optical point-of-sale flow — order creation (frame + lens + prescription), payment, lab-job tracking, status workflow (10 states: pending → confirmed → lens-ordered → lens-received → lens-inward-received → in-progress → ready → dispatched → delivered + cancelled), partial payments, cancellations with reason.
PAGES: /pos/optical/orders, /pos/optical/orders/[id], /pos/optical/orders/new
KEY FEATURES BUILT: 7-endpoint backend service (salesOpticalOrdersApi.ts), 4 react-query mutations, status transition workflow, payment recording, prescription capture, lab-job linkage, status history timeline.
DATA: OpticalOrder, OrderLine, PaymentEntry, StatusHistoryEntry, PrescriptionData.
FORMS: CreateOrderForm, AddPaymentForm, UpdateStatusForm, CancelOrderForm.
CONNECTIONS: Hits BFF proxy `/api/sales/optical-orders/*` → backend optical-service.
IN CONSTITUTION: YES (optical is the flagship vertical)
STATUS: Pages COMPLETE / Forms COMPLETE / API REAL / **Overall: COMPLETE** ✅ — the single best-built domain in the codebase

──────────────────────────────────────────
MODULE: General POS / Billing
DOMAIN: POS / Billing
──────────────────────────────────────────
WHAT IT DOES: General point-of-sale checkout flow — billing, payment, receipt, customer attach, walk-in.
PAGES: /pos, /pos/{billing, customers, dashboard, gst-invoices, products, register, returns, payment, receipt, print-templates, offline-queue, reports/daily, lab-jobs, lab-jobs/[id], invoice/[id]}
KEY FEATURES BUILT: Cart builder, customer search modal, GST invoice generation, return processing, offline-queue (PWA pattern), receipt printing, daily reports.
FORMS: BillingForm, AddCustomerForm (modal).
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / API MIXED — products is mock (we wired in session), customers connected, optical-orders real / **Overall: PARTIAL** (mostly mock outside optical)
🆕 EXTRA FEATURE: Offline-queue (`/pos/offline-queue`) suggests PWA architecture — not documented in blueprint.

──────────────────────────────────────────
MODULE: Sales Orders (Non-Optical)
DOMAIN: Sales
──────────────────────────────────────────
WHAT IT DOES: General sales order management — list, detail, create.
PAGES: /sales/orders, /sales/orders/[id], /sales/orders/create, /orders, /orders/[id]
KEY FEATURES BUILT: Order list with status filters, status badge, print order, edit, view. Create form with product picker + customer picker. Real fetch to /api/sales/orders (added in session for /sales/orders/page.tsx, /orders/page.tsx). 
FORMS: CreateSalesOrderForm — has real backend submission flow now.
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / Forms COMPLETE / **Overall: PARTIAL**
⚠️ DUPLICATE: /orders/* and /sales/orders/* are different routes for similar content.

──────────────────────────────────────────
MODULE: Quotes
DOMAIN: Sales
──────────────────────────────────────────
WHAT IT DOES: Quote management — list, create, edit, send to customer, convert to order.
PAGES: /sales/quotes, /sales/quotes/[id], /sales/quotes/[id]/edit, /sales/quotes/create
KEY FEATURES BUILT: Quote line-item builder, discount/tax calc, validity date, submit-for-approval. The /sales/quotes/create page now hits real backend (we wired it in session).
FORMS: CreateQuoteForm, EditQuoteForm — real POST to /api/sales/quotes.
IN CONSTITUTION: PARTIAL
STATUS: Pages PARTIAL / Forms PARTIAL — create wired, edit still mock-driven / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Sales Team & Territories
DOMAIN: Sales / CRM-adjacent
──────────────────────────────────────────
WHAT IT DOES: 4 sales/team routes + 4 sales/territories — sales rep management, territory assignment.
PAGES: /sales/team, /sales/team/[id], /sales/team/[id]/edit, /sales/team/create, /sales/territories/{...}
KEY FEATURES BUILT: Team member directory, territory map (likely mock).
IN CONSTITUTION: NO 🆕 EXTRA FEATURE: Sales team / territory management not in blueprint.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Sales Leads & Opportunities (Sales-mfe side)
DOMAIN: CRM (split between sales-mfe and crm-mfe)
──────────────────────────────────────────
WHAT IT DOES: /sales/leads + /sales/opportunities — lead management from a sales-rep lens.
IN CONSTITUTION: YES (CRM)
STATUS: MOCK
⚠️ DUPLICATE: leads/opportunities also in crm-mfe — one of these should be primary.

──────────────────────────────────────────
MODULE: Contracts
DOMAIN: Sales
──────────────────────────────────────────
WHAT IT DOES: 4 contract routes — B2B / corporate customer contracts.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE
STATUS: MOCK

──────────────────────────────────────────
MODULE: Customer Management (Sales-side)
DOMAIN: CRM
──────────────────────────────────────────
WHAT IT DOES: 3 sales/customers routes — list, detail, create + /customers + /pos/customers + /retail/customers.
PAGES: /sales/customers, /sales/customers/[id], /sales/customers/new, /customers, /pos/customers, /retail/customers
KEY FEATURES BUILT: Customer search, profile with order history, prescription history, loyalty points, edit, add. All wired to shared customers API in session.
FORMS: AddCustomerForm, EditCustomerForm — real POST.
IN CONSTITUTION: YES (CRM customer 360)
STATUS: COMPLETE for the 3 sales/customers pages we wired / **Overall: COMPLETE**

──────────────────────────────────────────
MODULE: Retail Storefront (Sales-side)
DOMAIN: E-commerce
──────────────────────────────────────────
WHAT IT DOES: 15 /retail/* routes — retail-specific storefront, customers, inventory, vendors, stores.
PAGES: /retail/{...}
IN CONSTITUTION: NO 🆕 EXTRA FEATURE: Full retail storefront module beyond shell's /storefront.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Returns / Promotions / Discounts
DOMAIN: Sales / Customer Service
──────────────────────────────────────────
WHAT IT DOES: /returns, /sales/returns, /promotions, /sales/promotions, /sales/discounts.
IN CONSTITUTION: PARTIAL
STATUS: MOCK

──────────────────────────────────────────
MODULE: Commissions / Approvals / Forecasting
DOMAIN: Sales / Performance
──────────────────────────────────────────
WHAT IT DOES: /sales/{commissions, approvals, forecasting, competitors, incentive, mobile, fulfillment, invoices, payments, prescriptions, purchase-orders, products, analytics, dashboard, reports}.
IN CONSTITUTION: PARTIAL
STATUS: MOCK
🆕 EXTRA FEATURE: Sales-team-level competitor tracking, mobile-rep app, forecasting — all not in blueprint.

═══════════════════════════════════════════
MFE: packages/crm-mfe
PURPOSE: Customer relationship management — customers, leads, opportunities, campaigns, loyalty, appointments.
TOTAL MODULES FOUND: 11
═══════════════════════════════════════════

──────────────────────────────────────────
MODULE: Customer 360
DOMAIN: CRM / Customer
──────────────────────────────────────────
WHAT IT DOES: Customer master and 360-view — list (with search), all-customers, detail with tabs (orders, prescriptions, activity), create, edit. Also /customers/[id]/360 backend endpoint for aggregated customer data.
PAGES: /customers, /customers/all, /customers/active, /customers/new, /customers/vip, /customers/segments, /customers/analytics, /customers/settings
KEY FEATURES BUILT: Customer search/filter, status chip (active/inactive/vip/new), tags, segment grouping, customer analytics, settings panel, REAL crm customers API (core/api/crmCustomers*.ts) with proper error handling.
DATA: Customer (consolidated to shared in session with CrmCustomer extension).
FORMS: CreateCustomerForm (uses useCreateCrmCustomer).
IN CONSTITUTION: YES (CRM)
STATUS: Pages COMPLETE for /customers and /customers/all / Forms COMPLETE / API REAL / **Overall: COMPLETE** (the strongest area outside POS)

──────────────────────────────────────────
MODULE: Leads & Opportunities
DOMAIN: CRM / Sales pipeline
──────────────────────────────────────────
WHAT IT DOES: Lead capture, lead scoring (rules-based), opportunity pipeline (stage-by-stage), lead conversion to customer/opportunity.
PAGES: /leads, /leads/hot, /opportunities, /pipeline, /scoring, /conversion
KEY FEATURES BUILT: Lead list with sorting, opportunity kanban, scoring rules viewer, conversion workflow with field mapping.
DATA: Lead, Opportunity.
IN CONSTITUTION: YES
STATUS: Pages PARTIAL / API some real (api/leads, api/leads/[id], api/leads/[id]/convert exist) / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: Campaigns & Marketing
DOMAIN: CRM / Marketing
──────────────────────────────────────────
WHAT IT DOES: 6 /campaigns/* routes — multi-channel campaigns (email, SMS, social), analytics, list/all.
PAGES: /campaigns, /campaigns/{all, email, sms, social, analytics}
KEY FEATURES BUILT: Campaign list, channel-specific composer, send analytics.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE: Full multi-channel marketing campaign manager beyond blueprint.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Loyalty & Rewards
DOMAIN: CRM / Loyalty
──────────────────────────────────────────
WHAT IT DOES: 8 /loyalty/* — points program, rewards catalog, members, referral, special offers, analytics, settings.
PAGES: /loyalty, /loyalty/{members, program, rewards, offers, referral, analytics, settings}
KEY FEATURES BUILT: Member list, rewards catalog, referral code system, points balance view.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE
STATUS: MOCK

──────────────────────────────────────────
MODULE: Appointments & Calendar
DOMAIN: CRM / Scheduling
──────────────────────────────────────────
WHAT IT DOES: 5 appointment routes — booking, today's schedule, calendar view + /meetings + /calendar.
PAGES: /appointments, /appointments/today, /meetings, /calendar
IN CONSTITUTION: NO 🆕 EXTRA FEATURE (specific scheduling not in blueprint)
STATUS: MOCK

──────────────────────────────────────────
MODULE: Communications & Engagement
DOMAIN: CRM / Communication
──────────────────────────────────────────
WHAT IT DOES: /communications, /communication, /engagement, /surveys, /feedback, /notes — multi-channel CRM communication log.
IN CONSTITUTION: PARTIAL
STATUS: MOCK

──────────────────────────────────────────
MODULE: CRM Dashboard
DOMAIN: CRM / Overview
──────────────────────────────────────────
WHAT IT DOES: Main dashboard with sidebar nav showing all CRM modules + hardcoded stat cards (5,250 customers, ₹1.25Cr revenue, etc.).
PAGES: /, /dashboard
STATUS: MOCK / **Overall: SKELETON** (UI shell + hand-typed stats; we audited this earlier)

──────────────────────────────────────────
MODULE: Wallet
DOMAIN: CRM / Customer Account
──────────────────────────────────────────
WHAT IT DOES: /wallet — customer prepaid wallet balance / topups.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE
STATUS: SKELETON

──────────────────────────────────────────
MODULE: Family / Segments / Automation
DOMAIN: CRM / Advanced
──────────────────────────────────────────
WHAT IT DOES: /family (relationship groupings), /segments (customer segmentation), /automation (rule-based workflows).
IN CONSTITUTION: NO 🆕 EXTRA FEATURE
STATUS: MOCK

──────────────────────────────────────────
MODULE: Reports (CRM)
DOMAIN: Reporting
──────────────────────────────────────────
WHAT IT DOES: 8 /reports routes including /reports/performance, /reports/forecasting.
IN CONSTITUTION: PARTIAL
STATUS: MOCK

──────────────────────────────────────────
MODULE: Tasks (CRM-side)
DOMAIN: JTS / Tasks (light)
──────────────────────────────────────────
WHAT IT DOES: /tasks — CRM-specific task list (likely lead follow-ups, opportunity tasks).
STATUS: SKELETON

═══════════════════════════════════════════
MFE: packages/admin-mfe
PURPOSE: Platform administration — tenants, security, system, integrations, super-admin, branding.
TOTAL MODULES FOUND: 13
═══════════════════════════════════════════

──────────────────────────────────────────
MODULE: Platform / Companies / Tenants
DOMAIN: Multi-tenant SaaS Admin
──────────────────────────────────────────
WHAT IT DOES: 6 /platform/* routes for company management — company list, new company, per-company billing/limits/usage/overview. Plus 4 /tenants routes.
PAGES: /platform/companies, /platform/companies/new, /platform/companies/[id]/{overview, billing, usage, limits}, /tenants, /tenants/[id], /tenants/[id]/{branding, details, domains}
KEY FEATURES BUILT: Company creation wizard, per-company configuration (billing/limits/usage), domain mapping.
IN CONSTITUTION: YES (Multi-outlet Governance + Platform Admin)
STATUS: Pages PARTIAL / API MIXED — useAdminReads.ts hook has 9 API calls (top hidden gem) / **Overall: PARTIAL**

──────────────────────────────────────────
MODULE: System Administration
DOMAIN: System / Platform Operations
──────────────────────────────────────────
WHAT IT DOES: 16 /system/* routes — system health, audit, monitoring, configuration, environments, deployments.
IN CONSTITUTION: PARTIAL
STATUS: Pages PARTIAL / API MOSTLY MOCK / **Overall: MOCK**
🆕 EXTRA FEATURE: 16 system-admin pages suggests a heavy DevOps surface.

──────────────────────────────────────────
MODULE: Security Console
DOMAIN: Security
──────────────────────────────────────────
WHAT IT DOES: 16 /security/* routes — access control, audit log, compliance reports, data protection, encryption, incidents, monitoring, alerts.
PAGES: /security/{access, audit, compliance, dashboard, data-protection, encryption, incidents, monitoring}
KEY FEATURES BUILT: Access review, incident tracker, encryption status dashboard, compliance reports.
IN CONSTITUTION: PARTIAL (audit trail is)
STATUS: PARTIAL / **Overall: MOCK** (most pages flagged mock)
🆕 EXTRA FEATURE: A full security operations center beyond the blueprint.

──────────────────────────────────────────
MODULE: Integrations / Webhooks
DOMAIN: Integrations
──────────────────────────────────────────
WHAT IT DOES: 15 /integration/* routes — APIs, webhooks, third-party providers, custom integrations, deployment, errors, monitoring, security, sync, testing, troubleshooting, versions.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE: Full integration platform.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Theme & Branding
DOMAIN: Branding / Theming
──────────────────────────────────────────
WHAT IT DOES: /theme-manager + /theme-customizer + /tenant-branding — per-tenant theme/logo/color customization.
IN CONSTITUTION: PARTIAL
STATUS: PARTIAL / **Overall: PARTIAL** (themeService.ts has 8 API calls — top hidden gem)

──────────────────────────────────────────
MODULE: Domain Mapping
DOMAIN: Multi-tenant SaaS
──────────────────────────────────────────
WHAT IT DOES: /domain-mapping — assign custom domains to tenants.
IN CONSTITUTION: PARTIAL
STATUS: MOCK

──────────────────────────────────────────
MODULE: Login Analytics
DOMAIN: Auth Analytics
──────────────────────────────────────────
WHAT IT DOES: /login-analytics — login attempt analytics, failed-login tracker.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE
STATUS: MOCK

──────────────────────────────────────────
MODULE: Billing (Admin-side)
DOMAIN: SaaS Billing
──────────────────────────────────────────
WHAT IT DOES: /billing — admin billing view for tenants.
STATUS: MOCK
⚠️ DUPLICATE: Billing also in financial-mfe (different context).

──────────────────────────────────────────
MODULE: Audit (Admin-side)
DOMAIN: Audit
──────────────────────────────────────────
WHAT IT DOES: /audit — admin audit log.
IN CONSTITUTION: YES
STATUS: PARTIAL

──────────────────────────────────────────
MODULE: Reports & Analytics (Admin)
DOMAIN: Reporting
──────────────────────────────────────────
WHAT IT DOES: 2 /reports + /analytics + /activity-log.
STATUS: PARTIAL

──────────────────────────────────────────
MODULE: Super Admin
DOMAIN: Platform Root
──────────────────────────────────────────
WHAT IT DOES: /super-admin — platform-root user only; access to everything.
STATUS: PARTIAL — settings-tab uses 1 API call

──────────────────────────────────────────
MODULE: Secure Login (Admin)
DOMAIN: Auth
──────────────────────────────────────────
WHAT IT DOES: /secure-login — elevated-privilege login for admin operations.
IN CONSTITUTION: NO 🆕 EXTRA FEATURE: Step-up auth pattern not in blueprint.
STATUS: MOCK

──────────────────────────────────────────
MODULE: Settings & Employees (Admin)
DOMAIN: Admin
──────────────────────────────────────────
WHAT IT DOES: /settings, /employees, /employees/[id]/edit.
STATUS: MOCK
⚠️ DUPLICATE: Employees also primarily in hrms-mfe.

═══════════════════════════════════════════
MFE: packages/shared
PURPOSE: Library — no pages, just types/hooks/services/components consumed by all MFEs.
TOTAL MODULES FOUND: 0 (library — see Master Report 9 for component inventory)
═══════════════════════════════════════════

(No pages — see Reports 9 and the manual deep-dive section above for shared file-by-file analysis.)


═══════════════════════════════════════════
MASTER MODULE REGISTRY
═══════════════════════════════════════════

| # | MFE | Module Name | Business Domain | Pages | Status | In Constitution |
|--:|---|---|---|---:|---|---|
| 1 | shell | Authentication & Session | Auth | 11 | COMPLETE | YES |
| 2 | shell | Role-Based Dashboards | Command Center | 18 | MOCK | PARTIAL |
| 3 | shell | Tenant Administration | Multi-outlet Gov | 20 | PARTIAL | YES |
| 4 | shell | Notifications Center | Notifications | 10 | SKELETON | YES |
| 5 | shell | Operational Monitoring | Ops Analytics | 11 | MOCK | PARTIAL |
| 6 | shell | Platform Admin | Admin | 11 | PARTIAL | YES |
| 7 | shell | Attendance (shell-side) | HRMS | 4 | COMPLETE | YES |
| 8 | shell | Leaves (shell-side) | HRMS | 5 | PARTIAL | YES |
| 9 | shell | Performance & Reviews (shell-side) | HRMS | 6 | MOCK | YES |
| 10 | shell | Recruitment (shell-side) | HRMS | 5 | MOCK | YES |
| 11 | shell | Training (shell-side) | HRMS | 5 | MOCK | YES |
| 12 | shell | Storefront (shell-side) | E-commerce | 4 | MOCK | **NO** |
| 13 | shell | Optical (shell-side) | Optical | 4 | MOCK | YES |
| 14 | shell | Medical / QSR | Verticals | 6 | SKELETON | **NO** |
| 15 | shell | Compliance | Audit | 4 | MOCK | PARTIAL |
| 16 | shell | Stores | Multi-outlet | 2 | MOCK | YES |
| 17 | shell | Transfers | Workforce | 2 | MOCK | PARTIAL |
| 18 | shell | Reports & Statutory | Reporting | 4 | SKELETON | YES |
| 19 | hrms-mfe | Employee Master | HR | ~14 | PARTIAL | YES |
| 20 | hrms-mfe | Attendance Management | HR | 10 | PARTIAL | YES |
| 21 | hrms-mfe | Payroll Processing | Payroll | 28 | PARTIAL | YES |
| 22 | hrms-mfe | Performance & Goals | HR | 30 | PARTIAL | YES |
| 23 | hrms-mfe | Training & Learning | HR | 13 | PARTIAL | YES |
| 24 | hrms-mfe | JTS / Tasks | JTS | 12 | PARTIAL | YES |
| 25 | hrms-mfe | Recruitment | HR | 12 | MOCK | YES |
| 26 | hrms-mfe | Compliance & Statutory | Compliance | 15 | MOCK | YES |
| 27 | hrms-mfe | Incentive / Compensation | HR | 8 | MOCK | PARTIAL |
| 28 | hrms-mfe | Benefits | HR | 8 | MOCK | YES |
| 29 | hrms-mfe | Leaves | HR | 7 | PARTIAL | YES |
| 30 | hrms-mfe | Workforce Roster | Roster | 4 | MOCK | PARTIAL |
| 31 | hrms-mfe | SLA Management | JTS | 2 | SKELETON | YES |
| 32 | hrms-mfe | Letters & Documents | HR | 3 | MOCK | **NO** |
| 33 | hrms-mfe | Full and Final Settlement | HR | 3 | MOCK | **NO** |
| 34 | hrms-mfe | Stores / Outlets | Multi-outlet | 3 | MOCK | YES |
| 35 | hrms-mfe | Transfers | Workforce | 1 | MOCK | PARTIAL |
| 36 | hrms-mfe | My Workday (ESS) | HR / ESS | 1 | MOCK | PARTIAL |
| 37 | inventory-mfe | Inventory Operations | Inventory | 29 | MOCK | YES |
| 38 | inventory-mfe | Purchase Management | Procurement | 21 | MOCK | YES |
| 39 | inventory-mfe | ERP Integration | Integration | 20 | SKELETON | PARTIAL |
| 40 | inventory-mfe | Logistics | Inventory | 15 | SKELETON | PARTIAL |
| 41 | inventory-mfe | Asset Register | Assets | 14 | MOCK | **NO** |
| 42 | inventory-mfe | Inventory Management (legacy) | Inventory | 10 | SKELETON | **NO** |
| 43 | inventory-mfe | Reports (inventory) | Reports | 4 | MOCK | YES |
| 44 | inventory-mfe | Product Master / Catalog | Inventory | 4 | MOCK | YES |
| 45 | inventory-mfe | Optical Prescriptions | Optical | 1 | MOCK | YES |
| 46 | inventory-mfe | Warehouse Management | Inventory | 1 | MOCK | YES |
| 47 | inventory-mfe | Misc (Stock/Suppliers/Search) | Inventory | 8 | MOCK | YES |
| 48 | financial-mfe | General Ledger / Journal Entries | Accounting | 14 | PARTIAL | YES |
| 49 | financial-mfe | Tax Management (GST + TDS) | Tax | 17 | MOCK | YES |
| 50 | financial-mfe | Expense Management | Expenses | 8 | MOCK | YES |
| 51 | financial-mfe | Profit & Loss | Reporting | 8 | MOCK | YES |
| 52 | financial-mfe | Budgeting | Budget | 16 | MOCK | PARTIAL |
| 53 | financial-mfe | Treasury & Cash Management | Treasury | 4 | SKELETON | PARTIAL |
| 54 | financial-mfe | Reports (Finance) | Reporting | 11 | PARTIAL | YES |
| 55 | financial-mfe | Banking & Reconciliation | Banking | 2 | MOCK | PARTIAL |
| 56 | financial-mfe | AR / AP | Accounting | 6 | PARTIAL | YES |
| 57 | financial-mfe | Cash Flow / Balance Sheet | Reporting | 3 | MOCK | YES |
| 58 | financial-mfe | Petty Cash | Cash | 1 | MOCK | PARTIAL |
| 59 | financial-mfe | Customer & Vendor (Finance) | Accounting | 1 | PARTIAL | YES |
| 60 | financial-mfe | Cost Center | Accounting | 3 | MOCK | PARTIAL |
| 61 | financial-mfe | Forecasting & Variance | Planning | 2 | MOCK | PARTIAL |
| 62 | financial-mfe | Risk & Compliance | Risk | 2 | MOCK | PARTIAL |
| 63 | financial-mfe | Audit Trail (Finance) | Audit | 2 | PARTIAL | YES |
| 64 | financial-mfe | Asset Management (Finance) | Assets | 1 | MOCK | **NO** |
| 65 | financial-mfe | Settings (Finance) | Settings | 3 | MOCK | YES |
| 66 | financial-mfe | Income & Revenue | Accounting | 4 | MOCK | YES |
| 67 | financial-mfe | Payments & Payroll (Finance) | Accounting | 3 | MOCK | YES |
| 68 | financial-mfe | Billing | Billing | 4 | MOCK | PARTIAL |
| 69 | financial-mfe | Dashboard (Finance) | Reporting | 2 | MOCK | YES |
| 70 | sales-mfe | **Optical POS** ✅ | POS / Optical | 3 | **COMPLETE** | YES |
| 71 | sales-mfe | General POS / Billing | POS | 15 | PARTIAL | YES |
| 72 | sales-mfe | Sales Orders (non-optical) | Sales | 5 | PARTIAL | YES |
| 73 | sales-mfe | Quotes | Sales | 4 | PARTIAL | PARTIAL |
| 74 | sales-mfe | Sales Team & Territories | Sales | 8 | MOCK | **NO** |
| 75 | sales-mfe | Sales Leads & Opportunities | CRM | 3 | MOCK | YES |
| 76 | sales-mfe | Contracts | Sales | 4 | MOCK | **NO** |
| 77 | sales-mfe | Customer Management (sales) | CRM | 6 | COMPLETE | YES |
| 78 | sales-mfe | Retail Storefront | E-commerce | 15 | MOCK | **NO** |
| 79 | sales-mfe | Returns/Promotions/Discounts | Customer Service | 5 | MOCK | PARTIAL |
| 80 | sales-mfe | Commissions/Approvals/Forecasting | Sales Perf | 15+ | MOCK | PARTIAL |
| 81 | crm-mfe | Customer 360 | CRM | 8 | COMPLETE | YES |
| 82 | crm-mfe | Leads & Opportunities | CRM | 6 | PARTIAL | YES |
| 83 | crm-mfe | Campaigns & Marketing | Marketing | 6 | MOCK | **NO** |
| 84 | crm-mfe | Loyalty & Rewards | Loyalty | 8 | MOCK | **NO** |
| 85 | crm-mfe | Appointments & Calendar | Scheduling | 5 | MOCK | **NO** |
| 86 | crm-mfe | Communications & Engagement | CRM | 6 | MOCK | PARTIAL |
| 87 | crm-mfe | CRM Dashboard | Overview | 1 | SKELETON | YES |
| 88 | crm-mfe | Wallet | CRM | 1 | SKELETON | **NO** |
| 89 | crm-mfe | Family/Segments/Automation | CRM | 3 | MOCK | **NO** |
| 90 | crm-mfe | Reports (CRM) | Reporting | 8 | MOCK | PARTIAL |
| 91 | crm-mfe | Tasks (CRM-side) | JTS | 1 | SKELETON | YES |
| 92 | admin-mfe | Platform/Companies/Tenants | SaaS Admin | 10 | PARTIAL | YES |
| 93 | admin-mfe | System Administration | System | 16 | MOCK | PARTIAL |
| 94 | admin-mfe | Security Console | Security | 16 | MOCK | PARTIAL |
| 95 | admin-mfe | Integrations / Webhooks | Integration | 15 | MOCK | **NO** |
| 96 | admin-mfe | Theme & Branding | Branding | 3 | PARTIAL | PARTIAL |
| 97 | admin-mfe | Domain Mapping | SaaS | 1 | MOCK | PARTIAL |
| 98 | admin-mfe | Login Analytics | Auth Analytics | 1 | MOCK | **NO** |
| 99 | admin-mfe | Billing (Admin) | SaaS Billing | 1 | MOCK | PARTIAL |
| 100 | admin-mfe | Audit (Admin) | Audit | 1 | PARTIAL | YES |
| 101 | admin-mfe | Reports & Analytics (Admin) | Reporting | 4 | PARTIAL | PARTIAL |
| 102 | admin-mfe | Super Admin | Platform Root | 1 | PARTIAL | YES |
| 103 | admin-mfe | Secure Login (Admin) | Auth | 1 | MOCK | **NO** |
| 104 | admin-mfe | Settings & Employees (Admin) | Admin | 3 | MOCK | PARTIAL |

**Total modules: 104 across 7 MFEs (shared has no pages).**


═══════════════════════════════════════════
MODULES NOT IN CONSTITUTION
═══════════════════════════════════════════

These modules exist in code but are not described in the Etelios blueprint. Many are R1 (round-1) features that got cut from the formal blueprint but still ship in the codebase.

| Module | MFE | What It Does | Pages | Status | Priority to Document |
|---|---|---|---:|---|---|
| Customer-facing Storefront | shell | B2C storefront with cart | 4 | MOCK | LOW (probably will be removed) |
| Medical Vertical | shell | Patients/doctors UI | 3 | SKELETON | LOW |
| QSR Vertical | shell | QSR menu/combos | 3 | SKELETON | LOW |
| Letters & Documents | hrms-mfe | HR letter generation | 3 | MOCK | MED |
| Full and Final Settlement | hrms-mfe | Exit settlement | 3 | MOCK | HIGH (compliance-related) |
| Asset Register | inventory-mfe | Fixed asset management | 14 | MOCK | HIGH (significant module) |
| Inventory Management (legacy) | inventory-mfe | Duplicate /inventory module | 10 | SKELETON | LOW (delete instead) |
| Asset Management (Finance) | financial-mfe | Depreciation accounting | 1 | MOCK | MED (overlaps inventory) |
| Sales Team & Territories | sales-mfe | Rep / territory management | 8 | MOCK | MED |
| Contracts | sales-mfe | B2B contracts | 4 | MOCK | MED |
| Retail Storefront | sales-mfe | Full retail B2C surface | 15 | MOCK | LOW |
| Campaigns & Marketing | crm-mfe | Multi-channel marketing | 6 | MOCK | HIGH (real feature value) |
| Loyalty & Rewards | crm-mfe | Points / referral program | 8 | MOCK | HIGH (real feature value) |
| Appointments & Calendar | crm-mfe | Scheduling / bookings | 5 | MOCK | MED |
| Wallet | crm-mfe | Customer prepaid wallet | 1 | SKELETON | MED |
| Family / Segments / Automation | crm-mfe | Advanced CRM workflows | 3 | MOCK | MED |
| Integrations / Webhooks Platform | admin-mfe | 3rd-party integration mgr | 15 | MOCK | MED |
| Login Analytics | admin-mfe | Auth attempt analytics | 1 | MOCK | LOW |
| Secure Login (step-up auth) | admin-mfe | Elevated privilege session | 1 | MOCK | LOW |


═══════════════════════════════════════════
CONSTITUTION MODULES NOT YET BUILT (or only partially)
═══════════════════════════════════════════

| Constitution Module | Code Exists? | Where | How Complete |
|---|---|---|---|
| **Command Center** | NO | — | 0% — no `/command-center` route, no `CommandCenter` component anywhere. The 18 role-based dashboards in shell are the closest thing but the blueprint's "Command Center" implies unified ops view across MFEs, not per-role landings. |
| **JTS / Task System** | YES (partial) | hrms-mfe `/tasks` (12 routes), shared `src/components/jts/*`, shared `src/lib/jts/*` | ~40%. Task board UI exists, escalation badge component exists, SLA indicator exists. Backend `api/jts/escalations/console` route exists. No documented workflow engine wiring. |
| **Escalation System** | YES (partial) | shared `components/jts/escalation-badge.tsx`, hrms-mfe `api/jts/escalations/console/route.ts`, `permission-matrix.ts` | ~30%. Escalation UI components built. Backend route exists. No clear consumer page that ties together "task escalates → notify → reassign" workflow. |
| **Workflow Engine** | NO | — | 0% — searched `workflow-engine`, `WorkflowEngine`, `workflow/engine` — zero matches. Approval flows are implemented per-module ad-hoc (e.g., expense approval) but no central workflow definition layer. |
| **Notification System** | YES (partial) | shell `/notifications/*` (10 routes), shell `context/NotificationContext.tsx`, shell `core/api/shellNotificationInbox*` | ~50%. UI for templates/scheduling/history built. NotificationContext is wired in shell with optional Socket.IO. Backend wiring to real notification provider isn't visible. |
| **Audit Trail** | YES (partial) | admin-mfe `/audit`, financial-mfe `/financial/audit` + `/financial/journal-entries/audit-trail`, shell `/api/admin/audit/permissions/route.ts`, shell `/api/audit/route.ts` | ~40%. Audit pages exist in 4 places with overlapping concerns. No central audit log viewer. shell's permission-audit route is a real proxy. |
| **Multi-outlet Governance** | YES (partial) | shell `/stores`, hrms-mfe `/hr/stores`, sales-mfe `/retail/stores`, tenant-admin branches | ~35%. Store/branch entities exist across MFEs but no unified multi-outlet view. Branch creation and assignment is in tenant-admin. |
| **Operational Analytics** | YES (light) | shell `/monitoring/*` (11 routes), multiple MFE `/analytics` routes | ~30%. Lots of analytics pages exist; most are hardcoded charts. No central analytics layer (no Mixpanel/Amplitude integration visible). |
| **Enterprise Memory** | NO | — | 0% — no `memory`, `EnterpriseMemory`, `memory-store` references. AIChatbot component exists in shared (`components/AIChatbot.tsx`) but no persistent memory layer. |


---

**Appended business module map to etelios_frontend_master_reports.md — 104 modules found**

