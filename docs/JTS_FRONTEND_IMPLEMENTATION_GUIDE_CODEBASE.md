# JTS Frontend Developer Implementation Guide (Codebase-Aligned)

**Date:** 2026-03-25  
**Audience:** frontend engineers integrating JTS in HRMS/Shell  
**Evidence basis:** repository code only (no external assumptions)

This guide describes the **actual integration surface implemented in this repo**.

---

## 1) Integration entry points (code references)

- **Primary client (all JTS calls):** `packages/hrms-mfe/lib/api/jts-client.ts`
- **Response normalization:** `packages/hrms-mfe/lib/api/jts-response.ts`
- **Error normalization:** `packages/hrms-mfe/lib/api/jts-error.ts`
- **Analytics normalization:** `packages/hrms-mfe/lib/jts-analytics-v1.ts`

---

## 2) Base URL / proxy model (as implemented)

In browser mode the client builds a base URL of **`/api`** and calls paths like **`/jts/...`**, i.e.:

- Browser calls: `GET /api/jts/tasks` (via base `/api` + endpoint `/jts/tasks`)

Implementation: `packages/hrms-mfe/lib/api/jts-client.ts` (`getJtsBaseUrl`, `fetchJson`).

---

## 3) Auth headers (as implemented)

The client sets headers when a token exists:

- `Authorization: Bearer <token>`
- `X-Tenant-Id: <tenantId>` (derived from JWT via shared tenant resolver)

Implementation: `packages/hrms-mfe/lib/api/jts-client.ts` (`buildHeaders`).

---

## 4) Canonical endpoint map (what the client actually calls)

Below are the endpoints used by `jtsClient` today.

### 4.1 Tasks core

- `GET /api/jts/tasks`  (client: `getTasks`)
- `POST /api/jts/tasks` (client: `createTask`)
- `GET /api/jts/tasks/:id` (client: `getTask`)
- `PUT /api/jts/tasks/:id` (client: `updateTask`)
- `DELETE /api/jts/tasks/:id` (client: `deleteTask`)
- `PATCH /api/jts/tasks/:id/status` (client: `patchTaskStatus`)

### 4.2 Lifecycle actions

- `POST /api/jts/tasks/:id/accept` (client: `acceptTask`)
- `POST /api/jts/tasks/:id/reject` (client: `rejectTask`)
- `POST /api/jts/tasks/:id/start` (client: `startTask`)
- `POST /api/jts/tasks/:id/complete` (client: `completeTask`)
- `POST /api/jts/tasks/:id/reopen` (client: `reopenTask`)
- `POST /api/jts/tasks/:id/cancel` (client: `cancelTask`)
- `POST /api/jts/tasks/:id/submit-review` (client: `submitTaskForReview`)
- `POST /api/jts/tasks/:id/block` (client: `blockTask`)
- `POST /api/jts/tasks/:id/unblock` (client: `unblockTask`)

### 4.3 Timeline / workday / summary

- Timeline (canonical in client): `GET /api/jts/tasks/:id/activities` (client: `getTaskTimeline`)
- Workday tasks (canonical in client): `GET /api/jts/tasks/workday/:workdayId` (client: `getWorkdayTasks`)
- Summary (client tries in order):
  - `GET /api/jts/tasks/summary/me?date=YYYY-MM-DD` (when `employeeId` is missing)
  - `GET /api/jts/tasks/summary/:employeeId?date=...` (when `employeeId` is present)

### 4.4 Comments / attachments / subtasks

- Comments:
  - `GET /api/jts/tasks/:taskId/comments` (client: `getTaskComments`)
  - `POST /api/jts/tasks/:taskId/comments` (client: `postTaskComment`)
- Attachments:
  - `GET /api/jts/tasks/:taskId/attachments` (client: `getTaskAttachments`)
  - Presign upload: `POST /api/jts/tasks/:taskId/attachments/presign-upload` (client: `presignTaskAttachment`)
  - **Not implemented in client:** `GET presign-download` wrapper (no `presign-download` method exists).
  - **Not implemented in client:** direct `POST /attachments` upload registration (upload is expected to use presign flow).
- Subtasks:
  - `GET /api/jts/tasks/:id/subtasks` (client: `getTaskSubtasks`)
  - Subtask status update endpoint is **not wrapped** in `jts-client` currently (UI displays subtasks; does not toggle via client method).

### 4.5 Timer

- `GET /api/jts/tasks/:id/timer` (client: `getTaskTimer`)
- `GET /api/jts/tasks/:id/timer/sessions` (client: `getTaskTimerSessions`)
- `POST /api/jts/tasks/:id/timer/start` (client: `startTimer`)
- `POST /api/jts/tasks/:id/timer/pause` (client: `pauseTimer`)
- `POST /api/jts/tasks/:id/timer/stop` (client: `stopTimer`)
- Active timer (client tries in order):
  - `GET /api/jts/active`
  - `GET /api/jts/timers/active`
  - The client may include `?employeeId=...`, but backend may ignore it; the client does not rely on server-side filtering.

### 4.6 Approvals + analytics + performance reviews list

- Pending approvals: `GET /api/jts/approvals/pending?approverId=...` (client: `getPendingApprovals`)
  - The `approvalType` argument is accepted for call-site compatibility but **not sent** (ignored in client).
- Approve: `POST /api/jts/approvals/:approvalId/approve` (client: `approveTask`)
- Reject: `POST /api/jts/approvals/:approvalId/reject` (client: `rejectTaskApproval`)
- Analytics: `GET /api/jts/analytics?...` (client: `getAnalytics`)
  - Client maps `range` -> `timeRange` for compatibility (see `mapAnalyticsParams`).
- Performance reviews list (non-task): `GET /api/jts/reviews` (client: `getReviews`)

---

## 5) Explicitly unsupported / disabled in this client

These methods exist but intentionally **reject**:

- `forceCompleteTask()` throws: “Force complete is not available in backend v1. Use completeTask instead.”
- `bulkTasks(...)` throws: “Bulk actions are out of scope in backend v1 …”

Implementation: `packages/hrms-mfe/lib/api/jts-client.ts`.

---

## 6) Review semantics (as implemented)

Task review submit uses:

- `POST /api/jts/tasks/:taskId/reviews`
- Backend accepted statuses assumed by client: `APPROVED` or `REWORK_REQUIRED`
- UI mapping in client:
  - `APPROVE` -> `APPROVED`
  - `REJECT` / `REQUEST_CHANGES` -> `REWORK_REQUIRED`

Text fields:

- Client sends both `notes` and `remarks` (same trimmed text) when provided.

Implementation: `packages/hrms-mfe/lib/api/jts-client.ts` (`postTaskReviewDecision`).

---

## 7) Extension approval flow (as implemented)

Deadline extension uses approvals endpoint:

- `POST /api/jts/tasks/:taskId/approvals`

Client sends:

- `approvalType` and `approval_type` (both)
- optional `approverEmployeeId` and `approver_employee_id` (both when available)
- `payload.requestedDueAt`, `payload.reason`

Implementation: `packages/hrms-mfe/lib/api/jts-client.ts` (`requestTaskExtension`) and caller wiring in `packages/hrms-mfe/components/jts/WorkflowHintsCard.tsx`.

---

## 8) Analytics parser contract (as implemented)

UI uses `normalizeJtsAnalyticsV1` which expects (and tolerates minor variants):

- `data.overall` keys: `avgRating`, `totalReviews`, `completedTasks`, `pendingTasks`, `onTimeCompletion`
- `data.byDepartment[]` keys: `name`, `avgRating`, `tasksCompleted`, `tasksPending`, `onTime`
- `data.byStatus[]`
- `data.trends` keys: `ratings`, `tasksCompleted`, `onTimeCompletion`, `monthlyPerformance[]`
- `data.openAlerts`

Implementation:

- Parser: `packages/hrms-mfe/lib/jts-analytics-v1.ts`
- UI: `packages/hrms-mfe/app/tasks/analytics/page.tsx`

---

## 9) Error handling (as implemented)

Backend error shapes are treated as **not strictly unified**; frontend normalizes:

- text: `message` first, else `error`
- optional: `code` (also `errorCode`)

Implementation: `packages/hrms-mfe/lib/api/jts-error.ts` + usage in `packages/hrms-mfe/lib/api/jts-client.ts`.

---

## 10) QA checklist (code-based)

To validate the integration as implemented, manually exercise these UI routes and confirm network calls match §4:

- `/tasks`, `/tasks/create`, `/tasks/board`, `/tasks/:id`
- `/tasks/approvals`, `/tasks/review-queue`, `/tasks/review/:id`
- `/tasks/analytics`, `/tasks/reviews`, `/tasks/founder-console`

And confirm:

- Review submit hits `POST /api/jts/tasks/:id/reviews`
- Extension request hits `POST /api/jts/tasks/:id/approvals`
- Analytics renders `byStatus` and `openAlerts` when present

