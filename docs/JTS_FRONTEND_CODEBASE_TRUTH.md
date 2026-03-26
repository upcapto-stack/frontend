# JTS Frontend Truth (Codebase-Only)

Date: 2026-03-25  
Repo: `hrms-frontend`  
Scope reviewed: `packages/hrms-mfe`, `packages/shell`, `packages/shared`

This document is based only on current code in the repository. It does not rely on external notes/chat assumptions.

## 0) Workspace presence (verified in this repo)

The following directories **do exist in this workspace** (and were inspected):

- `packages/hrms-mfe/app/tasks/**`
- `packages/hrms-mfe/app/api/jts/**`
- `packages/shell/**`
- `packages/shared/**`

---

## 1) What is implemented right now

### 1.1 HRMS JTS pages (all present)

Under `packages/hrms-mfe/app/tasks`, these pages exist:

- `page.tsx` (`/tasks`) - task list, filters, summary cards, table/cards view.
- `create/page.tsx` (`/tasks/create`) - create task form.
- `board/page.tsx` (`/tasks/board`) - kanban board with create/edit/move/delete.
- `[id]/page.tsx` (`/tasks/:id`) - task detail workspace.
- `approvals/page.tsx` (`/tasks/approvals`) - pending approvals list with approve/reject.
- `review-queue/page.tsx` (`/tasks/review-queue`) - reviewer queue.
- `review/[id]/page.tsx` (`/tasks/review/:id`) - review decision screen.
- `reviews/page.tsx` (`/tasks/reviews`) - reviews listing UI.
- `analytics/page.tsx` (`/tasks/analytics`) - analytics dashboard.
- `founder-console/page.tsx` (`/tasks/founder-console`) - SLA alerts + critical tasks.
- `policy/page.tsx` (`/tasks/policy`) - informational policy/config guidance page.

### 1.2 JTS API client is centralized

`packages/hrms-mfe/lib/api/jts-client.ts` is the main API layer. It includes methods for:

- Task CRUD, lifecycle, timer, comments, attachments, subtasks, approvals, reviews, analytics, SLA.
- Canonical current paths include:
  - `/jts/tasks`, `/jts/tasks/:id`
  - `/jts/tasks/:id/status`
  - `/jts/tasks/:id/activities` (timeline source)
  - `/jts/tasks/workday/:workdayId`
  - `/jts/tasks/:taskId/reviews`
  - `/jts/tasks/:taskId/attachments/presign-upload`
  - `/jts/approvals/pending?approverId=...`
  - `/jts/analytics`

### 1.3 Role-based JTS navigation is implemented (HRMS + Shell)

- Shared role tiering logic: `packages/shared/src/lib/hrms-nav-access.ts`
  - tiers: `employee < manager < hr < admin`
- HRMS JTS nav filtering:
  - `packages/hrms-mfe/components/Sidebar.tsx`
  - `packages/hrms-mfe/components/jts/JtsHubNav.tsx`
- Shell JTS nav filtering mirrors HRMS:
  - `packages/shell/utils/jts-shell-nav.ts`
  - `packages/shell/components/layout/Sidebar.tsx`
- Employee task links in Shell include `?view=employee` for task routes.

---

## 2) Current backend contract behavior encoded in frontend

These are explicit in code right now:

- Review decision mapping (`packages/hrms-mfe/lib/api/jts-client.ts`):
  - UI `APPROVE` -> API `status: APPROVED`
  - UI `REJECT` and `REQUEST_CHANGES` -> API `status: REWORK_REQUIRED`
  - Sends both `notes` and `remarks` keys when text exists.

- Extension request flow (`packages/hrms-mfe/lib/api/jts-client.ts`):
  - Uses `POST /jts/tasks/:id/approvals`
  - Sends:
    - `approvalType` and `approval_type`
    - optional `approverEmployeeId` and `approver_employee_id`
    - `payload.requestedDueAt`, `payload.reason`
  - Caller currently passes approver from session in `packages/hrms-mfe/components/jts/WorkflowHintsCard.tsx`.

- Force-complete and bulk are hard-disabled in client:
  - `forceCompleteTask()` throws: "not available in backend v1..."
  - `bulkTasks()` throws: "out of scope in backend v1..."

- Approvals pending server filter:
  - `getPendingApprovals(approverId, options?)` **ignores** `options` and only sends `approverId` in query.
  - `approvalType` is not sent to server; UI filters locally (`packages/hrms-mfe/app/tasks/approvals/page.tsx`).

---

## 2.1) Claim-vs-code “loopholes” check (resolved by current code)

These items have been cross-checked against the current repository code:

- **Repo scope mismatch claim**: false for this workspace. `packages/hrms-mfe/app/tasks/**`, `packages/hrms-mfe/app/api/jts/**`, `packages/shell/**`, `packages/shared/**` are present.
- **`forceCompleteTask()`**: hard-disabled (throws) in `packages/hrms-mfe/lib/api/jts-client.ts`.
- **Extension approval keys**: sends both `approvalType` and `approval_type`; and both `approverEmployeeId` and `approver_employee_id` when available.
- **Approvals pending query**: does not send `approvalType` (options param is ignored by design).
- **Review text fields**: sends both `notes` and `remarks` (same text) when provided.

## 3) Error handling and normalization (current state)

### 3.1 API response normalization

`packages/hrms-mfe/lib/api/jts-response.ts` supports mixed payload forms:

- raw arrays
- `{ data: ... }`
- some nested keys (`events`, `comments`, `attachments`, `sessions`, etc.)

This is intentionally tolerant to schema variations.

### 3.2 API error normalization

`packages/hrms-mfe/lib/api/jts-error.ts`:

- Parses `code`, `message`, fallback `error`.
- Builds user-facing message for prod/dev.
- Wired into `jts-client.ts` (`safeErrorMessage` delegates to `formatJtsApiErrorMessage`).

Unit tests exist:

- `packages/hrms-mfe/lib/api/__tests__/jts-error.test.ts`

---

## 4) Analytics implementation truth

### 4.1 UI and parser

- Dashboard page: `packages/hrms-mfe/app/tasks/analytics/page.tsx`
- Parser: `packages/hrms-mfe/lib/jts-analytics-v1.ts`

Parser output includes:

- `overall`
- `byDepartment`
- `byStatus`
- `trends` (`ratings`, `tasksCompleted`, `onTimeCompletion`, `monthlyPerformance`)
- `openAlerts`

UI now renders:

- overall cards
- trend charts
- monthly performance chart
- by-status list
- open alerts list
- by-department section

Unit test exists:

- `packages/hrms-mfe/lib/__tests__/jts-analytics-v1.test.ts`

### 4.2 Analytics query params currently sent

From `app/tasks/analytics/page.tsx`:

- `timeRange`
- optional `department`
- optional `teamId`

---

## 5) Proxy/API route layer truth

Under `packages/hrms-mfe/app/api/jts`:

- Specific route handlers exist:
  - `tasks/route.ts`
  - `tasks/[id]/route.ts`
  - `tasks/[id]/status/route.ts`
  - `tasks/[id]/timer/route.ts`
  - `tasks/[id]/timer/start/route.ts`
  - `tasks/[id]/timer/stop/route.ts`
  - `self-tasks/route.ts`
- Fallback catch-all exists:
  - `[[...path]]/route.ts`

Important observed behavior:

- Specific routes still try multiple backend URL variants in some handlers.
- Catch-all forwards unknown JTS routes and returns best available response/status.
- Status route normalizes aliases to canonical statuses before forwarding.

---

## 6) UI completeness by area (purely from code)

### 6.1 Fully data-backed flows (API-calling)

- Task list/load: `app/tasks/page.tsx`
- Task create: `app/tasks/create/page.tsx`
- Board CRUD + move: `app/tasks/board/page.tsx`
- Task detail fetch + timer + completion actions: `app/tasks/[id]/page.tsx`
- Review queue and review submit: `app/tasks/review-queue/page.tsx`, `app/tasks/review/[id]/page.tsx`
- Approvals pending + approve/reject: `app/tasks/approvals/page.tsx`
- Founder console data pulls: `app/tasks/founder-console/page.tsx`
- Analytics load: `app/tasks/analytics/page.tsx`

### 6.2 Areas that are intentionally partial/scaffolded in UI

- Reviews export is explicitly not wired to backend yet:
  - `app/tasks/reviews/page.tsx` shows export modal text: export unavailable until backend endpoint exists.
- Several JTS components intentionally show defensive backend-dependent toasts, for example:
  - `TaskDetailTabs.tsx` for submit-review/block/unblock/comments
  - `WorkflowHintsCard.tsx` for reopen/cancel/extension failures

These messages are present in code to handle backend endpoint absence or mismatch gracefully.

---

## 7) Gaps still not solvable by frontend alone

Based on current frontend code, these remain backend/QA controlled:

- Server-wide strict single error schema consistency (frontend currently normalizes mixed shapes).
- Live environment validation of all critical JTS flows.
- Product/backend yes/no on v2 comeback endpoints (`force-complete`, bulk API shape).

---

## 8) Scrum-ready check summary

Use this as immediate status:

- JTS page surface in HRMS: **implemented** (11 task routes).
- JTS role-based nav (HRMS + Shell): **implemented**.
- Core JTS API integration: **implemented** via `jts-client`.
- Error/parser hardening for mixed backend payloads: **implemented**.
- Analytics v1 parser + UI sections: **implemented**.
- Unit tests for new parser/error normalizers: **implemented**.
- Backend schema unification / live QA sign-off: **pending outside frontend codebase**.

