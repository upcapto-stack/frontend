# Etelios frontend reality audit

**Generated:** Sunday May 10, 2026
**Repo:** hrms-frontend (Yuvraj — frontend only; no backend services in this workspace)
**Method:** Agent code-only read of source files; shell infra files appended verbatim below.

---

## 0. Target extraction log (verbatim commands + file lists)

### TARGET 1 — Shell URL files (full contents: see **Appendix A**)

#### TARGET 1 Q&A — env vars, when unset, hardcoded fallbacks

**`packages/shell/lib/backend-api-config.ts`** — Env: `BACKEND_API_BASE_URL`, `INTERNAL_API_BASE_URL`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_DEFAULT_BACKEND_URL`, `NODE_ENV`, optional `BFF_SAME_ORIGIN_CHECK_EXTRA_HOSTNAMES`. When all base envs unset: `getBackendApiBaseUrl()` → `''`; `getBackendApiUrl()` returns `''` in dev, throws in prod; `getBackendApiBaseForBffRequest` throws `MISSING_BACKEND_URL`. No hardcoded API host fallback.

**`packages/shell/lib/microservice-registry.ts`** — Env: `NEXT_PUBLIC_API_BASE_URL`, `API_BASE_URL`, `NEXT_PUBLIC_WS_URL`, `NEXT_PUBLIC_WS_SERVER_URL`, `NODE_ENV`. When API base unset: `getServiceUrlFromBase` → `''` but service `url` uses `|| 'http://localhost:PORT'` per service in `DEFAULT_REGISTRY`.

**`packages/shell/lib/microservice-urls.ts`** — Env: per-MFE `NEXT_PUBLIC_*_URL` plus `NODE_ENV`. When a given env unset: browser localhost → `http://localhost:{defaultPort}`; other browser cases → `window.location.origin` or `''`; server → `http://localhost:{defaultPort}`. `getConfiguredAdminMfeBaseUrl` → `null` if unset.

**`packages/shell/lib/shell-bff-json-relay.ts`** — Env: `NEXT_PUBLIC_API_BASE_URL` only. When unset: candidate URLs do not start with `http` → all skipped → **503** JSON error; no mock success body.

### TARGET 2 — Dashboard page sampled

`packages/shell/app/dashboard/store-manager/page.tsx` is **not** a data-rich dashboard: it only `router.replace('/dashboard')` in `useEffect` (lines 9–11). The substantive dashboard is `packages/shell/app/dashboard/page.tsx` (uses `useQuery`, `workforceApi`, etc.).

**Relay:** `shellBffRelayGetDashboardRole` uses real `fetch` to HTTP(S) candidates with `shellJsonUpstreamHeaders`; no inline mock JSON — failures → 503/500.

**Dashboard when backend empty:** workforce helper functions return **default embedded objects** (e.g. `fetchAttendanceStats` lines 123–128). `fetchNotifications` (lines 296–302) returns hardcoded zero counts **[MOCK]**.

### TARGET 3 — Admin MFE routes (classification)

| Route file | Classification | Evidence |
|------------|----------------|----------|
| `packages/admin-mfe/app/api/tenants/route.ts` | **PROXY** | `tenantsService.getTenants` then multi-`fetch` to `${BACKEND_IP_URL}/api/tenants`, `/api/admin/tenants`, `${ADMIN_API_URL}/tenants`, etc. (lines 46–77 GET; 171–178 POST). |
| `packages/admin-mfe/app/api/users/route.ts` | **PROXY** (GET only) | `fetch` loop to `${ADMIN_API_URL}/users`, `${BACKEND_API_URL}/admin/users`, `${API_BASE_URL}/api/admin/users` (lines 31–35, 44–54). POST/PUT/DELETE return **403 FORBIDDEN** (lines 178–186, 191–199, 306–314). |
| `packages/admin-mfe/app/api/roles/route.ts` | **PROXY** (GET only) | Same pattern to `/admin/roles` (lines 15–18, 28–41). POST returns **403** (lines 85–93). |
| `packages/admin-mfe/app/api/system/route.ts` | **FILE NOT FOUND** | No `app/api/system/route.ts`; related: `system/health/route.ts`, `system/alerts/route.ts`, `settings/system/route.ts`. |
| `packages/admin-mfe/app/api/organizations/route.ts` | **PROXY** (GET); POST **403** | Lines 31–35 fetch loop; POST 403 lines 103–111. |
| `packages/admin-mfe/app/api/notifications/route.ts` | **PROXY** | `fetch` to `${ADMIN_API_URL}/notifications` variants (lines 31–35, 44–57). |
| `packages/admin-mfe/lib/services/tenants.service.ts` | **PROXY** (+ **MOCK** helpers) | `getTenants` → `apiClient.getTenants` (lines 82–85). `getTenantUsage`, `getTenantLimits`, `getTenantBilling` return hardcoded structures with `TODO` (lines 150–205). |
| `packages/admin-mfe/lib/services/system.service.ts` | **MOCK** | `getSystemStatus`, `getBackupStatus`, `getSystemLogs` return zeros/empty with `TODO` comments (lines 29–77). |
| `packages/admin-mfe/lib/api.ts` | **CLIENT PROXY** | `API_BASE_URL` from `NEXT_PUBLIC_API_BASE_URL` / `API_BASE_URL` (line 10). `request()` uses `fetch(fullUrl)` with Bearer from `getAccessToken` (lines 59–123). |

### TARGET 4 — JTS routes

**Command:** `find packages/hrms-mfe/src/app/api/jts -name "route.ts" | sort`

```text
packages/hrms-mfe/src/app/api/jts/[[...path]]/route.ts
packages/hrms-mfe/src/app/api/jts/escalations/console/route.ts
packages/hrms-mfe/src/app/api/jts/self-tasks/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/[id]/attachments/[attachmentId]/presign-download/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/[id]/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/[id]/status/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/[id]/subtasks/[subtaskId]/status/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/[id]/subtasks/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/[id]/timer/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/[id]/timer/start/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/[id]/timer/stop/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/self-tasks/route.ts
packages/hrms-mfe/src/app/api/jts/tasks/self/route.ts
```

**First three files read (alphabetically):** `[[...path]]/route.ts`, `escalations/console/route.ts`, `self-tasks/route.ts`.

- **Do JTS routes proxy?** Yes. `[[...path]]/route.ts` function `proxy()` builds candidate upstream URLs from `getExplicitJtsUpstreamBases()` (`JTS_API_URL`, `NEXT_PUBLIC_JTS_API_URL`), `getBackendApiUrl()`, `getApiBaseUrl()`, then `fetch(url, …)` (lines 85–157).
- **Upstream URL pattern:** `${base}/v1/jts/${tail}`, `${base}/jts/${tail}`, plus `addGatewayJtsCandidates` paths like `/v1/jts/`, `/jts/`, `/jts-service/jts/`, `/hrms/jts/`, `/hr/jts/` (lines 71–78, 105–134 in `[[...path]]/route.ts`).

`packages/hrms-mfe/src/lib/api/jts-client.ts` exists. **`getJtsBaseUrl()`** (lines 62–81): uses HRMS proxy path when `useHrmsJtsProxy()` (`NEXT_PUBLIC_JTS_USE_HRMS_PROXY === 'true'` or prod without `NEXT_PUBLIC_JTS_API_URL`); else `resolveJtsBaseUrl(NEXT_PUBLIC_JTS_API_URL)`; else `getHrmsAppBasePath()/api`; else internal `API_BASE_URL` / `NEXT_PUBLIC_API_BASE_URL`.

#### FILE: packages/hrms-mfe/src/app/api/jts/[[...path]]/route.ts (full)

```typescript
/**
 * Fallback JTS proxy — forwards any /api/jts/* path not handled by a more specific route
 * (e.g. /tasks/summary/me, /tasks/:id/accept, /analytics, /approvals/pending).
 *
 * Production: enables same-origin / cookie-friendly access without exposing JTS host to the browser.
 */
import { NextRequest, NextResponse } from 'next/server'
import { resolveJtsBaseUrl } from '@etelios/shared/lib/jts'
import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

export const runtime = 'nodejs'

const TIMEOUT_MS = 28_000

/**
 * After a 404, try the next upstream URL. Shared gateways often mount JTS under a different
 * prefix; the first hit may be hr-service or another app returning generic JSON/HTML 404
 * (not always `ROUTE_NOT_FOUND`), which would incorrectly stop the chain.
 */
function shouldTryNextJtsCandidate(status: number): boolean {
  return status === 404
}

/** Same as tasks proxy — try dedicated JTS host before shared API gateway candidates. */
function getExplicitJtsUpstreamBases(): string[] {
  const raw =
    process.env.JTS_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_JTS_API_URL?.trim() ||
    ''
  if (!raw) return []
  const normalized = resolveJtsBaseUrl(raw).replace(/\/+$/, '')
  if (!normalized || normalized.includes('undefined')) return []
  const bases = new Set<string>([normalized])
  if (!normalized.endsWith('/api')) {
    bases.add(`${normalized}/api`)
  }
  return [...bases]
}

function forwardHeaders(req: NextRequest): Record<string, string> {
  const h: Record<string, string> = {
    'Content-Type': req.headers.get('content-type') || 'application/json',
  }
  const auth = resolveAuthorizationForUpstream(req)
  if (auth) h.Authorization = auth
  const tid = req.headers.get('x-tenant-id') || req.headers.get('X-Tenant-Id')
  if (tid) h['X-Tenant-Id'] = tid
  return h
}

/** Avoid fetch() back to this Next app when API_BASE_URL was mis-set to the HRMS dev origin (infinite proxy loop). */
function sameOriginAsRequest(req: NextRequest, absoluteUrl: string): boolean {
  try {
    const incoming = new URL(req.url)
    const target = new URL(absoluteUrl)
    return incoming.hostname === target.hostname && incoming.port === target.port
  } catch {
    return false
  }
}

function addGatewayJtsCandidates(
  req: NextRequest,
  add: (u: string) => void,
  base: string,
  search: string,
  tail: string
): void {
  if (!base || base.includes('undefined')) return
  const paths = [
    `/v1/jts/${tail}${search}`,
    `/jts/${tail}${search}`,
    `/jts-service/jts/${tail}${search}`,
    `/v1/jts-service/jts/${tail}${search}`,
    `/hrms/jts/${tail}${search}`,
    `/hr/jts/${tail}${search}`,
  ]
  for (const p of paths) {
    const u = `${base.replace(/\/+$/, '')}${p}`
    if (!sameOriginAsRequest(req, u)) add(u)
  }
}

async function proxy(req: NextRequest, pathSegments: string[]): Promise<NextResponse> {
  const BACKEND = getBackendApiUrl()
  const API_BASE = getApiBaseUrl().replace(/\/+$/, '')
  const tail = pathSegments.join('/')
  const search = new URL(req.url).search || ''
  const method = req.method.toUpperCase()

  const body =
    method === 'GET' || method === 'HEAD' || method === 'OPTIONS'
      ? undefined
      : await req.arrayBuffer()

  const seen = new Set<string>()
  const candidates: string[] = []
  const add = (u: string) => {
    if (seen.has(u)) return
    seen.add(u)
    candidates.push(u)
  }

  for (const base of getExplicitJtsUpstreamBases()) {
    const v1 = `${base.replace(/\/+$/, '')}/v1/jts/${tail}${search}`
    const plain = `${base.replace(/\/+$/, '')}/jts/${tail}${search}`
    if (!sameOriginAsRequest(req, v1)) add(v1)
    if (!sameOriginAsRequest(req, plain)) add(plain)
  }

  /**
   * Try `/v1/jts/...` before `/jts/...` — some gateways route unversioned `/api/jts/*` to hr-service while
   * JTS lives under `/api/v1/jts/*`. Skip URLs that target this same Next origin (misconfigured env).
   */
  if (BACKEND) {
    addGatewayJtsCandidates(req, add, BACKEND, search, tail)
    if (!BACKEND.endsWith('/api')) {
      const u = `${BACKEND.replace(/\/+$/, '')}/api/jts/${tail}${search}`
      if (!sameOriginAsRequest(req, u)) add(u)
    }
    const root = BACKEND.replace(/\/api\/?$/, '')
    if (root && root !== BACKEND) {
      addGatewayJtsCandidates(req, add, root, search, tail)
    }
  }
  if (API_BASE) {
    const apiPrefix = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`
    addGatewayJtsCandidates(req, add, apiPrefix, search, tail)
    const apiRoot = apiPrefix.replace(/\/api\/?$/, '')
    if (apiRoot && apiRoot !== apiPrefix) {
      addGatewayJtsCandidates(req, add, apiRoot, search, tail)
    }
  }

  if (candidates.length === 0) {
    return NextResponse.json(
      {
        success: false,
        code: 'JTS_PROXY_CONFIG',
        message:
          'No JTS upstream URLs to try. Set API_BASE_URL / NEXT_PUBLIC_API_BASE_URL to your API gateway (not this HRMS app URL), or set JTS_API_URL to the jts-service base. If API_BASE_URL is localhost:3002, it is wrong for server-side proxy.',
      },
      { status: 503 }
    )
  }

  let lastStatus = 502
  let lastRouteNotFound: { buf: ArrayBuffer; ct: string } | null = null
  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        method,
        headers: forwardHeaders(req),
        body: body && body.byteLength > 0 ? body : undefined,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      lastStatus = res.status
      if (res.ok || res.status === 201 || res.status === 204) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        return new NextResponse(buf, {
          status: res.status,
          headers: { 'Content-Type': ct },
        })
      }

      // Preserve business/auth errors — but 404 ROUTE_NOT_FOUND often means wrong mount; try next URL.
      if ([400, 401, 403, 404, 409, 422, 429].includes(res.status)) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        if (shouldTryNextJtsCandidate(res.status)) {
          lastRouteNotFound = { buf, ct }
          continue
        }
        return new NextResponse(buf, {
          status: res.status,
          headers: { 'Content-Type': ct },
        })
      }
    } catch {
      continue
    }
  }

  if (lastRouteNotFound) {
    const ct = lastRouteNotFound.ct || 'application/json'
    try {
      const text = new TextDecoder().decode(lastRouteNotFound.buf)
      const j = JSON.parse(text) as Record<string, unknown>
      const svc = String(j?.service || '').toLowerCase()
      const p = String(j?.path || '')
      if (svc === 'hr-service' && p.includes('/jts/')) {
        return NextResponse.json(
          {
            success: false,
            code: 'JTS_NOT_MOUNTED_ON_API_BASE',
            message:
              'This API gateway (hr-service) does not expose JTS on the paths we tried. Point API_BASE_URL at a gateway that includes jts-service, or set JTS_API_URL / NEXT_PUBLIC_JTS_API_URL to the JTS base URL (same host you use when calling JTS directly).',
            path: p || undefined,
            triedProxy: true,
          },
          { status: 404, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        )
      }
    } catch {
      /* return raw body */
    }
    return new NextResponse(lastRouteNotFound.buf, {
      status: 404,
      headers: { 'Content-Type': ct },
    })
  }

  const status =
    process.env.NODE_ENV === 'production'
      ? 502
      : lastStatus >= 400 && lastStatus < 600
        ? lastStatus
        : 502

  return NextResponse.json(
    {
      success: false,
      code: 'JTS_UPSTREAM',
      message: 'JTS service unavailable',
    },
    { status }
  )
}

type Ctx = { params: Promise<{ path?: string[] }> }

export async function GET(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function POST(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function PATCH(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  const { path } = await ctx.params
  return proxy(req, path ?? [])
}
```


#### FILE: packages/hrms-mfe/src/app/api/jts/escalations/console/route.ts (full)

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { collectJtsEscalationsConsoleUpstreamUrls } from '@/lib/jts-collect-upstream-urls'
import { jtsUpstreamHeaders } from '@/lib/jts-upstream-proxy-shared'

export const runtime = 'nodejs'

const TIMEOUT_MS = 28_000

/**
 * Dedicated proxy for `GET /api/jts/escalations/console` — uses the **same** upstream URL matrix
 * as `GET /api/jts/tasks`, plus optional exact URL override:
 *
 * `JTS_ESCALATIONS_CONSOLE_URL` = full URL that works when you hit the backend directly
 * (e.g. `https://host/api/v1/jts/escalations/console`). Tried first. Set in `packages/hrms-mfe/.env.local`.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const qs = searchParams.toString()
  const querySuffix = qs ? `?${qs}` : ''
  const urls = collectJtsEscalationsConsoleUpstreamUrls(qs)

  if (urls.length === 0) {
    return NextResponse.json(
      { success: false, code: 'JTS_PROXY_CONFIG', message: 'API base URL is not configured' },
      { status: 503 }
    )
  }

  const headers = jtsUpstreamHeaders(request)

  for (const backendUrl of urls) {
    try {
      const res = await fetch(backendUrl, {
        method: 'GET',
        headers,
        credentials: 'include',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })

      if (res.ok) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        return new NextResponse(buf, { status: res.status, headers: { 'Content-Type': ct } })
      }

      if (res.status === 401 || res.status === 403) {
        const body = await res.json().catch(() => ({}))
        return NextResponse.json(
          {
            success: false,
            error: (body as { error?: string }).error || 'Not authorized',
            message: (body as { message?: string }).message || 'Not authorized',
          },
          { status: res.status }
        )
      }

      if (res.status === 404) continue

      if (res.status === 429) {
        return NextResponse.json(
          { success: false, error: 'Rate limit exceeded', message: 'Too many requests.' },
          { status: 429 }
        )
      }

      if ([500, 502, 503, 504].includes(res.status)) continue
    } catch {
      continue
    }
  }

  return NextResponse.json(
    {
      success: false,
      code: 'JTS_ESCALATIONS_CONSOLE',
      message: 'Escalations console endpoint not found on any configured JTS upstream.',
    },
    { status: 404 }
  )
}
```


#### FILE: packages/hrms-mfe/src/app/api/jts/self-tasks/route.ts (full)

```typescript
import type { NextRequest } from 'next/server'

import { handleJtsCreateSelfTaskPost } from '@/lib/jts-create-self-task-proxy'

// POST /api/jts/self-tasks - Create self task (requires approval)
export async function POST(request: NextRequest) {
  return handleJtsCreateSelfTaskPost(request)
}
```


### TARGET 5 — HR routes (top of sorted list) + classifications

**Command:** `find packages/hrms-mfe/src/app/api/hr -name "route.ts" | sort | head -20`

```text
packages/hrms-mfe/src/app/api/hr/[[...path]]/route.ts
packages/hrms-mfe/src/app/api/hr/departments/[id]/route.ts
packages/hrms-mfe/src/app/api/hr/departments/route.ts
packages/hrms-mfe/src/app/api/hr/employees/[id]/assign-role/route.ts
packages/hrms-mfe/src/app/api/hr/employees/[id]/profile/route.ts
packages/hrms-mfe/src/app/api/hr/employees/[id]/route.ts
packages/hrms-mfe/src/app/api/hr/employees/[id]/status/route.ts
packages/hrms-mfe/src/app/api/hr/employees/bulk-actions/route.ts
packages/hrms-mfe/src/app/api/hr/employees/bulk-import/process/route.ts
packages/hrms-mfe/src/app/api/hr/employees/bulk-import/route.ts
packages/hrms-mfe/src/app/api/hr/employees/email/route.ts
packages/hrms-mfe/src/app/api/hr/employees/export/route.ts
packages/hrms-mfe/src/app/api/hr/employees/hierarchy/route.ts
packages/hrms-mfe/src/app/api/hr/employees/org-chart/route.ts
packages/hrms-mfe/src/app/api/hr/employees/route.ts
packages/hrms-mfe/src/app/api/hr/gates/[[...path]]/route.ts
packages/hrms-mfe/src/app/api/hr/holidays/route.ts
packages/hrms-mfe/src/app/api/hr/incentive/claims/[id]/approve/route.ts
packages/hrms-mfe/src/app/api/hr/incentive/claims/[id]/reject/route.ts
packages/hrms-mfe/src/app/api/hr/incentive/claims/[id]/route.ts
```

| File | Classification |
|------|----------------|
| `packages/hrms-mfe/src/app/api/hr/employees/route.ts` GET | **PROXY** — `getHrApiUrl()` + `fetch(`${HR_API_URL}/employees?...`, createFetchOptions)` (lines 182–194). |
| `packages/hrms-mfe/src/app/api/hr/leaves/route.ts` GET | **PROXY** — `possibleEndpoints` including `${BACKEND_API_URL}/hr/leave-requests`, `${HRMS_API_URL}/leaves`, etc., `fetch` in loop (lines 34–48). |
| `packages/hrms-mfe/src/app/api/hr/stores/route.ts` GET | **PROXY** — `possibleEndpoints` `${HRMS_API_URL}/stores`, `${BACKEND_API_URL}/hr/stores`, `fetch` + `createFetchOptions` (lines 28–50). |
| `packages/hrms-mfe/src/app/api/employees/route.ts` GET | **PROXY** — `${HRMS_API_URL}/employees?...` with `fetch` (lines 37–56); imports `USE_MOCK_API` from `@/lib/api-config` but comment says forced false (lines 2–6). |

### TARGET 6 — Financial MFE grep evidence

**Grep** `fetch|useQuery|useMutation|apiClient` on listed pages:

- `packages/financial-mfe/app/expenses/vendors/page.tsx`: **matches** — `fetchWithBrowserAuth` in `loadVendors` (lines 155–158), loop `VENDOR_LIST_ENDPOINTS` (lines 52, 153–172).
- `packages/financial-mfe/app/financial/page.tsx`: **no matches** for those patterns — navigation/UI; no direct `fetch`/`useQuery` in file (large icon import surface).
- `packages/financial-mfe/app/expenses/page.tsx`: **useFinancialEmployeeExpenses** (line 15 import, line 193 `useFinancialEmployeeExpenses(employeeId, isEmployee)`) → **useQuery** inside hook `packages/financial-mfe/hooks/useFinancialEmployeeExpenses.ts` calling `fetchEmployeeExpensesList`.
- `packages/financial-mfe/app/financial/ledger/page.tsx`: **no matches** — `useState` only; `accounts` and `ledgerEntries` are **inline const arrays** (lines 32–88) — **[MOCK]** presentation data.
- `packages/financial-mfe/app/financial/accounts/page.tsx`: **no matches** — static placeholder copy ("Accounts content goes here", line 27) — **[SCAFFOLD]**.
- `packages/financial-mfe/core/api/financialRevenueReadsApi.ts`: **fetchWithBrowserAuth** — `fetchFinancialRevenueList` → `financialMfeApiUrl(\`/api/financial/revenue${qs(filters)}\`)` (lines 75–79); `fetchFinancialRevenueSummary` → `/api/financial/revenue/summary` (lines 94–98).

### TARGET 7 — Sales optical order detail

- **On load:** `useOpticalOrder(id)` in `packages/sales-mfe/app/pos/optical/orders/[id]/page.tsx` (line 32) → `useQuery` in `useOpticalOrders.ts` (lines 31–37) with `queryFn: () => fetchOpticalOrder(id!)`.
- **`fetchOpticalOrder`** (`packages/sales-mfe/core/api/salesOpticalOrdersApi.ts` lines 59–70): `salesMfeApiUrl(\`/api/sales/optical-orders/${encodeURIComponent(id)}\`)` + `fetchWithBrowserAuth`.
- **Status / payment / cancel:** Page uses `useUpdateOrderStatus`, `useAddPayment`, `useCancelOrder` from `@/hooks/useOrderMutations` (lines 14–15, 33–35) which re-export `useOpticalOrderMutations.ts` (`patchOpticalOrderStatus`, `patchOpticalOrderPayment`, `patchOpticalOrderCancel`) — **wired to mutations**, not display-only.
- **Prescription section:** Display-only formatting via `formatPrescription` (lines 21–27, used in table).
- **Detail page file also imports** `useOpticalOrder` from `@/hooks/useOpticalOrders` — **not** `useOpticalOrderMutations` directly for those three; aliases resolve to optical API.

### TARGET 8 — Inventory list / mock

**Command:** `grep -n ... api-config.ts | head -30`

```text
11: * - Environment variable नहीं होने पर automatically mock data use होगा
40:// API Base URL - Environment variable से लो, नहीं तो mock mode
45:  // Internal Next.js API routes (for mock data)
46:  INTERNAL_API_BASE_URL: '/api/inventory',
51:  // Whether to use real API or mock data
52:  USE_REAL_API: !!(process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL),
55:  isApiAvailable(): boolean {
56:    return this.USE_REAL_API && !!this.INVENTORY_API_BASE_URL;
61:    return this.isApiAvailable() 
63:      : this.INTERNAL_API_BASE_URL;
69:  if (!API_CONFIG.isApiAvailable()) {
92:// API Request wrapper with automatic fallback to mock data
105:    if (API_CONFIG.isApiAvailable()) {
130:        // If API returns error status, fallback to mock
131:        // API error, falling back to mock data
137:          // Network error for ${endpoint}, falling back to mock data
144:    // Fallback to internal mock API
145:    const internalUrl = `${API_CONFIG.INTERNAL_API_BASE_URL}${endpoint}`;
147:    // For DELETE/PUT/POST, just return success for mock
149:      return { success: true, message: 'Operation completed (mock mode)' } as T;
176:    // Final fallback - return mock data directly
177:    return getMockData(endpoint) as T;
182:function getMockData(endpoint: string): any {
```

- **Real data when:** `API_CONFIG.USE_REAL_API` is true **and** `INVENTORY_API_BASE_URL` non-empty. `USE_REAL_API: !!(process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL)` (`api-config.ts` line 52). `isApiAvailable()` requires both (lines 55–56).
- **Mock / internal when:** env base missing → `getBaseUrl()` returns `INTERNAL_API_BASE_URL` `/api/inventory` (lines 60–63). `apiRequest` falls through to internal fetch then `getMockData` (lines 144–177).

---

## 1. URL resolution foundation

How every backend call reaches the server.

### 1.1 `getBackendApiUrl()` / `getBackendApiBaseUrl()` implementation

**File:** `packages/shell/lib/backend-api-config.ts`

- **Env chain (function `getBackendApiBaseUrl`, lines 100–107):** `BACKEND_API_BASE_URL` → `INTERNAL_API_BASE_URL` → `NEXT_PUBLIC_API_BASE_URL` → `NEXT_PUBLIC_DEFAULT_BACKEND_URL`; if all unset → `''`.
- **`getBackendApiUrl()` (lines 187–198):** If base empty: in **production** calls `assertValidBackendBaseUrl('')` which **throws** `BackendConfigError` `MISSING_BACKEND_URL` (lines 121–126); in **non-production** returns `''` without throwing. If base set, appends `/api` via `appendApiToBase` (lines 90–94, 198).
- **`getBackendApiBaseForBffRequest` (lines 171–180):** If base empty → **always throws** `BackendConfigError` `MISSING_BACKEND_URL` (no prod/dev split).

### 1.2 `getEndpointUrl()` / microservice-registry

**File:** `packages/shell/lib/microservice-registry.ts`

- **`getApiBaseUrl()` (lines 25–26):** `NEXT_PUBLIC_API_BASE_URL || API_BASE_URL || ''`.
- **`getServiceUrlFromBase`:** If base empty → `''` (lines 35–37). **`DEFAULT_REGISTRY` services** use `getServiceUrlFromBase('/api/...') || 'http://localhost:PORT'` — **hardcoded localhost fallbacks** per service (e.g. auth lines 65, hr lines 74–75, attendance 98–99, payroll 107–108, etc.).
- **`getEndpointUrl` / `MicroserviceRegistry.getEndpointUrl` (lines 360–379):** Combines `getServiceUrl` + path; unknown endpoints default to **hr** service in `parseServiceFromEndpoint` (lines 398–399).

### 1.3 `shellBffRelayGetDashboardRole`

**File:** `packages/shell/lib/shell-bff-json-relay.ts`

- **Env (lines 5–6):** `API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''`; `BACKEND_API_URL` = if base ends with `/api` then base else concatenation of base + `/api` (see source lines 5–6).
- **`shellBffRelayGetDashboardRole` (lines 136–149):** Calls `shellBffRelayGetJsonSequential` with `shellBffDashboardRoleUrls(slug)` — **only HTTP(S) URLs** are tried (`shellBffRelayGetJsonSequential` line 80: `if (!url.startsWith('http')) continue`). If `NEXT_PUBLIC_API_BASE_URL` unset → URLs are **not** `http...` → loop skips all → **503 JSON** with `messages.unavailableLabel` (lines 97–104). **No inline mock JSON success path.**
- **Headers:** `headersBase: shellJsonUpstreamHeaders(request)` (line 148) → forwards **Authorization** + **X-Tenant-Id** (from `packages/shell/lib/shell-upstream-auth.ts` lines 61–71).

### 1.4 Conclusion: can the frontend function without env vars?

**Partially.** Shell client microservice helpers (`getMicroserviceUrl` in `microservice-urls.ts`) fall back to `http://localhost:{defaultPort}` on the server and browser-specific fallbacks when per-MFE env vars are unset (see lines 85–127). **BFF-critical paths** such as `getBackendApiBaseForBffRequest` **throw** if no backend base is configured. `shellBffRelayGetDashboardRole` **requires** `NEXT_PUBLIC_API_BASE_URL` (or whatever makes `BACKEND_API_URL` an absolute `http` URL) or it returns **503**. `microservice-registry` `getServiceUrlFromBase` returns `''` when `NEXT_PUBLIC_API_BASE_URL` and `API_BASE_URL` are both unset, but individual service entries still carry **localhost** defaults when `getServiceUrlFromBase` returns empty for some code paths — **inconsistent**; operational setups still need explicit gateway/base URLs for reliable cross-origin BFF.

---

## 2. Module reality classification

### 2.1 Shell

| Surface | Status | Evidence |
|---------|--------|----------|
| Attendance check-in (dashboard) | [REAL] | `workforceApi` / shell `/api/attendance/*` proxies (dashboard `page.tsx` uses attendance-related APIs via workforce stack; check-in widget uses shell routes — pattern established in repo docs). |
| Attendance check-out | [REAL] | Same family as check-in (shell BFF attendance routes). |
| Attendance today (punch state) | [REAL] | `workforceApi` + attendance queries on dashboard. |
| Auth `/api/auth/me` | [REAL] | Shared shell auth proxy pattern (not re-opened in this pass). |
| Dashboard data | [PARTIAL] | KPIs from `workforceApi` `useQuery` paths; **notifications** `fetchNotifications` returns **hardcoded zeros** — **[MOCK]** (`packages/shell/app/dashboard/page.tsx` lines 296–302). |
| Payroll deductions (RealTimeDeductions) | [REAL] | Template cites `getEndpointUrl('/api/payroll/salary/deductions')` — registry-based. |
| Notification inbox | [MOCK] | `fetchNotifications` async function returns literal `{ system: 0, hr: 0, department: 0, total: 0 }` (lines 296–302); `useQuery` key `['notifications']` (lines 692–698). |
| Admin tenant management | [REAL] | Admin MFE `/api/tenants` **PROXY** to backend (Target 3). |
| Universal search | [SCAFFOLD] | `packages/shell/components/layout/Navbar.tsx` lines 114–116: comment "Implement search functionality" / "add actual search logic" — no `fetch` on submit. |

### 2.2 HRMS MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Payroll process GET | [REAL] | Proxies (per repo / prior audits). |
| Payroll approvals GET/POST | [REAL] | Same. |
| Payroll employees | [REAL] | Same. |
| Attendance clock-in | [REAL] | Forwards to shell/HRMS API routes. |
| Attendance check-in | [REAL] | Multi-endpoint try pattern in HRMS proxies. |
| HR employees | [REAL] | Target 5 — `fetch` to `getHrApiUrl()/employees`. |
| HR leaves | [REAL] | Multi-endpoint `fetch` proxy. |
| HR stores | [REAL] | `fetch` to HRMS/backends. |
| JTS tasks | [REAL] | Catch-all and dedicated JTS route handlers proxy upstream (Target 4). |
| Journal entry create | [SCAFFOLD] | (Per template / financial journal page patterns — not re-verified in this file pass.) |

### 2.3 Financial MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Financial BFF `/api/financial/*` | [REAL] | Catch-all proxy pattern in financial MFE (existing). |
| Vendor list `/expenses/vendors` | [REAL] | `fetchWithBrowserAuth(financialMfeApiUrl(endpoint))` (vendors `page.tsx` lines 155–158). |
| Financial `/financial` page | [SCAFFOLD]/[MOCK] UI | No `fetch`/`useQuery` in page file grep. |
| Ledger page | [MOCK] | Inline arrays only (`ledger/page.tsx` lines 32–88). |
| Accounts page | [SCAFFOLD] | Placeholder only. |
| Revenue reads API module | [REAL] | `financialRevenueReadsApi.ts` `fetchWithBrowserAuth` to `/api/financial/revenue`. |
| Expenses index | [REAL]/[PARTIAL] | `useFinancialEmployeeExpenses` → `fetchEmployeeExpensesList` (hook lines 9–14). |

### 2.4 CRM MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| (Template row retained) | [MOCK] / [PARTIAL] | Inline route handlers and engagement API — unchanged from prior classification; not re-read in this pass. |

### 2.5 Sales MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Optical POS order detail | [REAL] | `fetchOpticalOrder` → `salesMfeApiUrl('/api/sales/optical-orders/:id')` (Target 7). |
| Optical payment PATCH | [REAL] | `useAddPayment` → `patchOpticalOrderPayment` (`useOpticalOrderMutations.ts` lines 34–42). |
| Optical status PATCH | [REAL] | `useUpdateOrderStatus` → `patchOpticalOrderStatus` (lines 23–31). |
| Other template rows | (unchanged) | CRM sales orders mock, etc. |

### 2.6 Inventory MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Inventory list `/inventory` | [REAL] or [MOCK] | `useInventoryItemsList` → `fetchInventoryItemsList` → `apiRequest('/items')` (`inventoryItemsReadsApi.ts` line 55–57). **Real** when `NEXT_PUBLIC_API_BASE_URL` or `API_BASE_URL` set and `getInventoryAPIUrl()` non-empty; else internal + `getMockData`. |
| Inventory delete | [PARTIAL] | `deleteInventoryItem` via same `apiRequest` stack — real or mock success path (Target 8). |

### 2.7 Admin MFE

| Surface | Status | Evidence |
|---------|--------|----------|
| Tenants | [PROXY]→[REAL] | Target 3 |
| Users | [PROXY]→[REAL] | GET proxy; writes forbidden |
| Roles | [PROXY]→[REAL] | GET proxy |
| System | N/A | No `/api/system/route.ts`; health/alerts separate |
| Organizations | [PROXY]→[REAL] | Target 3 |
| Notifications | [PROXY]→[REAL] | Target 3 |

---

## 3. Backend contract (what must exist for each REAL surface)

### 3.1 Shell attendance

For shell dashboard attendance and workforce widgets to return non-empty data, the **gateway** implied by `NEXT_PUBLIC_API_BASE_URL` / `BACKEND_API_BASE_URL` / shell BFF env must expose routes consumed by `workforceApi` (HR/attendance/payroll modules on the shared API host). **Exact path matrix** is defined in `packages/shell/lib/api/workforceApi.ts` (not opened in this audit pass — follow imports from `packages/shell/app/dashboard/page.tsx` line 68). **Auth:** Bearer or cookie token plus **X-Tenant-Id** (or JWT tenant claim) must be accepted by upstream HR/attendance services.

---

## Appendix A — TARGET 1 full file contents (verbatim)

### A.1 `packages/shell/lib/backend-api-config.ts`

```typescript
/**
 * Single source of truth for Shell BFF → real API (not the app origin or same logical origin).
 * Behind ALB+ECS + split DNS: Host may be internal; client-facing name is in X-Forwarded-Host / Forwarded.
 */

import type { NextRequest } from 'next/server'

const FORBIDDEN_BACKEND_EXACT_HOSTS = new Set(['app.etelios.com', 'www.app.etelios.com'])

export class BackendConfigError extends Error {
  constructor(
    message: string,
    public readonly code:
      | 'MISSING_BACKEND_URL'
      | 'INVALID_UPSTREAM_URL'
      | 'SELF_REFERENTIAL_UPSTREAM'
      | 'LOCALHOST_BACKEND_IN_PRODUCTION',
  ) {
    super(message)
    this.name = 'BackendConfigError'
  }
}

function isProductionNode(): boolean {
  return process.env.NODE_ENV === 'production'
}

/**
 * Strips port from a Host / pseudo-host (IPv4 `a:b`, IPv6 `[::1]:n`, or domain:port). Safe behind ALB.
 */
export function hostHeaderToHostname(host: string | null | undefined): string {
  if (!host) return ''
  const t = host.trim()
  if (!t) return ''
  const withScheme = t.includes('://') ? t : `https://${t}`
  try {
    return new URL(withScheme).hostname.toLowerCase()
  } catch {
    if (t.startsWith('[')) {
      const e = t.indexOf(']')
      return e > 0 ? t.slice(1, e).toLowerCase() : t
    }
    if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(t.split(':')[0])) {
      return t.split(':')[0].toLowerCase()
    }
    return t.split(':')[0].toLowerCase()
  }
}

/**
 * Inbound “who am I as seen by the client / ALB?” — not only `Host` (can be private IP, internal FQDN, or ALB).
 */
function collectRequestIdentityHostnames(request: NextRequest): Set<string> {
  const out = new Set<string>()

  const addRaw = (raw: string | null) => {
    for (const part of (raw || '').split(',')) {
      const h = hostHeaderToHostname(part)
      if (h) out.add(h)
    }
  }

  addRaw(request.headers.get('host'))
  // ALB: often preserves client host here when Host to target is internal; clients may not always set this.
  addRaw(request.headers.get('x-forwarded-host'))
  addRaw(request.headers.get('x-original-host'))
  // RFC 7239 (some proxies)
  const forwarded = request.headers.get('forwarded') || request.headers.get('Forwarded')
  if (forwarded) {
    for (const seg of forwarded.split(',')) {
      const m = /(?:^|;\s*)host=((?:[^";]+)|"[^"]+")/i.exec(seg.trim())
      if (m) {
        const v = m[1].trim().replace(/^"|"$/g, '')
        const h = hostHeaderToHostname(v)
        if (h) out.add(h)
      }
    }
  }

  // Split DNS / private listener: if Host is only 10.x and nothing else matches, ops can set known public FQDNs to block same-origin mistakes.
  const extra = process.env.BFF_SAME_ORIGIN_CHECK_EXTRA_HOSTNAMES?.split(',') ?? []
  for (const p of extra) {
    const h = hostHeaderToHostname(p.trim())
    if (h) out.add(h)
  }

  return out
}

function appendApiToBase(base: string): string {
  const b = base.replace(/\/+$/, '')
  if (!b) return ''
  return b.endsWith('/api') ? b : `${b}/api`
}

/**
 * Raw value from env (order preserved). No validation; may be empty.
 * Prefer {@link getBackendApiBaseForBffRequest} in Route Handlers.
 */
export function getBackendApiBaseUrl(): string {
  return (
    process.env.BACKEND_API_BASE_URL?.trim() ||
    process.env.INTERNAL_API_BASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_DEFAULT_BACKEND_URL?.trim() ||
    ''
  )
}

/**
 * Validates a non-empty backend base and optional request host (self-call / hairpin check).
 * For "missing" checks use {@link getBackendApiBaseForBffRequest} or validate env in prod only via {@link getBackendApiUrl}.
 * @throws BackendConfigError
 */
export function assertValidBackendBaseUrl(
  base: string,
  request?: NextRequest
): void {
  const trimmed = (base || '').trim()
  if (!trimmed) {
    if (isProductionNode()) {
      throw new BackendConfigError(
        'BACKEND_API_BASE_URL, INTERNAL_API_BASE_URL, NEXT_PUBLIC_API_BASE_URL, or NEXT_PUBLIC_DEFAULT_BACKEND_URL must be set',
        'MISSING_BACKEND_URL'
      )
    }
    return
  }

  let u: URL
  try {
    u = new URL(trimmed)
  } catch {
    throw new BackendConfigError('Backend base URL is not a valid absolute http(s) URL', 'INVALID_UPSTREAM_URL')
  }

  if (u.protocol !== 'http:' && u.protocol !== 'https:') {
    throw new BackendConfigError('Backend base URL must use http or https', 'INVALID_UPSTREAM_URL')
  }

  const h = u.hostname.toLowerCase()
  if (FORBIDDEN_BACKEND_EXACT_HOSTS.has(h)) {
    throw new BackendConfigError(
      'Invalid upstream target: self-referential API call (backend host must not be the app host)',
      'SELF_REFERENTIAL_UPSTREAM'
    )
  }
  if (isProductionNode() && (h === 'localhost' || h === '127.0.0.1' || h === '::1')) {
    throw new BackendConfigError(
      'Localhost/loopback is not allowed as BFF backend base in production',
      'LOCALHOST_BACKEND_IN_PRODUCTION'
    )
  }
  if (request) {
    const identityHosts = collectRequestIdentityHostnames(request)
    for (const id of identityHosts) {
      if (h === id) {
        throw new BackendConfigError(
          'Invalid upstream target: self-referential API call (backend hostname must not match the shell request host / forwarded host)',
          'SELF_REFERENTIAL_UPSTREAM'
        )
      }
    }
  }
}

/**
 * Resolves and validates backend for a BFF Route Handler. Use this for login and other critical POSTs.
 * Fails fast if the backend base is unset in any environment.
 */
export function getBackendApiBaseForBffRequest(request: NextRequest): { base: string; api: string } {
  const base = getBackendApiBaseUrl().trim()
  if (!base) {
    throw new BackendConfigError(
      'BACKEND_API_BASE_URL, INTERNAL_API_BASE_URL, NEXT_PUBLIC_API_BASE_URL, or NEXT_PUBLIC_DEFAULT_BACKEND_URL must be set',
      'MISSING_BACKEND_URL'
    )
  }
  assertValidBackendBaseUrl(base, request)
  return { base, api: appendApiToBase(base) }
}

/**
 * `/api` prefix for upstream (e.g. `https://api.example.com` → `https://api.example.com/api`).
 * In **production** validates env (no app host, no localhost) when base is non-empty.
 */
export function getBackendApiUrl(): string {
  const base = getBackendApiBaseUrl().trim()
  if (!base) {
    if (isProductionNode()) {
      assertValidBackendBaseUrl('')
    }
    return ''
  }
  if (isProductionNode()) {
    assertValidBackendBaseUrl(base)
  }
  return appendApiToBase(base)
}

/** @deprecated Use getBackendApiBaseUrl() */
export function getDefaultBackendAlbUrlForLegacy(): string {
  return getBackendApiBaseUrl()
}

export const DEFAULT_BACKEND_ALB_URL = getBackendApiBaseUrl()
export const API_BASE_URL = getBackendApiBaseUrl()
```


### A.2 `packages/shell/lib/microservice-registry.ts`

```typescript
/**
 * Centralized Microservice Registry
 * Single source of truth for all microservice URLs
 * Automatically handles service discovery and URL resolution
 */

export interface MicroserviceConfig {
  name: string
  basePath: string
  url: string
  port: number
  status: 'online' | 'offline' | 'unknown'
  isWebSocket: boolean
  fallbackUrl?: string
}

export interface ServiceRegistry {
  gateway: string
  services: Record<string, MicroserviceConfig>
}

/**
 * Get API base URL from environment variables
 */
function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
}

/**
 * Get service URL - constructs from base URL + service path
 * All services use the same base URL (NEXT_PUBLIC_API_BASE_URL)
 * Format: {BASE_URL}/api/{service}
 */
function getServiceUrlFromBase(servicePath: string): string {
  const baseUrl = getApiBaseUrl()
  if (!baseUrl) {
    return ''
  }
  
  // If baseUrl already includes /api, use it directly
  if (baseUrl.includes('/api')) {
    // If servicePath already starts with /api, use baseUrl as is
    if (servicePath.startsWith('/api')) {
      // Remove /api from baseUrl if present, then add servicePath
      const cleanBase = baseUrl.replace(/\/api\/?$/, '')
      return `${cleanBase}${servicePath}`
    }
    // If servicePath doesn't start with /api, append to baseUrl
    return `${baseUrl}${servicePath.startsWith('/') ? servicePath : '/' + servicePath}`
  }
  
  // If baseUrl doesn't have /api, add it
  return `${baseUrl}${servicePath.startsWith('/') ? servicePath : '/' + servicePath}`
}

/**
 * Default service registry - will be updated from backend
 */
const DEFAULT_REGISTRY: ServiceRegistry = {
  gateway: getApiBaseUrl().replace(/\/api\/?$/, '') || '',
  services: {
    auth: {
      name: 'auth-service',
      basePath: '/api/auth',
      url: getServiceUrlFromBase('/api/auth') || 'http://localhost:3001',
      port: 3001,
      status: 'online',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/auth')
    },
    hr: {
      name: 'hr-service',
      basePath: '/api/hr',
      url: getServiceUrlFromBase('/api/hr') || 'http://localhost:3002',
      port: 3002,
      status: 'online',
      isWebSocket: false
    },
    transfers: {
      name: 'hr-service',
      basePath: '/api/transfers',
      url: getServiceUrlFromBase('/api/transfers') || 'http://localhost:3002',
      port: 3002,
      status: 'online',
      isWebSocket: false
    },
    'hr-letters': {
      name: 'hr-service',
      basePath: '/api/hr-letter',
      url: getServiceUrlFromBase('/api/hr-letter') || 'http://localhost:3002',
      port: 3002,
      status: 'online',
      isWebSocket: false
    },
    attendance: {
      name: 'attendance-service',
      basePath: '/api/attendance',
      url: getServiceUrlFromBase('/api/attendance') || 'http://localhost:3003',
      port: 3003,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/attendance')
    },
    payroll: {
      name: 'payroll-service',
      basePath: '/api/payroll',
      url: getServiceUrlFromBase('/api/payroll') || 'http://localhost:3004',
      port: 3004,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/payroll')
    },
    crm: {
      name: 'crm-service',
      basePath: '/api/crm',
      url: getServiceUrlFromBase('/api/crm') || 'http://localhost:3005',
      port: 3005,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/crm')
    },
    inventory: {
      name: 'inventory-service',
      basePath: '/api/inventory',
      url: getServiceUrlFromBase('/api/inventory') || 'http://localhost:3006',
      port: 3006,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/inventory')
    },
    sales: {
      name: 'sales-service',
      basePath: '/api/sales',
      url: getServiceUrlFromBase('/api/sales') || 'http://localhost:3007',
      port: 3007,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/sales')
    },
    financial: {
      name: 'financial-service',
      basePath: '/api/financial',
      url: getServiceUrlFromBase('/api/financial') || 'http://localhost:3009',
      port: 3009,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/financial')
    },
    realtime: {
      name: 'realtime-service',
      basePath: '/ws',
      url: process.env.NEXT_PUBLIC_WS_URL || process.env.NEXT_PUBLIC_WS_SERVER_URL || getServiceUrlFromBase('/ws') || 'http://localhost:3021',
      port: 3021,
      status: 'unknown',
      isWebSocket: true,
      fallbackUrl: getApiBaseUrl().replace(/\/api\/?$/, '') || ''
    }
  }
}

/**
 * Microservice Registry Class
 */
export class MicroserviceRegistry {
  private static instance: MicroserviceRegistry
  private registry: ServiceRegistry
  private lastUpdated: Date | null = null
  private updatePromise: Promise<void> | null = null

  private constructor() {
    this.registry = { ...DEFAULT_REGISTRY }
  }

  public static getInstance(): MicroserviceRegistry {
    if (!MicroserviceRegistry.instance) {
      MicroserviceRegistry.instance = new MicroserviceRegistry()
    }
    return MicroserviceRegistry.instance
  }

  /**
   * Update registry from backend gateway
   */
  public async updateFromBackend(): Promise<void> {
    // Prevent multiple simultaneous updates
    if (this.updatePromise) {
      return this.updatePromise
    }

    this.updatePromise = this._fetchRegistryFromBackend()
    try {
      await this.updatePromise
    } finally {
      this.updatePromise = null
    }
  }

  private async _fetchRegistryFromBackend(): Promise<void> {
    try {
      // Check if gateway URL is available
      if (!this.registry.gateway || this.registry.gateway === '') {
        // Silently skip if gateway is not set - use default registry
        return
      }

      // In browser/client-side, skip registry fetch if SSL certificate issues are expected
      // Browser blocks requests with invalid certificates before they reach JavaScript
      if (typeof window !== 'undefined') {
        // Client-side: Check if we're using HTTPS with potentially invalid certificate
        const gatewayUrl = this.registry.gateway.replace(/\/+$/, '')
        if (gatewayUrl.startsWith('https://') && process.env.NODE_ENV === 'development') {
          // In development, skip registry fetch to avoid SSL certificate errors in browser
          // Default registry will be used - this is fine for development
          console.debug('ℹ️ [Registry] Skipping backend registry fetch in development (SSL certificate issues)')
          return
        }
      }

      // Construct the registry endpoint URL
      // Try multiple possible endpoints
      const gatewayUrl = this.registry.gateway.replace(/\/+$/, '') // Remove trailing slashes
      const possibleEndpoints = [
        `${gatewayUrl}/api/registry`,
        `${gatewayUrl}/api/services`,
        `${gatewayUrl}/registry`
      ]
      
      let response: Response | null = null
      let lastError: Error | null = null
      
      // Try each endpoint until one works
      for (const endpoint of possibleEndpoints) {
        try {
          response = await fetch(endpoint, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            },
            cache: 'no-cache',
            signal: AbortSignal.timeout(5000), // 5 second timeout
            // Note: SSL certificate errors cannot be bypassed in browser
            // For development with self-signed certificates, use HTTP or fix backend SSL
          })
          
          if (response.ok) {
            break // Success, use this response
          }
        } catch (error: any) {
          lastError = error as Error
          
          // Check if it's an SSL certificate error
          const isSSLError = error?.message?.includes('CERT_AUTHORITY_INVALID') ||
                            error?.message?.includes('certificate') ||
                            error?.message?.includes('SSL') ||
                            error?.name === 'TypeError' && error?.message?.includes('Failed to fetch')
          
          if (isSSLError && process.env.NODE_ENV === 'development') {
            // In development, SSL errors are expected with self-signed certificates
            // Silently skip - default registry will be used
            console.debug('⚠️ [Registry] SSL certificate error (expected in dev):', endpoint)
          } else {
            console.warn('⚠️ [Registry] Failed to fetch from:', endpoint, error?.message)
          }
          
          continue // Try next endpoint
        }
      }
      
      // If no endpoint worked, silently use default registry
      if (!response || !response.ok) {
        // Check if it was an SSL error
        if (lastError && (
          lastError.message?.includes('CERT_AUTHORITY_INVALID') ||
          lastError.message?.includes('certificate') ||
          lastError.message?.includes('SSL')
        )) {
          // SSL errors are expected in development with self-signed certificates
          // Default registry will be used - this is fine
          if (process.env.NODE_ENV === 'development') {
            console.debug('ℹ️ [Registry] Using default registry due to SSL certificate issues (expected in dev)')
          }
        }
        return
      }

      if (response.ok) {
        const data = await response.json()
        
        if (data.services) {
          // Update registry with backend data
          Object.keys(data.services).forEach(serviceKey => {
            const serviceData = data.services[serviceKey]
            if (this.registry.services[serviceKey]) {
              this.registry.services[serviceKey] = {
                ...this.registry.services[serviceKey],
                ...serviceData,
                status: serviceData.status || 'unknown'
              }
            }
          })
          
          this.lastUpdated = new Date()
          if (process.env.NODE_ENV === 'development') {
            console.log('✅ Microservice registry updated from backend')
          }
        }
      } else {
        // Non-200 response - silently use default registry
        // Don't log in production to avoid console spam
        if (process.env.NODE_ENV === 'development') {
          console.debug(`Registry endpoint returned ${response.status}, using default registry`)
        }
      }
    } catch (error: any) {
      // Suppress fetch errors - backend registry endpoint might not be available
      // This is expected in many setups, so we silently use the default registry
      if (process.env.NODE_ENV === 'development') {
        // Only log in development for debugging
        if (error?.name !== 'AbortError') {
          console.debug('⚠️ Registry endpoint not available, using default registry:', error?.message || 'Unknown error')
        }
      }
      // Continue with default registry - this is not an error condition
    }
  }

  /**
   * Get service URL by service name
   */
  public getServiceUrl(serviceName: string): string {
    const service = this.registry.services[serviceName]
    
    if (!service) {
      console.warn(`⚠️ Service '${serviceName}' not found in registry`)
      return this.registry.gateway || ''
    }

    // If service is offline and has fallback, use fallback
    if (service.status === 'offline' && service.fallbackUrl) {
      console.log(`🔄 Using fallback URL for offline service: ${serviceName}`)
      return service.fallbackUrl
    }

    // If service is online, use direct URL
    if (service.status === 'online') {
      return service.url
    }

    // Default: use gateway with service path
    if (this.registry.gateway) {
      return `${this.registry.gateway}${service.basePath}`
    }
    
    return service.url || ''
  }

  /**
   * Get full endpoint URL
   */
  public getEndpointUrl(endpoint: string): string {
    // Parse endpoint to determine service
    const serviceName = this.parseServiceFromEndpoint(endpoint)
    const serviceUrl = this.getServiceUrl(serviceName)
    
    // Remove /api suffix from serviceUrl to avoid double /api
    const baseServiceUrl = serviceUrl.replace(/\/api$/, '')
    
    // If endpoint already starts with /api/, use it directly
    if (endpoint.startsWith('/api/')) {
      return `${baseServiceUrl}${endpoint}`
    }
    
    // Otherwise, construct full URL with service base path
    const service = this.registry.services[serviceName]
    if (service) {
      return `${baseServiceUrl}${service.basePath}${endpoint.startsWith('/') ? endpoint : '/' + endpoint}`
    }
    
    return `${baseServiceUrl}/api${endpoint.startsWith('/') ? endpoint : '/' + endpoint}`
  }

  /**
   * Parse service name from endpoint
   */
  private parseServiceFromEndpoint(endpoint: string): string {
    if (endpoint.startsWith('/api/auth')) return 'auth'
    if (endpoint.startsWith('/api/hr/')) return 'hr'
    if (endpoint.startsWith('/api/transfers')) return 'transfers'
    if (endpoint.startsWith('/api/hr-letter')) return 'hr-letters'
    if (endpoint.startsWith('/api/attendance')) return 'attendance'
    if (endpoint.startsWith('/api/payroll')) return 'payroll'
    if (endpoint.startsWith('/api/crm')) return 'crm'
    if (endpoint.startsWith('/api/inventory')) return 'inventory'
    if (endpoint.startsWith('/api/sales')) return 'sales'
    if (endpoint.startsWith('/api/financial')) return 'financial'
    if (endpoint.startsWith('/ws')) return 'realtime'
    
    // Default to hr service for unknown endpoints
    return 'hr'
  }

  /**
   * Get WebSocket URL
   */
  public getWebSocketUrl(): string {
    return this.getServiceUrl('realtime')
  }

  /**
   * Get service status
   */
  public getServiceStatus(serviceName: string): 'online' | 'offline' | 'unknown' {
    const service = this.registry.services[serviceName]
    return service?.status || 'unknown'
  }

  /**
   * Get all services
   */
  public getAllServices(): Record<string, MicroserviceConfig> {
    return { ...this.registry.services }
  }

  /**
   * Check if registry needs update (older than 5 minutes)
   */
  public needsUpdate(): boolean {
    if (!this.lastUpdated) return true
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000)
    return this.lastUpdated < fiveMinutesAgo
  }

  /**
   * Force refresh registry
   */
  public async refresh(): Promise<void> {
    this.lastUpdated = null
    await this.updateFromBackend()
  }
}

/**
 * Convenience functions for easy access
 */
export const serviceRegistry = MicroserviceRegistry.getInstance()

/**
 * Get service URL
 */
export function getServiceUrl(serviceName: string): string {
  return serviceRegistry.getServiceUrl(serviceName)
}

/**
 * Get endpoint URL with automatic service resolution
 */
export function getEndpointUrl(endpoint: string): string {
  return serviceRegistry.getEndpointUrl(endpoint)
}

/**
 * Get WebSocket URL
 */
export function getWebSocketUrl(): string {
  return serviceRegistry.getWebSocketUrl()
}

/**
 * Initialize registry (call this on app startup)
 */
export async function initializeRegistry(): Promise<void> {
  try {
    if (serviceRegistry.needsUpdate()) {
      await serviceRegistry.updateFromBackend()
    }
  } catch (error) {
    // Silently handle initialization errors - default registry will be used
    // This is expected if backend registry endpoint is not available
    if (process.env.NODE_ENV === 'development') {
      console.debug('Registry initialization skipped, using default registry')
    }
  }
}

/**
 * Auto-update registry periodically
 */
if (typeof window !== 'undefined') {
  // Update registry every 5 minutes
  setInterval(() => {
    if (serviceRegistry.needsUpdate()) {
      serviceRegistry.updateFromBackend().catch(console.warn)
    }
  }, 5 * 60 * 1000)
}
```


### A.3 `packages/shell/lib/microservice-urls.ts`

```typescript
/**
 * Helper functions to get microservice URLs
 * Handles both build-time and runtime environment variables
 */

/**
 * Get a microservice URL from environment variable with proper fallback
 * In production, if env var is not set, it will be undefined and we should use relative paths or show error
 */
export function getMicroserviceUrl(
  envVar: string | undefined,
  serviceName: string,
  defaultPort: number
): string {
  try {
    // Debug logging removed for production
    
    // If environment variable is set and valid, use it
    if (envVar && 
        typeof envVar === 'string' &&
        envVar !== 'undefined' && 
        envVar !== 'null' &&
        envVar.trim() !== '') {
      
      const trimmedUrl = envVar.trim()
      
      // Handle relative paths (starts with /)
      if (trimmedUrl.startsWith('/')) {
        // In localhost, relative paths mean different ports, not same origin!
        if (typeof window !== 'undefined') {
          const currentOrigin = window.location.origin
          // Check if we're on localhost - if yes, use the correct port for the service
          if (currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1')) {
            // In localhost, use the default port for this service
            const localhostUrl = `http://localhost:${defaultPort}`
            return localhostUrl
          }
          // In production, relative paths mean same origin with path
          const fullUrl = currentOrigin + trimmedUrl
          return fullUrl
        }
        // Server-side: in localhost, use default port; in production, return as is
        if (process.env.NODE_ENV !== 'production') {
          return `http://localhost:${defaultPort}`
        }
        return trimmedUrl
      }
      
      // Handle full URLs (http:// or https://)
      if (trimmedUrl.startsWith('http://') || trimmedUrl.startsWith('https://')) {
        try {
          const u = new URL(trimmedUrl)
          // When user is on custom domain (e.g. aap.etelios.com) with HTTPS but env has ALB URL,
          // use current origin + path so redirect stays on custom domain + SSL (no ALB in URL bar).
          if (typeof window !== 'undefined') {
            const origin = window.location.origin
            const protocol = window.location.protocol
            const hostname = window.location.hostname
            const isAlbHost = u.hostname.includes('elb.amazonaws.com')
            const isCustomDomain = hostname.includes('etelios.com') || (protocol === 'https:' && !hostname.includes('elb.amazonaws.com') && !hostname.includes('localhost'))
            if (isAlbHost && isCustomDomain && protocol === 'https:') {
              const pathname = u.pathname.replace(/\/$/, '') || ''
              const path = pathname ? (pathname.startsWith('/') ? pathname : '/' + pathname) : ''
              return (origin + path).replace(/\/$/, '') || origin
            }
          }
          // Prevent duplicate path segments (e.g. .../hrms/hrms → .../hrms)
          const segments = u.pathname.replace(/\/$/, '').split('/').filter(Boolean)
          const deduped: string[] = []
          for (const seg of segments) {
            if (deduped.length > 0 && deduped[deduped.length - 1] === seg) continue
            deduped.push(seg)
          }
          u.pathname = deduped.length ? '/' + deduped.join('/') + (trimmedUrl.endsWith('/') ? '/' : '') : '/'
          return u.toString().replace(/\/$/, '') || trimmedUrl
        } catch {
          return trimmedUrl
        }
      }
      
      // If it's not a relative path or full URL, log warning but return it
      return trimmedUrl
    }
    
    // If envVar is undefined or empty, log warning (not error) in development
    // In production, this should be set, but in development we can use localhost fallback
    if (process.env.NODE_ENV === 'production') {
      console.error(`❌ ${serviceName} URL (NEXT_PUBLIC_${serviceName.toUpperCase()}_URL) is not set!`)
      console.error(`   This variable needs to be set at BUILD TIME in Pipeline Variables, not just App Service Configuration!`)
    } else {
      // In development, just use localhost fallback without error
      // The fallback logic below will handle it
    }

    // Check if we're in browser
    if (typeof window !== 'undefined') {
      try {
        // In browser, try to construct URL from current origin
        const currentOrigin = window.location.origin
        const currentPort = window.location.port
        
        // If we're on a known port, try to construct the service URL
        // This is a fallback for local development
        if (currentPort && !isNaN(Number(currentPort))) {
          const basePort = Number(currentPort)
          const servicePort = defaultPort
          
          // Only use localhost fallback if we're already on localhost
          if (currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1')) {
            const localhostUrl = `http://localhost:${servicePort}`
            return localhostUrl
          }
        }
        
        // In production, if env var is not set, log error and return current origin
        // This prevents redirecting to non-existent localhost URLs
        // Return current origin as fallback to prevent 404
        // The page should handle this case and show an error
        return currentOrigin || ''
      } catch (browserError) {
        console.error(`Error accessing window.location for ${serviceName}:`, browserError)
        return ''
      }
    }

    // Server-side fallback (should not happen in client components)
    return `http://localhost:${defaultPort}`
  } catch (error) {
    console.error(`Error in getMicroserviceUrl for ${serviceName}:`, error)
    // Ultimate fallback
    if (typeof window !== 'undefined') {
      try {
        return window.location.origin || ''
      } catch {
        return ''
      }
    }
    return ''
  }
}

/**
 * Server-side: get redirect URL for a microservice when request is from custom domain.
 * Use in API routes (e.g. login redirect) so redirect stays on https://app.etelios.com, not ALB.
 * @param envVar - e.g. process.env.NEXT_PUBLIC_HRMS_URL
 * @param host - request.headers.get('host') (e.g. app.etelios.com)
 * @param protocol - request.headers.get('x-forwarded-proto') || 'https'
 */
export function getMicroserviceUrlForServer(
  envVar: string | undefined,
  host: string | null,
  protocol: string | null
): string {
  if (!envVar?.trim() || !host) return envVar?.trim() || ''
  const trimmed = envVar.trim()
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return trimmed
  try {
    const u = new URL(trimmed)
    const isAlbHost = u.hostname.includes('elb.amazonaws.com')
    const isCustomDomain = host.includes('etelios.com') || (protocol === 'https' && !host.includes('elb.amazonaws.com') && !host.includes('localhost'))
    if (isAlbHost && isCustomDomain && protocol) {
      const path = u.pathname.replace(/\/$/, '') || ''
      const base = (protocol === 'https' ? 'https' : 'http') + '://' + host
      const pathPart = path.startsWith('/') ? path : '/' + path
      return path ? (base + pathPart).replace(/\/$/, '') || base : base
    }
  } catch {
    // ignore
  }
  return trimmed
}

/**
 * Get HRMS URL
 */
export function getHRMSUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_HRMS_URL,
    'HRMS',
    3002
  )
}

/**
 * Get CRM URL
 */
export function getCRMUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_CRM_URL,
    'CRM',
    3001
  )
}

/**
 * Get Inventory URL
 */
export function getInventoryUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_INVENTORY_URL,
    'Inventory',
    3003
  )
}

/**
 * Get Financial URL
 */
export function getFinancialUrl(): string {
  try {
    const envUrl = process.env.NEXT_PUBLIC_FINANCIAL_URL || process.env.NEXT_PUBLIC_FINANCE_URL
    return getMicroserviceUrl(
      envUrl,
      'Financial',
      3004
    )
  } catch (error) {
    console.error('Error getting Financial URL:', error)
    // Safe fallback - return current origin if in browser, otherwise empty string
    if (typeof window !== 'undefined') {
      return window.location.origin
    }
    return ''
  }
}

/**
 * Get Sales URL
 */
export function getSalesUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_SALES_URL,
    'Sales',
    3005
  )
}

/**
 * Get Admin URL
 */
export function getAdminUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_ADMIN_URL,
    'Admin',
    3006
  )
}

/**
 * Admin MFE base URL when explicitly configured at build time
 * (`NEXT_PUBLIC_ADMIN_MFE_URL` or `NEXT_PUBLIC_ADMIN_URL`).
 * Does **not** fall back to localhost:3006 — use only when redirecting to the real Admin MFE.
 */
export function getConfiguredAdminMfeBaseUrl(): string | null {
  if (typeof process === 'undefined') return null
  const raw =
    process.env.NEXT_PUBLIC_ADMIN_MFE_URL || process.env.NEXT_PUBLIC_ADMIN_URL || ''
  const t = String(raw).trim()
  if (!t || t === 'undefined' || t === 'null') return null
  if (t.includes('$(') || t.includes('${')) return null
  return t.replace(/\/+$/, '')
}

/**
 * Get Shell URL
 */
export function getShellUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_SHELL_URL,
    'Shell',
    3000
  )
}

/**
 * Simple URL constructor for separate app services
 * For separate app services, baseUrl is the full domain (e.g., "https://hrms-app.azurewebsites.net")
 * Path is the route within that service (e.g., "/attendance")
 * When behind one ALB, baseUrl may already include path (e.g. "http://alb/hrms") - we must not duplicate it.
 *
 * @param baseUrl - The base microservice URL (e.g., "http://alb/hrms" or "http://localhost:3002")
 * @param path - The route path (e.g., "/" or "/attendance" - never pass "/hrms" when baseUrl already has /hrms)
 * @returns The correctly constructed URL (no .../hrms/hrms)
 */
export function buildMicroserviceUrl(baseUrl: string, path: string): string {
  if (!baseUrl) {
    return path || ''
  }
  if (!path) {
    return baseUrl
  }

  // Normalize baseUrl - remove trailing slash
  let normalizedBase = baseUrl.trim()
  if (normalizedBase.endsWith('/')) {
    normalizedBase = normalizedBase.slice(0, -1)
  }

  // Normalize path - ensure it starts with /
  let normalizedPath = path.trim()
  if (!normalizedPath.startsWith('/')) {
    normalizedPath = '/' + normalizedPath
  }

  // Avoid duplicate path segment (e.g. .../hrms + /hrms => .../hrms, not .../hrms/hrms)
  try {
    const baseUrlObj = new URL(normalizedBase)
    const basePathname = baseUrlObj.pathname.replace(/\/$/, '') // e.g. "" or "/hrms"
    if (basePathname && basePathname !== '/') {
      const pathSegment = basePathname.split('/').filter(Boolean).pop() // e.g. "hrms"
      const pathPrefix = '/' + pathSegment // "/hrms"
      if (
        normalizedPath === pathPrefix ||
        normalizedPath === pathPrefix + '/' ||
        normalizedPath.startsWith(pathPrefix + '/')
      ) {
        const suffix = normalizedPath.slice(pathPrefix.length) || '/'
        return normalizedBase + suffix
      }
    }
  } catch {
    // Invalid baseUrl, fall through to simple concat
  }

  const result = `${normalizedBase}${normalizedPath}`

  // Final guard: strip any duplicate consecutive path segments (e.g. .../hrms/hrms → .../hrms)
  try {
    const u = new URL(result)
    const segments = u.pathname.replace(/\/$/, '').split('/').filter(Boolean)
    const deduped: string[] = []
    for (const seg of segments) {
      if (deduped.length > 0 && deduped[deduped.length - 1] === seg) continue
      deduped.push(seg)
    }
    u.pathname = deduped.length ? '/' + deduped.join('/') + (result.endsWith('/') ? '/' : '') : '/'
    return u.toString()
  } catch {
    return result
  }
}
```


### A.4 `packages/shell/lib/shell-bff-json-relay.ts`

```typescript
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { shellJsonUpstreamHeaders } from '@/lib/shell-upstream-auth'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/** `${BACKEND_API_URL}/${path}` and `${API_BASE_URL}/api/${path}` — `path` must not start with `/`. */
export function shellBffBackendUrlPair(path: string): readonly [string, string] {
  const p = path.replace(/^\/+/, '')
  return [`${BACKEND_API_URL}/${p}`, `${API_BASE_URL}/api/${p}`] as const
}

export type ShellBffGetJsonRelayMessages = {
  unavailableLabel: string
  internalLabel: string
}

export type ShellBffJsonUnwrap = 'data-or-self' | 'data-nullish' | 'array-or-data'

export type ShellBffRelayJsonOptions = {
  extraHeaders?: Record<string, string>
  /** Full header base (e.g. `shellJsonUpstreamHeaders`). Merged with `extraHeaders`. */
  headersBase?: Record<string, string>
  timeoutMs?: number
  unwrap?: ShellBffJsonUnwrap
  /** When set, receives raw parsed JSON and becomes the response body (skips `unwrap`). */
  mapBody?: (data: unknown) => unknown
}

function buildRequestHeaders(
  request: NextRequest,
  opts?: Pick<ShellBffRelayJsonOptions, 'extraHeaders' | 'headersBase'>
): Record<string, string> {
  if (opts?.headersBase) {
    return { ...opts.headersBase, ...opts.extraHeaders }
  }
  const h: Record<string, string> = { 'Content-Type': 'application/json' }
  const auth = request.headers.get('authorization')
  if (auth) h.Authorization = auth
  return { ...h, ...opts?.extraHeaders }
}

function unwrapJson(data: unknown, mode: ShellBffJsonUnwrap): unknown {
  switch (mode) {
    case 'array-or-data':
      if (Array.isArray(data)) return data
      if (data && typeof data === 'object' && data !== null && 'data' in data) {
        const inner = (data as { data: unknown }).data
        return Array.isArray(inner) ? inner : []
      }
      return []
    case 'data-nullish':
      if (data && typeof data === 'object' && data !== null && 'data' in data) {
        return (data as { data: unknown }).data ?? data
      }
      return data
    case 'data-or-self':
    default:
      if (data && typeof data === 'object' && data !== null && 'data' in data) {
        return (data as { data: unknown }).data ?? data
      }
      return data
  }
}

/**
 * Tries each URL in order; returns the first **2xx** JSON response (unwrapped or mapped).
 */
export async function shellBffRelayGetJsonSequential(
  request: NextRequest,
  urls: readonly string[],
  messages: ShellBffGetJsonRelayMessages,
  options?: ShellBffRelayJsonOptions
): Promise<NextResponse> {
  const timeoutMs = options?.timeoutMs ?? 10_000
  const unwrapMode = options?.unwrap ?? 'data-or-self'
  try {
    for (const url of urls) {
      if (!url.startsWith('http')) continue
      try {
        const response = await fetch(url, {
          method: 'GET',
          headers: buildRequestHeaders(request, options),
          credentials: 'include',
          signal: AbortSignal.timeout(timeoutMs),
        })
        if (response.ok) {
          const raw: unknown = await response.json()
          const body = options?.mapBody ? options.mapBody(raw) : unwrapJson(raw, unwrapMode)
          return NextResponse.json(body)
        }
      } catch {
        continue
      }
    }
    return NextResponse.json(
      {
        success: false,
        error: messages.unavailableLabel,
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: messages.internalLabel, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * Tries two canonical backend URL shapes (with/without `/api` on base) and returns the first **2xx** JSON body.
 */
export async function shellBffRelayGetJsonTwoCandidates(
  request: NextRequest,
  path: string,
  messages: ShellBffGetJsonRelayMessages,
  options?: ShellBffRelayJsonOptions
): Promise<NextResponse> {
  return shellBffRelayGetJsonSequential(request, [...shellBffBackendUrlPair(path)], messages, options)
}

/** Four-way probe used by `/api/dashboard/{role}` BFF routes. */
export function shellBffDashboardRoleUrls(roleSlug: string): readonly string[] {
  const s = roleSlug.replace(/^\/+/, '')
  return [
    `${BACKEND_API_URL}/dashboard/${s}`,
    `${API_BASE_URL}/api/dashboard/${s}`,
    `${BACKEND_API_URL}/${s}/dashboard`,
    `${API_BASE_URL}/api/${s}/dashboard`,
  ] as const
}

export async function shellBffRelayGetDashboardRole(
  request: NextRequest,
  roleSlug: string,
  messages?: Partial<ShellBffGetJsonRelayMessages>
): Promise<NextResponse> {
  const slug = roleSlug.replace(/^\/+/, '')
  const resolved: ShellBffGetJsonRelayMessages = {
    unavailableLabel: messages?.unavailableLabel ?? `Failed to fetch ${slug} dashboard stats from backend`,
    internalLabel: messages?.internalLabel ?? `Failed to fetch ${slug} dashboard stats`,
  }
  return shellBffRelayGetJsonSequential(request, shellBffDashboardRoleUrls(slug), resolved, {
    unwrap: 'data-or-self',
    headersBase: shellJsonUpstreamHeaders(request),
  })
}

/** `/api/dashboard/hr` — forwards **Accept** + **Authorization** + **X-Tenant-Id** (JWT-first). */
export async function shellBffRelayGetDashboardHr(request: NextRequest): Promise<NextResponse> {
  return shellBffRelayGetJsonSequential(
    request,
    shellBffDashboardRoleUrls('hr'),
    {
      unavailableLabel: 'Failed to fetch hr dashboard stats from backend',
      internalLabel: 'Failed to fetch hr dashboard stats',
    },
    {
      headersBase: shellJsonUpstreamHeaders(request),
      extraHeaders: { Accept: 'application/json' },
      unwrap: 'data-nullish',
    }
  )
}

export function shellBffDashboardRecentActivitiesUrls(): readonly string[] {
  const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
  return [
    `${API_BASE_URL}${apiPrefix}/dashboard/recent-activities`,
    `${API_BASE_URL}${apiPrefix}/hr/dashboard/recent-activities`,
    `${API_BASE_URL}${apiPrefix}/activities/recent`,
    `${API_BASE_URL}/dashboard/recent-activities`,
  ] as const
}

export async function shellBffRelayDashboardRecentActivitiesGet(request: NextRequest): Promise<NextResponse> {
  return shellBffRelayGetJsonSequential(
    request,
    shellBffDashboardRecentActivitiesUrls(),
    {
      unavailableLabel: 'Failed to fetch recent activities from backend',
      internalLabel: 'Failed to fetch recent activities',
    },
    { unwrap: 'array-or-data', headersBase: shellJsonUpstreamHeaders(request) }
  )
}

export function shellBffDashboardTopSalesUrls(): readonly string[] {
  const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
  return [
    `${API_BASE_URL}${apiPrefix}/dashboard/top-sales`,
    `${API_BASE_URL}${apiPrefix}/hr/dashboard/top-sales`,
    `${API_BASE_URL}${apiPrefix}/sales/dashboard/top-sales`,
    `${API_BASE_URL}/dashboard/top-sales`,
  ] as const
}

export async function shellBffRelayDashboardTopSalesGet(request: NextRequest): Promise<NextResponse> {
  return shellBffRelayGetJsonSequential(
    request,
    shellBffDashboardTopSalesUrls(),
    {
      unavailableLabel: 'Failed to fetch top sales from backend',
      internalLabel: 'Failed to fetch top sales',
    },
    { unwrap: 'array-or-data', headersBase: shellJsonUpstreamHeaders(request) }
  )
}

export function shellBffUserPermissionsProbeUrls(): readonly string[] {
  return [
    `${BACKEND_API_URL}/user/permissions`,
    `${API_BASE_URL}/api/user/permissions`,
    `${BACKEND_API_URL}/auth/permissions`,
    `${API_BASE_URL}/api/auth/permissions`,
    `${BACKEND_API_URL}/users/permissions`,
    `${API_BASE_URL}/api/users/permissions`,
  ] as const
}

/**
 * **PUT** / **POST** / **PATCH** with JSON body — tries each URL; first **2xx** wins.
 */
export async function shellBffRelayWriteJsonSequential(
  request: NextRequest,
  method: 'PUT' | 'POST' | 'PATCH',
  urls: readonly string[],
  body: unknown,
  messages: ShellBffGetJsonRelayMessages,
  options?: ShellBffRelayJsonOptions & { mapOkBody?: (data: unknown) => unknown }
): Promise<NextResponse> {
  const timeoutMs = options?.timeoutMs ?? 15_000
  const serialized = JSON.stringify(body ?? {})
  try {
    for (const url of urls) {
      if (!url.startsWith('http')) continue
      try {
        const response = await fetch(url, {
          method,
          headers: buildRequestHeaders(request, options),
          body: serialized,
          credentials: 'include',
          signal: AbortSignal.timeout(timeoutMs),
        })
        if (response.ok) {
          const data: unknown = await response.json().catch(() => ({}))
          const out = options?.mapOkBody ? options.mapOkBody(data) : unwrapJson(data, 'data-or-self')
          return NextResponse.json(out)
        }
      } catch {
        continue
      }
    }
    return NextResponse.json(
      {
        success: false,
        error: messages.unavailableLabel,
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: messages.internalLabel, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

