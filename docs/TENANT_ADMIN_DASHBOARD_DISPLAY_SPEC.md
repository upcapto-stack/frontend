# Tenant Admin Dashboard – Display Spec for Correct Data

**Purpose:** Backend / API team ko ye doc batata hai ki Tenant Admin dashboard (`/tenant-admin`) pe **kaunse cards** hain, **unhe sahi data dikhane ke liye kya APIs** call hoti hain, aur **response me kya shape** chahiye taaki cards correct display karein.

**Page:** `packages/shell/app/tenant-admin/page.tsx`  
**Audience:** Backend developers implementing dashboard APIs

---

## 1. Overview

Tenant admin dashboard **4 API calls** se data leta hai (sirf ye hi live data hain; baaki sections hardcoded/mock hain):

| # | Frontend path (Shell) | Method | Purpose |
|---|------------------------|--------|---------|
| 1 | `/api/dashboard/stats` | GET | Company overview + 8 stat cards |
| 2 | `/api/dashboard/top-performers` | GET | Top performers list |
| 3 | `/api/dashboard/top-sales` | GET | Top sales list |
| 4 | `/api/dashboard/recent-activities` | GET | Recent activities list |

**Headers:** Frontend `apiUtils.get()` use karta hai – **Authorization: Bearer &lt;token&gt;** bhejta hai. Proxy routes **X-Tenant-Id** bhi forward kar sakte hain (stats route karta hai); baaki routes me add karna recommended hai tenant isolation ke liye.

**Base URL:** Backend URL `NEXT_PUBLIC_API_BASE_URL` se aata hai. Proxy try karta hai:  
`{API_BASE_URL}/api/dashboard/...`, `{API_BASE_URL}/api/hr/dashboard/...`, `{API_BASE_URL}/api/sales/dashboard/...` (route ke hisaab se).

---

## 2. Cards and Data Mapping

### 2.1 Row 1 – Company Overview (4 cards)

Sab **`GET /api/dashboard/stats`** ke response se aate hain.

| Card title       | Display | Source field(s) | Notes |
|------------------|--------|------------------|--------|
| **Total Employees** | Main number | `totalEmployees` | Subtext: `{activeEmployees} active` |
| **Total Sales**      | `₹{totalSales/100000}L` | `totalSales` | Subtext: `+{growthRate}% from last month` |
| **Customer Base**    | Number | `totalCustomers` | Subtext: `+{newCustomers} new this month` |
| **Total Stock**      | Number | `totalStock` | Subtext: dead stock count ya "All active" |

### 2.2 Row 2 – Secondary stats (4 cards)

Same **`GET /api/dashboard/stats`** response.

| Card title        | Display | Source field(s) | Notes |
|-------------------|--------|------------------|--------|
| **Departments**   | Number | `departments` | Subtext: `{locations} locations` |
| **Monthly Profit**| `₹{(monthlyRevenue - monthlyExpenses)/1000}K` | `monthlyRevenue`, `monthlyExpenses` | Subtext: `Margin: {profitMargin}%` |
| **Dead Stock**    | Number (red) | `deadStock` | Subtext: `{deadStock/totalStock*100}% of total` |
| **Low Stock Alert**| Number (yellow) | `lowStock` | Subtext: "Items need restocking" |

### 2.3 Stats response shape (backend contract)

Frontend expect karta hai **either** direct object **or** `data` wrapper. Proxy normalize karta hai: `data.data || data`.  
Backend **camelCase** ya **snake_case** dono bhej sakta hai; proxy snake_case ko map karta hai.

**Required shape (camelCase or snake_case):**

```ts
{
  // Optional wrapper
  "data"?: {
    totalEmployees: number      // or total_employees
    activeEmployees: number     // or active_employees
    departments: number
    locations: number
    monthlyRevenue: number     // or monthly_revenue
    monthlyExpenses: number    // or monthly_expenses
    profitMargin: number       // or profit_margin
    growthRate: number         // or growth_rate
    totalCustomers: number     // or total_customers
    newCustomers: number       // or new_customers
    totalStock: number         // or total_stock
    deadStock: number         // or dead_stock
    lowStock: number          // or low_stock
    totalSales: number        // or total_sales
    topSalesAmount: number   // or top_sales_amount
  }
}
```

**Proxy (Shell):** `packages/shell/app/api/dashboard/stats/route.ts`  
**Backend URLs tried:**  
`{API_BASE_URL}/api/dashboard/stats`, `{API_BASE_URL}/api/hr/dashboard/stats`, `{API_BASE_URL}/dashboard/stats`

Agar backend 404/503 de ya na mile, to proxy **sab 0** wala same shape return karta hai taaki cards break na hon.

---

## 3. Top Performers Section

**Source:** `GET /api/dashboard/top-performers`  
**Proxy:** `packages/shell/app/api/dashboard/top-performers/route.ts`

**Display:** Grid of cards – name, role, department, sales (₹X K), target (₹X K), achievement %.

**Expected response:** Array of objects (ya `data` array). Proxy return karta hai: `Array.isArray(data) ? data : (data.data || [])`.

**Item shape (frontend expects):**

```ts
{
  id: string
  name: string
  role: string
  department: string
  sales: number      // used as ₹(sales/1000)K
  targets: number    // displayed as target
  achievement: number // percentage, e.g. 95.5
  avatar?: string    // optional
}
```

Backend snake_case bhej sakta hai (`employee_id`, `sales`, `targets`, etc.); agar frontend normalize nahi karta to backend camelCase prefer kare.

**Backend URLs tried:**  
`.../api/dashboard/top-performers`, `.../api/hr/dashboard/top-performers`, `.../api/sales/dashboard/top-performers`

---

## 4. Top Sales Section

**Source:** `GET /api/dashboard/top-sales`  
**Proxy:** `packages/shell/app/api/dashboard/top-sales/route.ts`

**Display:** List – product, customer • category, amount (₹), quantity, date (short).

**Expected response:** Array (ya `data` array). Proxy: `Array.isArray(data) ? data : (data.data || [])`.

**Item shape:**

```ts
{
  id: string
  product: string
  category: string
  quantity: number
  amount: number
  date: string       // ISO or "YYYY-MM-DD" – frontend uses toLocaleDateString
  customer: string
}
```

**Backend URLs tried:**  
`.../api/dashboard/top-sales`, `.../api/hr/dashboard/top-sales`, `.../api/sales/dashboard/top-sales`

---

## 5. Recent Activities Section

**Source:** `GET /api/dashboard/recent-activities`  
**Proxy:** `packages/shell/app/api/dashboard/recent-activities/route.ts`

**Display:** List – icon (type se), action text, "user • timestamp", status badge.

**Expected response:** Array (ya `data` array). Proxy: `Array.isArray(data) ? data : (data.data || [])`.

**Item shape:**

```ts
{
  id: string
  type: 'employee' | 'department' | 'location' | 'financial' | 'system'
  action: string     // e.g. "New employee onboarded"
  user: string       // e.g. "John Doe"
  timestamp: string  // displayed as-is (e.g. "2 hours ago" or "2025-01-15 10:30")
  status: 'success' | 'warning' | 'error' | 'info'
}
```

**Backend URLs tried:**  
`.../api/dashboard/recent-activities`, `.../api/hr/dashboard/recent-activities`, `.../api/activities/recent`, `.../dashboard/recent-activities`

---

## 6. Sections That Do NOT Use API (Hardcoded / Future)

In sections ka data abhi **API se nahi** aata; backend implement kare to baad me wire kiya ja sakta hai:

| Section | Current state | Possible future API |
|--------|----------------|----------------------|
| Etelios Brain (Dead Stock Transfer / Price Drop) | Hardcoded lists | e.g. `GET /api/dashboard/dead-stock-recommendations` |
| Sales Forecasting | Hardcoded | e.g. `GET /api/dashboard/sales-forecast` |
| Sales Trend Analysis | Hardcoded | e.g. `GET /api/dashboard/sales-trends` |
| Performance Overview (Employee Satisfaction 87% etc.) | Hardcoded | e.g. `GET /api/dashboard/performance-overview` |

---

## 7. Summary Table – Backend Implement Checklist

| Card / Section | API | Method | Response shape |
|----------------|-----|--------|-----------------|
| Total Employees, Active, Departments, Locations, Revenue, Expenses, Profit Margin, Growth, Customers, New Customers, Stock, Dead Stock, Low Stock, Total Sales, Top Sales Amount | `/api/dashboard/stats` or `.../hr/dashboard/stats` | GET | Object with 15 numeric fields (camelCase or snake_case) |
| Top Performers | `/api/dashboard/top-performers` or `.../hr/dashboard/top-performers` or `.../sales/dashboard/top-performers` | GET | Array of `{ id, name, role, department, sales, targets, achievement }` |
| Top Sales | `/api/dashboard/top-sales` or `.../hr/dashboard/top-sales` or `.../sales/dashboard/top-sales` | GET | Array of `{ id, product, category, quantity, amount, date, customer }` |
| Recent Activities | `/api/dashboard/recent-activities` or `.../hr/dashboard/recent-activities` or `.../activities/recent` | GET | Array of `{ id, type, action, user, timestamp, status }` |

---

## 8. Headers and Errors

- **Authorization:** `Bearer <access_token>` – frontend bhejta hai; proxy backend ko forward karta hai.
- **X-Tenant-Id:** Stats route forward karta hai; baaki routes me add karna recommended.
- **404:** Stats → proxy empty stats (sab 0) return karta hai. Top-performers/top-sales/recent-activities → proxy empty array ya 503 (implementation dependent).
- **503 / network fail:** Stats → empty stats; others → empty array ya 503 response.

Is spec ke hisaab se backend agar ye 4 endpoints sahi shape me expose kare, to tenant admin dashboard ke saare cards **correct data** display kar paayenge.

---

**Document version:** 1.0  
**Last updated:** March 2026  
**Codebase:** hrms-frontend (Shell – tenant-admin page)
