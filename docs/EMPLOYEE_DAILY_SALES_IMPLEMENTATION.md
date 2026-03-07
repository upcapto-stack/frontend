# Employee Daily Sales – Implementation Plan (HRMS Frontend)

**Based on:** Employee Daily Sales System guide (Production Ready)  
**Codebase:** hrms-frontend (Shell + shared + hrms-mfe, sales-mfe)

---

## 1. Guide vs codebase – summary

| Guide item | Codebase status |
|------------|-----------------|
| **API base** | `NEXT_PUBLIC_API_BASE_URL` → `getBackendApiUrl()` in `packages/shell/lib/backend-api-config.ts`. Proxy via Shell `/api/*` routes. |
| **Auth** | JWT in `Authorization`, `X-Tenant-Id` – handled by `@etelios/shared` `api-client.ts` (interceptors). Token/tenant from `authStore`. |
| **Employee ID** | From `user.employeeId` (hydrated via `/api/auth/me`). Used for attendance; same pattern for sales. |
| **Store ID** | Guide requires `store_id` for sales entry. Backend `/api/auth/me` returns `data.store` (may be ID or object). Need to set/store `storeId` from profile and use in sales API. |
| **Add sales** | No `/api/sales/daily-entry` in Shell yet. Need proxy route + client. |
| **Today sales** | No `/api/sales/employee/today` in Shell yet. Need proxy route + client. |
| **End day** | No `/api/sales/employee/end-day` in Shell yet. Need proxy route + client. |
| **Clock out** | Already: `workforceApi.checkOutByEmployeeId()` → Shell `POST /api/attendance/check-out` (proxies to backend). Guide says sales auto-calculate on clock-out; no frontend change. |
| **HR dashboard** | `GET /api/hr/dashboard` – already proxied via `packages/shell/app/api/hr/[[...path]]/route.ts`. Dashboard can show sales widget from same endpoint. |

---

## 2. Implementation steps (file-level)

### Step 1: Types (shared or shell)

Add TypeScript types for daily sales so both Shell and (optionally) HRMS/sales-mfe can use them.

**Option A – in Shell only:**  
**File:** `packages/shell/types/daily-sales.ts`

```ts
// Types matching the API guide
export interface SalesItem {
  product_name: string
  quantity: number
  unit_price: number
  discount_percentage?: number
  tax_rate?: number
  sku?: string
}

export type PaymentMethod = 'CASH' | 'CARD' | 'UPI' | 'NET_BANKING' | 'CHEQUE' | 'EMI' | 'OTHER'

export interface SalesEntryData {
  customer_name: string
  customer_phone?: string
  items: SalesItem[]
  store_id: string
  payment_method?: PaymentMethod
  notes?: string
}

export interface SalesEntryResponse {
  success: boolean
  message: string
  data: {
    order_number: string
    total_amount: number
    order_date: string
    sales_person_id: string
    sales_person_name: string
  }
}

export interface TodaySalesData {
  employeeId: string
  employeeName: string
  date: string
  totalSales: number
  totalOrders: number
  totalItems: number
  orders: Array<{
    order_number: string
    total_amount: number
    order_date: string
    customer_name: string
    items_count: number
  }>
}

export interface TodaySalesResponse {
  success: boolean
  data: TodaySalesData
}

export interface EndDayResponse {
  success: boolean
  message: string
  data: {
    employeeId: string
    employeeName: string
    date: string
    totalSales: number
    totalOrders: number
    totalItems: number
    summary: { message: string; orders: number; items: number }
  }
}
```

**Option B – in shared:**  
If HRMS or sales-mfe will call these APIs too, put the same types in e.g. `packages/shared/src/types/daily-sales.ts` and import in Shell.

---

### Step 2: Shell API proxy for sales

Backend base URL is `getBackendApiUrl()` (e.g. `https://api.etelios.com/api`). Two approaches:

**Approach A – Single catch-all proxy (recommended)**  
Reuse the same pattern as HR: one route that forwards all `/api/sales/*` to backend.

**New file:** `packages/shell/app/api/sales/[[...path]]/route.ts`

- Same structure as `packages/shell/app/api/hr/[[...path]]/route.ts`.
- `BACKEND_API_URL = getBackendApiUrl()` → backend base is already `.../api`, so sales base = `${BACKEND_API_URL}` and path = `sales/${pathSegment}` (e.g. `sales/daily-entry`, `sales/employee/today`, `sales/employee/end-day`).
- Forward method, headers (`Authorization`, `X-Tenant-Id`, `Content-Type`), and body for non-GET.
- So: `backendUrl = `${BACKEND_API_URL}/sales${pathSegment ? `/${pathSegment}` : ''}${query ? `?${query}` : ''}``

Then:

- `POST /api/sales/daily-entry` → backend `POST /api/sales/daily-entry`
- `GET /api/sales/employee/today` → backend `GET /api/sales/employee/today`
- `POST /api/sales/employee/end-day` → backend `POST /api/sales/employee/end-day`

**Approach B – One route per endpoint**  
Create:

- `packages/shell/app/api/sales/daily-entry/route.ts` (POST)
- `packages/shell/app/api/sales/employee/today/route.ts` (GET)
- `packages/shell/app/api/sales/employee/end-day/route.ts` (POST)

Each forwards to the same backend path with same headers/body. More files, same behaviour.

**Recommendation:** Use Approach A (single proxy) for less duplication and easier addition of future sales endpoints.

---

### Step 3: Sales API client (workforceApi or dedicated)

**Option 1 – Extend workforceApi (Shell)**  
**File:** `packages/shell/lib/api/workforceApi.ts`

- Uses existing `apiClient` from `@etelios/shared` (already sends Bearer + tenant).
- Add:

  - `addSalesEntry(data: SalesEntryData): Promise<ApiResponse<SalesEntryResponse['data']>>`  
    - `POST /api/sales/daily-entry` with `JSON.stringify(data)`.
  - `getTodaySales(): Promise<ApiResponse<TodaySalesData>>`  
    - `GET /api/sales/employee/today`.
  - `endDay(): Promise<ApiResponse<EndDayResponse['data']>>`  
    - `POST /api/sales/employee/end-day`.

- Use same `apiRequest` helper and error handling as existing methods. No `employeeId` in URL; backend derives from JWT.

**Option 2 – New salesApi.ts**  
**File:** `packages/shell/lib/api/salesApi.ts`

- Same `apiClient` and same three methods.
- Use when you want to keep sales clearly separate from workforce (e.g. for future sales-mfe reuse).

**Recommendation:** Option 1 (workforceApi) is enough for “employee daily sales” on the main dashboard; Option 2 if you prefer separation.

---

### Step 4: Store ID for sales entry

Guide requires `store_id` on each sales entry. Backend profile (`/api/auth/me`) returns `data.store` (comment in code: `store, departmentRef`).

- **Hydrate store in user:** In the same place you hydrate `employeeId` from `/api/auth/me` (e.g. in `packages/shell/app/dashboard/page.tsx`), also read `profile.store` and set it on the user (e.g. `storeId` or keep `store`). If backend sends store as object, use `store._id` or `store.id` as `store_id`.
- **Shared User type:** If you add `storeId?: string` (or `store?: string | { id: string }`) to `User` in `packages/shared/src/stores/authStore.ts`, then dashboard (and any widget) can use `user.storeId ?? (user as any).store` for the sales form.
- **Fallback:** If profile has no store, show a message or disabled “Add Sales” until store is assigned; do not send sales without valid `store_id`.

---

### Step 5: UI – Employee Daily Sales on dashboard

**5.1 – Dashboard page section**  
**File:** `packages/shell/app/dashboard/page.tsx`

- Add a “Daily Sales” block (same pattern as Shift & Roster, Payroll, etc.):
  - Use React Query:
    - Query key: e.g. `['today-sales', employeeId]`
    - Query fn: `workforceApi.getTodaySales()` (or `salesApi.getTodaySales()`)
    - Enabled: `!!employeeId && isAuthenticated` (and optionally only for roles that can add sales, e.g. employee, sales-staff).
  - Show:
    - Today’s total sales (₹), total orders, total items.
    - List of today’s orders (order_number, customer_name, amount, items_count, time).
  - Buttons:
    - “Add Sales Entry” → open modal/drawer with sales form.
    - “End Day” → call `workforceApi.endDay()`, then refetch today sales and optionally show “You can clock out now” and enable Clock Out if you gate it behind “end day” in UI.
    - “Clock Out” already exists; no change except optional UX (e.g. suggest “End Day” first if not yet ended).
- Use existing design system: `Card`, `Button`, `Badge`, Tailwind, same spacing as other dashboard cards.

**5.2 – Sales entry form (modal/drawer)**  
**New file:** `packages/shell/components/dashboard/SalesEntryForm.tsx` (or `packages/shell/widgets/SalesEntryForm.tsx`)

- Form fields as per guide:
  - Customer name (required), customer phone (optional).
  - Items: array of { product_name, quantity, unit_price, discount_percentage?, tax_rate? }. Min 1 item; “+ Add item” and “Remove” per row.
  - Payment method: dropdown (CASH, CARD, UPI, etc.), default CASH.
  - Notes: optional textarea.
- On submit:
  - Build `SalesEntryData` with `store_id: user.storeId ?? (user as any).store` (or resolved store id from profile).
  - Call `workforceApi.addSalesEntry(data)`.
  - On success: close modal, invalidate React Query key `['today-sales', employeeId]` (so dashboard refreshes), show success toast/message.
  - On error: show API error message (e.g. “Missing required fields”, “Employee ID not found”).
- Validation: required customer name and at least one item with product_name and unit_price > 0.

**5.3 – Optional: Daily Sales widget**  
**New file:** `packages/shell/widgets/DailySalesWidget.tsx`

- Content: same as the dashboard block (today totals + list + “Add Sales Entry” + “End Day”).
- Register in `packages/shared/src/services/dashboard/widget-registry.ts` and add to `WIDGET_COMPONENTS` in `packages/shell/components/dashboard/WidgetRenderer.tsx` so it can appear in role-based dashboard layouts.

---

### Step 6: HR dashboard sales widget (Admin/HR view)

Guide: `GET /api/hr/dashboard` returns `data.widgets.sales` (today totals + orders).

- This is already under `/api/hr/*` → proxied by `packages/shell/app/api/hr/[[...path]]/route.ts`. So `GET /api/hr/dashboard` already hits backend; no new route needed.
- In Shell (or HRMS MFE), wherever you render the HR dashboard:
  - Use the existing dashboard API response and render `data.widgets.sales.today` (totalSales, totalOrders, totalItems, formatted) and `data.widgets.sales.orders` if present.
- If there is no widget for “sales” yet, add a small “Sales today” card that reads from the same HR dashboard payload.

---

### Step 7: Clock out behaviour

- Guide: on clock-out, sales auto-calculate in the background; no extra frontend call.
- Current: `workforceApi.checkOutByEmployeeId(employeeId, location, options)` → `POST /api/attendance/check-out` with lat/lng/notes. Keep as is.
- Optional UX: after “End Day”, enable or highlight “Clock Out” and show a short message that sales will be pushed to the dashboard on clock-out.

---

### Step 8: Error handling

- Reuse existing pattern: `apiRequest` in workforceApi returns `{ success, data, error, message }`.
- Map known backend messages:
  - “Employee ID not found” → “Please log in again. Your session may have expired.”
  - “Missing required fields: …” → “Please fill all required fields.”
  - Network/5xx → “Network error. Please try again.”
- Show errors in the same way as rest of dashboard (inline banner or toast).

---

## 3. File checklist

| # | Action | File / location |
|---|--------|------------------|
| 1 | Add types | `packages/shell/types/daily-sales.ts` (or `packages/shared/src/types/daily-sales.ts`) |
| 2 | Add sales proxy | `packages/shell/app/api/sales/[[...path]]/route.ts` |
| 3 | Add API methods | `packages/shell/lib/api/workforceApi.ts` (or new `salesApi.ts`) |
| 4 | Hydrate store from profile | Same place as employeeId hydration (e.g. dashboard + optionally `/api/auth/me` response merge into user/store) |
| 5 | Sales section + query | `packages/shell/app/dashboard/page.tsx` |
| 6 | Sales entry form | `packages/shell/components/dashboard/SalesEntryForm.tsx` (or under `widgets/`) |
| 7 | Optional widget | `packages/shell/widgets/DailySalesWidget.tsx` + widget registry + WidgetRenderer |
| 8 | HR dashboard sales | Use existing `GET /api/hr/dashboard` and render `data.widgets.sales` where HR dashboard is shown |

---

## 4. Flow summary (matching guide)

1. Employee logs in (existing).
2. Employee clocks in (existing).
3. Employee adds sales via “Add Sales Entry” → form → `POST /api/sales/daily-entry` (proxied) → backend; dashboard refetches today sales.
4. Repeat step 3 as needed; dashboard shows live totals.
5. Employee clicks “End Day” → `POST /api/sales/employee/end-day` → sales pushed to Admin/HR dashboard.
6. Employee clicks “Clock Out” → existing `POST /api/attendance/check-out`; backend auto-calculates sales (no extra frontend call).
7. HR dashboard already gets sales via `GET /api/hr/dashboard` (widgets.sales).

---

## 5. Geofence / re-punch (guide note)

- After geofence auto clock-out, sales are not auto-calculated.
- When employee logs in again and punches in again (same day), they can continue adding sales; on manual clock-out or “End Day”, sales then push. No extra frontend logic beyond existing punch and daily sales APIs.

---

**Status:** Implementation plan ready. Implement in order: types → proxy → client → store hydration → dashboard section + form → optional widget + HR sales display.
