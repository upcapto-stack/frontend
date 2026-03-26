# JTS Frontend Implementation Audit (Current Code Reality)

Date: 2026-03-24  
Repo: `hrms-frontend`  
Scope audited: `packages/hrms-mfe`, `packages/shared`, `packages/shell` (JTS-related only)

---

## 1) Executive Reality Snapshot

This frontend has a substantial JTS surface already in production-style shape:

- Dedicated JTS screens exist for list, board, details, approvals, review queue/decision, analytics, reviews, founder console, and policy.
- A full JTS client exists (`jtsClient`) with many endpoints, normalized parsing, and same-origin proxy usage.
- Shared domain contracts, transition guards, and permission matrix are present under `packages/shared/src/lib/jts`.
- However, enforcement is mixed: many UX flows rely on backend availability and fallback routes, some screens still contain placeholder behavior/UI scaffolding, and a few route mappings are mismatched between shell nav and HRMS MFE.

Bottom line:

- **Implemented well**: primary task CRUD/list/board/detail + approval/review queue skeleton + proxy architecture.
- **Partially aligned**: review/analytics/policy/guarded workflows (several areas are API-dependent or mixed static + dynamic behavior).
- **Key frontend/backend alignment risks**: status casing mismatch in status PATCH route, heavy fallback endpoint probing, no explicit token refresh flow in `jtsClient`, and shell route drift (`/reviews` / `/performance/analytics` vs `/tasks/...`).

---

## 2) Current Architecture (As Implemented)

## 2.1 Layered structure

### A) Domain/contract layer (shared)

Location: `packages/shared/src/lib/jts`

- `domain-contract.ts`
  - Canonical statuses (`DRAFT`, `PENDING_APPROVAL`, `ASSIGNED`, `ACCEPTED`, `IN_PROGRESS`, `ON_HOLD`, `BLOCKED`, `PENDING_REVIEW`, `COMPLETED`, `REJECTED`, `CANCELLED`, `ARCHIVED`)
  - Canonical roles (`EMPLOYEE`, `MANAGER`, `HR`, `REVIEWER`, `DEPT_HEAD`, `ADMIN`, `SUPERADMIN`, `FOUNDER_OFFICE`)
  - Canonical actions (`CREATE`, `ASSIGN`, `ACCEPT`, `START`, `COMPLETE`, `SUBMIT_REVIEW`, etc.)
  - Rich interfaces for blockers, subtasks, extension requests, timeline events, recurrence, task type policy.
- `permission-matrix.ts`
  - Default role-action allow matrix + helper `isActionAllowed`.
  - Supports `mergePermissionMatrix` for tenant overrides (override plumbing is present in codebase but not visibly wired end-to-end in JTS pages).
- `transition-guards.ts`
  - Default transition matrix and helper checks (`canTransition`, `getAllowedNextStatuses`).
  - Explicitly documented as advisory; backend remains source of truth.

### B) Frontend transport and normalization layer

Location: `packages/hrms-mfe/lib/api/jts-client.ts`, `packages/hrms-mfe/lib/api/jts-response.ts`

- `jtsClient` centralizes frontend calls.
- Normalizers support inconsistent payload envelopes (`{data}`, arrays, nested objects).
- Base URL resolves to same-origin `/api` in browser when proxy mode applies.
- Headers include bearer token + tenant id extraction in browser.

### C) Frontend proxy/API route layer (Next route handlers)

Location: `packages/hrms-mfe/app/api/jts/**`

- Explicit route handlers for selected endpoints (`tasks`, `task by id`, `status`, `timer`, `self-tasks`).
- Catch-all proxy route (`/api/jts/[[...path]]`) handles most remaining JTS paths.
- Many route handlers try multiple upstream URL variants (`/jts`, `/api/jts`, `/task/tasks`) with timeouts.

### D) UI/workflow layer

Location: `packages/hrms-mfe/app/tasks/**`, `packages/hrms-mfe/components/jts/**`

- Multiple full-screen flows for operational users and admin users.
- Reusable JTS components:
  - `TaskDetailTabs`
  - `WorkflowHintsCard`
  - `ConfirmActionModal`
  - `PromptActionModal`
  - `JtsToaster`/`jtsToast`

---

## 3) Route + Screen Inventory (Reality Map)

## 3.1 HRMS MFE JTS pages

### `/tasks`
File: `packages/hrms-mfe/app/tasks/page.tsx`

- Purpose: My Tasks list.
- UI: summary cards, search, status chips, advanced filters, table/cards toggle, row click to details.
- Data:
  - `jtsClient.getTasks(...)`
  - `jtsClient.getTaskSummary(...)`
- Notes:
  - Employee and admin views both implemented.
  - Some filters (e.g. type/source chips) are UI-level and not fully reflected in backend request shaping.

### `/tasks/create`
File: `packages/hrms-mfe/app/tasks/create/page.tsx`

- Purpose: Self-task/manual task creation form.
- Data:
  - `jtsClient.createTask(...)` -> redirect to `/tasks/[id]`.
- Inputs: priority, due datetime, assignee ID, reviewer ID, estimated hours, requiresReview/requiresEvidence/requiresTimer.

### `/tasks/board`
File: `packages/hrms-mfe/app/tasks/board/page.tsx`

- Purpose: Kanban board.
- Data:
  - load board: `jtsClient.getTasks(...)`
  - create: `jtsClient.createTask(...)`
  - update/edit/move: `jtsClient.updateTask(...)`
  - delete: `jtsClient.deleteTask(...)`
- Notes:
  - Column mapping in `jts-board-utils.ts`.
  - Uses `window.location.reload()` after some mutations (not fully query-driven state update).

### `/tasks/[id]`
File: `packages/hrms-mfe/app/tasks/[id]/page.tsx`

- Purpose: Detailed task workspace.
- Data:
  - primary: `jtsClient.getTask(id)`
  - SLA: `jtsClient.getSLAStatus(id)`
  - timeline: `jtsClient.getTaskTimeline(id)`
  - actions: accept/start/complete/startTimer/pauseTimer.
- Includes: `TaskDetailTabs`, `WorkflowHintsCard`, SLA panel, assignment panel, metadata card.

### `/tasks/approvals`
File: `packages/hrms-mfe/app/tasks/approvals/page.tsx`

- Purpose: Approver inbox for pending approvals.
- Data:
  - `jtsClient.getPendingApprovals(approverId, { approvalType? })`
  - `jtsClient.approveTask(...)`
  - `jtsClient.rejectTaskApproval(...)`
- Note: Has real fetch + action behavior, but dashboard stat cards include hardcoded counts for some metrics.

### `/tasks/reviews`
File: `packages/hrms-mfe/app/tasks/reviews/page.tsx`

- Purpose: Performance reviews page under tasks namespace.
- Data:
  - `jtsClient.getReviews()` parsed via `parseReviewsFromApi(...)`.
- Note:
  - List is data-backed, but create/edit/export modals are still mostly UI scaffolding and toasts.

### `/tasks/analytics`
File: `packages/hrms-mfe/app/tasks/analytics/page.tsx`

- Purpose: JTS analytics dashboard.
- Data:
  - `jtsClient.getAnalytics()`.
- Note:
  - Supports multiple payload key shapes (`avg_rating`, `tasks_completed`, etc.).
  - Export is a placeholder (`Connect export API when available` text via toast).

### `/tasks/review-queue`
File: `packages/hrms-mfe/app/tasks/review-queue/page.tsx`

- Purpose: queue of `PENDING_REVIEW` tasks for current reviewer.
- Data:
  - `jtsClient.getTasks({ status: 'PENDING_REVIEW', reviewerEmployeeId })`.

### `/tasks/review/[id]`
File: `packages/hrms-mfe/app/tasks/review/[id]/page.tsx`

- Purpose: per-task review decision page.
- Data:
  - load task: `jtsClient.getTask(id)`
  - decide: `jtsClient.postTaskReviewDecision(id, { decision, notes })`.

### `/tasks/founder-console`
File: `packages/hrms-mfe/app/tasks/founder-console/page.tsx`

- Purpose: escalation-oriented operational overview.
- Data:
  - `jtsClient.getSLAAlerts(...)`
  - `jtsClient.getTasks({ priority: 'CRITICAL' })`.

### `/tasks/policy`
File: `packages/hrms-mfe/app/tasks/policy/page.tsx`

- Purpose: policy guidance page.
- Nature: informational, not config UI.
- Explicitly states admin APIs/policies are backend/future-shell owned.

---

## 3.2 HRMS MFE JTS API routes (frontend endpoints)

Location base: `packages/hrms-mfe/app/api/jts`

- `GET /api/jts/tasks`
- `POST /api/jts/tasks`
- `GET /api/jts/tasks/:id`
- `PATCH /api/jts/tasks/:id/status`
- `GET /api/jts/tasks/:id/timer`
- `POST /api/jts/tasks/:id/timer/start`
- `POST /api/jts/tasks/:id/timer/stop`
- `POST /api/jts/self-tasks`
- `GET|POST|PUT|PATCH|DELETE /api/jts/*` via catch-all `[[...path]]`

---

## 3.3 Navigation wiring (HRMS + shell)

### HRMS sidebar (`packages/hrms-mfe/components/Sidebar.tsx`)

JTS tree includes:

- `/tasks`
- `/tasks/create`
- `/tasks/board`
- `/tasks/review-queue`
- `/tasks/approvals`
- `/tasks/reviews`
- `/tasks/analytics`
- `/tasks/founder-console`
- `/tasks/policy`
- plus JTS-adjacent: `/sla/alerts`, `/sla/config`, `/workforce/workday`

### Shell sidebar (`packages/shell/components/layout/Sidebar.tsx`)

- Employee JTS links mostly point to `/tasks/...?...view=employee` (aligned).
- Admin JTS links include:
  - `/tasks`, `/tasks/board`, `/tasks/approvals` (aligned)
  - `/reviews` (not aligned with `tasks/reviews` route)
  - `/performance/analytics` (parallel path exists, but not the primary `/tasks/analytics` JTS page)

---

## 4) UI Flow Documentation (End-to-End)

## 4.1 Task lifecycle flow (current frontend behavior)

1. **Create task**
   - From `/tasks/create` or board modal.
   - Calls `POST /api/jts/tasks` through `jtsClient.createTask`.
2. **List + triage**
   - `/tasks` list/table/cards with local + API filters.
   - `/tasks/board` organizes statuses into board columns.
3. **Accept/start**
   - Task detail quick actions for `ASSIGNED` -> accept, `ACCEPTED` -> start.
4. **Execution workspace**
   - `TaskDetailTabs`:
     - overview/checklist/comments/attachments/SLA/activity/timer.
5. **Submit for review**
   - In tabs overview: submit review action appears for relevant states.
6. **Review queue**
   - `/tasks/review-queue` for reviewer.
7. **Decision**
   - `/tasks/review/[id]`: Approve / Request changes / Reject.
8. **Approvals**
   - Separate `/tasks/approvals` for formal approval actions depending on approval type.

## 4.2 Detail workspace tab behavior

`TaskDetailTabs.tsx` runtime behavior:

- Comments, attachments, subtasks, timer sessions load lazily per tab.
- Errors are surfaced as state cards; many messages explicitly mention endpoint may not yet be deployed.
- Mutations in tabs:
  - submit review,
  - block/unblock,
  - post comment,
  - timer controls and completion action hook.

---

## 5) API Call Matrix (UI -> Frontend API -> Upstream)

## 5.1 Core client entry point

Primary entry: `packages/hrms-mfe/lib/api/jts-client.ts`

In browser mode it hits same-origin:

- `base = <basePath>/api`
- endpoint calls like `/jts/tasks` resolve to `/api/jts/tasks`.

## 5.2 Main method coverage

Implemented `jtsClient` methods include:

- Tasks: `getTasks`, `getTask`, `createTask`, `updateTask`, `deleteTask`
- Lifecycle: `acceptTask`, `startTask`, `completeTask`, `patchTaskStatus`, `reopenTask`, `cancelTask`, `forceCompleteTask`
- Timer: `startTimer`, `stopTimer`, `pauseTimer`, `getTaskTimer`, `getTaskTimerSessions`, `getActiveTimer`
- SLA: `getSLAStatus`, `getSLAAlerts`, `getTaskSummary`
- Approvals: `getPendingApprovals`, `approveTask`, `rejectTaskApproval`
- Review: `submitTaskForReview`, `postTaskReviewDecision`, `getReviews`
- Collaboration: `getTaskComments`, `postTaskComment`, `getTaskAttachments`, `presignTaskAttachment`
- Workflow extras: `getTaskTimeline`, `getTaskSubtasks`, `requestTaskExtension`, `bulkTasks`
- Analytics: `getAnalytics` + optional split analytics methods

## 5.3 Upstream endpoint strategy

Frontend route handlers and/or catch-all probe multiple backend forms, including:

- `<BACKEND>/jts/...`
- `<BACKEND>/api/jts/...`
- `<API_BASE>/api/jts/...`
- legacy fallback forms: `/task/tasks/...`

This increases resilience but can mask backend contract drift.

---

## 6) Data Contracts, Normalization, and State Mapping

## 6.1 Response normalization

`jts-response.ts` supports:

- raw array responses,
- envelope responses (`{ data: ... }`),
- partial object variants (`{ events: [...] }`, `{ comments: [...] }`, etc.).

This is pragmatic and improves compatibility, but schema strictness is intentionally low.

## 6.2 Role mapping

`jts-role-map.ts` maps app role strings heuristically:

- keyword contains checks (`admin`, `manager`, `founder`, etc.)
- fallback defaults to `EMPLOYEE`.

Risk: non-standard role labels can silently map incorrectly.

## 6.3 Board status mapping

`jts-board-utils.ts` groups multiple statuses into fewer UX columns:

- terminal statuses (`COMPLETED`, `REJECTED`, `CANCELLED`, `ARCHIVED`) all collapse into `done`.
- simplifies board UI, but loses terminal-status distinction in board view.

---

## 7) Backend Alignment Assessment (What is Aligned vs Not)

## 7.1 Aligned/working areas

- Task list/detail/create/update/delete plumbing exists and is used across pages.
- Reviewer flow is wired (`review-queue` + decision page + review decision API call).
- Approvals flow has functional API integration (pending list, approve, reject).
- Analytics and reviews call real APIs when available and render data.

## 7.2 Partial / pending alignment

- Some screens are data-backed but still include hardcoded stat blocks or scaffold modals (reviews, approvals, analytics export).
- Policy/admin configuration is not implemented as frontend config screens in this MFE; documented as backend/future-shell responsibility.
- Several endpoints are assumed and handled with fallback logic; if backend contracts stabilize, this layer should be tightened.

## 7.3 Concrete misalignments/risk points

### 1) Status casing mismatch risk

`PATCH /api/jts/tasks/:id/status` validates lowercase statuses:

- allowed: `assigned`, `in_progress`, `on_hold`, `completed`, `cancelled`

But domain/client statuses are primarily uppercase enum values:

- `ASSIGNED`, `IN_PROGRESS`, etc.

Impact: potential false 400 validation failures for valid frontend status payloads.

### 2) Shell route drift vs HRMS routes

Shell admin menu points to:

- `/reviews` (while HRMS JTS page is `/tasks/reviews`)
- `/performance/analytics` (parallel route exists, but `/tasks/analytics` is the stronger JTS-centric implementation path)

Impact: user can enter non-canonical or partially different flows.

### 3) Auth forwarding gaps in proxy handlers

Most JTS route handlers forward `Authorization` only if present in incoming header.

- They do not consistently reconstruct auth from server cookies in route handlers themselves.

Impact: scenarios where browser request relies on cookie-only auth can fail unexpectedly depending on call path.

### 4) Error masking behavior

- `GET /api/jts/tasks` maps upstream 404 to empty success payload.
- Several optional methods swallow errors to `null`/defaults.

Impact: operational failures may appear as “empty state” rather than obvious API breakage.

### 5) Mutation state refresh quality

Some board mutations still call `window.location.reload()` instead of query invalidation and local state sync.

Impact: less predictable UX performance and harder state consistency debugging.

---

## 8) Reusable UI + Utility Inventory (Implemented Assets)

## 8.1 Components

In `packages/hrms-mfe/components/jts`:

- `TaskDetailTabs.tsx`
- `WorkflowHintsCard.tsx`
- `ConfirmActionModal.tsx`
- `PromptActionModal.tsx`
- `JtsToaster.tsx`
- `jts-states.tsx`

## 8.2 Utilities/libs

In `packages/hrms-mfe/lib`:

- `jts-query-keys.ts` (TanStack Query keys)
- `jts-board-utils.ts` (kanban mapping helpers)
- `jts-formatters.ts`
- `jts-notify.ts`
- `jts-reviews-map.ts`
- `jts-role-map.ts`
- `api/jts-response.ts`

In `packages/shared/src/lib/jts`:

- `domain-contract.ts`
- `permission-matrix.ts`
- `transition-guards.ts`
- `build-task-list-query.ts`
- `resolve-jts-base-url.ts`
- index exports

---

## 9) Pending Work Checklist (Reality-Based)

Use this as Scrum-ready backlog seed.

## 9.1 Critical (alignment and correctness)

- [ ] Normalize status case handling in `PATCH /api/jts/tasks/:id/status` to accept canonical frontend statuses.
- [ ] Define canonical shell->HRMS JTS route map and remove `/reviews` drift (or add explicit redirect if needed).
- [ ] Decide one canonical analytics route (`/tasks/analytics` vs `/performance/analytics`) for JTS.

## 9.2 High priority (stability and observability)

- [ ] Replace broad fallback endpoint probing with explicit, versioned backend contracts where possible.
- [ ] Improve proxy error transparency (surface backend error code/message safely in non-prod or traceable way).
- [ ] Align route handler auth behavior for cookie/header consistency.

## 9.3 Medium priority (UX completeness)

- [ ] Replace `window.location.reload()` board mutation refreshes with query invalidation/state updates.
- [ ] Convert scaffolded review/analytics modal actions (create/edit/export) into real API-backed flows.
- [ ] Replace static stats in approvals/reviews pages with computed API-driven metrics.

## 9.4 Domain governance improvements

- [ ] Centralize frontend action gating with shared permission + transition checks before mutations (currently mixed).
- [ ] If tenant-specific RBAC overrides are required, wire runtime override fetch + matrix merge.
- [ ] Preserve terminal status distinctions in board/reporting UX where governance matters.

---

## 10) File-Level Evidence Index (Key files audited)

### Routes and screens

- `packages/hrms-mfe/app/tasks/page.tsx`
- `packages/hrms-mfe/app/tasks/create/page.tsx`
- `packages/hrms-mfe/app/tasks/board/page.tsx`
- `packages/hrms-mfe/app/tasks/[id]/page.tsx`
- `packages/hrms-mfe/app/tasks/approvals/page.tsx`
- `packages/hrms-mfe/app/tasks/reviews/page.tsx`
- `packages/hrms-mfe/app/tasks/analytics/page.tsx`
- `packages/hrms-mfe/app/tasks/review-queue/page.tsx`
- `packages/hrms-mfe/app/tasks/review/[id]/page.tsx`
- `packages/hrms-mfe/app/tasks/founder-console/page.tsx`
- `packages/hrms-mfe/app/tasks/policy/page.tsx`

### API and transport

- `packages/hrms-mfe/lib/api/jts-client.ts`
- `packages/hrms-mfe/lib/api/jts-response.ts`
- `packages/hrms-mfe/app/api/jts/tasks/route.ts`
- `packages/hrms-mfe/app/api/jts/tasks/[id]/route.ts`
- `packages/hrms-mfe/app/api/jts/tasks/[id]/status/route.ts`
- `packages/hrms-mfe/app/api/jts/tasks/[id]/timer/route.ts`
- `packages/hrms-mfe/app/api/jts/tasks/[id]/timer/start/route.ts`
- `packages/hrms-mfe/app/api/jts/tasks/[id]/timer/stop/route.ts`
- `packages/hrms-mfe/app/api/jts/self-tasks/route.ts`
- `packages/hrms-mfe/app/api/jts/[[...path]]/route.ts`

### Shared domain + nav integration

- `packages/shared/src/lib/jts/domain-contract.ts`
- `packages/shared/src/lib/jts/permission-matrix.ts`
- `packages/shared/src/lib/jts/transition-guards.ts`
- `packages/hrms-mfe/lib/jts-role-map.ts`
- `packages/hrms-mfe/lib/jts-board-utils.ts`
- `packages/hrms-mfe/lib/jts-query-keys.ts`
- `packages/hrms-mfe/components/Sidebar.tsx`
- `packages/shell/components/layout/Sidebar.tsx`

---

## 11) Practical Comparison Guidance For Scrum

When you compare this against your target architecture/spec, use this split:

- **Implemented and usable now**: task operations (list/board/detail), approvals queue actions, reviewer decision route, analytics/reviews data fetch scaffolding.
- **Implemented but not fully hardened**: fallback-heavy API routing, partial state handling, mixed static/dynamic metric cards.
- **Pending for full alignment**: canonical route consistency across shell and HRMS, strict backend contract cleanup, full API-backed review/analytics create-export-edit workflows, and standardized frontend guard enforcement.

---

## 12) Backend handoff (for live API alignment)

See **`docs/JTS_BACKEND_DEVELOPER_REQUIREMENTS.md`** — endpoint paths the frontend calls, auth expectations, and what to send back from the backend team (OpenAPI, enums, sample payloads).
