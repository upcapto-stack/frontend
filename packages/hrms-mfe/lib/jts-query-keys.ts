/** TanStack Query keys for JTS — keep aligned with `jts-client` usage. */

export const jtsQueryKeys = {
  tasks: (filters?: Record<string, unknown>) => ['jts', 'tasks', filters ?? {}] as const,
  task: (id: string) => ['jts', 'task', id] as const,
  taskSummary: (employeeId?: string | null, date?: string) =>
    ['jts', 'tasks', 'summary', employeeId ?? 'me', date ?? ''] as const,
  taskComments: (id: string) => ['jts', 'task', id, 'comments'] as const,
  taskAttachments: (id: string) => ['jts', 'task', id, 'attachments'] as const,
  taskAttachmentDownload: (id: string, attachmentId: string) =>
    ['jts', 'task', id, 'attachments', attachmentId, 'download'] as const,
  taskSubtasks: (id: string) => ['jts', 'task', id, 'subtasks'] as const,
  taskReviews: (id: string) => ['jts', 'task', id, 'reviews'] as const,
  taskApprovals: (id: string) => ['jts', 'task', id, 'approvals'] as const,
  taskQuality: (id: string) => ['jts', 'task', id, 'quality'] as const,
  taskTimeline: (id: string) => ['jts', 'task', id, 'timeline'] as const,
  taskTimerSessions: (id: string) => ['jts', 'task', id, 'timer', 'sessions'] as const,
  pendingApprovals: (approverId: string) => ['jts', 'approvals', 'pending', approverId] as const,
  pendingApprovalsMe: () => ['jts', 'approvals', 'pending', 'me'] as const,
  myTasks: (filters?: Record<string, unknown>) => ['jts', 'tasks', 'my', filters ?? {}] as const,
  mySelfTasks: (filters?: Record<string, unknown>) => ['jts', 'self-tasks', 'my', filters ?? {}] as const,
  currentTenant: () => ['jts', 'tenant', 'current'] as const,
  analytics: () => ['jts', 'analytics'] as const,
  reviewQueue: (reviewerId: string) => ['jts', 'tasks', 'review-queue', reviewerId] as const,
}
