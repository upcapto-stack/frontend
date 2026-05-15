# Sales MFE — Structure, Flow, Access, and Page Guide

## Document purpose

Implementation-oriented guide for **`sales-mfe`**: layout and navigation, auth/middleware, API/BFF proxies, which routes are **production-backed** vs **mock/UI-only**, cross-MFE overlaps (finance, inventory), and a **form-style checklist** (same style as Inventory doc §13).

**Module path:** `packages/sales-mfe`

---

## 1) High-level architecture

### 1.1 Core folders

| Area | Role |
|------|------|
| `app/` | App Router pages: `sales/*`, `pos/*`, `retail/*`, `orders`, `reports`, `incentive`, `analytics`, `promotions`, `storefront`, `customers`, `returns`, etc. |
| `app/api/` | Same-origin BFF proxies (`sales`, `financial`) and **local mock/hybrid** handlers (`orders`, `territories`, `leads`, `contracts`, `payments`, `health`). **Note:** there is **no** `app/api/customers/route.ts` in the current tree — customer pages exist under `app/sales/customers` / `app/customers` but list data may use **client state**, **other** `/api/*` routes, or upstream wiring; verify with `docs/generated/MANIFEST_sales_mfe_api_relative_paths.txt`. |
| `components/layout/` | `AdminLayout` (embeds `SalesSidebar` + `TopNavbar`), `SalesSidebar`, `Layout` (alternate shell used on some pages). |
| `components/optical/` | Optical order UI: status/payment badges, prescription inputs, payment split, timelines. |
| `core/api/` | Typed clients: **optical orders** (→ `/api/sales/...`), **territories** (→ `/api/territories` mock), **financial P&amp;L** (→ `/api/financial/...` + dev 404 mock), `queryKeys`, report types. |
| `hooks/` | React Query hooks for optical orders, PL statement, territories list, mutations (re-export aliases for docs: `useCreateOrder`, `useAddPayment`, …). |
| `lib/` | `sales-upstream-url.ts` (gateway base), `sales-mfe-base-path.ts` (prefix for `/api/sales` in browser), `sales-bff-auth.ts` (Bearer + tenant forwarding), `pos-routes.ts`, `reports-entitlements.ts`, `reports-route-missing-dev-mocks.ts`. |
| `types/opticalOrder.ts` | Canonical **optical** order model: statuses, payment modes, lines, payloads. |
| `middleware.ts` | Auth gate for non-public routes (see §4). |

### 1.2 Root layout (`app/layout.tsx`)

Global providers (no sidebar here — pages opt into `AdminLayout`):

- `NavigationContextHandler` (shell / navigation context)
- `TenantProvider` (`allowSuperAdminWithoutTenant={false}`)
- `PermissionProvider`
- `QueryProvider` (TanStack Query)
- `GlobalThemeProvider`, `HiddenAdminAccess`

### 1.3 Shell layout (`AdminLayout`)

Most CRM-style `app/sales/*` pages use **`AdminLayout`** → **`SalesSidebar`** + **`TopNavbar`** + scrollable `<main>`.

**POS optical** pages under `app/pos/optical/*` typically use lighter layout patterns (see individual pages).

### 1.4 Base path, assets, redirects

- **`next.config.js`**: `basePath` / `assetPrefix` from `NEXT_PUBLIC_SALES_URL` pathname, default **`/sales` in production** if unset — aligns with `getSalesAppBasePath()` in `lib/sales-mfe-base-path.ts`.
- **Redirects**: legacy `/optical/orders` → **`/pos/optical/orders`** (permanent).

### 1.5 Module Federation

`next.config.js` includes `@module-federation/nextjs-mf` and `publicPath` for remote/host builds — treat as **deployment concern**; runtime data still flows through same-origin `/api/*` BFFs when using browser auth.

---

## 2) Access, auth, and tenant

### 2.1 Middleware (`middleware.ts`)

- **Skips** validation for: `/_next/*`, `/api/*`, static extensions, `favicon.ico`, `sw.js`, `manifest.json`.
- **Public** route: `/` only (and children of `/` per matcher logic).
- **All other paths**: requires token in cookie (`access_token` / `auth-token`) or `Authorization` header; validates via **`validateJWTToken`** from `@etelios/shared/lib/auth-redirect`.
- **Mock tokens rejected**: `mock_access_token_*`, `mock_*` → redirect to shell login (`getShellLoginUrl`).
- On failure → redirect to shell login with `returnUrl`.

### 2.2 BFF auth forwarding (`lib/sales-bff-auth.ts`)

Used by **`/api/sales/*`** and **`/api/financial/*`** route handlers:

- Resolves **`Authorization: Bearer …`** from header or `access_token` cookie (skips short/mock tokens).
- **`X-Tenant-Id`** / **`X-Company-Id`** / **`If-Match`** forwarded when present (tenant normalized via `@etelios/shared/lib/tenant-resolver`).
- Includes logic to prefer **cookie token** when header/cookie JWT `role` claims disagree in a specific “Mongo objectId role” edge case (same pattern as financial-mfe comment in code).

### 2.3 Reports entitlements (`lib/reports-entitlements.ts`)

- **`canViewPLReports(token)`** reads JWT `entitlements.flags.plReports` / `gstEngine`.
- **`NEXT_PUBLIC_REPORTS_FORCE_ENTERPRISE_FEATURES=true`** forces allow.
- **Development**: if `entitlements` missing on payload → treated as **allowed** (lenient dev UX).

---

## 3) Route surface overview

**~89 `page.tsx` files** under `app/` (exact count drifts with new pages). High-level clusters:

### 3.1 Sales CRM (`/sales/*`)

Representative routes (sidebar-aligned):

- Hub: `/sales`, `/sales/dashboard`
- Pipeline: `/sales/orders`, `/sales/orders/create`, `/sales/orders/[id]`, `/sales/quotes`, `/sales/quotes/create`, `/sales/quotes/[id]`, `/sales/opportunities`, `/sales/leads`, `/sales/contracts`, …
- Accounts: `/sales/customers`, `/sales/customers/new`, `/sales/customers/[id]`, `/sales/team`, `/sales/territories` (+ create/detail/edit)
- Catalog-ish: `/sales/products`
- Money-ish (CRM UI): `/sales/invoices`, `/sales/payments`, `/sales/commissions`, `/sales/purchase-orders`
- Ops/marketing: `/sales/fulfillment`, `/sales/returns`, `/sales/approvals`, `/sales/forecasting`, `/sales/promotions`, `/sales/discounts`, `/sales/analytics`, `/sales/reports`, `/sales/mobile`, `/sales/prescriptions`, `/sales/competitors`

**Note:** Sidebar also links **`/orders`** (global) separately from **`/sales/orders`** — two different implementations (see §7).

### 3.2 POS (`/pos/*`)

- Entry: `/pos`, `/pos/dashboard`, `/pos/register`, `/pos/billing`, `/pos/payment`, `/pos/receipt`, `/pos/customers`, `/pos/products`, `/pos/returns`, `/pos/offline-queue`, `/pos/print-templates`, `/pos/gst-invoices`, `/pos/reports`, `/pos/lab-jobs`, …
- **Optical vertical** (canonical integrated flow): `/pos/optical/orders`, `/pos/optical/orders/new`, `/pos/optical/orders/[id]` — constants in `lib/pos-routes.ts`.

### 3.3 Retail (`/retail/*`)

Broad scaffold: `/retail/pos`, `/retail/stores`, `/retail/inventory`, `/retail/catalog`, `/retail/ecommerce`, `/retail/vendors`, `/retail/loyalty`, `/retail/gift-cards`, `/retail/returns`, `/retail/service`, `/retail/multi-channel`, `/retail/seasonal`, `/retail/analytics`, `/retail/layout`, `/retail/promotions`.

### 3.4 Reports (`/reports/*`)

- `/reports` → **redirect** to `/reports/sales`
- `/reports/sales` — P&amp;L-backed KPIs, export, plan gate (see §7.3)

### 3.5 Other top-level areas

- `/orders`, `/orders/[id]` — global orders UI (mock-driven in current code)
- `/customers`, `/products`, `/analytics`, `/promotions`, `/storefront`, `/returns`
- `/incentive/*` — incentive dashboard, leaderboard, payouts, performance, rules

---

## 4) Data and API integration

### 4.1 Sales service BFF — `GET|POST|PATCH|PUT|DELETE` `/api/sales/[[...path]]`

**File:** `app/api/sales/[[...path]]/route.ts`

- Proxies to upstream **`{apiBase}/sales/{path}`** (see `buildSalesUpstreamUrl` in `lib/sales-upstream-url.ts`).
- Forwards **Authorization**, **X-Tenant-Id**, **X-Company-Id**, **If-Match**, **Content-Type** (on mutating verbs).
- **503** if no API base configured; **502** / upstream errors on failure.
- **Browser** calls use **`salesMfeApiUrl('/api/sales/...')`** so paths work when app is mounted under **`/sales`** basePath.

**Optical orders (typed client)** — `core/api/salesOpticalOrdersApi.ts` → same-origin BFF → upstream sales-service:

| Operation | Same-origin path | Upstream tail (conceptually) |
|-----------|------------------|------------------------------|
| List | `GET` `…/api/sales/optical-orders?…` | `/sales/optical-orders` |
| Detail | `GET` `…/api/sales/optical-orders/{id}` | `/sales/optical-orders/{id}` |
| By customer | `GET` `…/api/sales/optical-orders/customer/{customerId}?…` | `/sales/optical-orders/customer/…` |
| Create | `POST` `…/api/sales/optical-orders` | `/sales/optical-orders` |
| Status | `PATCH` `…/api/sales/optical-orders/{id}/status` | `…/status` |
| Payment | `PATCH` `…/api/sales/optical-orders/{id}/payment` | `…/payment` |
| Cancel | `PATCH` `…/api/sales/optical-orders/{id}/cancel` | `…/cancel` |

Response envelope expected: **`{ success, data }`** for reads/writes (see `throwIfNotOk` / json parsing in API module).

### 4.2 Financial service BFF — `/api/financial/[[...path]]`

**File:** `app/api/financial/[[...path]]/route.ts`

- Same pattern as **financial-mfe**: proxy to **`/api/financial/{path}`** on configured gateway.
- Used by **sales reports P&amp;L** client: `core/api/salesFinancialReportsApi.ts` → `GET` **`/api/financial/reports/pl?month=YYYY-MM`**
- **Dev 404** on missing upstream route: optional **mock P&amp;L** via `lib/reports-route-missing-dev-mocks.ts` when enabled.

### 4.3 Local Next handlers (same-origin, not under `/api/sales` proxy)

| Route file | Behaviour (as-built) |
|------------|----------------------|
| `app/api/orders/route.ts` | **Mock** order list + filters in handler |
| `app/api/territories/route.ts` (+ `[id]`) | **Mock** territory CRUD-style data |
| `app/api/leads/route.ts` (+ `[id]`, convert) | **Mock** |
| `app/api/contracts/route.ts` (+ `[id]`) | **Mock** |
| `app/api/payments/route.ts` | **Hybrid**: can call **`NEXT_PUBLIC_SALES_API_URL`** or **`NEXT_PUBLIC_API_BASE_URL/api/sales`** when `NEXT_PUBLIC_USE_MOCK_API !== 'true'`, else mock body |
| `app/api/health/route.ts` | Health check |

**Territories list in `core/api`:** `fetchSalesTerritoriesList` calls **`/api/territories?...`** (the mock handler), not `/api/sales/...`.

### 4.4 `core/api` summary

| Module | Purpose |
|--------|---------|
| `salesOpticalOrdersApi.ts` | Optical CRUD/list/status/payment/cancel → `/api/sales/optical-orders…` |
| `salesFinancialReportsApi.ts` | P&amp;L for reports → `/api/financial/reports/pl` + dev mock |
| `salesTerritoriesReadsApi.ts` | Territories list/stats → `/api/territories` |
| `salesTerritoriesMutationsApi.ts` | e.g. `DELETE /api/territories/{id}` |
| `queryKeys.ts` | React Query keys |
| `reportsTypes.ts` | PL DTO typing |

### 4.5 Hooks (representative)

| Hook | Backing |
|------|---------|
| `useOpticalOrders`, `useOpticalOrder`, `useCustomerOpticalOrders` | `salesOpticalOrdersApi` + `salesQueryKeys` |
| `useCreateOpticalOrder`, `useUpdateOpticalOrderStatus`, `useAddOpticalOrderPayment`, `useCancelOpticalOrder` | mutations → invalidate optical queries |
| `useSalesPlStatementQuery` | `fetchPLStatement` |
| `useSalesTerritoriesList` | `fetchSalesTerritoriesList` |

**Aliases:** `useCreateOrder` → `useCreateOpticalOrder`; `useAddPayment` / `useCancelOrder` / `useUpdateOrderStatus` → optical mutation hooks (`hooks/useOrderMutations.ts`).

---

## 5) Domain flows (as-built)

### 5.1 Optical POS order flow (**strongest real integration**)

| Step | What happens |
|------|----------------|
| List | `/pos/optical/orders` → `useOpticalOrders` → `GET` **`salesMfeApiUrl('/api/sales/optical-orders')`** |
| Create | `/pos/optical/orders/new` → `useCreateOpticalOrder` → `POST` **`/api/sales/optical-orders`** |
| Detail | `/pos/optical/orders/[id]` → `useOpticalOrder` → `GET` **`/api/sales/optical-orders/{id}`** |
| Status / payment / cancel | Mutations → **`PATCH`** …`/status`, `/payment`, `/cancel` |

**State / payment model (frontend types):** `types/opticalOrder.ts`

- **OrderStatus:** `draft` → `confirmed` → `on-hold` → `lens-inward` → `cutting` → `fitting` → `qc` → `packing` → `dispatched` → `store-received` → `delivered` (+ `cancelled`)
- **PaymentStatus:** `pending` | `partial` | `paid` | `refunded`
- **Lines:** `OrderLine` with GST, discounts, optional `prescription`, `stockStatus` (`available`, `pending-rx`, …)

**Working vs UI-only:** **Wired to BFF + upstream** when gateway and sales-service are available; UI breaks gracefully via query **error** states if upstream fails.

### 5.2 CRM “Sales orders” and global `/orders` (**mostly mock / local**)

| Surface | Data source |
|---------|-------------|
| `/sales/orders` | **`useState` hard-coded array** in `app/sales/orders/page.tsx` — no `fetch` |
| `/orders` | **`useEffect`** sets **`mockOrders`** array in `app/orders/page.tsx` — no `fetch` |
| `app/api/orders/route.ts` | Rich **mock** JSON (processing/shipped, paymentStatus, etc.) — **not proven** wired from these list pages |

**Implication:** CRM order **screens** are largely **demonstration UI** until pointed at a real **`/api/sales/...`** contract consistently.

### 5.3 Sales reports (P&amp;L-backed)

| Step | What happens |
|------|----------------|
| Entry | `/reports` → redirect **`/reports/sales`** |
| Gate | `canViewPLReports(token)` — enterprise flags |
| Data | `useSalesPlStatementQuery` → `fetchPLStatement` → **`GET`** `salesMfeApiUrl('/api/financial/reports/pl?month=…')` → **financial BFF** → upstream finance |
| Export | `ExportCSVButton` hits **`/api/financial/reports/pl`** with params |
| Cross-links | `buildModuleUrl('financial', '/reports/finance')`, inventory/finance report URLs |

### 5.4 Sales products vs inventory

**File:** `app/sales/products/page.tsx`

- Tries **`fetchWithBrowserAuth('/api/inventory/items')`** first.
- **There is no** `app/api/inventory/*` in **sales-mfe** — in standalone deploy this returns **404** unless a shell/gateway aggregates routes; then page falls back to **local mock product list** (randomized sales metrics).

---

## 6) Duplication and cross-MFE boundaries

| Concept | In `sales-mfe` | Overlaps with |
|---------|----------------|---------------|
| **AR / billing invoices** | Routes: `/sales/invoices`, POS invoice pages | **financial-mfe** `billing/invoices`, AR |
| **Payments** | `/sales/payments` → **`/api/payments`** (hybrid mock/backend); optical order **payment** patches on **order aggregate** | **financial-mfe** expense/billing/financial payment UIs |
| **Purchase orders** | Sidebar: `/sales/purchase-orders` | **inventory-mfe** `/purchase/*`, **financial** expense PO reference |
| **Customers** | `/sales/customers`, `/customers`, POS `/pos/customers` | CRM vs POS contexts; **no** package-local **`/api/customers`** route today — data source is per-page (see manifest). |
| **Products / stock** | `/sales/products` tries inventory path | **inventory-mfe** item APIs |
| **P&amp;L / finance reports** | Sales reports consume **`/api/financial/reports/pl`** | **financial-mfe** reports stack |

**No in-repo event bus** between MFes: **direct HTTP** + **deep links** (`buildModuleUrl`).

---

## 7) Final confirmations (as-built + recommended)

### 7.1 Entity ownership

| Entity | Primary UI owner in this MFE (today) | Notes |
|--------|--------------------------------------|--------|
| **Optical POS order** | **sales-mfe** (`/pos/optical/*`) | Typed API + mutations — **system-of-record candidate** on sales-service side. |
| **CRM sales order** | **sales-mfe** routes exist | **Local/mock data** — not unified with optical orders. |
| **Quote / opportunity / lead** | **sales-mfe** pages | Mostly **mock APIs** under `app/api/*`. |
| **Customer (CRM)** | **sales-mfe** | **No** `app/api/customers` handler in tree — treat CRM customer UIs as **prototype** until wired to a real Party/CRM API. |
| **Invoice (AR)** | **sales-mfe** + **financial-mfe** | **Duplicate surface risk** — align on one AR service. |
| **Payment (standalone list)** | **sales-mfe** `/sales/payments` | Uses **`/api/payments`** hybrid — overlaps **financial** payment modules. |
| **P&amp;L / GL** | **Not owned** — **consumed** via `/api/financial/reports/pl` | Finance owns ledger truth. |

**Recommended:** **One** order aggregate for **CRM SO** vs **POS optical** (or explicit link by `orderKind` + ids). **One** payment + invoice platform in **finance**; sales-mfe **initiates/views** via shared APIs.

### 7.2 “Sales” order vs POS optical ownership

- **Optical workflow** is the **only** order domain with **end-to-end** frontend↔BFF↔upstream wiring in this package.
- **CRM `/sales/orders` and `/orders`** should be treated as **prototypes** until they call the same sales-service contracts (or a dedicated CRM service) with stable DTOs.

### 7.3 Payment centralization

- Optical payments are **part of** `OpticalOrder` (`payments[]`, `patchOpticalOrderPayment`).
- `/sales/payments` is a **separate** CRM-style module on **`/api/payments`**.
- **Financial MFE** still hosts other payment surfaces — **three-way** split risk (finance + sales CRM payments + optical order payments).

**Recommended:** classify payments as **(a)** POS/tender on order, **(b)** AR receipt on invoice — both backed by **one finance payment service** where possible.

### 7.4 Ledger / P&amp;L automation

- Sales **reads** P&amp;L via finance proxy; **does not** post journals from this MFE in observed code.
- **Recommended:** any revenue recognition automation stays **server-side** in finance; sales-mfe remains read/write to **sales + finance read APIs** only.

---

## 8) Required details checklist (form) — Sales MFE

As-built answers; paths under `packages/sales-mfe/` unless noted.

---

### 1. Order flows (most important)

**A) Optical POS order (integrated)**

| Step | Actual |
|------|--------|
| Create | `POST /api/sales/optical-orders` (via `postCreateOpticalOrder`) from `/pos/optical/orders/new` |
| Pay / tender | `PATCH /api/sales/optical-orders/{id}/payment` |
| Status pipeline | `PATCH …/status` with backend-defined transitions (UI types in `types/opticalOrder.ts`) |
| Stock / lab | Fields like `labOrderId`, line `stockStatus` exist on model — **backend** must enforce |
| Finance / GL | **Not** called directly from optical UI — **no** client journal calls observed |

**Working vs UI-only:** **Working path** contingent on upstream **sales-service** + env; **UI** handles loading/error.

**B) CRM sales orders (`/sales/orders`, `/orders`)**

| Step | Actual |
|------|--------|
| List | **Hard-coded / mock arrays** in page components |
| Create/edit | Page exists; **not** wired to `salesOpticalOrdersApi` |
| Pay / invoice | **Not** unified with optical or finance in this codepath |

---

### 2. Order entity structure (optical — typed)

| Field | Present |
|-------|---------|
| `customerId` | Optional |
| `storeId` | **Yes** |
| `items` | **Yes** (`OrderLine[]`) |
| `totalAmt` / GST / discount | **Yes** |
| `status` | **Yes** (`OrderStatus` enum in `types/opticalOrder.ts`) |
| `paymentStatus` / `payments[]` | **Yes** |
| Linked to inventory | **Optional hints** (`stockStatus`, `reservationId` on lines) — **requires backend** |
| Linked to finance (GL) | **No** direct link in frontend |

**CRM order row** (`/sales/orders`): ad-hoc interface (`Pending`/`Shipped`/…) — **not** the same as `OpticalOrder`.

---

### 3. Product / catalog entity (sales page)

| Question | Answer |
|----------|--------|
| Source | **`GET /api/inventory/items`** attempt, else **fallback mock** in `app/sales/products/page.tsx` |
| `/api/inventory/items` in this package? | **No** — depends on **gateway/shell** or fails to mock path |
| Sales metrics on card | **Randomized** when mapped from inventory rows |

---

### 4. Customer

| Question | Answer |
|----------|--------|
| Routes | `/sales/customers`, `/sales/customers/new`, `/sales/customers/[id]`, top-level `/customers` |
| API in package | **No** dedicated `app/api/customers/route.ts` — confirm data sources per page (client mock, another handler, or future BFF). |
| Shared with other MFes in code? | **No** automatic sharing — only navigation helpers elsewhere |

---

### 5. Payments in sales MFE

| Question | Answer |
|----------|--------|
| CRM payments page | **`/sales/payments`** → **`/api/payments`** (import/export/send-receipt paths in same handler file) |
| Optical order payments | **`PATCH /api/sales/optical-orders/{id}/payment`** |
| Same module? | **No** — two different mechanisms |
| Real vs UI-only | **`/api/payments`**: hybrid; **optical**: BFF to sales-service |

---

### 6. State machines (from code)

**Optical `OrderStatus`:**  
`draft` → `confirmed` → `on-hold` → `lens-inward` → `cutting` → `fitting` → `qc` → `packing` → `dispatched` → `store-received` → `delivered` (+ `cancelled`)

**Optical `PaymentStatus`:** `pending` | `partial` | `paid` | `refunded`

**CRM `/sales/orders` list:** `Pending` | `Confirmed` | `Shipped` | `Delivered` | `Cancelled` — **separate** enum from optical.

**Mock `/api/orders`:** includes `processing`, `approved`, `shipped`, … + `paymentStatus` — **not** aligned with optical enums in TS.

---

### 7. Entry points (UI → route)

| Action | Route |
|--------|-------|
| Sales dashboard | `/sales`, `/sales/dashboard` |
| CRM orders list | `/sales/orders` |
| Global orders (alt UI) | `/orders` |
| New optical order | `/pos/optical/orders/new` |
| Optical orders list | `/pos/optical/orders` |
| Sales products | `/sales/products` |
| Sales payments | `/sales/payments` |
| P&amp;L-backed sales KPIs | `/reports/sales` |
| Territories | `/sales/territories` |

---

### 8. API structure summary

**Proxied (BFF)**

| Client prefix | Handler | Upstream |
|---------------|---------|----------|
| `/api/sales/*` | `app/api/sales/[[...path]]/route.ts` | `{base}/api/sales/*` |
| `/api/financial/*` | `app/api/financial/[[...path]]/route.ts` | `{base}/api/financial/*` |

**Local Next (in this package)**

| Path | Notes |
|------|--------|
| `/api/orders` | Mock list |
| `/api/territories`, `/api/territories/[id]` | Mock |
| `/api/leads`, `/api/leads/[id]`, `…/convert` | Mock |
| `/api/contracts`, `/api/contracts/[id]` | Mock |
| `/api/payments`, `…/import`, `…/export`, `…/send-receipt` | Hybrid (env-driven) |
| `/api/health` | Health |

**Which use mock vs real?**

| Area | Mock / local | Real (when configured) |
|------|----------------|-------------------------|
| Optical orders | Only if upstream down / misconfigured | **Primary real path** via `/api/sales` proxy |
| CRM lists (`/sales/orders`, `/orders`) | **Yes** (in-page state) | — |
| Territories API handler | **Yes** | Optional future swap to proxy |
| Payments `/api/payments` | Fallback body | Optional upstream `NEXT_PUBLIC_SALES_API_URL` / API base |
| P&amp;L report | Dev 404 mock (flagged) | `/api/financial/reports/pl` |

---

### 9. Duplication (clear)

| Topic | sales-mfe | Other |
|-------|-----------|--------|
| Orders | Optical **real** + CRM **mock** + `/api/orders` **mock** | Finance billing orders |
| Payments | `/sales/payments` + optical **payment patch** | financial-mfe payment pages |
| Invoices | `/sales/invoices`, POS invoice routes | financial billing / AR |
| Purchase orders | `/sales/purchase-orders` | inventory `/purchase/*` |
| Products | `/sales/products` + POS `/pos/products` | inventory catalog |

---

### 10. Backend ownership (frontend-observable)

| Question | Answer |
|----------|--------|
| Separate sales-only backend repo in this package? | **Not visible** — only URLs + proxies. |
| Sales optical backed by? | **sales-service** under **`/api/sales/...`** (gateway). |
| Finance reads? | **Shared** gateway **`/api/financial/...`**. |
| CRM mocks | **Inside sales-mfe** Next handlers. |

---

### 11. Real vs mock (very important)

| Surface | Production-ready? |
|---------|-------------------|
| **Optical POS orders** | **Yes (integration)** — requires working auth, tenant, and sales-service |
| **Sales P&amp;L report** | **Yes (integration)** — requires finance route + enterprise JWT flags (or force env) |
| **`/sales/payments`** | **Mixed** — depends on `/api/payments` env + upstream |
| **`/sales/orders`, `/orders`** | **No** — in-page mocks |
| **Territories list (`/api/territories`)** | **No** — mock handler |
| **Leads / contracts Next APIs** | **No** — mocks |
| **Most `/retail/*`, many `/pos/*` non-optical pages** | **Mostly scaffold** (verify per page before production) |
| **`/sales/products`** | **Mixed** — depends on external **`/api/inventory/items`**; else mock fallback |

---

### 12. Env vars (reference)

| Variable | Role |
|----------|------|
| `NEXT_PUBLIC_API_BASE_URL` / `API_BASE_URL` | Gateway for BFF upstream resolution (`lib/sales-upstream-url.ts`) |
| `NEXT_PUBLIC_SALES_URL` | Derives **`basePath`** for deployed MFE + `getSalesAppBasePath()` |
| `NEXT_PUBLIC_SHELL_URL` | Middleware / redirect fallback |
| `NEXT_PUBLIC_USE_MOCK_API` | **`true`** forces mock behaviour in **`/api/payments`** |
| `NEXT_PUBLIC_SALES_API_URL` | Optional override base for payments handler |
| `NEXT_PUBLIC_REPORTS_FORCE_ENTERPRISE_FEATURES` | Bypass PL entitlement check |

---

## 9) What is still slightly unclear (optional but important)

These are **not** release blockers for documenting the repo, but they are **implementation-risk** areas: without explicit product/backend decisions, refactors will keep reintroducing duplicate flows or broken joins between Sales, Finance, and Inventory.

Each block has: **as-built (code)** → **risk** → **decision to record** (Options / recommended stance).

---

### 9.1 Order unification decision (most important)

**As-built**

| Order “kind” | Where | Persistence / API |
|--------------|--------|---------------------|
| **Optical POS order** | `/pos/optical/orders/*` | **Real** path: `POST/PATCH /api/sales/optical-orders…` (`core/api/salesOpticalOrdersApi.ts`, `types/opticalOrder.ts`) |
| **CRM sales order** | `/sales/orders`, `/orders` | **Mock / local state** only — **not** the same DTO or API as optical |
| **Mock order API** | `app/api/orders/route.ts` | In-repo **mock** JSON — **not** proven wired from CRM list pages |

**Risk**

- Three **parallel mental models** (optical vs CRM UI vs mock API) without a shared **`orderType`** / polymorphic order id / foreign keys → every new feature picks the wrong table or duplicates mutations.

**Decision to record (pick one and document in ADR)**

| Option | Meaning |
|--------|---------|
| **A (recommended)** | **One order system** (or one **Order** aggregate with **`orderType`**: `optical` \| `retail` \| `b2b` / …) + **shared id** space, lifecycle, and events. CRM and POS become **channels** on the same backend contract. |
| **B** | **Separate systems forever** — then you **must** define **explicit links** (`opticalOrderId`, `crmSoId`, `financeInvoiceId`) and **no** shared “Order” menu without disambiguation. |

**Repo does not decide A vs B today** — absence of `orderType` on CRM mocks and lack of CRM→`/api/sales` wiring is the signal.

---

### 9.2 Invoice ownership (critical)

**As-built**

| Surface | Behaviour |
|---------|-----------|
| `/sales/invoices` | **`useState` mock invoices** only (`app/sales/invoices/page.tsx`) — **no** `fetch` to `/api/sales/...` or `/api/financial/...` in the observed pattern |
| **Optical order** | Carries **`invoiceNo`**, **`gstInvoice`** on **`OpticalOrder`** — values come **with** order payload from **`/api/sales/optical-orders`** (sales-service); **no** separate “create invoice” client in `core/api` for AR |
| **Financial MFE** | Owns **billing / AR** surfaces (see Financial MFE guide) |

**Risk**

- Two teams can both “own” invoice UX; AR posting and numbering rules diverge; GST compliance ends up in the wrong service.

**Decision to record**

| Question | Not answered in frontend code |
|----------|-------------------------------|
| Does **sales-service** issue the **legal invoice** / invoice number? | **Unknown** from UI alone — optical shows `invoiceNo` but origin is backend |
| Does **finance** generate invoice from SO / POS event? | **Possible** target architecture — **not** visible in sales-mfe |

**Recommended target (for stakeholders to confirm in backend ADR)**

- **Sales** (POS/CRM): **initiates** commercial document (SO / delivery / GST flag) and **customer-facing** preview where needed.
- **Finance**: **authoritative** AR invoice id, tax lines, posting, **receivable** balance — exposed via **`/api/financial/...`** (or shared invoice service).
- **Until then:** treat `/sales/invoices` as **demo UI**; treat optical `invoiceNo` as **whatever sales-service returns**, not proof of finance ownership.

---

### 9.3 Payment flow source of truth

**As-built — three mechanisms**

| # | Mechanism | Path |
|---|-----------|------|
| 1 | **Optical order payment** | `PATCH /api/sales/optical-orders/{id}/payment` — tied to **order aggregate** (`payments[]`, `paidAmt`, `dueAmt`) |
| 2 | **Sales CRM payments** | `/sales/payments` → **`/api/payments`** (hybrid mock vs upstream in `app/api/payments/route.ts`) |
| 3 | **Finance payments** | **financial-mfe** (expenses / billing / financial placeholders — see Financial guide) |

**Risk**

- Reconciliation, refunds, and audit trails break if **more than one** “payment id” space exists without mapping.

**Decision to record**

| Principle | Stakeholder answer needed |
|-----------|---------------------------|
| **Single source of truth** | Should **all** settled money movements **persist in Finance backend** (one Payment/Receipt aggregate)? |
| **Sales role** | Should Sales (optical + CRM) **only trigger** “record payment” / “tender on order” commands that **delegate** to finance? |

**As-built answer:** the repo **does not** enforce a single truth — optical and `/api/payments` are **separate** implementations.

---

### 9.4 Customer entity ownership

**As-built**

| Route / API | Behaviour |
|-------------|-----------|
| `/sales/customers`, `/customers`, POS customers | Multiple UIs |
| **`/api/customers`** | **Not present** as a Next route handler in this package — do not assume a same-origin mock |
| Optical order | **`customerId` optional**; **`customerName` / phone** denormalized on order |

**Risk**

- Invoices, orders, and receivables **key off customer** differently (id vs phone vs name) → duplicates and bad AR matching.

**Decision to record**

| Option | Implication |
|--------|-------------|
| **Sales-owned CRM profile** | Single **Party/Customer** service owned by CRM domain; finance **references** `customerId` |
| **Shared global party** | One **master data** service for HR + sales + finance; MFes are views |

**Repo does not decide** — mocks hide the real master.

---

### 9.5 Inventory reservation / stock link (`OrderLine`)

**As-built (types only)**

- `types/opticalOrder.ts`: line may include **`stockStatus`** (`available` \| `pending-rx` \| `reserved` \| …) and **`reservationId`** (optional strings).
- **No** sales-mfe code observed that calls **inventory** `reserve` / `commit` / `ship` APIs when creating an optical order (integration would live in **backend** or a not-yet-present client).

**Risk**

- Overselling, wrong lab workflow, or double stock moves if Sales and Inventory each infer state independently.

**Decision to record (pick explicit behaviour)**

| On order create | Who implements (typical) |
|-----------------|--------------------------|
| **Reserve stock** | Inventory / WMS service holds reservation; order stores `reservationId` |
| **Reduce stock** | Usually on **pick / ship / dispatch** transition — not necessarily on draft create |
| **Wait for GR** | Purchase-side (inventory) — **orthogonal** to sales order unless B2B back-to-back |

**Sales ↔ Inventory contract** (events or synchronous commands) is **undefined in this frontend** — backend ADR should state which **order status** transitions trigger which **inventory** commands.

---

### 9.6 Summary line for leads / architects

| # | Record a written decision on |
|---|-------------------------------|
| 1 | **One order model vs linked silos** (optical / CRM / mock API) |
| 2 | **Invoice numbering + AR ownership** (sales-service vs finance) |
| 3 | **Payment ledger source of truth** (finance vs order-embedded vs CRM `/api/payments`) |
| 4 | **Customer master** (global party vs sales CRM) |
| 5 | **Reservation vs deduction timing** + **inventory API** ownership |

---

## 10) Evidence index (quick file lookup)

| Concern | Path |
|---------|------|
| Sidebar nav | `components/layout/SalesSidebar.tsx` |
| Auth middleware | `middleware.ts` |
| Sales BFF | `app/api/sales/[[...path]]/route.ts`, `lib/sales-upstream-url.ts`, `lib/sales-bff-auth.ts` |
| Financial BFF | `app/api/financial/[[...path]]/route.ts` |
| Optical API client | `core/api/salesOpticalOrdersApi.ts` |
| Optical types | `types/opticalOrder.ts` |
| Optical hooks | `hooks/useOpticalOrders.ts`, `hooks/useOpticalOrderMutations.ts` |
| PL reports | `core/api/salesFinancialReportsApi.ts`, `app/reports/sales/page.tsx`, `lib/reports-entitlements.ts` |
| CRM mock orders | `app/sales/orders/page.tsx`, `app/orders/page.tsx`, `app/api/orders/route.ts` |
| Products + inventory coupling | `app/sales/products/page.tsx` |
| Payments hybrid API | `app/api/payments/route.ts`, `app/sales/payments/page.tsx` |
| POS route constants | `lib/pos-routes.ts` |
| Next config / basePath / redirects | `next.config.js` |

