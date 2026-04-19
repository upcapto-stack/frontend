# Payroll — complete delivery specification (frontend fixes + backend API)

**Purpose:** One place to finish the **7-step payroll checklist** end-to-end: every **frontend** change to remove mocks, and every **backend** endpoint, payload, and logic the gateway/services must implement (or expose consistently).

**Scope:** Primary app: `packages/hrms-mfe`. BFF routes live under `packages/hrms-mfe/app/api/**`. Browser calls same-origin `/api/...`; BFF proxies to `{BACKEND}` / `{API_BASE}` from `getBackendApiUrl()` / `getApiBaseUrl()`.

**Conventions:**

- **BFF path** = what the React app calls (e.g. `/api/payroll/summary/4/2026`).
- **Upstream** = what the gateway/backend should expose; this repo often tries **multiple URL patterns** until one works — backend should **publish one canonical path** per capability.
- **Headers (all authenticated payroll calls):** `Authorization: Bearer <JWT>`, `X-Tenant-Id: <tenant>`, optional `X-Company-Id`, optional `If-Match` for optimistic concurrency on workflow.

---

## Part A — Checklist → product deliverables

| # | Checklist item | What “done” means | Primary owner |
|---|----------------|-------------------|---------------|
| 1 | Employee master freeze | Final roster + lock after cutoff; HR sign-off recorded | BE + FE |
| 2 | Attendance & leave freeze | No pending leave/attendance for period; LOP final | BE + FE |
| 3 | Salary structure validation | CTC/components/PF/ESIC/TDS validated; exceptions listed | BE + FE |
| 4 | Payroll generation | Cycle/run exists; monthly inputs generated; exceptions cleared | BE + FE |
| 5 | HR & Accounts approval | Workflow transitions + audit trail | BE + FE |
| 6 | Finance reconciliation | Post + books match + mismatch workflow | BE + FE |
| 7 | Dry run & final sign-off | Dry-run flag; sample checks; go-live approval | BE + FE |

---

## Part B — Frontend: mock / fake data inventory (must fix)

### B.1 Critical — user-visible wrong truth

| Location | Issue | Required fix |
|----------|--------|----------------|
| `app/api/payroll/process/route.ts` — **GET** | Returns **hardcoded** `processing-001`, 150-employee steps, fake summary/errors | **GET** must proxy **`GET` cycle/run status** for `(month,year)` or `cycleRef`, OR return **404/503** with no fake body. See **§C.3**. |
| `app/api/payroll/process/route.ts` — **PUT** | Mock pause/resume/retry/cancel | Wire to **job control** API if async jobs exist, OR **remove** from UI until backend exists. |
| `app/api/payroll/employees/route.ts` — **GET/POST/PUT/DELETE** | Entire **mock** employee salary list and CRUD | Proxy to **payroll eligibility + salary** APIs (see **§C.7**). **Never** return invented rows in production. |
| `app/payroll/review/page.tsx` | **Hardcoded** `employees` array + `payrollPeriod` / `payrollSummary` | **Fetch** register/summary for selected period (`/api/payroll/summary/...`, workflow cycle GET, or dedicated review API). |
| `app/payroll/process/preview/page.tsx` | Steps **1–5**: `setInterval` + **3s delay** fake progress; summary uses **4520000×(n/150)** style multipliers; auto `executeStep(n+1)` | Drive steps from **server state** (cycle phase + job progress). Summary from **`GET /api/payroll/summary/{m}/{y}`** only. Remove **fake** performance distribution defaults for step 3. |
| `app/payroll/payslips/print/all/page.tsx` | `mockPayslips` + `setTimeout` | **GET** payslips list for month/year from backend (see **§C.8**). |
| `app/payroll/payslips/send/all/page.tsx` | Same pattern (per earlier audit) | Same as print — real list + real bulk send. |

### B.2 Medium — acceptable patterns to clean up

| Location | Issue | Required fix |
|----------|--------|----------------|
| Multiple payroll pages | `setTimeout` only to **clear toast messages** | Keep or replace with toast library; **do not** use delay to simulate payroll work. |
| `app/payroll/settings/page.tsx` | If still using fake loading without API | **GET/PUT** tenant payroll settings or remove fake delay. |

### B.3 New UI (not in repo today) — to satisfy checklist 1, 2, 7

| Feature | Suggested route / module | Depends on backend |
|---------|---------------------------|---------------------|
| Master freeze dashboard | e.g. `/payroll/gates/employee-master` or wizard step | Freeze API + pending-change counts |
| Attendance/leave gate | e.g. `/payroll/gates/attendance-leave` | Aggregated pending attendance/leave/LOP |
| Dry run mode | Toggle on process/preview + banner | `dryRun: true` on run or separate endpoint |
| Final sign-off | Modal + immutable audit record | `POST .../sign-off` with role + timestamp |

---

## Part C — Backend: endpoints, logic, and contracts

> **Note:** Exact JSON shapes should be finalized in **OpenAPI** by the backend team. Below matches **what the frontend BFF already attempts to call** plus **`payroll-workflow`** paths used in code.

### C.1 Payroll workflow (authoritative month-end path)

**BFF proxy:** `GET|POST|PUT|PATCH|DELETE /api/payroll-workflow/*` → `.../api/payroll-workflow/*`  
**File:** `app/api/payroll-workflow/[[...path]]/route.ts`

**Client helpers:** `packages/hrms-mfe/lib/services/payroll-workflow-api.ts`

| Method | Upstream path (relative to gateway `/api`) | Purpose | Request body | Success response (logical) | Errors / rules |
|--------|---------------------------------------------|---------|--------------|----------------------------|----------------|
| `POST` | `/payroll-workflow/cycle/{cycleRef}/hr-submit` | HR submits cycle after prep | `{}` or optional metadata | `200` + updated cycle | `412` wrong state; `409` conflict |
| `POST` | `/payroll-workflow/cycle/{cycleRef}/finance-review` | Finance opens review from `HR_APPROVED` | `{}` | `200` + state `FINANCE_REVIEW` (or equivalent) | `412` if not HR-approved |
| `POST` | `/payroll-workflow/cycle/{cycleRef}/finance-decision` | Approve / send back | `{ "decision": "<enum>", "comment"?: string }` | `200` + cycle | `412` invalid transition |
| `POST` | `/payroll-workflow/cycle/{cycleRef}/freeze` | Lock payslips / cycle for posting | `{}` or `{}` + options | `200` + frozen cycle | Must reject if validations fail |
| `POST` | `/payroll-workflow/cycle/{cycleRef}/post` | Post payroll to finance | `{ "store_id": string, "payment_method": string }` | `200` + posting refs | Idempotent: second post returns same result or `409` |
| `GET` | `/payroll-workflow/cycle/{cycleRef}/reconcile` | Compare payroll vs finance | — | `{ "matched": boolean, ... }` (FE reads `matched`) | `200` with `matched: false` is valid |

**Cycle reference convention (FE):** `PAYROLL-{YYYY}-{MM}` — e.g. `PAYROLL-2026-04` via `buildPayrollCycleRef(month, year)`.

**Backend must provide (minimum):**

1. **`GET /api/payroll-workflow/cycle/{cycleRef}`** (or `?month=&year=`) — returns `{ status, allowedActions[], employeeCount?, errors?, version? }`.  
   - This single GET removes the need for **mock GET `/api/payroll/process`**.

### C.2 HR payroll runs (batch processing)

**BFF:** `POST /api/payroll/process` tries:

- `{BACKEND}/hr/payroll/runs`
- `{BACKEND}/hr/payroll/runs/process`
- `{BACKEND}/payroll/process`
- `{API_BASE}/api/hr/payroll/runs`

| Method | Canonical upstream (pick one) | Purpose |
|--------|-------------------------------|---------|
| `POST` | `/hr/payroll/runs` (recommended) | **Start** a payroll run for month/year |

**Suggested body (align with FE today):**

```json
{
  "month": 4,
  "year": 2026,
  "payrollDate": "2026-04-30",
  "employees": ["optional", "list"]
}
```

**Response:** `{ "data": { "id": "<runId>", "cycleRef": "PAYROLL-2026-04", "status": "..." } }`

**Logic:** Create or resume run; validate prerequisites (gates); return **run id** for polling.

**BFF:** `POST /api/hr/payroll-runs/{id}/lock` — tries multiple HR URL patterns.

| Method | Purpose |
|--------|---------|
| `POST` | Lock run `id` (legacy/alternate to workflow freeze — **backend should clarify** one lock model) |

### C.3 Process status (replaces mock GET)

**Current problem:** `GET /api/payroll/process?month=&year=` returns fake steps.

**Replace with one of:**

- **Option A:** `GET /api/payroll-workflow/cycle/{cycleRef}` (preferred).  
- **Option B:** `GET /api/hr/payroll/runs?month=&year=` → latest run + `status`, `progress`, `steps[]` if job-based.

**Response should include:**

- `status`: enum (`DRAFT`, `PROCESSING`, `FAILED`, …)  
- `steps[]`: only if backend tracks sub-jobs; else omit and show single spinner + poll run  
- `errors[]`, `warnings[]` from real validation

### C.4 Monthly processing

**BFF:** `POST /api/payroll/monthly` → tries `{BACKEND}/payroll/monthly`, etc.

| Method | Upstream | Body | Logic |
|--------|----------|------|-------|
| `POST` | `/payroll/monthly` | `{ "month", "year", ... }` | Generate/process monthly payroll records; **idempotent** per `(tenant, month, year)` |

### C.5 Summary & stats

**BFF:** `GET /api/payroll/summary/{month}/{year}`

| Method | Upstream | Logic |
|--------|----------|-------|
| `GET` | `/payroll/summary/{month}/{year}` | Aggregates: gross, net, deductions, employer cost, CTC, breakdown (EPF, ESIC, PT, TDS, gratuity) |

**FE must use this** for preview totals instead of scaled `4520000` constants.

**BFF:** `GET /api/payroll/stats` — comment says no mock; ensure backend implements totals for dashboard.

### C.6 Approvals

**BFF:** `GET/POST /api/payroll/approvals`

| Method | Upstream | Logic |
|--------|----------|-------|
| `GET` | `/payroll/approvals?month&year&status&department&search` | List pending/approved payroll lines |
| `POST` | `/payroll/approve` or `/payroll/reject` | Body: `employee_code`, `month`, `year`, `remarks`, `approved_by` |

**Note:** Align with **workflow** (`hr-submit`, `finance-decision`) so there is **one approval story** — backend doc should state whether per-employee approval is legacy vs cycle-level only.

### C.7 Employees / salary list (replaces mock)

**Current:** `GET /api/payroll/employees` returns static array.

**Backend options (pick one, document in OpenAPI):**

1. `GET /api/hr/employees?...` with salary join + payroll eligibility flags.  
2. `GET /api/payroll/employees?month&year&page&limit&...` — payroll’s view of roster for that cycle.

**Mutations:** `POST/PUT/DELETE` on salary assignments should map to real **salary revision** APIs, not BFF mock.

### C.8 Payslips

**BFF:** `POST /api/payroll/generate-payslips`, plus routes under `app/api/payroll/payslips/`.

| Capability | Suggested upstream | Logic |
|------------|-------------------|-------|
| Generate | `POST /payroll/generate-payslips` | `{ month, year }` → job or sync batch |
| List (bulk UI) | `GET /payroll/payslips?month&year&page&limit` | For send/print all screens |
| Send email | `POST /payroll/payslips/send` (bulk) | Queue or per-batch |
| PDF | `GET /payroll/payslips/{id}/pdf` | Stream or signed URL |

### C.9 Locked payrolls

**BFF:** `GET /api/payroll/locked` → `{BACKEND}/payroll/locked`

| Method | Logic |
|--------|-------|
| `GET` | List historical locked periods for audit |

### C.10 Individual employee processing

**BFF:** `POST /api/payroll/process/individual` → `{BACKEND}/payroll/employee/{employee_code}`

| Field | Notes |
|-------|--------|
| `employee_code`, `month`, `year` | Required |
| `attendance_days`, `overtime_hours`, `bonus`, `deductions`, `adjustments` | Optional overrides |

### C.11 Finance integration (verification)

**Client:** `packages/hrms-mfe/lib/services/financial-api.ts` — calls `/api/financial/*` (separate BFF).

| Endpoint | Purpose |
|----------|---------|
| `GET /api/financial/expenses/by-source/{sourceRefId}` | Reconcile payroll post to expenses (`cycleRef` used as ref in preview) |
| `POST /api/financial/payroll/posting` | Legacy direct post — prefer **workflow** `post` first |

**Backend:** Ensure `by-source` uses same **reference** as workflow post (e.g. `cycleRef`).

### C.12 Salary preview / deductions / calculate (supporting)

**BFF routes exist:**  
`app/api/payroll/salary/preview`, `deductions`, `adjustments`, `calculate`, `salary/employee/[employeeId]`.

**Requirement:** Each should map 1:1 to payroll service routes; **no silent mock** in route handlers.

---

## Part D — Gate APIs (checklist 1–3) — backend to add if missing

These are **not** fully represented as dedicated BFF routes in the inventory above; backend should expose:

| Gate | Suggested endpoint | Returns |
|------|-------------------|---------|
| Employee master | `GET /api/hr/gates/employee-master?month&year` or part of cycle GET | `{ frozen: boolean, pendingChanges: number, signOff?: { by, at } }` |
| Attendance / leave | `GET /api/hr/gates/attendance-leave?month&year` | `{ pendingAttendance: n, pendingLeave: n, lopFinalized: boolean }` |
| Salary validation | `GET /api/payroll/validation?month&year` | `{ ok: boolean, exceptions: [...] }` |

FE then adds **one checklist page** or expands **process wizard** to block until `ok` or explicit override with audit.

---

## Part E — Dry run & sign-off (checklist 7)

| Piece | Backend | Frontend |
|-------|---------|----------|
| Dry run | `POST /hr/payroll/runs` with `{ dryRun: true }` OR separate `POST /payroll/dry-run` | Toggle + banner; no finance post or use sandbox store |
| Sample payslips | Same generate API with `dryRun` | Select sample employees from list |
| Go-live approval | `POST /api/payroll-workflow/cycle/{ref}/go-live` or workflow transition | Modal; requires role `FINANCE_ADMIN` / `HR_HEAD` |

---

## Part F — Implementation order (recommended)

1. **Backend:** Publish **`GET cycle`** + canonical **`POST runs`**; remove ambiguity between `hr/payroll/runs` and `payroll-workflow`.  
2. **Frontend:** Replace **`GET /api/payroll/process`** mock; wire preview to **summary API** + cycle GET.  
3. **Frontend:** Replace **`/api/payroll/employees`** mock; point list to real roster API.  
4. **Frontend:** Rewrite **`review`** + **payslips bulk** pages to real lists.  
5. **Frontend:** Refactor **`executeStep`** — no fake timers for steps 1–5.  
6. **Backend + FE:** Gate APIs + dry-run + sign-off.

---

## Part G — Definition of Done (release)

- [ ] No mock employee data in `payroll/employees` route.  
- [ ] No fake processing status in `GET /api/payroll/process`.  
- [ ] Preview summary numbers match **`GET /api/payroll/summary/{m}/{y}`** (or documented equivalent).  
- [ ] Workflow buttons (freeze/post/reconcile) only succeed when backend returns success; **no** fake `matched`.  
- [ ] Review and payslip bulk pages use **live** APIs.  
- [ ] Checklist 1–7 either **implemented** or **explicitly out of scope** with ticket IDs.

---

## Part H — Related docs in this repo

- `docs/PAYROLL_SCRUM_DELIVERY_GUIDE.md` — Scrum / epic breakdown  
- `docs/PAYROLL_WHAT_WE_WANT_SIMPLE.md` — non-technical explanation  

---

*Last updated from `hrms-mfe` payroll routes and services. Backend team should attach OpenAPI and replace “suggested” with canonical paths.*
