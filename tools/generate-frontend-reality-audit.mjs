#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..')

function rf(rel) {
  return readFileSync(join(ROOT, rel), 'utf8')
}

function fence(lang, body) {
  return '```' + lang + '\n' + body.trimEnd() + '\n```\n'
}

const jtsList = execSync(
  'find packages/hrms-mfe/src/app/api/jts -name "route.ts" 2>/dev/null | sort',
  { cwd: ROOT, encoding: 'utf8' }
).trim()

const hrHead = execSync(
  'find packages/hrms-mfe/src/app/api/hr -name "route.ts" 2>/dev/null | sort | head -20',
  { cwd: ROOT, encoding: 'utf8' }
).trim()

const grepInventory = execSync(
  'grep -n "getMockData\\|INTERNAL_API\\|USE_REAL_API\\|isApiAvailable\\|mock" packages/inventory-mfe/lib/config/api-config.ts | head -30',
  { cwd: ROOT, encoding: 'utf8' }
).trim()

const today = 'Sunday May 10, 2026'

const md = `# Etelios frontend reality audit

**Generated:** ${today}
**Repo:** hrms-frontend (Yuvraj — frontend only; no backend services in this workspace)
**Method:** Agent code-only read of source files; shell infra files appended verbatim below.

---

## 0. Target extraction log (verbatim commands + file lists)

### TARGET 1 — Shell URL files (full contents: see **Appendix A**)

#### TARGET 1 Q&A — env vars, when unset, hardcoded fallbacks

**\`packages/shell/lib/backend-api-config.ts\`** — Env: \`BACKEND_API_BASE_URL\`, \`INTERNAL_API_BASE_URL\`, \`NEXT_PUBLIC_API_BASE_URL\`, \`NEXT_PUBLIC_DEFAULT_BACKEND_URL\`, \`NODE_ENV\`, optional \`BFF_SAME_ORIGIN_CHECK_EXTRA_HOSTNAMES\`. When all base envs unset: \`getBackendApiBaseUrl()\` → \`''\`; \`getBackendApiUrl()\` returns \`''\` in dev, throws in prod; \`getBackendApiBaseForBffRequest\` throws \`MISSING_BACKEND_URL\`. No hardcoded API host fallback.

**\`packages/shell/lib/microservice-registry.ts\`** — Env: \`NEXT_PUBLIC_API_BASE_URL\`, \`API_BASE_URL\`, \`NEXT_PUBLIC_WS_URL\`, \`NEXT_PUBLIC_WS_SERVER_URL\`, \`NODE_ENV\`. When API base unset: \`getServiceUrlFromBase\` → \`''\` but service \`url\` uses \`|| 'http://localhost:PORT'\` per service in \`DEFAULT_REGISTRY\`.

**\`packages/shell/lib/microservice-urls.ts\`** — Env: per-MFE \`NEXT_PUBLIC_*_URL\` plus \`NODE_ENV\`. When a given env unset: browser localhost → \`http://localhost:{defaultPort}\`; other browser cases → \`window.location.origin\` or \`''\`; server → \`http://localhost:{defaultPort}\`. \`getConfiguredAdminMfeBaseUrl\` → \`null\` if unset.

**\`packages/shell/lib/shell-bff-json-relay.ts\`** — Env: \`NEXT_PUBLIC_API_BASE_URL\` only. When unset: candidate URLs do not start with \`http\` → all skipped → **503** JSON error; no mock success body.

### TARGET 2 — Dashboard page sampled

\`packages/shell/app/dashboard/store-manager/page.tsx\` is **not** a data-rich dashboard: it only \`router.replace('/dashboard')\` in \`useEffect\` (lines 9–11). The substantive dashboard is \`packages/shell/app/dashboard/page.tsx\` (uses \`useQuery\`, \`workforceApi\`, etc.).

**Relay:** \`shellBffRelayGetDashboardRole\` uses real \`fetch\` to HTTP(S) candidates with \`shellJsonUpstreamHeaders\`; no inline mock JSON — failures → 503/500.

**Dashboard when backend empty:** workforce helper functions return **default embedded objects** (e.g. \`fetchAttendanceStats\` lines 123–128). \`fetchNotifications\` (lines 296–302) returns hardcoded zero counts **[MOCK]**.

### TARGET 3 — Admin MFE routes (classification)

| Route file | Classification | Evidence |
|------------|----------------|----------|
| \`packages/admin-mfe/app/api/tenants/route.ts\` | **PROXY** | \`tenantsService.getTenants\` then multi-\`fetch\` to \`\${BACKEND_IP_URL}/api/tenants\`, \`/api/admin/tenants\`, \`\${ADMIN_API_URL}/tenants\`, etc. (lines 46–77 GET; 171–178 POST). |
| \`packages/admin-mfe/app/api/users/route.ts\` | **PROXY** (GET only) | \`fetch\` loop to \`\${ADMIN_API_URL}/users\`, \`\${BACKEND_API_URL}/admin/users\`, \`\${API_BASE_URL}/api/admin/users\` (lines 31–35, 44–54). POST/PUT/DELETE return **403 FORBIDDEN** (lines 178–186, 191–199, 306–314). |
| \`packages/admin-mfe/app/api/roles/route.ts\` | **PROXY** (GET only) | Same pattern to \`/admin/roles\` (lines 15–18, 28–41). POST returns **403** (lines 85–93). |
| \`packages/admin-mfe/app/api/system/route.ts\` | **FILE NOT FOUND** | No \`app/api/system/route.ts\`; related: \`system/health/route.ts\`, \`system/alerts/route.ts\`, \`settings/system/route.ts\`. |
| \`packages/admin-mfe/app/api/organizations/route.ts\` | **PROXY** (GET); POST **403** | Lines 31–35 fetch loop; POST 403 lines 103–111. |
| \`packages/admin-mfe/app/api/notifications/route.ts\` | **PROXY** | \`fetch\` to \`\${ADMIN_API_URL}/notifications\` variants (lines 31–35, 44–57). |
| \`packages/admin-mfe/lib/services/tenants.service.ts\` | **PROXY** (+ **MOCK** helpers) | \`getTenants\` → \`apiClient.getTenants\` (lines 82–85). \`getTenantUsage\`, \`getTenantLimits\`, \`getTenantBilling\` return hardcoded structures with \`TODO\` (lines 150–205). |
| \`packages/admin-mfe/lib/services/system.service.ts\` | **MOCK** | \`getSystemStatus\`, \`getBackupStatus\`, \`getSystemLogs\` return zeros/empty with \`TODO\` comments (lines 29–77). |
| \`packages/admin-mfe/lib/api.ts\` | **CLIENT PROXY** | \`API_BASE_URL\` from \`NEXT_PUBLIC_API_BASE_URL\` / \`API_BASE_URL\` (line 10). \`request()\` uses \`fetch(fullUrl)\` with Bearer from \`getAccessToken\` (lines 59–123). |

### TARGET 4 — JTS routes

**Command:** \`find packages/hrms-mfe/src/app/api/jts -name "route.ts" | sort\`

\`\`\`text
${jtsList}
\`\`\`

**First three files read (alphabetically):** \`[[...path]]/route.ts\`, \`escalations/console/route.ts\`, \`self-tasks/route.ts\`.

- **Do JTS routes proxy?** Yes. \`[[...path]]/route.ts\` function \`proxy()\` builds candidate upstream URLs from \`getExplicitJtsUpstreamBases()\` (\`JTS_API_URL\`, \`NEXT_PUBLIC_JTS_API_URL\`), \`getBackendApiUrl()\`, \`getApiBaseUrl()\`, then \`fetch(url, …)\` (lines 85–157).
- **Upstream URL pattern:** \`\${base}/v1/jts/\${tail}\`, \`\${base}/jts/\${tail}\`, plus \`addGatewayJtsCandidates\` paths like \`/v1/jts/\`, \`/jts/\`, \`/jts-service/jts/\`, \`/hrms/jts/\`, \`/hr/jts/\` (lines 71–78, 105–134 in \`[[...path]]/route.ts\`).

\`packages/hrms-mfe/src/lib/api/jts-client.ts\` exists. **\`getJtsBaseUrl()\`** (lines 62–81): uses HRMS proxy path when \`useHrmsJtsProxy()\` (\`NEXT_PUBLIC_JTS_USE_HRMS_PROXY === 'true'\` or prod without \`NEXT_PUBLIC_JTS_API_URL\`); else \`resolveJtsBaseUrl(NEXT_PUBLIC_JTS_API_URL)\`; else \`getHrmsAppBasePath()/api\`; else internal \`API_BASE_URL\` / \`NEXT_PUBLIC_API_BASE_URL\`.

#### FILE: packages/hrms-mfe/src/app/api/jts/[[...path]]/route.ts (full)

${fence('typescript', rf('packages/hrms-mfe/src/app/api/jts/[[...path]]/route.ts'))}

#### FILE: packages/hrms-mfe/src/app/api/jts/escalations/console/route.ts (full)

${fence('typescript', rf('packages/hrms-mfe/src/app/api/jts/escalations/console/route.ts'))}

#### FILE: packages/hrms-mfe/src/app/api/jts/self-tasks/route.ts (full)

${fence('typescript', rf('packages/hrms-mfe/src/app/api/jts/self-tasks/route.ts'))}

### TARGET 5 — HR routes (top of sorted list) + classifications

**Command:** \`find packages/hrms-mfe/src/app/api/hr -name "route.ts" | sort | head -20\`

\`\`\`text
${hrHead}
\`\`\`

| File | Classification |
|------|----------------|
| \`packages/hrms-mfe/src/app/api/hr/employees/route.ts\` GET | **PROXY** — \`getHrApiUrl()\` + \`fetch(\`\${HR_API_URL}/employees?...\`, createFetchOptions)\` (lines 182–194). |
| \`packages/hrms-mfe/src/app/api/hr/leaves/route.ts\` GET | **PROXY** — \`possibleEndpoints\` including \`\${BACKEND_API_URL}/hr/leave-requests\`, \`\${HRMS_API_URL}/leaves\`, etc., \`fetch\` in loop (lines 34–48). |
| \`packages/hrms-mfe/src/app/api/hr/stores/route.ts\` GET | **PROXY** — \`possibleEndpoints\` \`\${HRMS_API_URL}/stores\`, \`\${BACKEND_API_URL}/hr/stores\`, \`fetch\` + \`createFetchOptions\` (lines 28–50). |
| \`packages/hrms-mfe/src/app/api/employees/route.ts\` GET | **PROXY** — \`\${HRMS_API_URL}/employees?...\` with \`fetch\` (lines 37–56); imports \`USE_MOCK_API\` from \`@/lib/api-config\` but comment says forced false (lines 2–6). |

### TARGET 6 — Financial MFE grep evidence

**Grep** \`fetch|useQuery|useMutation|apiClient\` on listed pages:

- \`packages/financial-mfe/app/expenses/vendors/page.tsx\`: **matches** — \`fetchWithBrowserAuth\` in \`loadVendors\` (lines 155–158), loop \`VENDOR_LIST_ENDPOINTS\` (lines 52, 153–172).
- \`packages/financial-mfe/app/financial/page.tsx\`: **no matches** for those patterns — navigation/UI; no direct \`fetch\`/\`useQuery\` in file (large icon import surface).
- \`packages/financial-mfe/app/expenses/page.tsx\`: **useFinancialEmployeeExpenses** (line 15 import, line 193 \`useFinancialEmployeeExpenses(employeeId, isEmployee)\`) → **useQuery** inside hook \`packages/financial-mfe/hooks/useFinancialEmployeeExpenses.ts\` calling \`fetchEmployeeExpensesList\`.
- \`packages/financial-mfe/app/financial/ledger/page.tsx\`: **no matches** — \`useState\` only; \`accounts\` and \`ledgerEntries\` are **inline const arrays** (lines 32–88) — **[MOCK]** presentation data.
- \`packages/financial-mfe/app/financial/accounts/page.tsx\`: **no matches** — static placeholder copy ("Accounts content goes here", line 27) — **[SCAFFOLD]**.
- \`packages/financial-mfe/core/api/financialRevenueReadsApi.ts\`: **fetchWithBrowserAuth** — \`fetchFinancialRevenueList\` → \`financialMfeApiUrl(\\\`/api/financial/revenue\${qs(filters)}\\\`)\` (lines 75–79); \`fetchFinancialRevenueSummary\` → \`/api/financial/revenue/summary\` (lines 94–98).

### TARGET 7 — Sales optical order detail

- **On load:** \`useOpticalOrder(id)\` in \`packages/sales-mfe/app/pos/optical/orders/[id]/page.tsx\` (line 32) → \`useQuery\` in \`useOpticalOrders.ts\` (lines 31–37) with \`queryFn: () => fetchOpticalOrder(id!)\`.
- **\`fetchOpticalOrder\`** (\`packages/sales-mfe/core/api/salesOpticalOrdersApi.ts\` lines 59–70): \`salesMfeApiUrl(\\\`/api/sales/optical-orders/\${encodeURIComponent(id)}\\\`)\` + \`fetchWithBrowserAuth\`.
- **Status / payment / cancel:** Page uses \`useUpdateOrderStatus\`, \`useAddPayment\`, \`useCancelOrder\` from \`@/hooks/useOrderMutations\` (lines 14–15, 33–35) which re-export \`useOpticalOrderMutations.ts\` (\`patchOpticalOrderStatus\`, \`patchOpticalOrderPayment\`, \`patchOpticalOrderCancel\`) — **wired to mutations**, not display-only.
- **Prescription section:** Display-only formatting via \`formatPrescription\` (lines 21–27, used in table).
- **Detail page file also imports** \`useOpticalOrder\` from \`@/hooks/useOpticalOrders\` — **not** \`useOpticalOrderMutations\` directly for those three; aliases resolve to optical API.

### TARGET 8 — Inventory list / mock

**Command:** \`grep -n ... api-config.ts | head -30\`

\`\`\`text
${grepInventory}
\`\`\`

- **Real data when:** \`API_CONFIG.USE_REAL_API\` is true **and** \`INVENTORY_API_BASE_URL\` non-empty. \`USE_REAL_API: !!(process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL)\` (\`api-config.ts\` line 52). \`isApiAvailable()\` requires both (lines 55–56).
- **Mock / internal when:** env base missing → \`getBaseUrl()\` returns \`INTERNAL_API_BASE_URL\` \`/api/inventory\` (lines 60–63). \`apiRequest\` falls through to internal fetch then \`getMockData\` (lines 144–177).

---

## 1. URL resolution foundation

How every backend call reaches the server.

### 1.1 \`getBackendApiUrl()\` / \`getBackendApiBaseUrl()\` implementation

**File:** \`packages/shell/lib/backend-api-config.ts\`

- **Env chain (function \`getBackendApiBaseUrl\`, lines 100–107):** \`BACKEND_API_BASE_URL\` → \`INTERNAL_API_BASE_URL\` → \`NEXT_PUBLIC_API_BASE_URL\` → \`NEXT_PUBLIC_DEFAULT_BACKEND_URL\`; if all unset → \`''\`.
- **\`getBackendApiUrl()\` (lines 187–198):** If base empty: in **production** calls \`assertValidBackendBaseUrl('')\` which **throws** \`BackendConfigError\` \`MISSING_BACKEND_URL\` (lines 121–126); in **non-production** returns \`''\` without throwing. If base set, appends \`/api\` via \`appendApiToBase\` (lines 90–94, 198).
- **\`getBackendApiBaseForBffRequest\` (lines 171–180):** If base empty → **always throws** \`BackendConfigError\` \`MISSING_BACKEND_URL\` (no prod/dev split).

### 1.2 \`getEndpointUrl()\` / microservice-registry

**File:** \`packages/shell/lib/microservice-registry.ts\`

- **\`getApiBaseUrl()\` (lines 25–26):** \`NEXT_PUBLIC_API_BASE_URL || API_BASE_URL || ''\`.
- **\`getServiceUrlFromBase\`:** If base empty → \`''\` (lines 35–37). **\`DEFAULT_REGISTRY\` services** use \`getServiceUrlFromBase('/api/...') || 'http://localhost:PORT'\` — **hardcoded localhost fallbacks** per service (e.g. auth lines 65, hr lines 74–75, attendance 98–99, payroll 107–108, etc.).
- **\`getEndpointUrl\` / \`MicroserviceRegistry.getEndpointUrl\` (lines 360–379):** Combines \`getServiceUrl\` + path; unknown endpoints default to **hr** service in \`parseServiceFromEndpoint\` (lines 398–399).

### 1.3 \`shellBffRelayGetDashboardRole\`

**File:** \`packages/shell/lib/shell-bff-json-relay.ts\`

- **Env (lines 5–6):** \`API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''\`; \`BACKEND_API_URL\` = if base ends with \`/api\` then base else concatenation of base + \`/api\` (see source lines 5–6).
- **\`shellBffRelayGetDashboardRole\` (lines 136–149):** Calls \`shellBffRelayGetJsonSequential\` with \`shellBffDashboardRoleUrls(slug)\` — **only HTTP(S) URLs** are tried (\`shellBffRelayGetJsonSequential\` line 80: \`if (!url.startsWith('http')) continue\`). If \`NEXT_PUBLIC_API_BASE_URL\` unset → URLs are **not** \`http...\` → loop skips all → **503 JSON** with \`messages.unavailableLabel\` (lines 97–104). **No inline mock JSON success path.**
- **Headers:** \`headersBase: shellJsonUpstreamHeaders(request)\` (line 148) → forwards **Authorization** + **X-Tenant-Id** (from \`packages/shell/lib/shell-upstream-auth.ts\` lines 61–71).

### 1.4 Conclusion: can the frontend function without env vars?

**Partially.** Shell client microservice helpers (\`getMicroserviceUrl\` in \`microservice-urls.ts\`) fall back to \`http://localhost:{defaultPort}\` on the server and browser-specific fallbacks when per-MFE env vars are unset (see lines 85–127). **BFF-critical paths** such as \`getBackendApiBaseForBffRequest\` **throw** if no backend base is configured. \`shellBffRelayGetDashboardRole\` **requires** \`NEXT_PUBLIC_API_BASE_URL\` (or whatever makes \`BACKEND_API_URL\` an absolute \`http\` URL) or it returns **503**. \`microservice-registry\` \`getServiceUrlFromBase\` returns \`''\` when \`NEXT_PUBLIC_API_BASE_URL\` and \`API_BASE_URL\` are both unset, but individual service entries still carry **localhost** defaults when \`getServiceUrlFromBase\` returns empty for some code paths — **inconsistent**; operational setups still need explicit gateway/base URLs for reliable cross-origin BFF.

---

## 2. Module reality classification

### 2.1 Shell

| Surface | Status | Evidence |
|---------|--------|----------|
| Attendance check-in (dashboard) | [REAL] | \`workforceApi\` / shell \`/api/attendance/*\` proxies (dashboard \`page.tsx\` uses attendance-related APIs via workforce stack; check-in widget uses shell routes — pattern established in repo docs). |
| Attendance check-out | [REAL] | Same family as check-in (shell BFF attendance routes). |
| Attendance today (punch state) | [REAL] | \`workforceApi\` + attendance queries on dashboard. |
| Auth \`/api/auth/me\` | [REAL] | Shared shell auth proxy pattern (not re-opened in this pass). |
| Dashboard data | [PARTIAL] | KPIs from \`workforceApi\` \`useQuery\` paths; **notifications** \`fetchNotifications\` returns **hardcoded zeros** — **[MOCK]** (\`packages/shell/app/dashboard/page.tsx\` lines 296–302). |
| Payroll deductions (RealTimeDeductions) | [REAL] | Template cites \`getEndpointUrl('/api/payroll/salary/deductions')\` — registry-based. |
| Notification inbox | [MOCK] | \`fetchNotifications\` async function returns literal \`{ system: 0, hr: 0, department: 0, total: 0 }\` (lines 296–302); \`useQuery\` key \`['notifications']\` (lines 692–698). |
| Admin tenant management | [REAL] | Admin MFE \`/api/tenants\` **PROXY** to backend (Target 3). |
| Universal search | [SCAFFOLD] | \`packages/shell/components/layout/Navbar.tsx\` lines 114–116: comment "Implement search functionality" / "add actual search logic" — no \`fetch\` on submit. |

### 2.2 HRMS MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Payroll process GET | [REAL] | Proxies (per repo / prior audits). |
| Payroll approvals GET/POST | [REAL] | Same. |
| Payroll employees | [REAL] | Same. |
| Attendance clock-in | [REAL] | Forwards to shell/HRMS API routes. |
| Attendance check-in | [REAL] | Multi-endpoint try pattern in HRMS proxies. |
| HR employees | [REAL] | Target 5 — \`fetch\` to \`getHrApiUrl()/employees\`. |
| HR leaves | [REAL] | Multi-endpoint \`fetch\` proxy. |
| HR stores | [REAL] | \`fetch\` to HRMS/backends. |
| JTS tasks | [REAL] | Catch-all and dedicated JTS route handlers proxy upstream (Target 4). |
| Journal entry create | [SCAFFOLD] | (Per template / financial journal page patterns — not re-verified in this file pass.) |

### 2.3 Financial MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Financial BFF \`/api/financial/*\` | [REAL] | Catch-all proxy pattern in financial MFE (existing). |
| Vendor list \`/expenses/vendors\` | [REAL] | \`fetchWithBrowserAuth(financialMfeApiUrl(endpoint))\` (vendors \`page.tsx\` lines 155–158). |
| Financial \`/financial\` page | [SCAFFOLD]/[MOCK] UI | No \`fetch\`/\`useQuery\` in page file grep. |
| Ledger page | [MOCK] | Inline arrays only (\`ledger/page.tsx\` lines 32–88). |
| Accounts page | [SCAFFOLD] | Placeholder only. |
| Revenue reads API module | [REAL] | \`financialRevenueReadsApi.ts\` \`fetchWithBrowserAuth\` to \`/api/financial/revenue\`. |
| Expenses index | [REAL]/[PARTIAL] | \`useFinancialEmployeeExpenses\` → \`fetchEmployeeExpensesList\` (hook lines 9–14). |

### 2.4 CRM MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| (Template row retained) | [MOCK] / [PARTIAL] | Inline route handlers and engagement API — unchanged from prior classification; not re-read in this pass. |

### 2.5 Sales MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Optical POS order detail | [REAL] | \`fetchOpticalOrder\` → \`salesMfeApiUrl('/api/sales/optical-orders/:id')\` (Target 7). |
| Optical payment PATCH | [REAL] | \`useAddPayment\` → \`patchOpticalOrderPayment\` (\`useOpticalOrderMutations.ts\` lines 34–42). |
| Optical status PATCH | [REAL] | \`useUpdateOrderStatus\` → \`patchOpticalOrderStatus\` (lines 23–31). |
| Other template rows | (unchanged) | CRM sales orders mock, etc. |

### 2.6 Inventory MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Inventory list \`/inventory\` | [REAL] or [MOCK] | \`useInventoryItemsList\` → \`fetchInventoryItemsList\` → \`apiRequest('/items')\` (\`inventoryItemsReadsApi.ts\` line 55–57). **Real** when \`NEXT_PUBLIC_API_BASE_URL\` or \`API_BASE_URL\` set and \`getInventoryAPIUrl()\` non-empty; else internal + \`getMockData\`. |
| Inventory delete | [PARTIAL] | \`deleteInventoryItem\` via same \`apiRequest\` stack — real or mock success path (Target 8). |

### 2.7 Admin MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Tenants | [PROXY]→[REAL] | Target 3 |
| Users | [PROXY]→[REAL] | GET proxy; writes forbidden |
| Roles | [PROXY]→[REAL] | GET proxy |
| System | N/A | No \`/api/system/route.ts\`; health/alerts separate |
| Organizations | [PROXY]→[REAL] | Target 3 |
| Notifications | [PROXY]→[REAL] | Target 3 |

---

## 3. Backend contract (what must exist for each REAL surface)

### 3.1 Shell attendance

For shell dashboard attendance and workforce widgets to return non-empty data, the **gateway** implied by \`NEXT_PUBLIC_API_BASE_URL\` / \`BACKEND_API_BASE_URL\` / shell BFF env must expose routes consumed by \`workforceApi\` (HR/attendance/payroll modules on the shared API host). **Exact path matrix** is defined in \`packages/shell/lib/api/workforceApi.ts\` (not opened in this audit pass — follow imports from \`packages/shell/app/dashboard/page.tsx\` line 68). **Auth:** Bearer or cookie token plus **X-Tenant-Id** (or JWT tenant claim) must be accepted by upstream HR/attendance services.

---

## Appendix A — TARGET 1 full file contents (verbatim)

### A.1 \`packages/shell/lib/backend-api-config.ts\`

${fence('typescript', rf('packages/shell/lib/backend-api-config.ts'))}

### A.2 \`packages/shell/lib/microservice-registry.ts\`

${fence('typescript', rf('packages/shell/lib/microservice-registry.ts'))}

### A.3 \`packages/shell/lib/microservice-urls.ts\`

${fence('typescript', rf('packages/shell/lib/microservice-urls.ts'))}

### A.4 \`packages/shell/lib/shell-bff-json-relay.ts\`

${fence('typescript', rf('packages/shell/lib/shell-bff-json-relay.ts'))}
`

writeFileSync(join(ROOT, 'docs/ETELIOS_FRONTEND_REALITY_AUDIT.md'), md, 'utf8')
console.log('Wrote docs/ETELIOS_FRONTEND_REALITY_AUDIT.md')
