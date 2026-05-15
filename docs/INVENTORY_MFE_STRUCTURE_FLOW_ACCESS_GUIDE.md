# Inventory MFE - Structure, Flow, Access, and Page Guide

## Document Purpose
This document provides an in-depth implementation guide for `inventory-mfe`:

- how the module is structured
- how routing and navigation flows work
- how auth/tenant/access are enforced
- how data and API proxy layers are wired
- what each page cluster does
- what is production-ready vs mock/template-heavy

Module path:
- `packages/inventory-mfe`

---

## 1) High-Level Architecture

`inventory-mfe` is a large Next.js App Router module with broad route coverage and mixed maturity across domains.

## 1.1 Core folders

- `app/`
  - Route definitions and page-level components.
  - Includes major domains: `inventory`, `inventory-management`, `erp`, `purchase`, `logistics`, `assets`, `asset-register`, `reports`, `analytics`.
  - Contains API route handlers under `app/api`.
- `components/`
  - Global layout (`InventoryClientLayout`), navigation context/token processing, auth wrapper, shared UI primitives.
- `core/`
  - Typed read/mutation APIs and query-facing contracts for operational inventory pages.
- `hooks/`
  - React Query hooks for inventory list and mutations.
- `lib/`
  - API config wrappers, shared fetch helpers, analytics services, integration utilities.
- `middleware.ts`
  - Request-level auth middleware (see access section for caveats).

## 1.2 Runtime composition (root)

Root `app/layout.tsx` wraps all pages with:

- `InventoryClientLayout`
  - `NavigationContextHandler`
  - `TenantProvider`
  - `PermissionProvider`
  - `QueryProvider`

This means auth context, tenant context, and query cache are globally available.

---

## 2) Route Surface Overview

`inventory-mfe` has a very large route footprint (100+ pages), grouped below.

## 2.1 Top-level module routes

- `/`
- `/dashboard`
- `/inventory`
- `/analytics`
- `/reports`
- `/mobile`
- `/products`
- `/suppliers`
- `/categories`
- `/stock`
- `/warehouse`
- `/prescriptions`
- `/search-filter`
- `/low-stock`
- `/product-master`
- `/add-item`

## 2.2 Inventory domain (`/inventory/*`)

Representative flows:

- inventory list/grid and actions
- add/edit/view patterns
- low stock and analytics
- warehouse and transfer management
- cycle count, stock movement, compliance
- serial numbers, valuation, reports
- assembly/disassembly and purchase-order-linked screens

Representative paths:

- `/inventory`
- `/inventory/add`
- `/inventory/warehouse`
- `/inventory/warehouse/[id]`
- `/inventory/warehouse/edit/[id]`
- `/inventory/stock-movement`
- `/inventory/cycle-count`
- `/inventory/transfers`
- `/inventory/reports`
- `/inventory/mobile`

## 2.3 Inventory-management cluster (`/inventory-management/*`)

Parallel/legacy-style domain with overlap:

- `/inventory-management`
- `/inventory-management/analytics`
- `/inventory-management/reports`
- `/inventory-management/mobile`
- `/inventory-management/search-filter`
- `/inventory-management/low-stock`
- `/inventory-management/product-master`
- `/inventory-management/product-variants`

## 2.4 ERP domain (`/erp/*`)

Includes:

- `/erp`
- `/erp/dashboard`
- `/erp/sync`
- `/erp/logs`
- `/erp/mapping`
- `/erp/config`
- `/erp/analytics`
- `/erp/reports`
- `/erp/products`
- `/erp/transfers`
- `/erp/stock`

## 2.5 Purchase domain (`/purchase/*`)

Includes operational purchase surfaces:

- `/purchase/orders`
- `/purchase/orders/create`
- `/purchase/orders/edit/[id]`
- `/purchase/vendors`
- `/purchase/vendors/create`
- `/purchase/suppliers`
- `/purchase/approvals`
- `/purchase/contracts`
- `/purchase/catalog`
- `/purchase/budget`
- `/purchase/analytics`
- `/purchase/dashboard`
- `/purchase/returns`
- `/purchase/receipts`
- `/purchase/compliance`
- `/purchase/forecasting`
- `/purchase/negotiations`
- plus GRN/invoice/payment create subroutes

## 2.6 Logistics domain (`/logistics/*`)

Includes:

- `/logistics/analytics`
- `/logistics/fleet`
- `/logistics/routes`
- `/logistics/shipping`
- `/logistics/tracking`
- `/logistics/warehouse`
- `/logistics/inventory`
- `/logistics/drivers`
- `/logistics/fuel`
- `/logistics/insurance`
- `/logistics/maintenance`
- `/logistics/service`

## 2.7 Assets domain (`/assets/*` and `/asset-register/*`)

Includes:

- asset lifecycle pages
- assignment, maintenance, search, reports, mobile
- asset-register detail/document/recovery/return workflows

## 2.8 Reports routes

- `/reports`
- `/reports/inventory`
- `/reports/lab`
- `/reports/vendor`

---

## 3) Access Control and Session Model

Access is intended to be layered, but current coverage is uneven.

## 3.1 Middleware layer

`middleware.ts` is intended to:

- bypass static and `/api/*`
- validate token from cookie/header
- redirect invalid users to shell login

Current risk:
- public-route logic is too permissive in practice, so route protection intent may not be fully enforced for all paths.

## 3.2 UI permission guard layer

- `components/auth/ProtectedComponent.tsx` exists and wraps shared permission guard.
- Explicit usage is limited (not on every business route).
- Many pages rely on global context + backend API authorization instead of route-level UI guards.

## 3.3 Tenant and auth context

Global providers:

- `TenantProvider allowSuperAdminWithoutTenant={false}`
- `PermissionProvider`

Token/session flow:

- `NavigationContextHandler` hydrates tokens from shell handoff params (`token`, `refreshToken`, `user`), updates storage/store, and cleans URL state.

---

## 4) Navigation and Shell Handoff Flow

## 4.1 Shell -> Inventory MFE entry flow

1. User navigates from shell (URL/base path or cross-origin direct port).
2. Query params may include token/user context.
3. `NavigationContextHandler` ingests params, stores session values, updates auth store.
4. URL params are removed after handoff to avoid history pollution.
5. User lands in `InventoryClientLayout` shell with side nav and section routes.

## 4.2 Internal navigation

Primary navigation is in `InventoryClientLayout`:

- major module sections (Inventory, ERP, Logistics, Purchase, Assets, Mobile/Others)
- nested route links per section

## 4.3 Back-to-shell behavior

Multiple pages/helpers use shell URL fallback/referrer/session storage patterns to route users back to shell reports or dashboard.

---

## 5) Data and API Flow Pattern

There are multiple data access patterns in active use.

## 5.1 Preferred operational pattern (cleaner)

- UI page
- hook in `hooks/*`
- typed API methods in `core/api/*`
- auth-aware fetch and query cache via React Query

Best example:
- `app/inventory/page.tsx`
- `hooks/useInventoryItemsList.ts`
- `hooks/useInventoryItemMutations.ts`
- `core/api/inventoryItemsReadsApi.ts`
- `core/api/inventoryItemsMutationsApi.ts`

## 5.2 Mixed legacy/direct pattern

Some pages call:

- `lib/config/api-config.ts` wrappers
- `lib/api/api-client.ts`
- ad-hoc `fetch` calls
- service classes in `lib/api/*`

Result:
- uneven error handling and response normalization across routes.

## 5.3 API route handlers (`app/api/*`)

### Proxy-style handlers (real upstream forwarders)
- `/api/hr/stores`
- `/api/auth/refresh`

These forward auth + tenant context to backend services.

### Local/mock handlers
Many inventory/assets handlers are currently mock/in-memory implementations under:
- `app/api/inventory/*`
- `app/api/assets/*`
- `app/api/asset-assignments/*`
- `app/api/maintenance-records/*`

### Utility
- `/api/health`

---

## 6) Detailed Page Cluster Flows

## 6.1 Inventory core flow (`/inventory`)

This is one of the most operationally mature pages:

- list retrieval via React Query
- search/filter state
- item-level actions
- mutation hooks with query invalidation
- export and tabular UX patterns

Flow:

1. component mounts
2. query fetches list
3. UI renders table/cards
4. user edits/deletes/adds
5. mutation runs
6. query invalidates and refreshes

## 6.2 Reports flow (`/reports/*`)

- report pages use filter-driven views for inventory/lab/vendor tracks
- store selection depends on store API (`/api/hr/stores`)
- analytics/report calls rely on tenant-auth context
- some sections are API-backed, some are partially scaffolded

## 6.3 Analytics flow (`/analytics`)

- dashboard-style visualizations
- service-level data fetch with fallback behavior
- export/summary-focused interactions

## 6.4 ERP flow (`/erp/*`)

- broad ERP section with dashboard, sync, product and stock-related screens
- mixed maturity: some pages have richer behavior, others are template-driven

## 6.5 Purchase flow (`/purchase/*`)

- route-rich purchase lifecycle (orders, vendors, approvals, contracts, receipts, payments, returns)
- several pages are present as UI templates or partial workflows
- needs route-by-route readiness classification for production hardening

## 6.6 Logistics flow (`/logistics/*`)

- complete route surface exists for fleet/shipping/tracking/maintenance etc.
- many pages are currently template-like and need full backend wiring

## 6.7 Assets flow (`/assets/*`, `/asset-register/*`)

- strong route coverage for asset lifecycle
- includes action-specific pages (issue/recovery/return/documents)
- backend/API depth varies by route

---

## 7) Known Gaps, Risks, and Technical Debt

## 7.1 Security and access
- middleware route-public logic is likely permissive and should be tightened
- sparse route-level permission wrappers for many high-value pages

## 7.2 Mock-heavy behavior
- many pages and API handlers still return static/mock values
- risk of false production confidence if not flagged in navigation

## 7.3 Data-layer fragmentation
- multiple co-existing API abstractions (`core`, `lib/config`, `lib/api`, direct fetch)
- inconsistent patterns increase maintenance cost and bug probability

## 7.4 Route sprawl and duplication
- very high route count with overlapping domain surfaces
- duplication between `/inventory/*`, `/inventory-management/*`, and top-level pages

## 7.5 Build quality guard risk
- if lint/type strictness is relaxed at build time, regressions can slip through

---

## 8) Important File Reference Index

## App shell and composition
- `packages/inventory-mfe/app/layout.tsx`
- `packages/inventory-mfe/components/InventoryClientLayout.tsx`
- `packages/inventory-mfe/components/NavigationContextHandler.tsx`
- `packages/inventory-mfe/middleware.ts`

## Access and permissions
- `packages/inventory-mfe/components/auth/ProtectedComponent.tsx`

## Data layer (core path)
- `packages/inventory-mfe/core/api/inventoryItemsReadsApi.ts`
- `packages/inventory-mfe/core/api/inventoryItemsMutationsApi.ts`
- `packages/inventory-mfe/hooks/useInventoryItemsList.ts`
- `packages/inventory-mfe/hooks/useInventoryItemMutations.ts`
- `packages/inventory-mfe/app/providers/QueryProvider.tsx`

## API utility and mixed layers
- `packages/inventory-mfe/lib/config/api-config.ts`
- `packages/inventory-mfe/lib/api/api-client.ts`
- `packages/inventory-mfe/lib/services/analytics-service.ts`

## API route handlers
- `packages/inventory-mfe/app/api/hr/stores/route.ts`
- `packages/inventory-mfe/app/api/auth/refresh/route.ts`
- `packages/inventory-mfe/app/api/inventory/*`
- `packages/inventory-mfe/app/api/assets/*`

## Representative pages
- `packages/inventory-mfe/app/inventory/page.tsx`
- `packages/inventory-mfe/app/reports/inventory/page.tsx`
- `packages/inventory-mfe/app/reports/lab/page.tsx`
- `packages/inventory-mfe/app/reports/vendor/page.tsx`
- `packages/inventory-mfe/app/analytics/page.tsx`
- `packages/inventory-mfe/app/erp/page.tsx`
- `packages/inventory-mfe/app/purchase/orders/page.tsx`
- `packages/inventory-mfe/app/logistics/fleet/page.tsx`

---

## 9) QA End-to-End Checklist

Run this checklist each cycle:

1. Direct deep-link with and without valid token.
2. Expired token and refresh behavior (`/api/auth/refresh`).
3. Tenant header forwarding on report/store APIs.
4. Reports flow with store filters and missing API cases.
5. Inventory CRUD list/mutation consistency and query invalidation.
6. Navigation integrity across Inventory/ERP/Purchase/Logistics/Assets.
7. Shell handoff + back-to-shell behavior from multiple pages.
8. Base path deployment checks (`/inventory` path mode).
9. Mock-vs-real behavior visibility (no silent fake success for critical flows).
10. Permission-deny behavior where guards are expected.

---

## 10) Recommended Next Actions

Priority roadmap for production alignment:

1. Fix middleware protected/public route matrix.
2. Define and enforce route-level permission policy for critical pages.
3. Standardize data access on one architecture:
   - `core/api` + React Query + typed contracts.
4. Replace in-memory API handlers with real backend proxies incrementally:
   - inventory core -> purchase -> logistics -> assets.
5. Add route readiness metadata:
   - production-ready / partial / template.
6. Remove duplicate route families or clearly mark legacy paths.
7. Add CI-generated route catalog and smoke tests for top business flows.

---

## 11) Cross-MFE Entity and Flow Mapping (Inventory Perspective)

This section aligns Inventory MFE with the finance-oriented entity questions, based on current code reality.

## 11.1 Entities in Inventory MFE vs Finance MFE

### Expense
- Inventory MFE does not own a canonical expense domain entity.
- Expense-centric flows are primarily implemented in Financial MFE (`/expenses/*`).

### Invoice
- Inventory MFE has purchase/order-related pages, but billing invoice lifecycle is not a canonical inventory-owned entity here.
- Invoice-centric screens are primarily in Financial MFE billing/AR pages.

### Payment
- Inventory MFE includes purchase/payment route surfaces under purchase domain, but many are template/partial.
- Canonical payment operational UIs are stronger in Financial MFE.

### Vendor
- Inventory MFE includes vendor-like surfaces in purchase/report contexts.
- Financial MFE has stronger explicit vendor management (`/expenses/vendors`) and customer-vendor integration pages.
- Cross-module duplication exists; no single shared vendor entity contract is enforced at frontend layer.

### Journal Entry
- Journal entity and accounting-line creation are owned in Financial MFE (`/financial/journal-entries/*`), not inventory.

---

## 11.2 API structure from Inventory MFE side

Inventory MFE uses:

- same-origin API handlers in `app/api/*`
- mixed real proxy + mock handlers

Important proxied paths:
- `POST /api/auth/refresh`
- `GET /api/hr/stores`

Many domain handlers under inventory/assets are local/mock currently; backend coupling varies route-by-route.

---

## 11.3 Current real flow notes (Inventory side)

### Purchase flow in Inventory MFE
- Route surfaces are broad (`/purchase/*`) but implementation maturity is mixed.
- Several pages are present as templates/partial flows, not complete transactional chains.

### Stock flow in Inventory MFE
- Core stock/inventory list and mutation behavior is strongest in `/inventory` flows using React Query + `core/api/*`.
- Stock analytics/reporting also present in `/reports/inventory` and related report hooks.

### Finance-object coupling from Inventory
- Inventory reports and cross-domain calls may use shared analytics/tenant-auth API patterns.
- Direct ledger/journal ownership remains in Financial MFE.

---

## 11.4 State machine notes (Inventory-relevant)

- Inventory item lifecycle states are represented in inventory pages and APIs, but there is no single global documented state machine across all duplicated route families.
- Purchase/order-related statuses exist in route UIs, but many are currently UI/template level and not centralized.

---

## 11.5 Entry-point mapping (Inventory-focused)

Representative Inventory entry actions:

- Stock/inventory operations -> `/inventory/*`
- Purchase operations -> `/purchase/*`
- Reports -> `/reports/inventory`, `/reports/vendor`, `/reports/lab`
- ERP operations -> `/erp/*`

Financial action entry points (expense/invoice/payment/journal) are primarily in Financial MFE, not Inventory MFE.

---

## 11.6 Duplication mapping (confirmed cross-module)

### Vendor duplicates
- Inventory side: purchase/report vendor surfaces
- Financial side:
  - `/expenses/vendors`
  - `/finance/customer-vendor`
  - `/financial/tds/vendors`
  - `/financial/expenses/vendors`

### Payment duplicates
- Inventory side: purchase/payment route surfaces
- Financial side:
  - `/expenses/payments`
  - `/billing/payments`
  - `/financial/payments`

### Ledger duplicates
- Primarily within Financial MFE:
  - `/financial/ledger`
  - `/finance/ledger`

Inventory does not own the canonical ledger UX.

---

## 11.7 Backend ownership and coupling (Inventory view)

- Inventory MFE integrates through shared backend namespaces and shared auth/tenant mechanisms.
- Architecture indicates shared backend platform with domain-scoped endpoints, not isolated per-MFE backends at frontend integration layer.
- Coupling is direct API request/response; no explicit frontend event-bus orchestration is evident in inventory module code.

---

## 12) Final confirmations (as-built + recommended direction)

Same four alignment topics as in `FINANCIAL_MFE_STRUCTURE_FLOW_ACCESS_GUIDE.md`, but from **Inventory MFE** and **cross-MFE** perspective, grounded in this repo.

### 12.1 Entity ownership (very important)

**As-built**

| Entity | Inventory MFE | Financial MFE |
|--------|-----------------|---------------|
| **Stock / SKU / warehouse / movements** | **Yes — primary** (`app/inventory`, `core/api`, `hooks`, reports under `app/reports/inventory`) | No — reads may appear in analytics only |
| **Purchase orders / procurement UI** | **Large surface** (`app/purchase/*`; maturity mixed) | Expense form has `purchaseOrder` **field** only — not the PO module |
| **Expense** | Not owned | **Yes** (`app/expenses/*`) |
| **Invoice / billing** | Not owned | **Yes** (`app/billing/*`, AR) |
| **Payment (money)** | Partial routes under purchase; often template-level | **Yes but fragmented** (expenses vs billing vs placeholder financial) |
| **Vendor (master)** | Appears in purchase/report contexts | **Stronger** vendor CRUD path: `app/expenses/vendors` + `features/vendor/*` |
| **Journal / GL** | Not owned | **Yes** (journal create, ledger pages) |

**Decision**

- Inventory MFE should remain **system of record UI** for **physical and procurement flow** (what was ordered, received, where it sits).
- Financial MFE should remain **system of record UI** for **money, AP/AR, tax, and GL** (what was invoiced, paid, posted).
- **Vendor** master data should have **one backend source**; both MFEs should consume the same APIs with different views (buy-side vs pay-side), not divergent mock lists long-term.

---

### 12.2 Purchase ownership (inventory vs finance)

**As-built**

- **Inventory:** `/purchase/*` is the broad purchase domain (orders, vendors, receipts, payments subroutes, etc.). Implementation is **mixed** (some templates, some richer).
- **Finance:** Expense submission captures **purchase order as text** and links expenses to vendors in UI; it does **not** implement the full procurement graph that Inventory’s `/purchase/*` implies.

**Decision**

- **Purchase execution (PO, GRN, receiving, vendor for buying)** → **Inventory MFE + procurement/inventory backend** as the primary workflow owner.
- **Purchase-to-pay finance (vendor bill, AP, payment, GL)** → **Financial MFE + finance backend**, triggered by **references** from procurement events (PO id, GRN id) once integrated.
- Avoid two independent “vendor” and “payment” truths — align APIs so Inventory purchase completion can drive **one** finance-side AP/payment pipeline.

---

### 12.3 Payment centralization decision

**As-built**

- Inventory has **purchase-related payment routes** in the tree, but Financial MFE already has **multiple payment UIs** (expenses vs billing vs stub financial) — see Financial doc §20.3.
- Inventory’s `app/api/*` layer is **mock-heavy** for many inventory routes; **not** a safe place to invent a third payment system without backend alignment.

**Decision**

- **Centralize payment recording in the finance bounded context** (single Payment API + id).
- Inventory should **initiate** payment intent only when needed (e.g. “pay supplier on PO approval”) via **finance APIs**, not duplicate payment ledgers in `inventory-mfe` mock handlers.
- Until backend is unified, treat Inventory purchase payment pages as **UI scaffolding** — not production financial truth.

---

### 12.4 Ledger automation decision

**As-built**

- **No** inventory route posts journal entries or updates GL in the current codebase.
- Financial MFE supports **manual** journal creation and **static** ledger presentation in places; **no** automated `expense → ledger` chain in frontend.
- No cross-MFE event system is visible in code.

**Decision**

- **All ledger automation belongs in the backend** (on approve, on receive, on pay), with explicit APIs for exceptions (manual journal).
- Inventory events (e.g. GRN posted) should eventually call **finance commands** or be consumed by finance via **async integration** — not by duplicating GL logic in Inventory MFE.
- Frontend remains **thin**: show statuses returned by finance/inventory APIs; do not compute final GL balances client-side beyond display.

---

**One-line stakeholder summary**

- **Own stock and procurement in Inventory; own money, AP/AR, journal, and GL in Finance.**
- **Unify payments and vendor master in the backend**; shrink duplicate UIs.
- **Automate ledger on the server**, not across scattered MFE pages.

---

## 13) INVENTORY MFE — required details checklist (as-built form)

Scope: `packages/inventory-mfe/`. Answers are **what the repo actually does today** (not target architecture).

---

### 1. Purchase flow (most important)

**Current chain (actual)**

| Step | What happens in code |
|------|----------------------|
| Create PO | **No end-to-end PO create → API** on `/purchase/orders/create` (placeholder / empty state only). |
| → after “create” | **Nothing persisted** from that page. |
| Approval | `/purchase/approvals` = **template list**; `handleAdd/View/Edit/Delete` are **empty** — no API. |
| Goods receipt | `/purchase/receipts` = **template list** (same pattern). `/purchase/grn/create` = **placeholder** (no form fields → API). |
| Stock update | **No** wired flow from PO / GRN / receipts to `core/api/inventoryItemsReadsApi` or stock mutations. |
| Payment | Only **`/purchase/payments/create`** (placeholder). **Not** linked in `InventoryClientLayout` sidebar. |
| Finance impact | **None** from inventory purchase pages (no calls into `financial-mfe` / finance APIs from these routes). |

**Parallel / richer UI (still not backend-backed)**

| Item | Detail |
|------|--------|
| Route | `/inventory/purchase-orders` (`app/inventory/purchase-orders/page.tsx`) |
| Data | **In-memory mock** loaded in `useEffect` (local `PurchaseOrder` / line / approval **TypeScript interfaces** only). |
| API | **No** `fetch` / `apiRequest` / `InventoryApiService` usage observed for saving POs. |

**Unused / orphan API helper (not wired to UI)**

| Item | Detail |
|------|--------|
| File | `lib/api/inventory.ts` — `createPurchaseOrder(items: string[])` → `POST ${baseUrl}/purchase-order` |
| Instance | `inventoryApiService` exported at file bottom — **grep: no imports** elsewhere in `inventory-mfe`. |
| Next route | **No** `app/api/inventory/purchase-order/route.ts` — so default base `/api/inventory/purchase-order` would **not** hit a local handler as shipped. |

**Working vs UI-only (summary)**

| Area | Working | UI-only / scaffold |
|------|---------|-------------------|
| PO list “management” under `/inventory/purchase-orders` | **Interactive mock UI** (add/edit flows against **local state** only) | **Not** production PO service |
| `/purchase/orders`, `/purchase/orders/create`, approvals, receipts, GRN create, payments create | **Shell pages** | **Yes** — template / empty handlers / placeholder |
| PO → stock → payment → finance | — | **Not implemented** in this MFE |

---

### 2. Purchase entity structure

**Purchase order (in-repo model)**

| Question | Answer |
|----------|--------|
| Canonical backend PO DTO in this MFE? | **No** — only **local interfaces** on `/inventory/purchase-orders` (mock). |
| `vendorId`? | **No** — mock uses **`supplierId` / `supplierName`** (supplier naming). |
| `items`? | **Yes (mock)** — `PurchaseOrderItem[]` with `itemId`, qty, prices, line `status`. |
| `totalAmount`? | **Yes (mock)** — `totalAmount`, `taxAmount`, `finalAmount`, etc. |
| `status`? | **Yes (mock)** — `'draft' \| 'sent' \| 'acknowledged' \| 'partial' \| 'completed' \| 'cancelled'`. |
| Linked to stock? | **No** — no API sync to `/items` or stock mutations. |
| Linked to finance? | **No** — no AP / invoice / payment integration in code. |

**Goods receipt (GRN)**

| Question | Answer |
|----------|--------|
| GRN **route** exists? | **Yes** — `app/purchase/grn/create/page.tsx`; receipts hub `app/purchase/receipts/page.tsx`. |
| GRN **API** / server handler in `inventory-mfe`? | **No** (no `app/api/inventory/...grn...`, no `core/api` GRN module). |
| GRN **fields** (typed + persisted)? | **N/A** — create page is generic placeholder. |
| Updates inventory? | **No** (no integration). |
| Creates payable? | **No**. |

---

### 3. Inventory entity

**Source of truth for “list” shape:** `core/api/inventoryItemsReadsApi.ts` (`InventoryListItem`) + raw mapping from `/items`.

| Field / concern | Answer |
|-----------------|--------|
| Quantity tracking | **Yes** — `currentStock`, `minStock`, `maxStock`; UI status derived → `in-stock` / `low-stock` / `out-of-stock`. |
| Warehouse | **Partial** — single **`location`** string (e.g. WH-A in mock data), not a normalized warehouse entity in this type. |
| Valuation method (FIFO/LIFO/…) | **Not** on `InventoryListItem`. Separate **`/inventory/valuation`** page defines **UI-only** types (`fifo` / `lifo` / etc. in **local interfaces** + mock patterns) — **not** wired to list API. |
| Linked to purchase? | **No** in API layer. Mock PO lines reference `itemId` **as strings** only inside `/inventory/purchase-orders` — no join to live inventory fetch. |

**Raw item record (internal mock generator)** — `app/api/inventory/items/route.ts` includes extra fields (`costPrice`, `supplier`, item `status: active|inactive|discontinued`, etc.). List UI normalizes stock status separately in `mapRawInventoryItem`.

---

### 4. Vendor (very important)

| Question | Answer |
|----------|--------|
| Where created (route)? | **`/purchase/vendors/create`** — placeholder page (no form → API). |
| Other vendor-ish routes | **`/purchase/vendors`**, **`/purchase/suppliers`** (+ under inventory section: **`/inventory/suppliers`** per sidebar — separate tree). |
| Fields (persisted)? | **None** wired on vendor create placeholder. |
| Used in | Purchase nav shells; mock POs use **supplier** strings on `/inventory/purchase-orders`. |
| Shared with finance (code)? | **No** — no import of `financial-mfe` vendor APIs; **separate apps** in monorepo. |
| Duplicated elsewhere? | **Yes** — **within** inventory: **vendors vs suppliers** routes; **across MFEs**: Financial vendor surfaces (`/expenses/vendors`, etc. — see Financial guide §19.6 / §20.1). |

---

### 5. Payment in inventory

| Question | Answer |
|----------|--------|
| Exists under `/purchase/payments`? | **Partial** — only **`/purchase/payments/create/page.tsx`** exists; **no** `/purchase/payments` index page in repo glob. |
| Fields / payload | **None** — placeholder. |
| Linked to PO? | **No** |
| Linked to invoice? | **No** |
| Real or UI-only? | **UI-only** |
| Duplication removal note | Treat as **scaffold**; canonical payment UI/APIs live in **Financial MFE** (see §12.3). |

---

### 6. State machines (what appears in code)

**Purchase order (mock on `/inventory/purchase-orders`)**

- PO: `draft` → `sent` → `acknowledged` → `partial` → `completed` → `cancelled` (plus `priority`).
- Line: `pending` → `partial` → `received` → `cancelled`.
- Approval row: `pending` → `approved` → `rejected`.

**Goods receipt**

- No typed GRN state machine — list templates use generic “Active” badges / sample rows only.

**Inventory item (list UI)**

- **`in-stock` / `low-stock` / `out-of-stock`** (derived in `inventoryItemsReadsApi.ts` if backend omits normalized `status`).

**Raw mock item record** (`app/api/inventory/items/route.ts`)

- `active` / `inactive` / `discontinued` (different from list UI stock status).

---

### 7. Entry points (UI actions → route)

| Action | Route(s) |
|--------|----------|
| Create purchase (intended) | **`/purchase/orders/create`** (non-functional scaffold); sidebar **`/purchase/orders`**; richer mock **`/inventory/purchase-orders`**. |
| Receive goods | **`/purchase/receipts`**; **`/purchase/grn/create`** (not in main Purchase sidebar block — navigable by URL). |
| Manage stock | **`/inventory/`** (“Main Inventory”); **`/inventory/add`** (save = **setTimeout + alert**, no API). |
| Vendor create | **`/purchase/vendors/create`**. |

---

### 8. API structure

**Config behavior** — `lib/config/api-config.ts`

- **`NEXT_PUBLIC_API_BASE_URL` or `API_BASE_URL` set** → browser calls constructed **`…/api/inventory`** base + endpoint (e.g. `/items`).
- **Unset** → **`/api/inventory`** internal Next routes + `getMockData` fallbacks for some paths; writes often return **mock success** objects.

**Inventory — internal Next handlers (`app/api/inventory/*/route.ts`)**

| Method | Path | Role |
|--------|------|------|
| GET | `/api/inventory/items` | Mock list (+ optional `q` filter); POST echoes body with synthetic id. |
| GET | `/api/inventory/low-stock` | Mock low-stock. |
| GET | `/api/inventory/summary` | Mock summary. |
| GET | `/api/inventory/analytics` | Mock analytics. |
| GET | `/api/inventory/reports` | Mock reports. |
| GET/POST… | `/api/inventory/product-masters` | Present in tree (product master). |

**Client list/delete path used by dashboard**

- Reads: `fetchInventoryItemsList()` → `apiRequest('/items')` → resolves to **`GET …/items`** on chosen base.
- Deletes: `apiRequest('/items/${id}', { DELETE })`.

**Purchase — REST in this MFE**

- **No** `app/api/inventory/purchase-orders` / `grn` / `payments` routes.
- **Orphan** client method only: `lib/api/inventory.ts` `POST /purchase-order` (see §1).

**Which areas use mock APIs?**

| Mock / internal | Examples |
|-----------------|----------|
| **Always mock when env unset** | All `GET /api/inventory/*` generators above; `apiRequest` POST/PUT/DELETE success shortcuts. |
| **Mock-heavy UI** | Most `/purchase/*` shells; `/inventory/add` save; `/inventory/purchase-orders` data. |
| **Mixed** | Main `/inventory` list — **real backend if env configured and auth fetch succeeds**, else internal/mock per `apiRequest` logic. |

---

### 9. Duplication (confirm clearly)

| Topic | Inventory | Finance |
|--------|-----------|---------|
| **Vendor** | `/purchase/vendors`, `/purchase/suppliers`, inventory suppliers routes, mock supplier names on PO page | `/expenses/vendors`, `/finance/customer-vendor`, `/financial/tds/vendors`, … |
| **Payment** | `/purchase/payments/create` (scaffold only) | `/expenses/payments`, `/billing/payments`, `/financial/payments` (placeholder) |
| **Purchase** | `/purchase/*` + `/inventory/purchase-orders` (two UX patterns; neither tied to shared PO API in frontend) | Expense form `purchaseOrder` **text field** only — **not** full PO module |

---

### 10. Backend ownership (frontend-observable)

| Question | Answer |
|----------|--------|
| Inventory backend **separate repo** visible in this package? | **Not visible** — only **URL namespaces** + Next proxies. |
| Purchase handled in “inventory backend” from this code? | **Unclear / not wired** — **no** purchase routes in `app/api/inventory` **except** unused `purchase-order` idea in dead `lib/api/inventory.ts`. |
| Shared backend? | **Yes (integration model)** — same pattern as other MFEs: env-based **`/api/inventory`** on shared host + `fetchWithBrowserAuth`; HR proxy e.g. `app/api/hr/stores/route.ts`. |

---

### 11. Real vs mock (very important)

| Surface | Production-ready? | Notes |
|---------|-------------------|--------|
| **Inventory core list** (`/inventory` + `useInventoryItemsList` + `apiRequest('/items')`) | **Conditional** | Strongest path in MFE; **depends on env + real backend**; else internal mock **`/api/inventory/items`**. |
| **Inventory add item** | **No** | Simulated save only (`app/inventory/add/page.tsx`). |
| **Delete item** | **Wired** | `deleteInventoryItem` → `apiRequest` DELETE (mock success if no env). |
| **Purchase** (`/purchase/*` bulk, `/purchase/orders/create`, GRN, payment create) | **No** | Templates / placeholders; **no** `core/api` purchase module. |
| **`/inventory/purchase-orders`** | **No** | Demo-grade **local mock** only. |
| **Logistics** (`/logistics/*`) | **Mostly scaffold** | No matching `app/api/logistics/*` in inventory-mfe glob. |
| **Assets** | **Mixed** | `app/api/assets/*` exists; several flows use **`inventory-service`** stubs (`acknowledgeAsset`, `issueAsset`, … **console.warn stub**). |
| **ERP / product master / variants** | **Partial** | Real `InventoryApiService` (`inventory-service.ts`) calls with **some** methods still stubbed. |

---

**Evidence pointers (quick)**

- Purchase placeholders: `app/purchase/orders/create/page.tsx`, `app/purchase/grn/create/page.tsx`, `app/purchase/payments/create/page.tsx`, `app/purchase/vendors/create/page.tsx`
- Mock PO UI: `app/inventory/purchase-orders/page.tsx`
- Inventory API wiring: `lib/config/api-config.ts`, `core/api/inventoryItemsReadsApi.ts`, `app/api/inventory/items/route.ts`
- Sidebar routes: `components/InventoryClientLayout.tsx`
- Orphan PO POST: `lib/api/inventory.ts` (`createPurchaseOrder`), unused `inventoryApiService`


