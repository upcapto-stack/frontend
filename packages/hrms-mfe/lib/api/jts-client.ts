// JTS API client — production default: same-origin HRMS proxy (/api/jts/*) to avoid CORS and hide JTS topology.
import type {
  Task,
  TaskListResponse,
  CreateTaskDto,
  UpdateTaskDto,
  TaskFilters,
  TaskApproval,
  TaskTimer,
  TaskQualityRating,
  SLAStatus,
  TaskStatus,
  JtsTaskComment,
  JtsTaskAttachment,
  JtsTaskReview,
  JtsTaskQuality,
  TaskTimerSession,
} from '../types/task.types'
import type {
  JtsTimelineEvent,
  JtsSubtask,
} from '@etelios/shared/lib/jts'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'
import { getHrmsAppBasePath } from '@etelios/shared/lib/auth/hrmsAppBasePath'
import { refreshAccessTokenSingleFlight } from '@etelios/shared/lib/auth/refreshManager'
import { resolveTenantSafe } from '@etelios/shared/lib/tenant-resolver'
import { appendTaskListFilters, resolveJtsBaseUrl } from '@etelios/shared/lib/jts'
import {
  normalizeTaskList,
  normalizeTask,
  normalizeSLA,
  normalizeTimer,
  normalizeApproval,
  normalizeApprovalList,
  normalizeQuality,
  normalizeTimelineArray,
  normalizeSubtasks,
  normalizeTimerSessions,
  normalizeCommentList,
  normalizeComment,
  normalizeAttachmentList,
  normalizeTaskAttachment,
  normalizeReviewList,
  normalizeTaskQuality,
  unwrapJtsData,
} from './jts-response'
import { formatJtsApiErrorMessage, parseJtsApiErrorBody } from './jts-error'

const isProd = process.env.NODE_ENV === 'production'

/**
 * Same-origin proxy (recommended prod): NEXT_PUBLIC_JTS_USE_HRMS_PROXY=true
 * OR production with no NEXT_PUBLIC_JTS_API_URL.
 * Direct JTS: set NEXT_PUBLIC_JTS_API_URL (e.g. https://api.example.com/api).
 */
function useHrmsJtsProxy(): boolean {
  const force = process.env.NEXT_PUBLIC_JTS_USE_HRMS_PROXY === 'true'
  const explicit = (process.env.NEXT_PUBLIC_JTS_API_URL || '').trim()
  return force || (isProd && !explicit)
}

function getJtsBaseUrl(): string {
  const explicit = (process.env.NEXT_PUBLIC_JTS_API_URL || '').trim()

  if (typeof window !== 'undefined' && useHrmsJtsProxy()) {
    return `${getHrmsAppBasePath()}/api`
  }

  const direct = resolveJtsBaseUrl(explicit || null)
  if (direct) return direct

  if (typeof window !== 'undefined') {
    return `${getHrmsAppBasePath()}/api`
  }

  const internal =
    (typeof process !== 'undefined' && process.env.API_BASE_URL?.trim()) ||
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
    ''
  if (internal) return resolveJtsBaseUrl(internal)
  return ''
}

function getProxyBaseUrl(): string {
  return `${getHrmsAppBasePath()}/api`
}

function isLikelyNetworkFetchError(err: unknown): boolean {
  if (!(err instanceof Error)) return false
  const msg = err.message.toLowerCase()
  return msg.includes('failed to fetch') || msg.includes('networkerror') || msg.includes('load failed')
}

function shouldIncludeCredentials(url: string): boolean {
  if (typeof window === 'undefined') return false
  return url.startsWith('/') || url.startsWith(window.location.origin)
}

function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return getAccessToken()
}

/** JWT sometimes has role as Mongo ObjectId (profile ref); JTS needs string roles — omit bad Authorization so /api/jts proxy uses HttpOnly cookie. */
function jwtRoleLooksLikeMongoObjectId(token: string): boolean {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false
    const json = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))
    const p = JSON.parse(json) as { role?: string; userRole?: string }
    const r = p.role ?? p.userRole
    return typeof r === 'string' && /^[a-f0-9]{24}$/i.test(r.trim())
  } catch {
    return false
  }
}

function buildHeaders(extra?: HeadersInit): HeadersInit {
  const token = getAuthToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (token) {
    if (!jwtRoleLooksLikeMongoObjectId(token)) {
      headers.Authorization = `Bearer ${token}`
    }
    const tenant = resolveTenantSafe(token)
    let tenantId = tenant?.tenantId
    if (!tenantId && typeof window !== 'undefined') {
      try {
        const { useAuthStore } = require('@etelios/shared/stores')
        const u = useAuthStore.getState().user
        if (u?.tenantId?.trim()) tenantId = u.tenantId.trim()
      } catch {
        /* ignore */
      }
    }
    if (tenantId) {
      headers['X-Tenant-Id'] = tenantId
    }
  }
  return { ...headers, ...(extra as Record<string, string>) }
}

function safeErrorMessage(status: number, raw: unknown): string {
  return formatJtsApiErrorMessage(status, raw, isProd)
}

function shouldRetryJtsAfterRefresh(status: number, raw: unknown): boolean {
  if (status === 401) return true
  const parsed = parseJtsApiErrorBody(raw)
  const msg = (parsed?.message || '').toLowerCase()
  const code = (parsed?.code || '').toLowerCase()
  if (msg.includes('token expired') || msg.includes('jwt expired') || msg.includes('expired token')) {
    return true
  }
  if (code.includes('expired') || code === 'token_expired' || code === 'jwt_expired') return true
  if (status === 403 && (msg.includes('expired') || msg.includes('token'))) return true
  if (status === 400 && msg.includes('expired')) return true
  return false
}

/**
 * Refresh via shared single-flight (same URL as TenantContext: getHrmsAppBasePath + /api/auth/refresh).
 * Updates tokenManager + Zustand — avoids drift between JTS retries and tenant polling.
 */
async function refreshAccessTokenIfNeeded(): Promise<boolean> {
  if (typeof window === 'undefined') return false
  const result = await refreshAccessTokenSingleFlight()
  return result.ok === true
}

/** Raw JSON or null for 204 / empty body. */
async function fetchJson(
  endpoint: string,
  options: RequestInit = {},
  allowAuthRetry = true
): Promise<unknown> {
  const base = getJtsBaseUrl()
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const url = `${base}${path}`

  if (!base && typeof window !== 'undefined') {
    throw new Error('JTS is not configured (set NEXT_PUBLIC_JTS_API_URL or use HRMS proxy in production)')
  }

  let response: Response
  try {
    response = await fetch(url, {
      ...options,
      headers: buildHeaders(options.headers as HeadersInit),
      credentials: shouldIncludeCredentials(url) ? 'include' : options.credentials,
    })
  } catch (err) {
    // Browser direct-to-backend calls can fail with CORS/network issues.
    // Retry once through same-origin proxy to avoid false "service unavailable" UX.
    if (typeof window !== 'undefined' && !base.startsWith('/') && isLikelyNetworkFetchError(err)) {
      const proxyUrl = `${getProxyBaseUrl()}${path}`
      response = await fetch(proxyUrl, {
        ...options,
        headers: buildHeaders(options.headers as HeadersInit),
        credentials: 'include',
      })
    } else {
      throw err
    }
  }

  if (!response.ok) {
    const errBody = await response.json().catch(() => null)
    if (
      allowAuthRetry &&
      typeof window !== 'undefined' &&
      shouldRetryJtsAfterRefresh(response.status, errBody)
    ) {
      const refreshed = await refreshAccessTokenIfNeeded()
      if (refreshed) {
        return fetchJson(endpoint, options, false)
      }
    }
    throw new Error(safeErrorMessage(response.status, errBody))
  }

  if (response.status === 204) return null
  const text = await response.text()
  if (!text.trim()) return null
  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

/** Optional endpoints: 404 / errors → null (widgets must handle missing split analytics). */
async function fetchJsonOptional(
  endpoint: string,
  options: RequestInit = {}
): Promise<unknown | null> {
  try {
    return await fetchJson(endpoint, options)
  } catch {
    return null
  }
}

async function tryGetJson<T>(paths: string[]): Promise<T | null> {
  const base = getJtsBaseUrl()
  if (!base && typeof window !== 'undefined') return null

  for (const path of paths) {
    try {
      const p = path.startsWith('/') ? path : `/${path}`
      const url = `${base}${p}`
      const response = await fetch(url, {
        method: 'GET',
        headers: buildHeaders(),
        credentials: shouldIncludeCredentials(url) ? 'include' : undefined,
      })
      if (response.ok) {
        return (await response.json()) as T
      }
    } catch {
      /* try next */
    }
  }
  return null
}

async function tryFetchJson(paths: string[], options: RequestInit = {}): Promise<unknown> {
  let lastError: Error | null = null
  for (const p of paths) {
    try {
      return await fetchJson(p, options)
    } catch (e) {
      lastError = e instanceof Error ? e : new Error('Request failed')
    }
  }
  if (lastError) throw lastError
  throw new Error('Request failed')
}

/** Paths are relative to browser base (`…/api`), so use `/jts/catalog…` not `/api/jts/…`. */
function catalogPathVariants(rest: string): string[] {
  const r = rest.startsWith('/') ? rest : `/${rest}`
  return [`/jts/catalog${r}`, `/v1/jts/catalog${r}`]
}

async function fetchCatalogJson(rest: string, options: RequestInit = {}): Promise<unknown> {
  return tryFetchJson(catalogPathVariants(rest), options)
}

function mapAnalyticsParams(params?: Record<string, string>): Record<string, string> {
  if (!params) return {}
  const mapped: Record<string, string> = {}
  for (const [k, v] of Object.entries(params)) {
    if (k === 'range') {
      mapped.timeRange = v
    } else {
      mapped[k] = v
    }
  }
  return mapped
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}

const MONGO_OBJECT_ID_RE = /^[a-f0-9]{24}$/i

/** JTS validates self-task `taskType` as a Mongo ObjectId; list rows from catalog endpoints. */
function normalizeJtsTaskTypeRows(raw: unknown): Array<{ id: string; name: string; category?: string }> {
  let inner = unwrapJtsData<unknown>(raw)
  if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
    const o = inner as Record<string, unknown>
    if (Array.isArray(o.items)) inner = o.items
    else if (Array.isArray(o.rows)) inner = o.rows
    else if (Array.isArray(o.types)) inner = o.types
    else if (Array.isArray(o.taskTypes)) inner = o.taskTypes
  }
  const arr = Array.isArray(inner) ? inner : []
  const out: Array<{ id: string; name: string; category?: string }> = []
  for (const row of arr) {
    if (!row || typeof row !== 'object') continue
    const r = row as Record<string, unknown>
    const id = String(r.id ?? r._id ?? r.taskTypeId ?? '').trim()
    if (!MONGO_OBJECT_ID_RE.test(id)) continue
    const name = String(r.name ?? r.label ?? r.code ?? r.key ?? 'Unnamed').trim() || 'Unnamed'
    const category = typeof r.category === 'string' ? r.category : undefined
    out.push({ id, name, category })
  }
  return out
}

function analyticsQueryString(params?: Record<string, string>): string {
  const mapped = mapAnalyticsParams(params)
  if (!mapped || Object.keys(mapped).length === 0) return ''
  return `?${new URLSearchParams(mapped).toString()}`
}

function appendDefinedParams(
  params: URLSearchParams,
  values?: Record<string, string | number | boolean | null | undefined>
): void {
  if (!values) return
  for (const [k, v] of Object.entries(values)) {
    if (v === undefined || v === null) continue
    const str = String(v).trim()
    if (!str || str === 'undefined' || str === 'null') continue
    params.set(k, str)
  }
}

function normalizeTaskSummary(body: unknown): {
  total: number
  completed: number
  inProgress: number
  pending: number
  slaBreached: number
} {
  const raw = body as Record<string, unknown> | null
  const s = (raw?.data as Record<string, unknown>) ?? raw ?? {}
  const num = (v: unknown) => (typeof v === 'number' && !Number.isNaN(v) ? v : Number(v) || 0)
  return {
    total: num(s.total ?? s.all ?? s.count),
    completed: num(s.completed ?? s.done),
    inProgress: num(s.inProgress ?? s.in_progress ?? s.active),
    pending: num(s.pending ?? s.open),
    slaBreached: num(s.slaBreached ?? s.sla_breached ?? s.breached),
  }
}

/** Matches `POST /jts/tasks/bulk` — max 50 IDs per request. */
export type JtsBulkTaskAction =
  | 'complete'
  | 'force_complete'
  | 'accept'
  | 'reject'
  | 'start'
  | 'cancel'

export type JtsBulkTasksResult = {
  succeeded: { taskId: string; task?: Task }[]
  failed: { taskId: string; code: string }[]
}

/** Unified `/jts/reviews/queue` may return a task list envelope or nested arrays. */
function extractTasksFromReviewsQueuePayload(raw: unknown): Task[] {
  const nl = normalizeTaskList(raw)
  if (nl.data.length > 0) return nl.data

  const inner = unwrapJtsData<unknown>(raw)
  if (Array.isArray(inner)) {
    const out: Task[] = []
    for (const item of inner) {
      try {
        out.push(normalizeTask(item))
      } catch {
        /* not a task row */
      }
    }
    return out
  }

  if (isRecord(inner)) {
    const keys = ['tasks', 'data', 'pendingTasks', 'reviewQueue', 'items', 'rows'] as const
    for (const k of keys) {
      const v = inner[k]
      if (Array.isArray(v)) {
        const nested = extractTasksFromReviewsQueuePayload({ data: v })
        if (nested.length > 0) return nested
      }
      if (isRecord(v) && Array.isArray(v.data)) {
        const nested = normalizeTaskList(v).data
        if (nested.length > 0) return nested
      }
    }
  }
  return []
}

/** Maps UI review decisions to `POST /tasks/:id/reviews` body (`REJECT` → `REWORK_REQUIRED`). */
export function mapReviewDecisionToApiBody(
  decision: 'APPROVE' | 'REJECT' | 'REQUEST_CHANGES',
  notes?: string,
  rating?: number
): { status: string; notes?: string; remarks?: string; rating?: number } {
  const status = decision === 'APPROVE' ? 'APPROVED' : 'REWORK_REQUIRED'
  const noteText = notes?.trim() || undefined
  return { status, notes: noteText, remarks: noteText, rating }
}

function normalizeBulkTasksResponse(raw: unknown): JtsBulkTasksResult {
  const payload = unwrapJtsData<{ succeeded?: unknown[]; failed?: unknown[] }>(raw)
  const succeededIn = Array.isArray(payload?.succeeded)
    ? payload.succeeded
    : isRecord(raw) && Array.isArray((raw as Record<string, unknown>).succeeded)
      ? ((raw as Record<string, unknown>).succeeded as unknown[])
      : []
  const failedIn = Array.isArray(payload?.failed)
    ? payload.failed
    : isRecord(raw) && Array.isArray((raw as Record<string, unknown>).failed)
      ? ((raw as Record<string, unknown>).failed as unknown[])
      : []

  const succeeded: JtsBulkTasksResult['succeeded'] = []
  for (const item of succeededIn) {
    if (!isRecord(item)) continue
    const taskId = String(item.taskId ?? item.id ?? '').trim()
    if (!taskId) continue
    let task: Task | undefined
    if (item.task != null) {
      try {
        task = normalizeTask(item.task)
      } catch {
        task = undefined
      }
    }
    succeeded.push({ taskId, task })
  }

  const failed: JtsBulkTasksResult['failed'] = []
  for (const item of failedIn) {
    if (!isRecord(item)) continue
    const taskId = String(item.taskId ?? item.id ?? '').trim()
    const code = String(item.code ?? item.message ?? item.error ?? 'UNKNOWN').trim() || 'UNKNOWN'
    if (taskId) failed.push({ taskId, code })
  }

  return { succeeded, failed }
}

async function createJtsExtensionRequest(
  taskId: string,
  body: {
    newDueAt?: string
    dueAt?: string
    due_at?: string
    extensionMinutes?: number
    extendMinutes?: number
    reason?: string
    notes?: string
    approverEmployeeId?: string | null
    approver_employee_id?: string | null
  }
): Promise<TaskApproval> {
  const due =
    body.newDueAt?.trim() ||
    body.dueAt?.trim() ||
    body.due_at?.trim() ||
    undefined
  const extMin =
    body.extensionMinutes != null && Number.isFinite(body.extensionMinutes)
      ? body.extensionMinutes
      : body.extendMinutes != null && Number.isFinite(body.extendMinutes)
        ? body.extendMinutes
        : undefined
  if (!due && extMin == null) {
    throw new Error('Extension request requires newDueAt (or dueAt/due_at) or extensionMinutes.')
  }
  const payload: Record<string, unknown> = {}
  if (due) {
    payload.newDueAt = due
    payload.dueAt = due
    payload.due_at = due
  }
  if (extMin != null) {
    payload.extensionMinutes = extMin
    payload.extendMinutes = extMin
  }
  if (body.reason?.trim()) payload.reason = body.reason.trim()
  if (body.notes?.trim()) payload.notes = body.notes.trim()
  const appr = body.approverEmployeeId?.trim() || body.approver_employee_id?.trim()
  if (appr) {
    payload.approverEmployeeId = appr
    payload.approver_employee_id = appr
  }
  const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/extension-requests`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  return normalizeApproval(raw)
}

export type SLAAlertsQuery = {
  employeeId?: string
  teamId?: string
  scope?: 'tenant'
  /** Default 50, max 200 (JTS quickstart). */
  limit?: number
}

/**
 * `GET /jts/escalations/console` — proxied via `app/api/jts/escalations/console` (same upstream
 * URL matrix as `/api/jts/tasks`, not the generic `[[...path]]` proxy).
 */
export async function getEscalationsConsole(
  params?: Record<string, string | number | boolean>
): Promise<unknown | null> {
  const paramsQs = new URLSearchParams()
  appendDefinedParams(paramsQs, params)
  const qs = paramsQs.toString() ? `?${paramsQs.toString()}` : ''
  return fetchJsonOptional(`/jts/escalations/console${qs}`)
}

export const jtsClient = {
  async getTasks(filters?: TaskFilters): Promise<TaskListResponse> {
    const params = new URLSearchParams()
    if (filters) {
      appendTaskListFilters(params, filters)
    }
    const qs = params.toString()
    const raw = await fetchJson(`/jts/tasks${qs ? `?${qs}` : ''}`)
    return normalizeTaskList(raw)
  },

  async getTask(id: string): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}`)
    return normalizeTask(raw)
  },

  /**
   * Task types for self-task / create flows — backend expects 24-char hex `taskType` / `typeId`.
   * Tries common JTS mount paths; returns [] if none respond (configure catalog in JTS).
   */
  async listJtsTaskTypes(): Promise<Array<{ id: string; name: string; category?: string }>> {
    const paths = [
      '/jts/task-types',
      '/jts/catalog/task-types',
      '/jts/types',
      '/jts/catalog/types',
    ]
    for (const p of paths) {
      const raw = await fetchJsonOptional(p)
      if (raw == null) continue
      const list = normalizeJtsTaskTypeRows(raw)
      if (list.length > 0) return list
    }
    return []
  },

  async createTask(data: CreateTaskDto): Promise<Task> {
    // JTS resolves the authenticated user to a catalog employee; ensure a row exists (idempotent).
    try {
      await fetchCatalogJson('/employees/bind-from-jwt', {
        method: 'POST',
        body: JSON.stringify({}),
      })
    } catch {
      /* already bound or catalog unreachable — create may still succeed */
    }
    const raw = await fetchJson('/jts/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return normalizeTask(raw)
  },

  async createSelfTask(body: {
    title: string
    description?: string
    /** Mongo ObjectId of a catalog task type (not a display code like ADMIN). */
    taskType: string
    typeId?: string
    [key: string]: unknown
  }): Promise<Task> {
    const typeId = body.taskType?.trim() || body.typeId?.trim()
    const payload = { ...body, taskType: typeId, typeId: body.typeId?.trim() || typeId }
    // Prefer `/jts/self-tasks` first — `/jts/tasks/self*` used to match `tasks/[id]` and return 405.
    const raw = await tryFetchJson(['/jts/self-tasks', '/jts/tasks/self', '/jts/tasks/self-tasks'], {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    return normalizeTask(raw)
  },

  async updateTask(id: string, data: UpdateTaskDto): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
    return normalizeTask(raw)
  },

  async deleteTask(id: string): Promise<void> {
    await fetchJson(`/jts/tasks/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
  },

  async startTask(id: string): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/start`, {
      method: 'POST',
    })
    return normalizeTask(raw)
  },

  async completeTask(id: string, notes?: string): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/complete`, {
      method: 'POST',
      body: JSON.stringify({ notes }),
    })
    return normalizeTask(raw)
  },

  async acceptTask(id: string): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/accept`, {
      method: 'POST',
    })
    return normalizeTask(raw)
  },

  async rejectTask(id: string, reason: string): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    })
    return normalizeTask(raw)
  },

  async startTimer(taskId: string): Promise<TaskTimer> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/timer/start`, {
      method: 'POST',
    })
    return normalizeTimer(raw)
  },

  async stopTimer(taskId: string): Promise<TaskTimer> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/timer/stop`, {
      method: 'POST',
    })
    return normalizeTimer(raw)
  },

  async pauseTimer(taskId: string): Promise<TaskTimer> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/timer/pause`, {
      method: 'POST',
    })
    return normalizeTimer(raw)
  },

  async getActiveTimer(employeeId?: string): Promise<TaskTimer | null> {
    const q = employeeId ? `?employeeId=${encodeURIComponent(employeeId)}` : ''
    const raw = await tryFetchJson([
      `/jts/active${q}`,
      `/jts/timers/active${q}`,
    ])
    if (raw == null) return null
    return normalizeTimer(raw)
  },

  async approveTask(approvalId: string, notes?: string): Promise<TaskApproval> {
    const raw = await fetchJson(`/jts/approvals/${encodeURIComponent(approvalId)}/approve`, {
      method: 'POST',
      body: JSON.stringify({ notes }),
    })
    return normalizeApproval(raw)
  },

  async rejectTaskApproval(approvalId: string, reason: string): Promise<TaskApproval> {
    const raw = await fetchJson(`/jts/approvals/${encodeURIComponent(approvalId)}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    })
    return normalizeApproval(raw)
  },

  async getPendingApprovals(
    approverId: string,
    options?: { approvalType?: string }
  ): Promise<TaskApproval[]> {
    // Backend v1 ignores approvalType in pending list; keep optional arg for call-site compatibility.
    void options
    const q = encodeURIComponent(String(approverId || '').trim())
    const raw = await fetchJson(`/jts/approvals/pending?approverId=${q}`)
    return normalizeApprovalList(raw)
  },

  /** Optional: many JTS deployments omit this route — prefer getPendingApprovals(JWT userId). */
  async getPendingApprovalsMe(): Promise<TaskApproval[]> {
    const raw = await tryFetchJson([
      '/jts/approvals/pending/me',
      '/jts/approvals/pending',
    ])
    return normalizeApprovalList(raw)
  },

  /**
   * Admin/HR oversight: all pending approvals in tenant. Backend must accept one of these
   * shapes (JWT role / query). Falls back through variants; returns [] if none succeed.
   */
  async getPendingApprovalsTenant(): Promise<TaskApproval[]> {
    try {
      const raw = await tryFetchJson([
        '/jts/approvals/pending?scope=tenant',
        '/jts/approvals/pending?all=true',
        '/jts/approvals/pending',
      ])
      return normalizeApprovalList(raw)
    } catch {
      return []
    }
  },

  async patchApproval(
    approvalId: string,
    body: { status?: 'APPROVED' | 'REJECTED' | 'PENDING'; notes?: string; reason?: string }
  ): Promise<TaskApproval> {
    const raw = await fetchJson(`/jts/approvals/${encodeURIComponent(approvalId)}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
    return normalizeApproval(raw)
  },

  async rateTask(
    taskId: string,
    rating: Omit<TaskQualityRating, 'id' | 'taskId' | 'createdAt'>
  ): Promise<TaskQualityRating> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/rate`, {
      method: 'POST',
      body: JSON.stringify(rating),
    })
    return normalizeQuality(raw)
  },

  async getSLAStatus(taskId: string): Promise<SLAStatus> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/sla`)
    return normalizeSLA(raw)
  },

  /**
   * SLA risk feed (near-due / overdue). Pass `{ scope: 'tenant' }` for company-wide (admin/HR; backend must allow).
   * String arg is treated as `employeeId` for backward compatibility.
   */
  async getSLAAlerts(
    employeeIdOrQuery?: string | SLAAlertsQuery,
    teamIdLegacy?: string
  ): Promise<Task[]> {
    const params = new URLSearchParams()
    let limitNum: number | undefined
    if (typeof employeeIdOrQuery === 'string' || employeeIdOrQuery === undefined) {
      if (employeeIdOrQuery) params.append('employeeId', employeeIdOrQuery)
      if (teamIdLegacy) params.append('teamId', teamIdLegacy)
      limitNum = 50
    } else if (employeeIdOrQuery && typeof employeeIdOrQuery === 'object') {
      const q = employeeIdOrQuery
      if (q.employeeId) params.append('employeeId', q.employeeId)
      if (q.teamId) params.append('teamId', q.teamId)
      if (q.scope) params.append('scope', q.scope)
      limitNum = q.limit
    }
    const lim = Math.min(200, Math.max(1, limitNum ?? 50))
    params.set('limit', String(lim))
    const qs = params.toString()
    const raw = await tryFetchJson([
      `/jts/tasks/sla/alerts?${qs}`,
      `/jts/sla/alerts?${qs}`,
    ])
    if (Array.isArray(raw)) return raw as Task[]
    const u = unwrapJtsData<Task[] | TaskListResponse>(raw)
    if (Array.isArray(u)) return u
    if (u && typeof u === 'object' && 'data' in u && Array.isArray((u as TaskListResponse).data)) {
      return (u as TaskListResponse).data
    }
    return []
  },

  /** Leadership / tenant SLA snapshot when backend exposes it. */
  async getSlaExecutiveSummary(): Promise<unknown | null> {
    for (const p of ['/jts/tasks/sla/executive-summary', '/jts/sla/executive-summary']) {
      const v = await fetchJsonOptional(p)
      if (v != null) return v
    }
    return null
  },

  async acknowledgeSlaBreachEvent(logId: string, body?: Record<string, unknown>): Promise<unknown> {
    const id = encodeURIComponent(String(logId).trim())
    if (!id) throw new Error('breach log id required')
    return tryFetchJson(
      [
        `/jts/tasks/sla/breach-events/${id}/acknowledge`,
        `/jts/sla/breach-events/${id}/acknowledge`,
      ],
      { method: 'PATCH', body: JSON.stringify(body ?? {}) }
    )
  },

  async getWorkdayTasks(workdayId: string): Promise<Task[]> {
    const raw = await fetchJson(`/jts/tasks/workday/${encodeURIComponent(workdayId)}`)
    const u = unwrapJtsData<Task[]>(raw)
    return Array.isArray(u) ? u : []
  },

  async getTaskSummary(employeeId?: string | null, date?: string): Promise<{
    total: number
    completed: number
    inProgress: number
    pending: number
    slaBreached: number
  }> {
    const dateQs = date ? `?date=${encodeURIComponent(date)}` : ''
    const paths: string[] = []
    if (!employeeId) {
      paths.push(`/jts/tasks/summary/me${dateQs}`)
    } else {
      const id = encodeURIComponent(employeeId)
      paths.push(`/jts/tasks/summary/${id}${dateQs}`)
      // Some tenants/backends expose summary under /me for token user even when UI has employee code.
      paths.push(`/jts/tasks/summary/me${dateQs}`)
    }
    const body = await tryGetJson<unknown>(paths)
    if (body) return normalizeTaskSummary(body)
    return {
      total: 0,
      completed: 0,
      inProgress: 0,
      pending: 0,
      slaBreached: 0,
    }
  },

  /**
   * Dashboard analytics. Pass query keys your API supports, e.g. `range`, `from`, `to`.
   * Backend should document accepted params; unknown keys are ignored by most servers.
   */
  async getAnalytics(params?: Record<string, string>): Promise<unknown> {
    const mapped = mapAnalyticsParams(params)
    const qs =
      mapped && Object.keys(mapped).length > 0
        ? `?${new URLSearchParams(mapped).toString()}`
        : ''
    return fetchJson(`/jts/analytics${qs}`)
  },

  async getReviews(filters?: Record<string, string | number | boolean>): Promise<unknown> {
    const params = new URLSearchParams()
    appendDefinedParams(params, filters)
    const qs = params.toString()
    return fetchJson(`/jts/reviews${qs ? `?${qs}` : ''}`)
  },

  /**
   * HRMS compat: `GET /jts/reviews/queue` — performance reviews + pending approvals (shape varies by backend).
   * Returns normalized `Task[]`; empty if route missing or payload has no task rows.
   */
  async getReviewsQueue(params?: Record<string, string | number | boolean>): Promise<Task[]> {
    const paramsQs = new URLSearchParams()
    appendDefinedParams(paramsQs, params)
    const qs = paramsQs.toString() ? `?${paramsQs.toString()}` : ''
    const raw = await fetchJsonOptional(`/jts/reviews/queue${qs}`)
    if (raw == null) return []
    return extractTasksFromReviewsQueuePayload(raw)
  },

  /** `GET /jts/sla-policies` — read-only compat alias of catalog SLA rules (manager+ RBAC on service). */
  async listSlaPolicies(): Promise<unknown> {
    const raw = await fetchJsonOptional('/jts/sla-policies')
    return raw ?? []
  },

  async getSlaPolicyById(policyId: string): Promise<unknown | null> {
    const id = encodeURIComponent(String(policyId).trim())
    if (!id) return null
    return fetchJsonOptional(`/jts/sla-policies/${id}`)
  },

  /**
   * `GET /jts/escalations/console` — compat ops snapshot (RBAC on service).
   * Unauthenticated calls typically get `AUTH_REQUIRED` (401), not `ROUTE_NOT_FOUND` — confirms route is mounted.
   */
  getEscalationsConsole,

  async getSelfTasksMy(filters?: Record<string, string | number | boolean>): Promise<TaskListResponse> {
    const params = new URLSearchParams()
    appendDefinedParams(params, filters)
    const qs = params.toString()
    const raw = await fetchJson(`/jts/self-tasks/my${qs ? `?${qs}` : ''}`)
    return normalizeTaskList(raw)
  },

  async getTasksMy(filters?: Record<string, string | number | boolean>): Promise<TaskListResponse> {
    const params = new URLSearchParams()
    appendDefinedParams(params, filters)
    const qs = params.toString()
    const raw = await fetchJson(`/jts/tasks/my${qs ? `?${qs}` : ''}`)
    return normalizeTaskList(raw)
  },

  async getCurrentTenant(): Promise<Record<string, unknown>> {
    const raw = await fetchJson('/jts/tenant/current')
    return unwrapJtsData<Record<string, unknown>>(raw)
  },

  /** PATCH canonical status (backend enforces transitions). */
  async patchTaskStatus(
    id: string,
    body: { status: TaskStatus; reason?: string }
  ): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
    return normalizeTask(raw)
  },

  async reopenTask(id: string, body?: { reason?: string }): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/reopen`, {
      method: 'POST',
      body: JSON.stringify(body ?? {}),
    })
    return normalizeTask(raw)
  },

  async cancelTask(id: string, reason: string): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    })
    return normalizeTask(raw)
  },

  /**
   * Manager / privileged override — skips checklist & timer gates; does not queue `PENDING_REVIEW` when `requires_review`.
   * Non-privileged callers get `JTS_FORCE_COMPLETE_FORBIDDEN` (403).
   */
  async forceCompleteTask(id: string, body?: { notes?: string }): Promise<Task> {
    const notes = body?.notes?.trim()
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/force-complete`, {
      method: 'POST',
      body: JSON.stringify(notes ? { notes } : {}),
    })
    return normalizeTask(raw)
  },

  async getTaskTimeline(id: string): Promise<JtsTimelineEvent[]> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/activities`)
    return normalizeTimelineArray(raw)
  },

  /**
   * Recommended: `POST /jts/tasks/:id/extension-requests` — at least one of new due / extension minutes.
   * Omit `approverEmployeeId` when the task already has a default approver on the backend.
   */
  async createExtensionRequest(
    taskId: string,
    body: Parameters<typeof createJtsExtensionRequest>[1]
  ): Promise<TaskApproval> {
    return createJtsExtensionRequest(taskId, body)
  },

  /** Legacy collaboration route — `POST /jts/tasks/:id/approvals` with `EXTENSION_APPROVAL`. */
  async createExtensionApproval(
    id: string,
    body: { requestedDueAt: string; reason: string; approverEmployeeId?: string | null }
  ): Promise<TaskApproval> {
    const reqBody: Record<string, unknown> = {
      approvalType: 'EXTENSION_APPROVAL',
      approval_type: 'EXTENSION_APPROVAL',
      payload: {
        requestedDueAt: body.requestedDueAt,
        reason: body.reason,
      },
    }
    if (body.approverEmployeeId?.trim()) {
      const eid = body.approverEmployeeId.trim()
      reqBody.approverEmployeeId = eid
      reqBody.approver_employee_id = eid
    }
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/approvals`, {
      method: 'POST',
      body: JSON.stringify(reqBody),
    })
    return normalizeApproval(raw)
  },

  async requestTaskExtension(
    id: string,
    body: { requestedDueAt: string; reason: string; approverEmployeeId?: string | null }
  ): Promise<TaskApproval> {
    return createJtsExtensionRequest(id, {
      newDueAt: body.requestedDueAt,
      reason: body.reason,
      approverEmployeeId: body.approverEmployeeId,
    })
  },

  async getTaskSubtasks(id: string): Promise<JtsSubtask[]> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/subtasks`)
    return normalizeSubtasks(raw)
  },

  async createTaskSubtask(
    id: string,
    body: {
      title: string
      description?: string
      assignedToEmployeeId?: string
      dueAt?: string
    }
  ): Promise<JtsSubtask> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/subtasks`, {
      method: 'POST',
      body: JSON.stringify(body),
    })
    return unwrapJtsData<JtsSubtask>(raw)
  },

  async patchTaskSubtaskStatus(
    id: string,
    subtaskId: string,
    body: { status: string }
  ): Promise<JtsSubtask> {
    const raw = await fetchJson(
      `/jts/tasks/${encodeURIComponent(id)}/subtasks/${encodeURIComponent(subtaskId)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify(body),
      }
    )
    return unwrapJtsData<JtsSubtask>(raw)
  },

  async bulkTasks(body: {
    action: JtsBulkTaskAction | string
    taskIds: string[]
    payload?: Record<string, unknown>
  }): Promise<JtsBulkTasksResult> {
    const ids = body.taskIds.map((x) => String(x).trim()).filter(Boolean)
    if (ids.length === 0) throw new Error('Bulk actions require at least one task ID.')
    if (ids.length > 50) throw new Error('Bulk actions are limited to 50 task IDs per request.')
    const raw = await fetchJson('/jts/tasks/bulk', {
      method: 'POST',
      body: JSON.stringify({
        action: body.action,
        taskIds: ids,
        ...(body.payload && Object.keys(body.payload).length > 0 ? { payload: body.payload } : {}),
      }),
    })
    return normalizeBulkTasksResponse(raw)
  },

  /** GET current timer document for a task (if backend exposes). */
  async getTaskTimer(taskId: string): Promise<TaskTimer | null> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/timer`)
    if (raw == null) return null
    return normalizeTimer(raw)
  },

  async getTaskTimerSessions(taskId: string): Promise<TaskTimerSession[]> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/timer/sessions`)
    return normalizeTimerSessions(raw)
  },

  async getTaskComments(taskId: string): Promise<JtsTaskComment[]> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/comments`)
    return normalizeCommentList(raw)
  },

  async postTaskComment(
    taskId: string,
    body: { body: string; visibility?: 'INTERNAL' | 'TEAM' | 'PUBLIC' }
  ): Promise<JtsTaskComment> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/comments`, {
      method: 'POST',
      body: JSON.stringify(body),
    })
    return normalizeComment(raw)
  },

  async getTaskAttachments(taskId: string): Promise<JtsTaskAttachment[]> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/attachments`)
    return normalizeAttachmentList(raw)
  },

  async addTaskAttachment(
    taskId: string,
    body: {
      fileKey: string
      fileName: string
      mimeType?: string
      sizeBytes?: number
      attachmentType?: string
      isEvidence?: boolean
    }
  ): Promise<JtsTaskAttachment> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/attachments`, {
      method: 'POST',
      body: JSON.stringify(body),
    })
    return normalizeTaskAttachment(raw)
  },

  async presignTaskAttachment(
    taskId: string,
    body: { fileName: string; contentType?: string; isEvidence?: boolean }
  ): Promise<{ uploadUrl?: string; fileUrl?: string; attachmentId?: string }> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/attachments/presign-upload`, {
      method: 'POST',
      body: JSON.stringify(body),
    })
    return unwrapJtsData<Record<string, unknown>>(raw) as {
      uploadUrl?: string
      fileUrl?: string
      attachmentId?: string
    }
  },

  async presignTaskAttachmentDownload(
    taskId: string,
    attachmentId: string
  ): Promise<{ downloadUrl?: string; url?: string }> {
    const raw = await fetchJson(
      `/jts/tasks/${encodeURIComponent(taskId)}/attachments/${encodeURIComponent(attachmentId)}/presign-download`
    )
    return unwrapJtsData<{ downloadUrl?: string; url?: string }>(raw)
  },

  async getTaskReviews(taskId: string): Promise<JtsTaskReview[]> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/reviews`)
    return normalizeReviewList(raw)
  },

  async getTaskApprovals(taskId: string): Promise<TaskApproval[]> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/approvals`)
    return normalizeApprovalList(raw)
  },

  async getTaskQuality(taskId: string): Promise<JtsTaskQuality> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/quality`)
    return normalizeTaskQuality(raw)
  },

  async updateTaskQuality(
    taskId: string,
    body: {
      rating?: number
      checklistScore?: number
      timelinessScore?: number
      qualityScore?: number
      remarks?: string
    }
  ): Promise<JtsTaskQuality> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/quality`, {
      method: 'PUT',
      body: JSON.stringify(body),
    })
    return normalizeTaskQuality(raw)
  },

  async submitTaskForReview(taskId: string, body?: { notes?: string }): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/submit-review`, {
      method: 'POST',
      body: JSON.stringify(body ?? {}),
    })
    return normalizeTask(raw)
  },

  async blockTask(taskId: string, reason: string): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/block`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    })
    return normalizeTask(raw)
  },

  async unblockTask(taskId: string): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/unblock`, {
      method: 'POST',
      body: JSON.stringify({}),
    })
    return normalizeTask(raw)
  },

  async reassignTask(
    taskId: string,
    body: {
      assignedToEmployeeId?: string
      assigneeEmployeeId?: string
      reason?: string
    }
  ): Promise<Task> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/reassign`, {
      method: 'POST',
      body: JSON.stringify(body),
    })
    return normalizeTask(raw)
  },

  /** Reviewer decision on a task in review (path may vary by backend). */
  async postTaskReviewDecision(
    taskId: string,
    body: { decision: 'APPROVE' | 'REJECT' | 'REQUEST_CHANGES'; notes?: string; rating?: number }
  ): Promise<Task> {
    const payload = mapReviewDecisionToApiBody(body.decision, body.notes, body.rating)
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/reviews`, {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    return normalizeTask(raw)
  },

  async getAnalyticsOverview(params?: Record<string, string>): Promise<unknown | null> {
    return fetchJsonOptional(`/jts/analytics/overview${analyticsQueryString(params)}`)
  },

  async getAnalyticsByEmployee(params?: Record<string, string>): Promise<unknown | null> {
    return fetchJsonOptional(`/jts/analytics/by-employee${analyticsQueryString(params)}`)
  },

  async getAnalyticsByTeam(params?: Record<string, string>): Promise<unknown | null> {
    return fetchJsonOptional(`/jts/analytics/by-team${analyticsQueryString(params)}`)
  },

  async getAnalyticsByTaskType(params?: Record<string, string>): Promise<unknown | null> {
    return fetchJsonOptional(`/jts/analytics/by-task-type${analyticsQueryString(params)}`)
  },

  // -------- Catalog/Admin domain --------
  async getCatalogTenants(): Promise<unknown> {
    return fetchCatalogJson('/tenants')
  },
  async getCatalogTenantCurrent(): Promise<unknown> {
    return fetchCatalogJson('/tenant/current')
  },
  async createCatalogTenant(body: Record<string, unknown>): Promise<unknown> {
    return fetchCatalogJson('/tenants', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  },
  async patchCatalogTenant(id: string, body: Record<string, unknown>): Promise<unknown> {
    return fetchCatalogJson(`/tenants/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
  },
  async getCatalogOrgNodes(params?: Record<string, string>): Promise<unknown> {
    const qs = params ? `?${new URLSearchParams(params).toString()}` : ''
    return fetchCatalogJson(`/org-nodes${qs}`)
  },
  async createCatalogOrgNode(body: Record<string, unknown>): Promise<unknown> {
    return fetchCatalogJson('/org-nodes', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  },
  async patchCatalogOrgNode(id: string, body: Record<string, unknown>): Promise<unknown> {
    return fetchCatalogJson(`/org-nodes/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
  },
  async deleteCatalogOrgNode(id: string): Promise<void> {
    await fetchCatalogJson(`/org-nodes/${encodeURIComponent(id)}`, { method: 'DELETE' })
  },
  async getCatalogEmployees(params?: Record<string, string>): Promise<unknown> {
    const qs = params ? `?${new URLSearchParams(params).toString()}` : ''
    return fetchCatalogJson(`/employees${qs}`)
  },
  async createCatalogEmployee(body: Record<string, unknown>): Promise<unknown> {
    return fetchCatalogJson('/employees', { method: 'POST', body: JSON.stringify(body) })
  },
  async bindCatalogEmployeeFromJwt(body?: Record<string, unknown>): Promise<unknown> {
    return fetchCatalogJson('/employees/bind-from-jwt', {
      method: 'POST',
      body: JSON.stringify(body ?? {}),
    })
  },
  async alignCatalogEmployeeAuthCode(id: string, body: Record<string, unknown>): Promise<unknown> {
    return fetchCatalogJson(`/employees/${encodeURIComponent(id)}/align-auth-code`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
  },
  async linkCatalogEmployeeAuthUser(id: string, body: Record<string, unknown>): Promise<unknown> {
    return fetchCatalogJson(`/employees/${encodeURIComponent(id)}/auth-user-link`, {
      method: 'PUT',
      body: JSON.stringify(body),
    })
  },
  async patchCatalogEmployee(id: string, body: Record<string, unknown>): Promise<unknown> {
    return fetchCatalogJson(`/employees/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
  },
  async deleteCatalogEmployee(id: string): Promise<void> {
    await fetchCatalogJson(`/employees/${encodeURIComponent(id)}`, { method: 'DELETE' })
  },

  // -------- Recurrence rules (same-origin proxy: `/api/jts/recurrence-rules` via `[[...path]]`) --------
  async getRecurrenceRules(params?: Record<string, string>): Promise<unknown> {
    const qs = params ? `?${new URLSearchParams(params).toString()}` : ''
    return fetchJson(`/jts/recurrence-rules${qs}`)
  },
  async createRecurrenceRule(body: Record<string, unknown>): Promise<unknown> {
    return fetchJson('/jts/recurrence-rules', { method: 'POST', body: JSON.stringify(body) })
  },
  async getRecurrenceRule(id: string): Promise<unknown> {
    return fetchJson(`/jts/recurrence-rules/${encodeURIComponent(id)}`)
  },
  async patchRecurrenceRule(id: string, body: Record<string, unknown>): Promise<unknown> {
    return fetchJson(`/jts/recurrence-rules/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
  },
  async deleteRecurrenceRule(id: string): Promise<void> {
    await fetchJson(`/jts/recurrence-rules/${encodeURIComponent(id)}`, { method: 'DELETE' })
  },

  // -------- Performance --------
  async getPerformanceMetrics(params?: Record<string, string>): Promise<unknown> {
    const qs = params ? `?${new URLSearchParams(params).toString()}` : ''
    return fetchJson(`/jts/performance/metrics${qs}`)
  },
  async getPerformanceScores(params?: Record<string, string>): Promise<unknown> {
    const qs = params ? `?${new URLSearchParams(params).toString()}` : ''
    return fetchJson(`/jts/performance/scores${qs}`)
  },
  async calculateDailyPerformance(body: Record<string, unknown>): Promise<unknown> {
    return fetchJson('/jts/performance/calculate-daily', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  },
  async getPerformanceReviews(params?: Record<string, string>): Promise<unknown> {
    const qs = params ? `?${new URLSearchParams(params).toString()}` : ''
    return fetchJson(`/jts/performance/reviews${qs}`)
  },
  async createPerformanceReview(body: Record<string, unknown>): Promise<unknown> {
    return fetchJson('/jts/performance/reviews', { method: 'POST', body: JSON.stringify(body) })
  },
  async patchPerformanceReview(id: string, body: Record<string, unknown>): Promise<unknown> {
    return fetchJson(`/jts/performance/reviews/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
  },
  async deletePerformanceReview(id: string): Promise<void> {
    await fetchJson(`/jts/performance/reviews/${encodeURIComponent(id)}`, { method: 'DELETE' })
  },
  async createPerformanceGoal(reviewId: string, body: Record<string, unknown>): Promise<unknown> {
    return fetchJson(`/jts/performance/reviews/${encodeURIComponent(reviewId)}/goals`, {
      method: 'POST',
      body: JSON.stringify(body),
    })
  },
  async getPerformanceGoals(reviewId: string): Promise<unknown> {
    return fetchJson(`/jts/performance/reviews/${encodeURIComponent(reviewId)}/goals`)
  },
  async acknowledgePerformanceReview(reviewId: string, body?: Record<string, unknown>): Promise<unknown> {
    return fetchJson(`/jts/performance/reviews/${encodeURIComponent(reviewId)}/acknowledge`, {
      method: 'POST',
      body: JSON.stringify(body ?? {}),
    })
  },
  async getPerformanceAlerts(params?: Record<string, string>): Promise<unknown> {
    const qs = params ? `?${new URLSearchParams(params).toString()}` : ''
    return fetchJson(`/jts/performance/alerts${qs}`)
  },
  async createPerformanceAlert(body: Record<string, unknown>): Promise<unknown> {
    return fetchJson('/jts/performance/alerts', { method: 'POST', body: JSON.stringify(body) })
  },
  async resolvePerformanceAlert(id: string, body?: Record<string, unknown>): Promise<unknown> {
    return fetchJson(`/jts/performance/alerts/${encodeURIComponent(id)}/resolve`, {
      method: 'PATCH',
      body: JSON.stringify(body ?? {}),
    })
  },

  // -------- Notifications (base is …/api — use /v1/notifications/* not /api/v1/…) --------
  async getNotifications(params?: Record<string, string>): Promise<unknown> {
    const qs = params ? `?${new URLSearchParams(params).toString()}` : ''
    return fetchJson(`/v1/notifications${qs}`)
  },
  async getNotificationsHealth(): Promise<unknown> {
    return fetchJson('/v1/notifications/health')
  },
  async getMyNotifications(params?: Record<string, string>): Promise<unknown> {
    const qs = params ? `?${new URLSearchParams(params).toString()}` : ''
    return fetchJson(`/v1/notifications/me${qs}`)
  },
  async markNotificationRead(id: string): Promise<unknown> {
    return fetchJson(`/v1/notifications/${encodeURIComponent(id)}/read`, { method: 'PATCH' })
  },
  async markAllNotificationsRead(): Promise<unknown> {
    return fetchJson('/v1/notifications/me/read-all', { method: 'PATCH' })
  },
  async getNotificationPreferencesMe(): Promise<unknown> {
    return fetchJson('/v1/notifications/preferences/me')
  },
  async putNotificationPreferencesMe(body: Record<string, unknown>): Promise<unknown> {
    return fetchJson('/v1/notifications/preferences/me', {
      method: 'PUT',
      body: JSON.stringify(body),
    })
  },
  async dispatchNotification(body: Record<string, unknown>): Promise<unknown> {
    return fetchJson('/v1/notifications/dispatch', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  },
  async processNotificationQueues(body?: Record<string, unknown>): Promise<unknown> {
    return fetchJson('/v1/notifications/process-queues', {
      method: 'POST',
      body: JSON.stringify(body ?? {}),
    })
  },
  async getNotificationProvidersHealth(): Promise<unknown> {
    return fetchJson('/v1/notifications/providers/health')
  },
  async sendNotificationTestEmail(body: Record<string, unknown>): Promise<unknown> {
    return fetchJson('/v1/notifications/test-email', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  },

  // -------- Internal analytics (browser use discouraged; kept for tooling) --------
  async getInternalTenantAnalytics(): Promise<unknown> {
    return fetchJson('/jts/internal/tenant-analytics')
  },
}

/** Doc-friendly alias of `jtsClient.postTaskReviewDecision`. */
export function submitTaskReview(
  taskId: string,
  body: Parameters<typeof jtsClient.postTaskReviewDecision>[1]
): ReturnType<typeof jtsClient.postTaskReviewDecision> {
  return jtsClient.postTaskReviewDecision(taskId, body)
}

export const listPendingApprovals = (
  approverId: string,
  options?: Parameters<typeof jtsClient.getPendingApprovals>[1]
): ReturnType<typeof jtsClient.getPendingApprovals> => jtsClient.getPendingApprovals(approverId, options)

export const approveApproval = (approvalId: string, notes?: string): ReturnType<typeof jtsClient.approveTask> =>
  jtsClient.approveTask(approvalId, notes)

export const rejectApproval = (
  approvalId: string,
  reason: string
): ReturnType<typeof jtsClient.rejectTaskApproval> => jtsClient.rejectTaskApproval(approvalId, reason)

export const listPerformanceReviews = (
  filters?: Record<string, string | number | boolean>
): ReturnType<typeof jtsClient.getReviews> => jtsClient.getReviews(filters)

export const getTaskSummaryMe = (date?: string): ReturnType<typeof jtsClient.getTaskSummary> =>
  jtsClient.getTaskSummary(undefined, date)

export const getTaskSummaryForEmployee = (
  employeeId: string,
  date?: string
): ReturnType<typeof jtsClient.getTaskSummary> => jtsClient.getTaskSummary(employeeId, date)

/** Doc name `getActiveTimers` — returns a single active timer doc or null. */
export const getActiveTimers = (employeeId?: string): ReturnType<typeof jtsClient.getActiveTimer> =>
  jtsClient.getActiveTimer(employeeId)
