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
  TaskTimerSession,
} from '../types/task.types'
import type {
  JtsTimelineEvent,
  JtsSubtask,
} from '@etelios/shared/lib/jts'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'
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
  unwrapJtsData,
} from './jts-response'
import { formatJtsApiErrorMessage } from './jts-error'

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
    const bp = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '')
    return `${bp}/api`
  }

  const direct = resolveJtsBaseUrl(explicit || null)
  if (direct) return direct

  if (typeof window !== 'undefined') {
    const bp = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '')
    return `${bp}/api`
  }

  const internal =
    (typeof process !== 'undefined' && process.env.API_BASE_URL?.trim()) ||
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
    ''
  if (internal) return resolveJtsBaseUrl(internal)
  return ''
}

function shouldIncludeCredentials(url: string): boolean {
  if (typeof window === 'undefined') return false
  return url.startsWith('/') || url.startsWith(window.location.origin)
}

function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return getAccessToken()
}

function buildHeaders(extra?: HeadersInit): HeadersInit {
  const token = getAuthToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
    const tenant = resolveTenantSafe(token)
    if (tenant?.tenantId) {
      headers['X-Tenant-Id'] = tenant.tenantId
    }
  }
  return { ...headers, ...(extra as Record<string, string>) }
}

function safeErrorMessage(status: number, raw: unknown): string {
  return formatJtsApiErrorMessage(status, raw, isProd)
}

/** Raw JSON or null for 204 / empty body. */
async function fetchJson(endpoint: string, options: RequestInit = {}): Promise<unknown> {
  const base = getJtsBaseUrl()
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const url = `${base}${path}`

  if (!base && typeof window !== 'undefined') {
    throw new Error('JTS is not configured (set NEXT_PUBLIC_JTS_API_URL or use HRMS proxy in production)')
  }

  const response = await fetch(url, {
    ...options,
    headers: buildHeaders(options.headers as HeadersInit),
    credentials: shouldIncludeCredentials(url) ? 'include' : options.credentials,
  })

  if (!response.ok) {
    const errBody = await response.json().catch(() => null)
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

  async createTask(data: CreateTaskDto): Promise<Task> {
    const raw = await fetchJson('/jts/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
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
    const q = encodeURIComponent(approverId)
    const raw = await fetchJson(`/jts/approvals/pending?approverId=${q}`)
    return normalizeApprovalList(raw)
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

  async getSLAAlerts(employeeId?: string, teamId?: string): Promise<Task[]> {
    const params = new URLSearchParams()
    if (employeeId) params.append('employeeId', employeeId)
    if (teamId) params.append('teamId', teamId)
    const qs = params.toString()
    const raw = await fetchJson(`/jts/sla/alerts${qs ? `?${qs}` : ''}`)
    if (Array.isArray(raw)) return raw as Task[]
    const u = unwrapJtsData<Task[] | TaskListResponse>(raw)
    if (Array.isArray(u)) return u
    if (u && typeof u === 'object' && 'data' in u && Array.isArray((u as TaskListResponse).data)) {
      return (u as TaskListResponse).data
    }
    return []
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

  async getReviews(): Promise<unknown> {
    return fetchJson('/jts/reviews')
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

  async forceCompleteTask(): Promise<Task> {
    throw new Error('Force complete is not available in backend v1. Use completeTask instead.')
  },

  async getTaskTimeline(id: string): Promise<JtsTimelineEvent[]> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/activities`)
    return normalizeTimelineArray(raw)
  },

  async requestTaskExtension(
    id: string,
    body: { requestedDueAt: string; reason: string; approverEmployeeId?: string | null }
  ): Promise<void> {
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
    await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/approvals`, {
      method: 'POST',
      body: JSON.stringify(reqBody),
    })
  },

  async getTaskSubtasks(id: string): Promise<JtsSubtask[]> {
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(id)}/subtasks`)
    return normalizeSubtasks(raw)
  },

  async bulkTasks(body: {
    action: string
    taskIds: string[]
    payload?: Record<string, unknown>
  }): Promise<{ updated?: number; tasks?: Task[] }> {
    throw new Error(
      `Bulk actions are out of scope in backend v1 (requested action: ${body.action || 'unknown'}).`
    )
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

  /** Reviewer decision on a task in review (path may vary by backend). */
  async postTaskReviewDecision(
    taskId: string,
    body: { decision: 'APPROVE' | 'REJECT' | 'REQUEST_CHANGES'; notes?: string; rating?: number }
  ): Promise<Task> {
    const status =
      body.decision === 'APPROVE'
        ? 'APPROVED'
        : 'REWORK_REQUIRED'
    const noteText = body.notes?.trim() || undefined
    const raw = await fetchJson(`/jts/tasks/${encodeURIComponent(taskId)}/reviews`, {
      method: 'POST',
      body: JSON.stringify({
        status,
        notes: noteText,
        remarks: noteText,
        rating: body.rating,
      }),
    })
    return normalizeTask(raw)
  },

  async getAnalyticsOverview(): Promise<unknown | null> {
    return fetchJsonOptional('/jts/analytics/overview')
  },

  async getAnalyticsByEmployee(): Promise<unknown | null> {
    return fetchJsonOptional('/jts/analytics/by-employee')
  },

  async getAnalyticsByTeam(): Promise<unknown | null> {
    return fetchJsonOptional('/jts/analytics/by-team')
  },

  async getAnalyticsByTaskType(): Promise<unknown | null> {
    return fetchJsonOptional('/jts/analytics/by-task-type')
  },
}
