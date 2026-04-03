# JTS Frontend API Implementation Audit

Last updated: 2026-04-02 (SLA: executive summary + breach acknowledge + `limit`; catalog `/api/jts` + `/api/v1` fallbacks; self-task `POST /tasks/self-tasks` path order)  
Scope: `packages/hrms-mfe` (client + page usage + proxy routes)  
Reference baseline: "JTS Frontend API Full Reference (Requests + Responses)"

---

## 1) Executive Summary

This audit maps the reference API catalog to current frontend implementation.

- Fully implemented sections:
  - Compat + Dashboard (`/jts`): complete
  - Core Task (`/jts/tasks`): complete
  - Collaboration (`/jts/tasks/*`): complete at client level (partially wired in UI)
  - Subtasks: complete at client level (partially wired in UI)
  - Timer: complete
  - Recurrence rules: complete at client level (UI wiring not found)
  - Performance: complete at client level (UI wiring not found)
  - Notifications: complete at client level (UI wiring not found)
  - Internal analytics: complete at client level (UI wiring not found)
- Partially implemented:
  - Catalog/Admin (`/api/v1/jts/catalog/*`): tenants/org-nodes/employees are implemented; several catalog domains are not yet implemented in `jts-client`.
- Recently wired (see §3 cross-check):
  - Approvals: `getPendingApprovalsMe`, `getPendingApprovalsTenant` (tries `scope=tenant` / `all=true` / plain pending) on `app/tasks/approvals/page.tsx`.
  - SLA feed: `getSLAAlerts({ employeeId, limit })` vs `getSLAAlerts({ scope: 'tenant', limit })` (default limit 50, max 200), path preference `GET /jts/tasks/sla/alerts` then `/jts/sla/alerts`; optional `getSlaExecutiveSummary`, `acknowledgeSlaBreachEvent` on `app/sla/alerts/page.tsx` and founder console.
  - Task review decision screen: `getTaskQuality` / `updateTaskQuality` on `app/tasks/review/[id]/page.tsx`.
  - Notification inbox (non-JTS path): `getMyNotifications` → `GET /api/v1/notifications/me` in `components/Navbar.tsx`.

---

## 2) Source of Truth in Code

Primary API client:
- `packages/hrms-mfe/lib/api/jts-client.ts`

Primary usage locations:
- `packages/hrms-mfe/app/tasks/page.tsx`
- `packages/hrms-mfe/app/tasks/self/page.tsx`
- `packages/hrms-mfe/app/tasks/create/page.tsx`
- `packages/hrms-mfe/app/tasks/board/page.tsx`
- `packages/hrms-mfe/app/tasks/approvals/page.tsx` (`getPendingApprovals`, `getPendingApprovalsMe`, `getPendingApprovalsTenant`, approve/reject)
- `packages/hrms-mfe/app/tasks/analytics/page.tsx`
- `packages/hrms-mfe/app/tasks/reviews/page.tsx`
- `packages/hrms-mfe/app/tasks/review-queue/page.tsx` (`getTasks` with `status=PENDING_REVIEW`, role-scoped tabs)
- `packages/hrms-mfe/app/tasks/[id]/page.tsx`
- `packages/hrms-mfe/app/tasks/review/[id]/page.tsx` (review decision + quality GET/PUT)
- `packages/hrms-mfe/app/sla/alerts/page.tsx` (`getSLAAlerts` + optional `getSlaExecutiveSummary` / breach acknowledge; `lib/jts-sla-alerts-map.ts` for API row shape)
- `packages/hrms-mfe/components/jts/TaskDetailTabs.tsx`
- `packages/hrms-mfe/components/jts/WorkflowHintsCard.tsx` (reopen / cancel / **request due-date extension** → `requestTaskExtension`; used on task detail)
- `packages/hrms-mfe/components/Navbar.tsx` (notifications feed; not under `/jts`)
- `packages/hrms-mfe/app/my-workday/page.tsx`

Proxy/fallback infra:
- `packages/hrms-mfe/app/api/jts/[[...path]]/route.ts`

---

## 3) Section-wise Endpoint Coverage

Legend:
- `Implemented`: method exists in `jts-client`
- `Used`: called from at least one page/component in `app/*` or `components/*`
- `Missing`: not found in `jts-client`

### 3.1 Compat + Dashboard APIs (`/api/jts`, `/jts`)

| Endpoint | Client method | Implemented | Used | Where used |
|---|---|---:|---:|---|
| `POST /self-tasks` / `POST /tasks/self-tasks` | `createSelfTask()` (tries `/jts/tasks/self-tasks`, `/jts/self-tasks`, `/jts/tasks/self`) | Yes | Yes | `app/tasks/self/page.tsx` |
| `GET /self-tasks/my` | `getSelfTasksMy()` | Yes | Yes | `app/tasks/page.tsx` |
| `GET /tasks/my` | `getTasksMy()` | Yes | Yes | `app/tasks/page.tsx`, `app/tasks/create/page.tsx`, `app/tasks/board/page.tsx`, `app/my-workday/page.tsx` |
| `GET /tenant/current` | `getCurrentTenant()` | Yes | No direct usage found | - |
| `GET /approvals/pending` | `getPendingApprovals(approverId)` | Yes | Yes | `app/tasks/approvals/page.tsx` (my queue) |
| `GET /approvals/pending` (tenant / fallback paths) | `getPendingApprovalsTenant()` | Yes | Yes | `app/tasks/approvals/page.tsx` (admin/HR **All pending** tab) |
| `GET /approvals/pending/me` (and fallbacks) | `getPendingApprovalsMe()` | Yes | Yes | `app/tasks/approvals/page.tsx` when JWT approver id missing |
| `POST /approvals/:approvalId/approve` | `approveTask()` | Yes | Yes | `app/tasks/approvals/page.tsx` |
| `POST /approvals/:approvalId/reject` | `rejectTaskApproval()` | Yes | Yes | `app/tasks/approvals/page.tsx` |
| `GET /analytics` | `getAnalytics()` | Yes | Yes | `app/tasks/analytics/page.tsx` |
| `GET /reviews` | `getReviews(filters?)` optional query (e.g. `employeeId`) | Yes | Yes | `app/tasks/reviews/page.tsx` (role scope: admin/HR all, manager team, employee self) |

Status: **compat dashboard surface implemented** (extra client helpers: `getPendingApprovalsTenant`, `getPendingApprovalsMe` above baseline table)

---

### 3.2 Core Task APIs (`/api/jts/tasks`, `/api/v1/tasks`, `/jts/tasks`)

All listed endpoints are implemented in `jts-client`:

- `POST /` -> `createTask()`
- `GET /` -> `getTasks()`
- `GET /sla/alerts` -> `getSLAAlerts(employeeId?)` **or** `getSLAAlerts({ employeeId, teamId, scope?: 'tenant', limit?: number })` (queries always include `limit`, default 50, max 200; tries `/jts/tasks/sla/alerts` then `/jts/sla/alerts`)
- `GET /sla/executive-summary` (and task-prefixed variant) -> `getSlaExecutiveSummary()` (optional; used on SLA alerts oversight + founder console when backend returns data)
- `PATCH /sla/breach-events/:logId/acknowledge` (and task-prefixed variant) -> `acknowledgeSlaBreachEvent(logId)` when UI has `breachLogId`
- `GET /workday/:workdayId` -> `getWorkdayTasks()`
- `GET /summary/me` + `GET /summary/:employeeId` -> `getTaskSummary()`
- `GET /:id/sla` -> `getSLAStatus()`
- `GET /:id/activities` -> `getTaskTimeline()`
- `POST /:id/start` -> `startTask()`
- `POST /:id/submit-review` -> `submitTaskForReview()`
- `POST /:id/reopen` -> `reopenTask()`
- `POST /:id/cancel` -> `cancelTask()`
- `POST /:id/block` -> `blockTask()`
- `POST /:id/unblock` -> `unblockTask()`
- `POST /:id/reassign` -> `reassignTask()`
- `PUT /:id` -> `updateTask()`
- `DELETE /:id` -> `deleteTask()`
- `POST /:id/complete` -> `completeTask()`
- `POST /:id/accept` -> `acceptTask()`
- `POST /:id/reject` -> `rejectTask()`
- `POST /:id/rate` -> `rateTask()`
- `PATCH /:id/status` -> `patchTaskStatus()`
- `GET /:id` -> `getTask()`

Usage is spread across:
- `app/tasks/[id]/page.tsx`
- `app/tasks/board/page.tsx`
- `app/tasks/create/page.tsx`
- `app/tasks/page.tsx`
- `app/my-workday/page.tsx`
- `app/sla/alerts/page.tsx` (employee: `employeeId` query; admin/HR/manager: `scope=tenant` then unscoped fallback)
- `app/tasks/founder-console/page.tsx` (`getSLAAlerts({ limit: 50 })` + optional `getSlaExecutiveSummary`)

Status: **23/23 implemented** (plus `getSLAAlerts` query-shape variants for tenant vs self)

---

### 3.3 Collaboration APIs

| Endpoint | Client method | Implemented | Used | Where used |
|---|---|---:|---:|---|
| `GET /approvals/pending/me` | `getPendingApprovalsMe()` | Yes | Yes | `app/tasks/approvals/page.tsx` (fallback when no 24-char approver id) |
| `PATCH /approvals/:approvalId` | `patchApproval()` | Yes | No direct usage found | - |
| `GET /:taskId/reviews` | `getTaskReviews()` | Yes | No direct usage found | - |
| `POST /:taskId/reviews` | `postTaskReviewDecision()` | Yes | Yes | `app/tasks/review/[id]/page.tsx` |
| `GET /:taskId/comments` | `getTaskComments()` | Yes | Yes | `components/jts/TaskDetailTabs.tsx`, `app/tasks/review/[id]/page.tsx` |
| `POST /:taskId/comments` | `postTaskComment()` | Yes | Yes | `components/jts/TaskDetailTabs.tsx` |
| `GET /:taskId/attachments` | `getTaskAttachments()` | Yes | Yes | `components/jts/TaskDetailTabs.tsx`, `app/tasks/[id]/page.tsx`, `app/tasks/review/[id]/page.tsx` |
| `POST /:taskId/attachments/presign-upload` | `presignTaskAttachment()` | Yes | No direct usage found | - |
| `GET /:taskId/attachments/:attachmentId/presign-download` | `presignTaskAttachmentDownload()` | Yes | No direct usage found | - |
| `POST /:taskId/attachments` | `addTaskAttachment()` | Yes | No direct usage found | - |
| `GET /:taskId/quality` | `getTaskQuality()` | Yes | Yes | `app/tasks/review/[id]/page.tsx` |
| `PUT /:taskId/quality` | `updateTaskQuality()` | Yes | Yes | `app/tasks/review/[id]/page.tsx` (before submit review decision when form has scores/remarks) |
| `GET /:taskId/approvals` | `getTaskApprovals()` | Yes | No direct usage found | - |
| `POST /:taskId/approvals` | `requestTaskExtension()` | Yes | Yes | `components/jts/WorkflowHintsCard.tsx` (task detail: **Request due-date extension**); rendered from `app/tasks/[id]/page.tsx` |

Status: **14/14 implemented**; remaining UI gaps: presign upload/download attachments, `getTaskReviews` list tab, `patchApproval`, `getTaskApprovals` detail strip, and any other `POST /:taskId/approvals` payloads beyond extension requests.

---

### 3.4 Subtask APIs

| Endpoint | Client method | Implemented | Used |
|---|---|---:|---:|
| `GET /:id/subtasks` | `getTaskSubtasks()` | Yes | Yes |
| `POST /:id/subtasks` | `createTaskSubtask()` | Yes | No direct usage found |
| `PATCH /:id/subtasks/:subtaskId/status` | `patchTaskSubtaskStatus()` | Yes | No direct usage found |

Used in:
- `app/tasks/[id]/page.tsx`
- `components/jts/TaskDetailTabs.tsx`
- `app/tasks/review/[id]/page.tsx` (read path via task detail flow)

Status: **3/3 implemented**

---

### 3.5 Timer APIs

All listed timer endpoints are implemented:

- `POST /tasks/:id/timer/start` -> `startTimer()`
- `POST /tasks/:id/timer/stop` -> `stopTimer()`
- `POST /tasks/:id/timer/pause` -> `pauseTimer()`
- `GET /tasks/:id/timer` -> `getTaskTimer()`
- `GET /tasks/:id/timer/sessions` -> `getTaskTimerSessions()`
- `GET /active` / `GET /timers/active` -> `getActiveTimer()` (fallback paths)

Used in:
- `app/tasks/[id]/page.tsx`
- `components/jts/TaskDetailTabs.tsx`
- `app/my-workday/page.tsx`

Status: **7/7 implemented**

---

### 3.6 Catalog/Admin APIs

Implemented subset (each method tries **`/api/jts/catalog/...`** then **`/api/v1/jts/catalog/...`** via `fetchCatalogJson`):
- Tenants:
  - `GET /tenants`, `GET /tenant/current`, `POST /tenants`, `PATCH /tenants/:id`
- Org nodes:
  - `GET /org-nodes`, `POST /org-nodes`, `PATCH /org-nodes/:id`, `DELETE /org-nodes/:id`
- Employees:
  - `GET /employees`, `POST /employees`, `POST /employees/bind-from-jwt`,
  - `PATCH /employees/:id/align-auth-code`,
  - `PUT /employees/:id/auth-user-link`,
  - `PATCH /employees/:id`, `DELETE /employees/:id`

Not implemented in `jts-client` (from reference list):
- Employee roles endpoints
- Task types endpoints
- SLA rules endpoints
- Escalation rules endpoints
- Self-task policies endpoints
- Shift schedules endpoints
- Reporting relationships endpoints
- Attendance mirror endpoints
- Audit/data-access logs endpoints

UI usage:
- No direct usage found in `app/*` for currently implemented catalog methods.

Status: **15/44 implemented**

---

### 3.7 Recurrence Rule APIs

Implemented:
- `GET /`, `POST /`, `GET /:id`, `PATCH /:id`, `DELETE /:id`

Methods:
- `getRecurrenceRules`, `createRecurrenceRule`, `getRecurrenceRule`, `patchRecurrenceRule`, `deleteRecurrenceRule`

Usage:
- No direct usage found in current hrms pages/components.

Status: **5/5 implemented**

---

### 3.8 Performance APIs

Implemented:
- `GET /metrics`, `GET /scores`, `POST /calculate-daily`
- `GET /reviews`, `POST /reviews`, `PATCH /reviews/:id`, `DELETE /reviews/:id`
- `POST /reviews/:reviewId/goals`, `GET /reviews/:reviewId/goals`
- `POST /reviews/:reviewId/acknowledge`
- `GET /alerts`, `POST /alerts`, `PATCH /alerts/:id/resolve`

Usage:
- No direct usage found in current hrms pages/components.

Status: **13/13 implemented**

---

### 3.9 Notification APIs

Implemented:
- `GET /`, `GET /health`, `GET /me`
- `PATCH /:id/read`, `PATCH /me/read-all`
- `GET /preferences/me`, `PUT /preferences/me`
- `POST /dispatch`, `POST /process-queues`
- `GET /providers/health`, `POST /test-email`

Usage:
- `GET /me` → `getMyNotifications()` used in `components/Navbar.tsx` (inbox dropdown + unread badge). Path: `/api/v1/notifications/me` (same client module; not prefixed with `/jts`).

Status: **11/11 implemented** (at least **GET /me** wired in Navbar; other notification admin APIs still unused in HRMS MFE UI)

---

### 3.10 Internal Analytics API

Implemented:
- `GET /tenant-analytics` -> `getInternalTenantAnalytics()`

Usage:
- No direct usage found in current hrms pages/components.

Status: **1/1 implemented**

---

## 4) Usage Hotspots (What UI Actually Relies On Today)

Most actively used APIs by current screens:

- Task list + self task list + task summary:
  - `getTasks`, `getTasksMy`, `getSelfTasksMy`, `getTaskSummary`
- Task lifecycle:
  - `startTask`, `completeTask`, `acceptTask`, `rejectTask`, `patchTaskStatus`
- Approvals:
  - `getPendingApprovals`, `getPendingApprovalsMe`, `getPendingApprovalsTenant`, `approveTask`, `rejectTaskApproval`
- Review queue (**`/tasks/review-queue`**):
  - `getTasks({ status: 'PENDING_REVIEW', reviewerEmployeeId? })` (+ client-side manager team filter for team tab)
- Review queue detail (**`/tasks/review/[id]`**):
  - `postTaskReviewDecision`, `getTaskQuality`, `updateTaskQuality`, `getTaskComments`, `getTaskAttachments`, `getTaskSubtasks`, `getTaskTimeline`, `getTask`
- SLA dashboard (**`/sla/alerts`**):
  - `getSLAAlerts({ employeeId, limit })` or `getSLAAlerts({ scope: 'tenant', limit })` / unscoped fallback; `getSlaExecutiveSummary`; `acknowledgeSlaBreachEvent` when `breachLogId` present
- In-app notification list (bell):
  - `getMyNotifications` → `/api/v1/notifications/me`
- Comments + attachments (read) in detail tabs:
  - `getTaskComments`, `postTaskComment`, `getTaskAttachments`
- Timer:
  - `startTimer`, `pauseTimer`, `stopTimer`, `getTaskTimerSessions`

---

## 5) Gaps vs "Top 10 Immediate Frontend Tasks" in reference doc

Current state against that checklist:

1. `GET /:taskId/reviews` integration -> **Implemented in client**, **not wired to page UI**
2. `GET /:taskId/approvals` integration -> **Implemented in client**, **not wired to page UI**
3. attachment download flow (presign-download) -> **Implemented in client**, **no page wiring found**
4. finalize upload `POST /:taskId/attachments` -> **Implemented in client**, **no page wiring found**
5. quality APIs -> **Wired** on `app/tasks/review/[id]/page.tsx` (`getTaskQuality` / `updateTaskQuality`); not duplicated on generic task detail unless added later
6. subtask mutations -> **Implemented in client**, **no page wiring found**
7. compat fetches -> **Implemented and actively used**
8. centralized business error mapping -> **Partially addressed** (`formatJtsApiErrorMessage`), but broad business-code UX mapping still limited
9. query invalidation finalization -> **Partially present**, not audited comprehensively per mutation
10. throttled polling/retry policy -> **Partially present**, no unified policy doc/mechanism found

---

## 6) Notes

- Coverage numbers above represent frontend implementation in `jts-client`, not backend availability in each tenant environment.
- Some APIs are implemented with fallback paths (`tryFetchJson`) for compatibility across deployments.
- For production rollout, high-priority next step is wiring unused-but-implemented collaboration endpoints into task detail UI.

---

## 7) Task Board Functional Coverage (`/tasks/board`)

Board page: `packages/hrms-mfe/app/tasks/board/page.tsx`

### Current board behavior (enhanced)

- Scope:
  - Employee view: backend-owned `getTasksMy(...)`
  - Non-employee/admin view: tenant-wide `getTasks(...)`
- Filters now applied on board:
  - Search text (`search`)
  - Priority (`priority`)
  - Employee filter (`employeeId`)
  - Department filter (client-side via employee directory map)
  - Pending-only toggle (client-side; hides terminal statuses)
- Card-level visibility:
  - Assignee name (already present)
  - Assignee department (shown under assignee when resolvable)
- Monitoring summary cards (top of board):
  - Total
  - Pending (non-terminal)
  - In Progress
  - Review/Blocked (blocked + pending approval + pending review)
  - Done

### Endpoints used by board

- `GET /tasks/my` -> employee-scoped board data
- `GET /tasks` -> tenant-wide board data
- `POST /tasks` -> create task from board modal
- `PUT /tasks/:id` -> edit task + move status flow
- `DELETE /tasks/:id` -> task deletion

### Practical admin use-case now supported

- "Which employee is working on which task":
  - Board card shows assignee
  - Employee and department filters narrow ownership quickly
- "Overall pending tasks":
  - Pending-only toggle and summary cards highlight active workload
- "Cross-tenant operations":
  - Admin/non-employee board fetches tenant-wide tasks instead of self-only

---

## 8) Endpoint → UI wiring cross-check (verified in repo)

Use this table to confirm the **intended** route in `jts-client` matches the **screen** that calls it.

| Client method | HTTP (via proxy base) | Primary UI surface |
|---|---|---|
| `getTasks` + filters | `GET /jts/tasks?...` | Board, lists, **review-queue** (`PENDING_REVIEW`), analytics, etc. |
| `getPendingApprovals` | `GET /jts/approvals/pending?approverId=` | **Approvals** → My queue |
| `getPendingApprovalsMe` | `GET /jts/approvals/pending/me` (fallback `/pending`) | **Approvals** when approver object id missing |
| `getPendingApprovalsTenant` | `GET .../pending?scope=tenant` → fallbacks | **Approvals** → All pending / By approver (admin/HR) |
| `approveTask` / `rejectTaskApproval` | `POST /jts/approvals/:id/approve` \| `/reject` | **Approvals** |
| `getSLAAlerts` | `GET /jts/tasks/sla/alerts` then `/jts/sla/alerts` (+ `limit`, `employeeId`, `scope=tenant`) | **`/sla/alerts`**, founder console |
| `getSlaExecutiveSummary` | `GET /jts/tasks/sla/executive-summary` (fallback `/jts/sla/executive-summary`) | **`/sla/alerts`** (oversight), founder console |
| `acknowledgeSlaBreachEvent` | `PATCH .../breach-events/:id/acknowledge` (task + legacy paths) | **`/sla/alerts`** when row has `breachLogId` |
| `getMyNotifications` | `GET /api/v1/notifications/me` | **Navbar** bell dropdown |
| `getTaskQuality` / `updateTaskQuality` | `GET/PUT /jts/tasks/:id/quality` | **`/tasks/review/[id]`** |
| `postTaskReviewDecision` | `POST /jts/tasks/:id/reviews` | **`/tasks/review/[id]`** |

**Note:** Actual query strings depend on backend support (e.g. `scope=tenant` for company-wide approvals/SLA). Fallbacks in `jts-client` exist where multiple path variants are tried.

