/** TanStack Query keys for JTS — keep aligned with `jts-client` usage. */

export const jtsQueryKeys = {
  tasks: (filters?: Record<string, unknown>) => ['jts', 'tasks', filters ?? {}] as const,
  task: (id: string) => ['jts', 'task', id] as const,
  taskSummary: (employeeId?: string | null, date?: string) =>
    ['jts', 'tasks', 'summary', employeeId ?? 'me', date ?? ''] as const,
  taskComments: (id: string) => ['jts', 'task', id, 'comments'] as const,
  taskAttachments: (id: string) => ['jts', 'task', id, 'attachments'] as const,
  taskSubtasks: (id: string) => ['jts', 'task', id, 'subtasks'] as const,
  taskTimeline: (id: string) => ['jts', 'task', id, 'timeline'] as const,
  taskTimerSessions: (id: string) => ['jts', 'task', id, 'timer', 'sessions'] as const,
  pendingApprovals: (approverId: string) => ['jts', 'approvals', 'pending', approverId] as const,
  analytics: () => ['jts', 'analytics'] as const,
  reviewQueue: (reviewerId: string) => ['jts', 'tasks', 'review-queue', reviewerId] as const,
}
