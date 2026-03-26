/**
 * Normalize JTS API responses — backend often returns
 * `{ success?, data, message?, pagination? }` or raw entities.
 */
import type {
  Task,
  TaskListResponse,
  SLAStatus,
  TaskApproval,
  TaskTimer,
  TaskQualityRating,
  JtsTaskComment,
  JtsTaskAttachment,
  JtsTaskReview,
  JtsTaskQuality,
  TaskTimerSession,
} from '../types/task.types'
import type { JtsTimelineEvent, JtsSubtask, JtsExtensionRequest } from '@etelios/shared/lib/jts'

function isRecord(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}

/** Unwrap `data` once; if already T, return as-is. */
export function unwrapJtsData<T>(raw: unknown): T {
  if (raw === null || raw === undefined) return raw as T
  if (isRecord(raw) && 'data' in raw && raw.data !== undefined) {
    return raw.data as T
  }
  return raw as T
}

export function normalizeTaskList(raw: unknown): TaskListResponse {
  const r = isRecord(raw) ? raw : {}
  const inner = unwrapJtsData<Task[] | TaskListResponse | Record<string, unknown>>(raw)

  if (Array.isArray(inner)) {
    return {
      data: inner,
      total: inner.length,
      page: 1,
      limit: inner.length || 25,
    }
  }

  if (isRecord(inner) && Array.isArray(inner.data)) {
    const pag = isRecord(inner.pagination) ? inner.pagination : {}
    const data = inner.data as Task[]
    return {
      data,
      total: Number(inner.total ?? pag.total ?? data.length),
      page: Number(inner.page ?? pag.page ?? 1),
      limit: Number(inner.limit ?? pag.limit ?? 25),
    }
  }

  return { data: [], total: 0, page: 1, limit: 25 }
}

export function normalizeTask(raw: unknown): Task {
  const t = unwrapJtsData<Task>(raw)
  if (t == null || typeof t !== 'object') {
    throw new Error('Invalid task response from JTS')
  }
  return t as Task
}

export function normalizeSLA(raw: unknown): SLAStatus {
  return unwrapJtsData<SLAStatus>(raw) as SLAStatus
}

export function normalizeTimer(raw: unknown): TaskTimer {
  return unwrapJtsData<TaskTimer>(raw) as TaskTimer
}

export function normalizeApproval(raw: unknown): TaskApproval {
  return unwrapJtsData<TaskApproval>(raw) as TaskApproval
}

export function normalizeApprovalList(raw: unknown): TaskApproval[] {
  const u = unwrapJtsData<TaskApproval[] | { data?: TaskApproval[] }>(raw)
  if (Array.isArray(u)) return u
  if (isRecord(u) && Array.isArray(u.data)) return u.data as TaskApproval[]
  return []
}

export function normalizeQuality(raw: unknown): TaskQualityRating {
  return unwrapJtsData<TaskQualityRating>(raw) as TaskQualityRating
}

export function normalizeTimelineArray(raw: unknown): JtsTimelineEvent[] {
  const u = unwrapJtsData<JtsTimelineEvent[] | { events?: JtsTimelineEvent[] }>(raw)
  if (Array.isArray(u)) return u
  if (isRecord(u) && Array.isArray(u.events)) return u.events as JtsTimelineEvent[]
  return []
}

export function normalizeSubtasks(raw: unknown): JtsSubtask[] {
  const u = unwrapJtsData<JtsSubtask[]>(raw)
  return Array.isArray(u) ? u : []
}

export function normalizeExtensionRequest(raw: unknown): JtsExtensionRequest {
  return unwrapJtsData<JtsExtensionRequest>(raw) as JtsExtensionRequest
}

export function normalizeBulkResult(raw: unknown): { updated?: number; tasks?: Task[] } {
  const u = unwrapJtsData<{ updated?: number; tasks?: Task[] }>(raw)
  return isRecord(u) ? u : {}
}

export function normalizeCommentList(raw: unknown): JtsTaskComment[] {
  const u = unwrapJtsData<JtsTaskComment[] | { comments?: JtsTaskComment[]; data?: JtsTaskComment[] }>(raw)
  if (Array.isArray(u)) return u
  if (isRecord(u) && Array.isArray(u.comments)) return u.comments as JtsTaskComment[]
  if (isRecord(u) && Array.isArray(u.data)) return u.data as JtsTaskComment[]
  return []
}

export function normalizeComment(raw: unknown): JtsTaskComment {
  return unwrapJtsData<JtsTaskComment>(raw) as JtsTaskComment
}

export function normalizeAttachmentList(raw: unknown): JtsTaskAttachment[] {
  const u = unwrapJtsData<JtsTaskAttachment[] | { attachments?: JtsTaskAttachment[]; data?: JtsTaskAttachment[] }>(raw)
  if (Array.isArray(u)) return u
  if (isRecord(u) && Array.isArray(u.attachments)) return u.attachments as JtsTaskAttachment[]
  if (isRecord(u) && Array.isArray(u.data)) return u.data as JtsTaskAttachment[]
  return []
}

export function normalizeTaskAttachment(raw: unknown): JtsTaskAttachment {
  return unwrapJtsData<JtsTaskAttachment>(raw) as JtsTaskAttachment
}

export function normalizeReviewList(raw: unknown): JtsTaskReview[] {
  const u = unwrapJtsData<JtsTaskReview[] | { reviews?: JtsTaskReview[]; data?: JtsTaskReview[] }>(raw)
  if (Array.isArray(u)) return u
  if (isRecord(u) && Array.isArray(u.reviews)) return u.reviews as JtsTaskReview[]
  if (isRecord(u) && Array.isArray(u.data)) return u.data as JtsTaskReview[]
  return []
}

export function normalizeTaskQuality(raw: unknown): JtsTaskQuality {
  return unwrapJtsData<JtsTaskQuality>(raw) as JtsTaskQuality
}

export function normalizeTimerSessions(raw: unknown): TaskTimerSession[] {
  const u = unwrapJtsData<TaskTimerSession[] | { sessions?: TaskTimerSession[]; data?: TaskTimerSession[] }>(raw)
  if (Array.isArray(u)) return u
  if (isRecord(u) && Array.isArray(u.sessions)) return u.sessions as TaskTimerSession[]
  if (isRecord(u) && Array.isArray(u.data)) return u.data as TaskTimerSession[]
  return []
}
