# JTS — Backend developer handoff (HRMS frontend contract)

This document lists what the **live JTS API** must expose (or align with) so the **HRMS MFE** (`packages/hrms-mfe`) can operate without fallbacks, guessing, or broken flows. Paths below are what **`jtsClient`** calls under the browser base **`/api`** (i.e. proxied as `/api/jts/...` → your upstream JTS service).

**Frontend source of truth for paths:** `packages/hrms-mfe/lib/api/jts-client.ts`  
**Proxy:** `packages/hrms-mfe/app/api/jts/**` (catch-all `[[...path]]` forwards most verbs).

---

## 1) Transport & auth (must match)

| Requirement | Notes |
|---------------|--------|
| **Bearer JWT** | `Authorization: Bearer <access_token>` on all calls when user is logged in. |
| **Tenant** | `X-Tenant-Id` derived from JWT (frontend sends when token parses). Backend must accept it. |
| **Cookies** | If you rely on **cookie-only** sessions, the **Next proxy** must forward `Cookie` to upstream; otherwise same-origin `/api/jts` calls will 401. Confirm with DevOps. |
| **CORS** | Not needed for production if all traffic goes through HRMS same-origin `/api/jts`. Direct `NEXT_PUBLIC_JTS_API_URL` needs CORS. |
| **JSON** | Request/response `Content-Type: application/json` unless noted. |
| **Errors** | Prefer `{ "message": "..." }` or problem+json; avoid ambiguous **404** for “empty list” on **GET list** (frontend treats that as contract error in places). |

---

## 2) Task CRUD & list

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/jts/tasks` | List with query params (see §7). |
| POST | `/jts/tasks` | Create task; body = `CreateTaskDto` fields (see frontend `task.types.ts`). |
| GET | `/jts/tasks/:id` | Task detail; include `taskCode`, `assignedToEmployee`, `reviewerEmployee`, flags `requiresReview`, `requiresEvidence`, `requiresTimer`, `dependencyTaskIds`, `isBlocked`, `blockedReason`, `escalationLevel` when applicable. |
| PUT | `/jts/tasks/:id` | Partial/full update per `UpdateTaskDto`. |
| DELETE | `/jts/tasks/:id` | Delete task. |

**Summary (dashboard cards):** one of these must work (frontend tries in order):

- GET `/jts/tasks/summary/me?date=YYYY-MM-DD`
- GET `/jts/tasks/summary/:employeeId?date=...`
- GET `/jts/tasks/summary?date=...&employeeId=...`

Response shape: counts `total`, `completed`, `inProgress` / `in_progress`, `pending`, `slaBreached` / `sla_breached` (frontend normalizes).

---

## 3) Lifecycle & status

| Method | Path | Body |
|--------|------|------|
| POST | `/jts/tasks/:id/accept` | — |
| POST | `/jts/tasks/:id/reject` | `{ "reason": string }` |
| POST | `/jts/tasks/:id/start` | — |
| POST | `/jts/tasks/:id/complete` | `{ "notes"?: string }` |
| PATCH | `/jts/tasks/:id/status` | `{ "status": "<TaskStatus>", "reason"?: string }` — **uppercase** canonical statuses. |
| POST | `/jts/tasks/:id/reopen` | `{ "reason"?: string }` |
| POST | `/jts/tasks/:id/cancel` | `{ "reason": string }` |
| POST | `/jts/tasks/:id/force-complete` | `{ "notes"?: string }` |
| POST | `/jts/tasks/:id/submit-review` | `{ "notes"?: string }` |
| POST | `/jts/tasks/:id/block` | `{ "reason": string }` |
| POST | `/jts/tasks/:id/unblock` | `{}` |
| POST | `/jts/tasks/:id/extension-requests` | `{ "requestedDueAt": ISO8601, "reason": string }` |

**Review decision** (frontend tries first path that returns 2xx):

- POST `/jts/tasks/:id/reviews`
- POST `/jts/tasks/:id/review`

Body: `{ "decision": "APPROVE" | "REJECT" | "REQUEST_CHANGES", "notes"?: string, "rating"?: number }`

---

## 4) Timer

| Method | Path |
|--------|------|
| GET | `/jts/tasks/:id/timer` |
| POST | `/jts/tasks/:id/timer/start` |
| POST | `/jts/tasks/:id/timer/pause` |
| POST | `/jts/tasks/:id/timer/stop` |
| GET | `/jts/tasks/:id/timer/sessions` |
| GET | `/jts/timer/active?employeeId=` **or** `/jts/active?employeeId=` **or** `/jts/timers/active?employeeId=` |

---

## 5) Subtasks, comments, attachments

| Method | Path |
|--------|------|
| GET | `/jts/tasks/:id/subtasks` |
| GET | `/jts/tasks/:id/comments` |
| POST | `/jts/tasks/:id/comments` |
| GET | `/jts/tasks/:id/attachments` |
| POST | `/jts/tasks/:id/attachments/presign` **or** `.../presign-upload` |

**Optional but needed for “full” checklist UX:** PATCH/PUT on subtask to toggle `completed` (exact path your service defines).

---

## 6) SLA & alerts

| Method | Path |
|--------|------|
| GET | `/jts/tasks/:id/sla` |
| GET | `/jts/sla/alerts?employeeId=&teamId=` — returns **array of tasks** or `{ data: Task[] }`. |

---

## 7) Approvals

| Method | Path |
|--------|------|
| GET | `/jts/approvals/pending?approverId=&approvalType=` (optional `approvalType`) |
| POST | `/jts/approvals/:approvalId/approve` |
| POST | `/jts/approvals/:approvalId/reject` |

Each approval should include **`approvalType`** and structured **`payload`** for extensions/reassignments (old/new due, old/new assignee ids).

---

## 8) Analytics & reviews

| Method | Path | Notes |
|--------|------|--------|
| GET | `/jts/analytics` | Optional query: `range`, `from`, `to` (frontend sends when UI filter changes — **please confirm param names** with your API). |
| GET | `/jts/analytics/overview` | Optional. |
| GET | `/jts/analytics/by-employee` | Optional. |
| GET | `/jts/analytics/by-team` | Optional. |
| GET | `/jts/analytics/by-task-type` | Optional. |
| GET | `/jts/reviews` | Performance reviews list; shape must match `parseReviewsFromApi` in `lib/jts-reviews-map.ts` or be adjusted there once. |

**Export:** not wired in UI until **GET** (or POST) export endpoint exists; agree on **CSV/Excel** URL + auth.

---

## 9) Timeline & workday

| Method | Path |
|--------|------|
| GET | `/jts/tasks/:id/timeline` **or** `/jts/tasks/:id/activities` |
| GET | `/jts/workday/:workdayId/tasks` |

Timeline events: include `type`, `at`, `actorEmployeeId`, `actorRole`, `payload` (object) when useful.

---

## 10) Bulk (optional)

| POST | `/jts/tasks/bulk` | `{ "action": string, "taskIds": string[], "payload"?: object }` |

---

## 11) What to send back to the frontend team

1. **OpenAPI/Swagger** URL or exported JSON for JTS.  
2. **Exact** list differences if any path above differs (e.g. `/api/v1/jts/...` — then we adjust proxy or `jtsClient`).  
3. **Status enum** — must match `TaskStatus` in `task.types.ts` (UPPERCASE).  
4. **Sample payloads** for: create task (with `dependencyTaskIds`, `parentTaskId`), approval payload for extension/reassign, analytics root object.  
5. **Auth**: confirm whether HRMS proxy must forward **cookies** to JTS or **JWT only**.

---

## 12) Accessibility in the product (for PM)

- **HRMS sidebar:** JTS section under “JTS - Jobs & Performance”.  
- **Shell app:** same labels deep-link to HRMS MFE with token when cross-origin.  
- **Employee:** many routes support `?view=employee` for layout without admin chrome.  
- **Hub:** “JTS shortcuts” card on `/tasks` lists all major screens.

Once backend contracts are frozen, remaining work is **tightening normalizers** in `jts-response.ts` and removing **tryFetchJson** fallbacks where redundant.

---

## 13) True “100% lock” — what backend must still deliver

For error schema freeze, contract governance, sample pack, and v2 decisions (`force-complete`, `bulk`), see **`docs/JTS_TRUE_100_LOCK_BACKEND_REQUIREMENTS.md`**.

**Frozen v1 contract + samples (HRMS):** **`docs/JTS_API_CONTRACT_V1_FRONTEND.md`**.  
**Frontend implementation status vs lock doc:** **`docs/JTS_TRUE_100_LOCK_BACKEND_REQUIREMENTS.md` §8**.
