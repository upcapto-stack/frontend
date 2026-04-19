# Payroll module — Frontend ↔ Backend alignment handoff

**Audience:** Backend / gateway / platform teams  
**Purpose:** Single reference for what the **HRMS MFE (`packages/hrms-mfe`)** now implements and **what the API must provide** so payroll stays state-driven, auditable, and aligned with the Etelios payroll architecture.

**Scope:** Browser → Next.js BFF (`/api/*`) → gateway → services. The frontend does **not** compute payroll totals as source of truth; it renders **cycle state**, **gates**, and **allowed actions** from APIs.

---

## 1. Summary — what changed on the frontend

| Area | Change |
|------|--------|
| **Cycle as source of truth** | `GET /api/payroll/process?month=&year=` now proxies to **`GET …/payroll-workflow/cycle/{cycleRef}`** (no mock “processing steps”). |
| **Workflow client** | `lib/services/payroll-workflow-api.ts` exposes cycle **GET**, **unlock**, **audit-trail**, all workflow POSTs with **`version` in body** and **`If-Match`** header on mutations. |
| **Gates** | New BFF: **`/api/hr/gates/*`** → gateway `hr/gates/…`; **`/api/payroll/validation`** → payroll validation gate. |
| **Mock data removed** | `/api/payroll/employees`, `/api/payroll/payslips` **GET** proxy upstream or return **503** — no fake rows. |
| **Run engine** | `POST /api/payroll/process` forwards body including **`dryRun`** when sent. |
| **Workflow UI** | `app/payroll/process/preview/page.tsx` is **backend-driven**: gates, cycle status, `allowedActions`, dry/final run, HR/finance actions, freeze/post, reconcile/audit. |
| **Errors** | `safeFetch` returns **`httpStatus`**, **`errorCode`**, **`_debug.requestId`**. `lib/payroll-workflow-errors.ts` maps **409 / 403 MFA / 423 locked / 4-eyes / concurrent run** to user-visible copy + optional auto **cycle refresh**. |
| **`allowedActions` rules** | Empty array ⇒ **all** workflow buttons disabled. Missing field ⇒ buttons shown with banner; **server still enforces** RBAC/MFA. |
| **BFF** | Payroll-workflow proxy forwards **`423`** (locked) like other 4xx. |

**Cycle ref convention (frontend):** `PAYROLL-{YYYY}-{MM}` (e.g. `PAYROLL-2026-04`).

---

## 2. BFF routes the backend will see (traffic shape)

| Browser path | Intended upstream (gateway) |
|--------------|-----------------------------|
| `GET /api/payroll/process?month=&year=` | `GET /api/payroll-workflow/cycle/{cycleRef}` |
| `POST /api/payroll/process` | `POST /api/hr/payroll/runs` (or configured primary) — body includes `month`, `year`, `payrollDate`, optional `dryRun` |
| `GET /api/payroll-workflow/*` | Same path on gateway (catch-all proxy) |
| `GET /api/hr/gates/*` | `GET /api/hr/gates/*` (e.g. `employee-master`, `attendance-leave`) |
| `GET /api/payroll/validation?month=&year=` | `GET /api/payroll/validation?…` or service-specific URL configured in BFF |

**Auth / tenant:** Existing pattern — `Authorization: Bearer …`, `X-Tenant-Id`, optional `X-Company-Id`. Mutations may include **`If-Match`** (see §4).

---

## 3. Contract: payroll workflow cycle (minimum)

**Endpoint:** `GET /api/payroll-workflow/cycle/{cycleRef}`

**Frontend expects JSON** (shape is flexible; nested under `data` or root is OK if BFF normalizes):

| Field | Type | Required for “full” UX | Notes |
|-------|------|------------------------|--------|
| `status` | string | **Yes** | e.g. `DRAFT`, `PROCESSING`, `COMPLETED`, `HR_APPROVED`, `FINANCE_APPROVED`, `FROZEN`, `POSTED`, `RECONCILED` |
| `version` | number or string | **Strongly recommended** | Optimistic concurrency; sent back in POST body + `If-Match` |
| `allowedActions` | string[] | **Recommended** | See §5. If omitted, UI shows actions with a “legacy” banner. If `[]`, UI blocks all workflow buttons. |
| `hrSubmittedBy` | string (user id) | Optional | Used for 4-eyes messaging; **enforcement must be server-side** |
| `employeeCount` | number | Optional | Display |
| `errors` | string[] | Optional | Blockers / warnings |

---

## 4. Contract: workflow mutations

All **POST** URLs follow:

`/api/payroll-workflow/cycle/{cycleRef}/<action>`

**Actions used by the client:**

| Action | Relative path | Body notes |
|--------|---------------|------------|
| HR submit | `…/hr-submit` | `{}` + optional metadata; **`version`** |
| Finance review | `…/finance-review` | `{}` + **`version`** |
| Finance decision | `…/finance-decision` | `{ "decision": "approve" \| "reject", "comment"?: string }` + **`version`** |
| Freeze | `…/freeze` | `{}` + **`version`** |
| Post to finance | `…/post` | `{ "store_id": string, "payment_method": string }` + **`version`** |
| Unlock | `…/unlock` | policy body + **`version`** |

**Headers:** Client sends **`If-Match: "{version}"`** (quoted string) on mutating requests when `version` is present. Gateway should validate against current cycle **ETag/version** (RFC-style) or reject with **409** / **412**.

---

## 5. Contract: `allowedActions` (string tokens)

Frontend uses **case-insensitive** matching on a **whitelist** of logical names. Recommended tokens (align names in OpenAPI):

| Token | Meaning |
|-------|---------|
| `dry_run` | Dry payroll run |
| `final_run` | Final payroll run |
| `hr_submit` | HR submit |
| `finance_review` | Finance opens review |
| `finance_approve` | Finance approve |
| `finance_reject` | Finance reject |
| `freeze` | Freeze cycle |
| `post` | Post to finance |
| `reconcile` | (optional) expose if gated in UI |
| `unlock` | Super-admin unlock |

If the gateway uses different names, **publish a mapping table** or align to the above — the UI will not guess.

**Semantics:**

- **`allowedActions` missing:** UI shows controls; **403/412/423** from server still apply.
- **`allowedActions: []`:** UI disables **all** workflow actions (strict “nothing permitted”).

---

## 6. Contract: gates (readiness before final run)

**Employee master**

- `GET /api/hr/gates/employee-master?month=&year=`

**Attendance & leave**

- `GET /api/hr/gates/attendance-leave?month=&year=`

**Payroll / salary validation**

- `GET /api/payroll/validation?month=&year=`

**Frontend interprets “pass”** if any of these is true on the parsed payload (or nested `data`):

- `ok === true`
- `passed === true`
- `status === "PASS"` or `"OK"`

If your model differs, return a **boolean `ok`** at top level or under `data` for predictable UI.

---

## 7. Contract: payroll run (dry / final)

**BFF:** `POST /api/payroll/process`

**Example body:**

```json
{
  "month": 4,
  "year": 2026,
  "payrollDate": "2026-04-30",
  "dryRun": true
}
```

Backend should:

- Respect **`dryRun`** on `POST /hr/payroll/runs` (or single canonical run endpoint).
- Reject final run when gates fail ( **403/422/412** with clear `code` / `message`).

---

## 8. Error model (what the frontend maps to UX)

Return **JSON** for errors (not HTML). Prefer:

```json
{
  "message": "Human readable",
  "code": "STALE_VERSION"
}
```

| HTTP | Suggested `code` / semantics | Frontend behavior |
|------|-------------------------------|-------------------|
| **409** | `STALE_VERSION`, conflict | Message + **refresh cycle** |
| **412** | Precondition failed | Same as stale / refresh |
| **403** | `MFA_REQUIRED`, or step-up | User told to complete MFA / step-up |
| **428** | (optional) precondition / MFA | Treated like MFA / step-up in interpreter |
| **423** | `CYCLE_LOCKED` / immutable | Locked cycle message |
| **403** | `SAME_USER_FINANCE_APPROVAL` / 4-eyes | Finance approver ≠ HR submitter |
| **409** | `CONCURRENT_RUN_IN_PROGRESS` | Another run active |

**Request correlation:** If gateway returns **`X-Request-Id`** or body `requestId`, BFF can forward; client shows internal **`_debug.requestId`** from `safeFetch` when present for support.

---

## 9. What backend should **not** assume from the frontend

- The UI **does not** replace **server-side** validation, MFA enforcement, or **4-eyes** checks.
- **`allowedActions`** is a **UX hint**; **403** remains authoritative for unauthorized users.
- **Payroll amounts** on review screens come from **`/api/payroll/summary/...`** and **`/api/payroll/employees`** — if those 503, the UI shows empty / error, not fabricated numbers.

---

## 10. Suggested backend checklist (Definition of Done)

- [ ] `GET /payroll-workflow/cycle/{ref}` implemented with **`status`**, **`version`**, **`allowedActions`**.
- [ ] All workflow POSTs validate **`version`** / **`If-Match`** and return **409/412** on mismatch.
- [ ] Gates return **`ok`** (or equivalent) for three gate endpoints.
- [ ] `POST /hr/payroll/runs` accepts **`dryRun`** and enforces **gates** for non-dry final run.
- [ ] Finance approval rejects **same user as HR submitter** with **403** + **`code`**.
- [ ] MFA / step-up returns **403** + **`MFA_REQUIRED`** (or documented alternative).
- [ ] Frozen / posted cycles return **423** or **403** on illegal mutations, with stable **`code`**.
- [ ] OpenAPI (or equivalent) published with **exact** `allowedActions` strings.

---

## 11. File index (frontend implementation)

| Path | Role |
|------|------|
| `packages/hrms-mfe/lib/services/payroll-workflow-api.ts` | Cycle + workflow + gates client |
| `packages/hrms-mfe/lib/payroll-workflow-errors.ts` | Error → user message + refresh |
| `packages/hrms-mfe/lib/payroll-cycle-ref.ts` | `PAYROLL-YYYY-MM` helper |
| `packages/hrms-mfe/lib/types/payroll-workflow.ts` | Loose TS types for cycle |
| `packages/hrms-mfe/lib/api-utils.ts` | `ApiResponse` + `safeJsonParse` (`httpStatus`, `errorCode`) |
| `packages/hrms-mfe/app/api/payroll/process/route.ts` | Cycle GET + run POST |
| `packages/hrms-mfe/app/api/payroll-workflow/[[...path]]/route.ts` | Workflow proxy |
| `packages/hrms-mfe/app/api/hr/gates/[[...path]]/route.ts` | HR gates proxy |
| `packages/hrms-mfe/app/api/payroll/validation/route.ts` | Validation gate proxy |
| `packages/hrms-mfe/app/payroll/process/preview/page.tsx` | Main workflow UI |

---

**Document version:** 1.0 (aligned with HRMS MFE payroll workflow implementation as of repo state when this file was added). Update this file when gateway paths or `allowedActions` enums change.
