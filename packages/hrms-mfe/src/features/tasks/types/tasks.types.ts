/** Task list route scopes (API + UI). */
export type TaskListScope = 'my' | 'self' | 'assigned_by_me'

/** Input to list fetch — mirrors previous inline `fetchTasks` argument shape. */
export type TasksListFetchInput = {
  searchTerm: string
  statusFilter: string
  priorityFilter: string
  taskListScope: TaskListScope
  assignerId?: string | null
}

/** KPI strip for summary cards and client-side fallback aggregation. */
export type TaskSummaryKpi = {
  total: number
  completed: number
  inProgress: number
  pending: number
  slaBreached: number
}
