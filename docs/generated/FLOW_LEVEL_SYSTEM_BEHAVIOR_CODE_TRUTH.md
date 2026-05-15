# Flow-level system behavior (code-only)

**Epistemic rule:** This document is derived from **executable UI, hooks, route handlers, and fetch calls** in the repository. Narrative markdown elsewhere is **not** treated as evidence.

**Evidence cut-off:** Files as observed in the workspace at authoring time. Re-verify after refactors.

**Scope:** This pass traces **high-signal** domains (Financial vendor/expense, Sales orders/quotes/optical, Inventory add-item/low-stock, HRMS attendance, Shell HRMS handoff, CRM mock convert). It does **not** enumerate every `page.tsx` in the monorepo — that would be a separate automated pass (grep for `fetch`, `apiClient`, `useMutation`, `route.ts` proxies).

---

## SECTION 1: ALL USER FLOWS

Each subsection follows: **Flow name → Entry → Actions → Execution → APIs → State → Cross-MFE → Outcome.**

---

### Flow 1 — Create vendor (Financial MFE)

**Flow name:** Create vendor (multi-step form → POST upstream)

**Entry point**

- Page hosting the wizard: vendor UI is mounted from vendor management routes (e.g. `packages/financial-mfe/app/financial/expenses/vendors/page.tsx` and `packages/financial-mfe/app/expenses/vendors/page.tsx` surface vendor UX).
- Component: `packages/financial-mfe/features/vendor/components/VendorForm.tsx` (`'use client'`).

**User actions**

- User advances stepper (`handleNext` / `handleBack`), fills react-hook-form fields, submits on final step (`handleSubmit`).

**Execution flow (code)**

1. `VendorForm` → `methods.handleSubmit(async (values) => { await createVendor.mutateAsync(values); onSuccess() })`.
2. `createVendor` comes from `useCreateVendor()` → `@tanstack/react-query` `useMutation` with `mutationFn: createVendor` from `packages/financial-mfe/features/vendor/hooks/useCreateVendor.ts`.
3. `createVendor` service (`packages/financial-mfe/features/vendor/services/vendorService.ts`) maps form values via `mapFormToPayload`, then loops **two** URL candidates.

**API calls**

| Order | URL construction | Method | Caller |
|------:|-------------------|--------|--------|
| 1 | `financialMfeApiUrl('/api/v1/vendors')` — base path from `getFinancialAppBasePath()` in `packages/financial-mfe/lib/financial-mfe-base-path.ts` | `POST` | `createVendor()` in `vendorService.ts` |
| 2 | If first returns **404**, tries `financialMfeApiUrl('/api/financial/vendors')` | `POST` | same |

- Transport: `fetchWithBrowserAuth` from `@etelios/shared/lib/fetch-with-browser-auth` (browser session / auth headers pattern owned by shared).

**State handling**

- React Hook Form holds wizard field state (`FormProvider`, `useForm` in `VendorForm.tsx`).
- TanStack Query mutation object from `useCreateVendor` holds pending/error/success for the POST (standard mutation state).

**Cross-MFE interaction**

- **No direct call** to Sales, Inventory, or CRM from this flow in `vendorService.ts`.
- Same-origin Financial app routes under base path `/financial` (when configured) prepend to `/api/...` so the browser hits **Financial MFE’s** Next route handlers.
- `packages/financial-mfe/app/api/v1/[[...path]]/route.ts` implements a **catch-all proxy** pattern (`proxy` + `forwardHeaders`) — vendor POST is expected to be **forwarded upstream** when that path is used, not “owned” entirely in-process.

**Final outcome (runtime)**

- On first non-404 OK response: JSON parsed and returned to mutation success → `onSuccess()` in parent closes wizard / refreshes list (parent-dependent).
- If both endpoints fail: `throw new Error(lastError)` → mutation error surface in UI (handled in parent; not expanded here).

---

### Flow 2 — Create sales order (Sales MFE, “classic” orders UI)

**Flow name:** Create sales order (POST to same-origin Sales API)

**Entry point**

- `packages/sales-mfe/app/sales/orders/create/page.tsx` — `handleCreateOrder`.

**User actions**

- Select customer, add line items, choose payment/delivery, click create.

**Execution flow**

1. Page component builds `orderData` object in memory (`useState` for selections).
2. `fetchWithBrowserAuth('/api/orders', { method: 'POST', body: JSON.stringify(orderData) })`.
3. Response JSON → `alert` UX + `router.push('/sales/orders')` on `result.success`.

**API calls**

| Endpoint (relative to Sales app) | Method | Handler file |
|----------------------------------|--------|----------------|
| `/api/orders` | `POST` | `packages/sales-mfe/app/api/orders/route.ts` |

**State handling**

- Local React `useState` for `orderItems`, `selectedCustomer`, totals, loading flag `isLoading` around the fetch.

**Cross-MFE interaction**

- **None in code path:** handler constructs a **new object** in memory and returns it; comment in route handler explicitly marks mock persistence.

**Final outcome**

- Client receives `{ success: true, data: newOrder }` where `newOrder.id` is `SO-${Date.now()}` — **no database write** in this route implementation.

---

### Flow 3 — Create optical POS order (Sales MFE)

**Flow name:** POS optical order creation

**Entry point**

- `packages/sales-mfe/app/pos/optical/orders/new/page.tsx` — `handleSubmit` builds `payload` and calls `create.mutateAsync(payload)`.

**Execution flow**

1. Page → `useCreateOpticalOrder()` from `packages/sales-mfe/hooks/useOpticalOrderMutations.ts`.
2. Mutation → `postCreateOpticalOrder(payload)` in `packages/sales-mfe/core/api/salesOpticalOrdersApi.ts`.
3. `postCreateOpticalOrder` → `fetchWithBrowserAuth(salesMfeApiUrl('/api/sales/optical-orders'), { method: 'POST', ... })`.
4. On success, `router.push(POS_ROUTES.optical.order(data.id))`.

**API calls**

| Constructed path | Method | Notes |
|------------------|--------|-------|
| `${base}/api/sales/optical-orders` (via `salesMfeApiUrl`) | `POST` | Client calls Sales MFE same-origin BFF |

**BFF / upstream (server-side Sales)**

- `packages/sales-mfe/app/api/sales/[[...path]]/route.ts` proxies **any** `/api/sales/*` tail to upstream URLs built from `getBackendApiUrl()` / `getApiBaseUrl()` (`buildSalesUpstreamUrl`), forwarding `Authorization`, `X-Tenant-Id`, optional `X-Company-Id`, body stream.
- **Runtime behavior:** optical order creation **leaves the Sales Next process** toward configured backend/gateway when env URLs are set; otherwise responds **503** with `SALES_PROXY_CONFIG`.

**State handling**

- TanStack Query mutation + query invalidation keys `['sales', 'optical-orders']` on success (`useCreateOpticalOrder`).

**Cross-MFE interaction**

- Not a direct “call Inventory” from browser — it is **HTTP out** from Sales server route to external base URLs. No in-repo import coupling to another MFE package for this POST.

**Final outcome**

- Optical order id returned → navigation to order detail route in POS namespace.

---

### Flow 4 — Create quote (Sales MFE)

**Flow name:** Create sales quote

**Entry point**

- `packages/sales-mfe/app/sales/quotes/create/page.tsx` — `handleCreateQuote`.

**Execution flow**

1. Validates customer + items + `validUntil`.
2. `await new Promise(resolve => setTimeout(resolve, 1000))` — **no `fetch`**.
3. `router.push('/sales/quotes')`.

**API calls**

- **None.**

**State handling**

- React state for quote lines, customer, totals.

**Cross-MFE**

- None.

**Final outcome**

- User is navigated away after delay; **no persisted quote** in this code path.

---

### Flow 5 — Submit expense (Financial MFE) — **two implementations**

#### 5A — `/financial/expenses/submit`

- File: `packages/financial-mfe/app/financial/expenses/submit/page.tsx`.
- Submit: `handleSubmit` → `e.preventDefault(); alert('Expense submitted successfully!');` — **no API**, local `useState` only.

#### 5B — `/expenses/submit` (larger form)

- File: `packages/financial-mfe/app/expenses/submit/page.tsx`.
- `handleSubmit` / `handleSaveDraft`: both **`alert(...)` only** — **no API** (lines ~167–173 in the inspected region).

**Cross-MFE / shared**

- None.

**Outcome**

- User sees alert only; **no expense entity** created in application code here.

---

### Flow 6 — HRMS attendance clock-in (employee dashboard path)

**Flow name:** Clock-in with selfie + GPS (attendance dashboard client)

**Entry point**

- `packages/hrms-mfe/src/app/attendance/AttendanceDashboardClient.tsx` — `handleCheckIn`.

**User actions**

- Capture photo (`photo` state), allow geolocation (`currentLocation`), press check-in.

**Execution flow**

1. Client POST via `apiUtils.post('/api/attendance/clock-in', { employeeId, selfie: photo, latitude, longitude, location })` (see file around the `handleCheckIn` implementation).
2. That hits **HRMS MFE** Next route `packages/hrms-mfe/src/app/api/attendance/clock-in/route.ts`.
3. Route handler builds `clockInUrl = `${shellBase}/api/attendance/clock-in`` using `getShellUrlForServer()` and **server-side `fetch`** to Shell with forwarded `Authorization`, `X-Tenant-Id`, `Cookie`, JSON body mapping `selfie` → `photo` field expected by shell.

**API calls (explicit chain)**

| Hop | From | To | Method |
|-----|------|----|--------|
| 1 | Browser | HRMS `/api/attendance/clock-in` | `POST` |
| 2 | HRMS server | Shell `${NEXT_PUBLIC_SHELL_URL}/api/attendance/clock-in` | `POST` |

**State handling**

- Component `useState` for `isCheckingIn`, `photo`, `currentLocation`, etc.
- Success path inspects loosely-typed `success` / `data` / `id` on JSON.

**Cross-MFE interaction**

- **HRMS → Shell** server-to-server forward for canonical clock-in (Shell hosts `/api/attendance/clock-in` aggregation in deployment topology implied by code).

**Final outcome**

- Depends on Shell upstream success; HRMS returns JSON wrapper `{ success, data, message }` on backend success path in `clock-in/route.ts`.

---

### Flow 7 — HRMS “My Workday” clock-in (alternate path)

**Flow name:** Clock-in without selfie payload (different validation)

**Entry point**

- `packages/hrms-mfe/src/app/my-workday/page.tsx` — `handleCheckIn` inside `EmployeeSelfWorkdayPanel`.

**Execution flow**

1. `apiClient.post('/api/attendance/clock-in', { latitude, longitude, notes, timestamp })` (axios-style client).
2. On success, calls `fetchTodayAttendance` then optionally `apiClient.post('/api/roster/sync-attendance', { date, employeeId })`.

**API calls**

| Call | Method | Relative path |
|------|--------|----------------|
| Clock-in | `POST` | `/api/attendance/clock-in` |
| Roster sync | `POST` | `/api/roster/sync-attendance` |

**Cross-MFE**

- Same `/api/attendance/clock-in` HRMS route as Flow 6 → still ultimately **Shell-forwarding** per `clock-in/route.ts` implementation.

**Final outcome**

- Attendance day state refreshed via `fetchTodayAttendance`; roster row may sync.

---

### Flow 8 — HRMS check-in route (direct backend fan-out)

**Flow name:** POST `/api/attendance/check-in` (HRMS route handler tries many backends)

**Entry point**

- Not a page — API: `packages/hrms-mfe/src/app/api/attendance/check-in/route.ts`.

**Execution flow**

1. Validates `employeeId` in JSON body.
2. Builds `possibleEndpoints` array combining `BACKEND_API_URL`, `API_BASE_URL`, `ATTENDANCE_API_URL`, `HRMS_API_URL` variants for `/attendance/clock-in` and `/attendance/check-in` paths (`getAttendanceApiUrl`, `getHrApiUrl`, etc. from `@/lib/api-config-helper`).
3. Sequential `fetch` attempts until OK/201.

**Cross-MFE**

- This path **does not** use Shell URL construction — it is a **multi-host fan-out** inside HRMS route code.

**Outcome**

- First successful upstream wins; otherwise `503` “Backend API is unavailable”.

**System note:** You now have **two different architectural strategies** for attendance ingress in HRMS: **Shell-forwarding** (`clock-in/route.ts`) vs **direct backend probing** (`check-in/route.ts`). Client pages pick one or the other endpoint string.

---

### Flow 9 — Shell → HRMS navigation (host level)

**Flow name:** Enter HRMS feature from Shell URL space

**Entry point**

- Example: `packages/shell/app/attendance/page.tsx` returns `<HRMSRedirect route="/attendance" />`.
- Component `packages/shell/lib/hrms-redirect.tsx`.

**Execution flow**

1. `useEffect` reads `getHRMSUrl()`, `getShellUrl()`, builds `targetUrl = buildMicroserviceUrl(HRMS_URL, targetRoute)`.
2. Appends auth/query for return navigation via `appendShellAuthToCrossOriginUrl` / `appendHrmsShellReturnQueryParam` patterns in same file.
3. Assigns `window.location` to cross-origin HRMS deployment (full page navigation).

**API calls**

- None from redirect component itself — **navigation** only.

**Cross-MFE**

- **Shell (host) → HRMS (separate deployment)** — browser leaves origin; session handoff via URL augmentation.

**Outcome**

- HRMS app loads with intended deep link; referrer stored in `sessionStorage` for back navigation UX.

---

### Flow 10 — Inventory: add item

**Flow name:** Add inventory item (POST JSON)

**Entry point**

- `packages/inventory-mfe/app/add-item/page.tsx` — `handleSubmit`.

**Execution flow**

1. `apiRequest('/items', { method: 'POST', body: JSON.stringify({ ...formData, status: 'active' }) })` (centralized helper in this app’s API layer).

**API calls**

| Path | Method | Caller |
|------|--------|--------|
| `/items` (relative to apiRequest base) | `POST` | `add-item/page.tsx` |

**State handling**

- `useState` for form fields, `isSubmitting`, `errors`, `successMessage`; navigates to `/inventory` after timeout on success.

**Cross-MFE**

- None in this page.

**Outcome**

- Depends on `apiRequest` wiring to real backend vs mock — inspect `packages/inventory-mfe/lib/api/api-client.ts` / config for environment switch (not re-opened here in full).

---

### Flow 11 — Inventory: low-stock “Create purchase order”

**Flow name:** Bulk action from low-stock alerts

**Entry point**

- `packages/inventory-mfe/app/inventory/low-stock/page.tsx` — `handleCreatePurchaseOrder`.

**Execution flow**

1. `const handleCreatePurchaseOrder = () => { alert('Purchase order created successfully!') }` — **no service call**.

**API calls**

- **None** from this handler.

**Note:** `packages/inventory-mfe/lib/api/inventory.ts` defines `InventoryApiService.createPurchaseOrder` posting `${this.baseUrl}/purchase-order`, but **this page does not invoke it**.

**Outcome**

- User sees success alert only; **no purchase order** created in code path from this button.

---

### Flow 12 — CRM lead conversion (mock server)

**Flow name:** Convert lead to customer (CRM API route)

**Entry point**

- Example handler: `packages/crm-mfe/app/api/leads/[id]/convert/route.ts` (pattern: inline `mockLead` structure, comments “Mock lead data”).

**Execution flow**

1. Reads JSON body, merges with mock object fields, returns structured JSON response (no external `fetch` to another service in the shown pattern).

**Cross-MFE**

- **None** — response is synthesized.

**Outcome**

- Client testing receives deterministic mock-shaped entities; **not proof of finance/inventory coupling**.

---

## SECTION 2: DOMAIN OWNERSHIP MAP

Evidence-based **primary UI + API surface** per domain (not org chart).

| Domain | Primary MFE / host (from flows above) | Duplication / split-brain |
|--------|---------------------------------------|---------------------------|
| **Vendor** | Financial — `vendorService.ts` POSTs to Financial-local `/api/v1/*` or `/api/financial/*` paths; proxy route exists for `/api/v1/[[...path]]`. | List pages also embed **alternate** endpoint arrays (e.g. `VENDOR_LIST_ENDPOINTS` in `app/expenses/vendors/page.tsx`) — dual path culture. |
| **Expense** | Financial UI routes exist, but **submit flows traced are alert-only** in both submit pages; ownership of “real expense” persistence is **not implemented** in those page handlers. | Two parallel routes `/financial/expenses/submit` vs `/expenses/submit`. |
| **Order (generic sales order)** | Sales — `/api/orders` mock handler owns response contract. | Separate **optical** order pipeline uses `/api/sales/*` BFF — different stack. |
| **Order (optical)** | Sales — client `salesOpticalOrdersApi.ts` + server proxy `app/api/sales/[[...path]]/route.ts`. | Upstream real system lives **outside** this repo (URLs). |
| **Quote** | Sales UI only (timer fake) — **no API**. | — |
| **Inventory item** | Inventory — POST `/items` via `apiRequest`. | `InventoryApiService` duplicated patterns (`inventory.ts` vs `inventory-service.ts`) — risk of parallel implementations. |
| **Purchase order** | Inventory service class has `createPurchaseOrder`, but **low-stock UI does not call it**. | Financial vendors and inventory PO are **not wired** together in the inspected low-stock handler. |
| **Payment (sales demo)** | `packages/sales-mfe/app/api/payments/route.ts` exists (not fully traced here) — treat as separate surface from optical BFF. | — |
| **Employee / attendance clock event** | HRMS UI + HRMS API routes; **canonical clock-in** implementation delegates to **Shell** URL. | Alternate `check-in` route bypasses Shell and fans out to many URLs. |
| **Customer (CRM conversion)** | CRM route mocks — **not** authoritative persistence in repo code shown. | Sales customer selection in order UI is local state — integration to CRM not shown in Flow 2. |

---

## SECTION 3: CROSS-MFE DATA FLOW

### 3.1 Browser cross-origin navigation (host orchestration)

- **Shell → HRMS:** `HRMSRedirect` performs full `window.location` transition with auth/query augmentation (`packages/shell/lib/hrms-redirect.tsx`). **Data** crosses as HTTP navigation + query/storage, not as shared in-memory state.

### 3.2 Server-to-server: HRMS attendance → Shell

- **HRMS Next server** calls **Shell Next** `POST /api/attendance/clock-in` (`packages/hrms-mfe/src/app/api/attendance/clock-in/route.ts`).
- **Implication:** Clock-in **business aggregation** expected to live behind Shell’s API in deployment; HRMS is a **client + forwarder**, not sole owner of clock-in side effects.

### 3.3 Sales optical orders → external sales backend

- Browser → Sales `/api/sales/optical-orders` → Sales catch-all proxy → `BACKEND` / `API_BASE` hosts (`packages/sales-mfe/app/api/sales/[[...path]]/route.ts`).
- **No automatic write** to Financial or Inventory is present in this proxy file — any cross-domain saga must live **upstream** (not visible in this repo’s Sales route).

### 3.4 Financial vendor POST → upstream via `/api/v1` proxy

- Client posts to Financial same-origin `/api/v1/vendors` (preferred) or `/api/financial/vendors` fallback.
- `/api/v1/[[...path]]` implements HTTP proxy semantics — vendor persistence is **upstream-owned** when proxy enabled.

### 3.5 Order created in Sales (mock) → Finance / Inventory?

- **From code in Flow 2:** **Nothing** triggers Finance or Inventory APIs after `POST /api/orders` success — only `alert` + navigation.
- **Conclusion:** There is **no in-repo event chain** from mock order creation to other MFEs.

---

## SECTION 4: BROKEN / INCOMPLETE FLOWS

| Flow | Symptom | Code evidence |
|------|---------|----------------|
| Expense submit (both pages) | No persistence | `alert(...)` only in `financial/.../submit/page.tsx` and `app/expenses/submit/page.tsx`. |
| Sales quote create | Fake latency | `setTimeout` only in `sales/quotes/create/page.tsx`. |
| Sales generic order | Mock database | `app/api/orders/route.ts` comment + synthesized `SO-${Date.now()}`. |
| Inventory low-stock PO | Dead UI action | `handleCreatePurchaseOrder` → `alert` only in `inventory/low-stock/page.tsx`. |
| CRM lead convert | Mock entity | `mockLead` objects in `crm-mfe/app/api/leads/[id]/convert/route.ts`. |
| Vendor create | Upstream dependency | If proxies/env not configured, user sees mutation error after failed `fetchWithBrowserAuth` — **not** “broken UI”, but **operationally incomplete** without backend. |
| Attendance | Dual strategies | `clock-in` forwards to Shell; `check-in` fans out elsewhere — clients must not mix semantics unintentionally. |

---

## SECTION 5: SYSTEM GAPS

1. **Expense lifecycle gap:** UI pages exist, but **submit handlers do not call APIs** in the inspected Financial submit routes — no “draft/submit” persistence path in those components.
2. **Purchase order gap:** Service method exists for PO creation, but **primary low-stock CTA does not invoke it** — feature appears **disconnected**.
3. **Order → finance/inventory gap:** Mock sales order route **does not emit** side effects to other MFEs (no imports, no secondary fetch).
4. **Quote gap:** No API — cannot interoperate with CRM or ERP modules from this path.
5. **CRM gap:** Mock route handlers — **cannot** be treated as production CRM behavior without replacement.
6. **Configuration gap:** Sales BFF and Financial proxies return **503** when base URLs absent — “works in dev UI” may mask **no upstream**.
7. **Attendance routing ambiguity:** Two backend strategies (`clock-in` vs `check-in`) increase operational risk unless deployment docs enforce one canonical path per client screen.

---

## How to re-validate (commands)

```bash
# Vendor POST implementation
rg "createVendor" packages/financial-mfe/features/vendor -n

# Sales mock order
rg "Mock data" packages/sales-mfe/app/api/orders/route.ts

# HRMS shell forward
rg "getShellUrlForServer" packages/hrms-mfe/src/app/api/attendance/clock-in/route.ts

# Inventory PO button
rg "handleCreatePurchaseOrder" packages/inventory-mfe/app/inventory/low-stock/page.tsx
```

---

*End of code-truth flow document.*
