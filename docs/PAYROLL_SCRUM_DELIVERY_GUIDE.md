# Payroll — Scrum delivery guide (frontend + backend)

**Audience:** Scrum Master, frontend lead, backend/gateway lead, QA  
**Goal:** Month-end payroll **end-to-end** — no fake progress UI; **authoritative** cycle state from backend; HR + Finance approvals; freeze → post → reconcile.

This document ties **product flow**, **ownership**, and **repository touchpoints** so backlog grooming and sprint planning stay aligned.

---

## 1. Product outcome (Definition of product success)

| # | Capability | “Done” means |
|---|------------|--------------|
| 1 | **Cycle truth** | One **cycle reference** (e.g. `PAYROLL-YYYY-MM`) drives UI; status is **server-sourced**, not `setTimeout` / mock steps. |
| 2 | **Pre-payroll gates** | Employee master / attendance / leave cut-offs are **visible** and **blocking** where policy requires (or explicitly waived with audit). |
| 3 | **Monthly inputs** | Salary components, deductions, LOP/adjustments feed **preview** from **real APIs**. |
| 4 | **Approvals** | HR and Finance actions map to **workflow transitions**; forbidden actions return **412/403** with clear UX. |
| 5 | **Finance handoff** | Freeze → post (store + payment method) → **reconcile** matches finance/expense APIs. |
| 6 | **Payslips** | Generate/list/send/print use **backend lists**, not hardcoded employees. |

---

## 2. Architecture snapshot (how this repo fits)

```mermaid
flowchart LR
  Browser --> ShellOrMFE[Shell / HRMS MFE]
  ShellOrMFE --> BFF[Next.js BFF /api/*]
  BFF --> Gateway[API Gateway / Backend]
  Gateway --> PayrollSvc[Payroll service]
  Gateway --> HrSvc[HR service]
  Gateway --> FinSvc[Finance / expenses]
```

- **Browser** calls **same-origin** routes under `packages/hrms-mfe/app/api/**` (BFF).  
- BFF forwards **Authorization**, **X-Tenant-Id** (and optional **X-Company-Id**) — see `packages/hrms-mfe/lib/api-route-helpers.ts`.  
- **Payroll workflow** (freeze, HR submit, finance review/decision, post, reconcile) is intended to go through **`/api/payroll-workflow/*`** → gateway `.../api/payroll-workflow/...`.

**Key frontend service:** `packages/hrms-mfe/lib/services/payroll-workflow-api.ts`  
**Key proxy:** `packages/hrms-mfe/app/api/payroll-workflow/[[...path]]/route.ts`

---

## 3. Authoritative payroll workflow (backend contract — to align with gateway)

These paths are **already used** from the HRMS MFE client (names may match gateway; confirm OpenAPI):

| Client helper | HTTP | Notes |
|---------------|------|--------|
| `buildPayrollCycleRef(month, year)` | — | Local convention `PAYROLL-{year}-{MM}` |
| `submitPayrollCycleToHr(cycleRef)` | `POST` `.../cycle/{cycleRef}/hr-submit` | From `DRAFT_HR` or `SENT_BACK_TO_HR` |
| `startFinanceReview(cycleRef)` | `POST` `.../cycle/{cycleRef}/finance-review` | From `HR_APPROVED` |
| `postFinanceDecision(cycleRef, { decision, comment })` | `POST` `.../cycle/{cycleRef}/finance-decision` | |
| `freezePayrollCycle(cycleRef)` | `POST` `.../cycle/{cycleRef}/freeze` | |
| `postPayrollCycleToFinance(cycleRef, { store_id, payment_method })` | `POST` `.../cycle/{cycleRef}/post` | Needs **real** store + method from config |
| `getPayrollCycleReconcile(cycleRef)` | `GET` `.../cycle/{cycleRef}/reconcile` | |

**Backend / gateway backlog item:** Publish a single **cycle state machine** doc (states, allowed transitions, error codes). Frontend must not invent parallel “steps.”

---

## 4. End-to-end flow (for backlog stories)

```mermaid
stateDiagram-v2
  [*] --> DraftOrInit
  DraftOrInit --> MonthlyRecordsReady: generate monthly inputs
  MonthlyRecordsReady --> CycleDraft: initiate / attach run
  CycleDraft --> HrSubmitted: hr-submit
  HrSubmitted --> FinanceReview: finance-review
  FinanceReview --> ApprovedOrSentBack: finance-decision
  ApprovedOrSentBack --> Frozen: freeze
  Frozen --> Posted: post to finance
  Posted --> Reconciled: reconcile verified
```

**Story slices (suggested order):**

1. **Cycle visibility** — GET cycle/run by month/year or by `cycleRef`; replace any mock “processing status.”  
2. **Monthly records + run start** — POST generate monthly records; POST initiate run (exact paths owned by backend; BFF may already try `hr/payroll/runs` — see §6).  
3. **Preview & summary** — UI reads **summary + exceptions** only from APIs.  
4. **Workflow buttons** — Wire `hr-submit` → `finance-review` → `finance-decision` with role gating.  
5. **Freeze / post / reconcile** — Wire three calls; show reconcile vs expenses.  
6. **Payslips** — List + bulk actions from backend.

---

## 5. Frontend scope (this repo)

### 5.1 Routes & BFF (HRMS MFE)

| Area | Path | Notes |
|------|------|--------|
| Workflow proxy | `app/api/payroll-workflow/[[...path]]/route.ts` | Keep as single entry for workflow |
| Process POST | `app/api/payroll/process/route.ts` | POST tries multiple backend URLs — **align on one canonical** backend path |
| Process GET | **Same file** | Currently **mock** processing status — **must** call real cycle/run status or return 503 until backend ready |
| Summary | `app/api/payroll/summary/[month]/[year]/route.ts` | Used by process UI — ensure errors surface in UI |
| Approvals | `app/api/payroll/approvals/route.ts` | Proxies `.../payroll/approvals` — verify tenant + auth |
| Payroll runs (HR) | `app/api/hr/payroll-runs/**` | Lock/post/override — coordinate with cycle workflow |
| Employees (payroll list) | `app/api/payroll/employees/route.ts` | **Replace mock** with HR/payroll eligibility API |

### 5.2 Pages to de-mock / align (non-exhaustive)

| Page / feature | Issue | Engineering outcome |
|----------------|-------|---------------------|
| `app/payroll/process/preview/page.tsx` | Simulated steps / placeholders | Drive from **cycle status** + **summary APIs** only |
| `app/payroll/review/page.tsx` | Hardcoded data | Real register / approval list |
| `app/payroll/employees/page.tsx` | Calls `/api/payroll/employees` | Route must return **real** rows |
| `app/payroll/payslips/send/all/page.tsx`, `print/all/page.tsx` | Mock data + delays | Real bulk endpoints |
| `app/payroll/settings/page.tsx` | Fake loading | Real settings or remove |

### 5.3 Frontend Definition of Done (incremental)

- No **`setTimeout` as fake payroll processing** for production paths.  
- **GET `/api/payroll/process`** does not return hardcoded steps once backend exists.  
- All payroll screens show **loading / empty / error** from API bodies (503/403/412).  
- **Permissions:** HR vs Finance CTAs match **role + cycle state** (see product matrix in your permissions docs).

---

## 6. Backend / gateway scope (outside this repo but required)

| Topic | Owner | Deliverable |
|-------|--------|-------------|
| **Cycle state API** | Payroll/gateway | `GET` cycle by `cycleRef` or `(month,year)` — returns `status`, `allowedActions[]`, `version`/`ETag` if optimistic locking |
| **Initiate run** | HR/payroll | Single canonical **POST** (today BFF may hit `hr/payroll/runs` — document **one** URL + payload) |
| **Monthly records** | Payroll | Generate + idempotency key for retries |
| **Summary & exceptions** | Payroll | Totals, employee count, validation errors for preview |
| **Approvals** | Payroll | Align with workflow or deprecate duplicate concepts |
| **Finance post** | Payroll + Finance | `store_id`, `payment_method` validation; idempotent post |
| **Reconcile** | Payroll + Finance | Response comparable to expenses by source (frontend already has patterns for finance fetch in preview flow) |
| **Payslips bulk** | Payroll | List filtered by month; send/print job or sync API |
| **Auth** | Platform | JWT claims + **X-Tenant-Id** contract documented |

---

## 7. Cross-team dependency matrix (for sprint planning)

| Integration | Frontend (repo) | Backend | Blocker if missing |
|-------------|-----------------|---------|---------------------|
| Cycle status | Replace mock GET process | `GET` cycle/run | Wizard shows lies |
| Initiate processing | `POST` process / runs | Stable endpoint + response `runId`/`cycleRef` | Cannot start |
| Workflow transitions | `payroll-workflow-api.ts` | Matching gateway routes | Buttons 404/502 |
| Employee payroll list | `GET` payroll/employees BFF | HR or payroll list API | Wrong eligibility |
| Payslips bulk | payslip pages | Bulk APIs | Fake data remains |

---

## 8. Environment & config (align in sprint 0)

Document in runbooks (values per env):

- `BACKEND` / API base used by `getBackendApiUrl()` / `getApiBaseUrl()` (`packages/hrms-mfe/lib/api-config-helper.ts`).  
- **Finance:** `NEXT_PUBLIC_PAYROLL_FINANCE_STORE_ID` (or tenant settings API) for post body.  
- Tenant resolution: JWT vs header — **single rule** for support debugging.

---

## 9. Suggested epics → stories (template for Scrum Master)

**Epic A — Single source of truth for cycle**  
- Story: Backend exposes cycle GET; FE removes mock `GET /api/payroll/process`.  
- Story: Preview page uses only cycle + summary (remove simulated steps).

**Epic B — Start payroll**  
- Story: Canonical POST initiate + error mapping.  
- Story: Monthly records generation UX + API errors.

**Epic C — Approvals & review**  
- Story: Review page backed by approvals/register API.  
- Story: Role-based visibility for HR vs Finance.

**Epic D — Close month**  
- Story: Freeze → post → reconcile with loading and idempotency messaging.  
- Story: Reconcile screen compares finance API output.

**Epic E — Payslips**  
- Story: Replace mocks on send/print all; pagination/filter.

---

## 10. Risks & questions for grooming

1. **Duplicate concepts:** `hr/payroll/runs` vs `payroll-workflow/cycle/*` — **one** orchestration owner.  
2. **Idempotency:** Double-click “Post” — backend must be safe; FE shows “already posted.”  
3. **Long jobs:** If processing is async, backend returns **job id**; FE polls — agree on polling interval and terminal states.  
4. **Timezone:** Month boundaries for payroll month — **server-defined** date range in API.

---

## 11. References in this repository

- `packages/hrms-mfe/lib/services/payroll-workflow-api.ts`  
- `packages/hrms-mfe/app/api/payroll-workflow/[[...path]]/route.ts`  
- `packages/hrms-mfe/app/api/payroll/process/route.ts` (POST multi-endpoint; GET mock)  
- `packages/hrms-mfe/lib/api-route-helpers.ts` (tenant + auth forwarding)

---

**How to use this doc in Scrum:**  
- **Sprint goal** = one vertical slice from §4 (e.g. “Cycle visibility + mock removal”).  
- **DoR** = backend endpoint + payload agreed; env available on staging.  
- **DoD** = no mock for that path; QA has test users per role; monitoring for 502/503 on BFF.
