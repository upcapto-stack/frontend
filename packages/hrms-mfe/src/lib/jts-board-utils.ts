/** Kanban column keys — checklist §6 (board). */
export type BoardColumnKey =
  | 'todo'
  | 'accepted'
  | 'inProgress'
  | 'pendingApproval'
  | 'pendingReview'
  | 'blocked'
  | 'done'

export const BOARD_COLUMN_KEYS: BoardColumnKey[] = [
  'todo',
  'accepted',
  'inProgress',
  'pendingApproval',
  'pendingReview',
  'blocked',
  'done',
]

/** Target API status when moving a card into this column (kanban → PATCH/update). */
export const BOARD_COLUMN_API_STATUS: Record<BoardColumnKey, string> = {
  todo: 'ASSIGNED',
  accepted: 'ACCEPTED',
  inProgress: 'IN_PROGRESS',
  pendingApproval: 'PENDING_APPROVAL',
  pendingReview: 'PENDING_REVIEW',
  blocked: 'BLOCKED',
  done: 'COMPLETED',
}

export function emptyBoard(): Record<BoardColumnKey, unknown[]> {
  return {
    todo: [],
    accepted: [],
    inProgress: [],
    pendingApproval: [],
    pendingReview: [],
    blocked: [],
    done: [],
  }
}

/** Assign each task to exactly one column (blocked / terminal states first). */
export function groupTasksForBoard(allTasks: unknown[]): Record<BoardColumnKey, unknown[]> {
  const out = emptyBoard()
  for (const raw of allTasks) {
    const t = raw as { id?: string; status?: string; isBlocked?: boolean }
    const st = String(t.status ?? '')
    let k: BoardColumnKey
    if (['COMPLETED', 'DONE', 'REJECTED', 'CANCELLED', 'ARCHIVED'].includes(st)) {
      k = 'done'
    } else if (t.isBlocked || st === 'BLOCKED') {
      k = 'blocked'
    } else if (st === 'ACCEPTED') {
      k = 'accepted'
    } else if (st === 'IN_PROGRESS' || st === 'ON_HOLD') {
      k = 'inProgress'
    } else if (st === 'PENDING_APPROVAL' || st === 'REVIEW') {
      k = 'pendingApproval'
    } else if (st === 'PENDING_REVIEW') {
      k = 'pendingReview'
    } else if (st === 'ASSIGNED' || st === 'TODO') {
      k = 'todo'
    } else {
      k = 'todo'
    }
    ;(out[k] as unknown[]).push(raw)
  }
  return out
}

export function flattenBoardTasks(tasks: Record<BoardColumnKey, unknown[]>): unknown[] {
  return BOARD_COLUMN_KEYS.flatMap((k) => tasks[k] as unknown[])
}
