# JTS API contract — v1 (HRMS MFE)

**Version:** 1.0.0  
**Release date:** 2026-03-25  
**Audience:** frontend (`packages/hrms-mfe`), backend (jts-service), QA  

This document is the **versioned contract** the HRMS MFE implements against. Path prefix in browser: same-origin **`/api`** → e.g. `GET /api/jts/tasks` (proxy forwards to jts-service).

---

## Backward compatibility

- **v1.0.0**: Baseline. No prior versioned doc in this repo; breaking assumptions are listed under “Deprecations / not in v1”.

## Deprecations / not in v1

| Item | Status | Replacement |
|------|--------|-------------|
| `POST .../force-complete` | Not in v1 | `POST .../complete` |
| `POST .../extension-requests` | Not in v1 | `POST .../tasks/:taskId/approvals` with `EXTENSION_APPROVAL` |
| `POST .../tasks/bulk` | Out of scope v1 | Sequential calls / UI batch |
| `GET .../tasks/:id/timeline` | Not mounted v1 | `GET .../tasks/:id/activities` |
| `GET .../workday/:id/tasks` | Not canonical v1 | `GET .../tasks/workday/:workdayId` |
| `approvalType` on `GET .../approvals/pending` | Not server-filtered v1 | Client-side filter on response rows |

## v2 candidates (explicitly undecided)

- **`force-complete`**: product/backend decision required before re-enabling client.
- **`tasks/bulk`**: product/backend decision + partial-success schema required.

---

## Auth & tenant

- **Authorization:** `Bearer <access_token>` required on all JTS calls from the MFE.
- **`X-Tenant-Id`:** Sent when JWT parses a tenant; must match JWT `tenant_id` on backend.
- **Cookies:** Not required for JTS v1 (JWT only).

---

## Target error shape (frontend normalizer ready)

Backend is moving to a single shape. Until enforced everywhere, the MFE parses **fallbacks** (`message`, `error`, `code`).

**Target (non-2xx):**

```json
{
  "success": false,
  "code": "STRING_CODE",
  "message": "Human readable summary",
  "details": []
}
```

Frontend helper: `packages/hrms-mfe/lib/api/jts-error.ts` (`formatJtsApiErrorMessage`).

---

## Endpoints & samples (v1)

### 1) Create task

`POST /api/jts/tasks`

```json
{
  "title": "Cycle count — Aisle 3",
  "description": "Verify SKUs against system",
  "priority": "HIGH",
  "assignedToEmployeeId": "emp-uuid-1",
  "typeId": "type-uuid-optional",
  "dueAt": "2026-03-28T18:00:00.000Z",
  "requiresReview": true,
  "requiresEvidence": false,
  "requiresTimer": true,
  "reviewerEmployeeId": "emp-uuid-2",
  "dependencyTaskIds": ["task-uuid-a", "task-uuid-b"],
  "parentTaskId": "task-uuid-parent-optional"
}
```

### 2) Review submit

`POST /api/jts/tasks/:taskId/reviews`

- `status`: **`APPROVED`** | **`REWORK_REQUIRED`** only.
- UI mapping: **Approve** → `APPROVED`. **Reject** and **Request changes** → **`REWORK_REQUIRED`** (distinction is **notes/remarks** only).

```json
{
  "status": "REWORK_REQUIRED",
  "notes": "Please add photos of the count sheet",
  "remarks": "Please add photos of the count sheet",
  "rating": 4
}
```

MFE sends both `notes` and `remarks` when the user enters text (backend may read either).

### 3) Extension approval (replaces extension-requests)

`POST /api/jts/tasks/:taskId/approvals`

```json
{
  "approvalType": "EXTENSION_APPROVAL",
  "approval_type": "EXTENSION_APPROVAL",
  "approverEmployeeId": "emp-uuid-approver",
  "approver_employee_id": "emp-uuid-approver",
  "payload": {
    "requestedDueAt": "2026-04-05T18:00:00.000Z",
    "reason": "Blocked waiting for stocktake sign-off"
  }
}
```

MFE duplicates camelCase + snake_case keys for **approval type** and **approver id** where applicable.

### 4) Presign upload

`POST /api/jts/tasks/:taskId/attachments/presign-upload`

```json
{
  "fileName": "evidence.jpg",
  "contentType": "image/jpeg",
  "isEvidence": true
}
```

Example success (shape may vary; unwrap `data` if present):

```json
{
  "success": true,
  "data": {
    "uploadUrl": "https://s3.example.com/presigned",
    "fileUrl": "https://cdn.example.com/tenant/task/evidence.jpg",
    "attachmentId": "att-uuid"
  },
  "meta": {}
}
```

### 5) Approvals pending

`GET /api/jts/approvals/pending?approverId=<employeeId>`

- Query **`approvalType` is not applied server-side in v1**; do not rely on it for filtering.

Example row (illustrative):

```json
{
  "id": "appr-uuid",
  "taskId": "task-uuid",
  "approverEmployeeId": "emp-uuid",
  "status": "PENDING",
  "approvalType": "EXTENSION_APPROVAL",
  "payload": { "requestedDueAt": "2026-04-01T00:00:00.000Z", "reason": "Need 2 days" },
  "createdAt": "2026-03-25T10:00:00.000Z"
}
```

### 6) Analytics

`GET /api/jts/analytics?timeRange=180d&department=Sales&teamId=team-1`

**Frozen `data` object keys:**

```json
{
  "success": true,
  "data": {
    "overall": {
      "avgRating": 4.2,
      "totalReviews": 120,
      "completedTasks": 540,
      "pendingTasks": 42,
      "onTimeCompletion": 87
    },
    "byDepartment": [
      {
        "name": "Sales",
        "avgRating": 4.1,
        "tasksCompleted": 200,
        "tasksPending": 12,
        "onTime": 85
      }
    ],
    "byStatus": [
      { "status": "IN_PROGRESS", "count": 30 },
      { "status": "PENDING_REVIEW", "count": 8 }
    ],
    "trends": {
      "ratings": [4.0, 4.1, 4.2],
      "tasksCompleted": [40, 52, 61],
      "onTimeCompletion": [82, 85, 87],
      "monthlyPerformance": [
        { "date": "2026-01-01", "score": 78 },
        { "date": "2026-02-01", "score": 81 }
      ]
    },
    "openAlerts": [
      { "taskId": "task-uuid", "message": "SLA warning", "severity": "WARN" }
    ]
  },
  "meta": {}
}
```

Frontend normalizer: `packages/hrms-mfe/lib/jts-analytics-v1.ts` (`normalizeJtsAnalyticsV1`).

---

## Changelog

### 1.0.0 (2026-03-25)

- Initial published v1 contract for HRMS MFE.
- Documented review status mapping, extension-via-approvals, analytics freeze, non-v1 endpoints.

---

## Frontend test fixtures

Parser unit tests: `packages/hrms-mfe/lib/**/__tests__/*` (run `pnpm --filter hrms-mfe test`).
