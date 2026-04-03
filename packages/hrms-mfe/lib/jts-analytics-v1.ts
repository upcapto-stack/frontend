/**
 * Normalizes GET /jts/analytics (v1 contract) for UI + tests.
 * See docs/JTS_API_CONTRACT_V1_FRONTEND.md
 */

function isRecord(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}

export type JtsAnalyticsDeptRow = {
  name: string
  avgRating: number
  tasksCompleted: number
  tasksPending: number
  onTime: number
}

export type JtsAnalyticsStatusRow = {
  status: string
  count: number
}

export type JtsMonthlyPerformancePoint = {
  date: string
  score: number
}

export type JtsAnalyticsV1 = {
  overall: {
    avgRating: number
    totalReviews: number
    completedTasks: number
    pendingTasks: number
    onTimeCompletion: number
  }
  byDepartment: JtsAnalyticsDeptRow[]
  byStatus: JtsAnalyticsStatusRow[]
  openAlerts: unknown[]
  trends: {
    ratings: number[]
    tasksCompleted: number[]
    onTimeCompletion: number[]
    monthlyPerformance: JtsMonthlyPerformancePoint[]
  }
}

const num = (v: unknown) => (typeof v === 'number' && !Number.isNaN(v) ? v : Number(v) || 0)

function normalizeDeptRow(r: unknown): JtsAnalyticsDeptRow | null {
  if (!isRecord(r)) return null
  const name =
    (typeof r.name === 'string' && r.name) ||
    (typeof r.department === 'string' && r.department) ||
    (typeof r.departmentName === 'string' && r.departmentName) ||
    (typeof r.dept === 'string' && r.dept) ||
    (typeof r.team === 'string' && r.team) ||
    ''
  if (!name) return null
  return {
    name,
    avgRating: num(r.avgRating ?? r.avg_rating ?? r.averageRating ?? r.rating ?? r.score),
    tasksCompleted: num(
      r.tasksCompleted ?? r.tasks_completed ?? r.completedTasks ?? r.completed_tasks ?? r.completed
    ),
    tasksPending: num(
      r.tasksPending ?? r.tasks_pending ?? r.pendingTasks ?? r.pending_tasks ?? r.pending ?? r.open
    ),
    onTime: num(r.onTime ?? r.on_time ?? r.onTimeCompletion ?? r.on_time_completion ?? r.on_time_pct),
  }
}

function normalizeStatusRow(r: unknown): JtsAnalyticsStatusRow | null {
  if (!isRecord(r)) return null
  const status =
    (typeof r.status === 'string' && r.status) ||
    (typeof r.state === 'string' && r.state) ||
    (typeof r.name === 'string' && r.name) ||
    (typeof r.label === 'string' && r.label) ||
    ''
  if (!status) return null
  return { status, count: num(r.count ?? r.total ?? r.value) }
}

function normalizeMonthlyPoint(r: unknown): JtsMonthlyPerformancePoint | null {
  if (!isRecord(r)) return null
  const date =
    (typeof r.date === 'string' && r.date) ||
    (typeof r.month === 'string' && r.month) ||
    (typeof r.period === 'string' && r.period) ||
    ''
  if (!date) return null
  return { date, score: num(r.score ?? r.value ?? r.avgRating ?? r.avg_rating ?? r.rating) }
}

/** Accepts raw API response or `{ data: { ... } }`. */
export function normalizeJtsAnalyticsV1(raw: unknown): JtsAnalyticsV1 {
  if (!raw || typeof raw !== 'object') {
    return emptyAnalyticsV1()
  }
  const L = raw as Record<string, unknown>
  const root = (L.data as Record<string, unknown>) ?? L

  const overall = (root.overall as Record<string, unknown>) ?? root
  const tr = root.trends && typeof root.trends === 'object' ? (root.trends as Record<string, unknown>) : {}

  const ratings = Array.isArray(tr.ratings)
    ? (tr.ratings as number[]).map((x) => num(x))
    : Array.isArray(tr.ratingTrend)
      ? (tr.ratingTrend as unknown[]).map((x) => (isRecord(x) ? num(x.value ?? x.score ?? x.avgRating) : num(x)))
      : Array.isArray(tr.avgRatings)
        ? (tr.avgRatings as unknown[]).map((x) => num(x))
        : []
  const tasksCompleted = Array.isArray(tr.tasksCompleted)
    ? (tr.tasksCompleted as number[]).map((x) => num(x))
    : Array.isArray(tr.tasks_completed)
      ? (tr.tasks_completed as number[]).map((x) => num(x))
      : Array.isArray(tr.completedTasksTrend)
        ? (tr.completedTasksTrend as unknown[]).map((x) => (isRecord(x) ? num(x.value ?? x.count ?? x.completed) : num(x)))
      : []
  const onTimeCompletion = Array.isArray(tr.onTimeCompletion)
    ? (tr.onTimeCompletion as number[]).map((x) => num(x))
    : Array.isArray(tr.on_time_completion)
      ? (tr.on_time_completion as number[]).map((x) => num(x))
      : []

  const monthlyRaw = tr.monthlyPerformance ?? tr.monthly_performance
  const monthlyPerformance = Array.isArray(monthlyRaw)
    ? (monthlyRaw as unknown[]).map(normalizeMonthlyPoint).filter(Boolean) as JtsMonthlyPerformancePoint[]
    : []

  const byDeptRaw =
    root.byDepartment ?? root.by_department ?? root.departmentPerformance ?? root.department_breakdown
  const byDepartment = Array.isArray(byDeptRaw)
    ? (byDeptRaw as unknown[]).map(normalizeDeptRow).filter(Boolean) as JtsAnalyticsDeptRow[]
    : []

  const byStatusRaw =
    root.byStatus ?? root.by_status ?? root.statusBreakdown ?? root.taskStatus ?? root.task_status
  const byStatus = Array.isArray(byStatusRaw)
    ? (byStatusRaw as unknown[]).map(normalizeStatusRow).filter(Boolean) as JtsAnalyticsStatusRow[]
    : []

  const openAlertsRaw = root.openAlerts ?? root.open_alerts
  const openAlerts = Array.isArray(openAlertsRaw) ? openAlertsRaw : []

  return {
    overall: {
      avgRating: num(overall.avgRating ?? overall.avg_rating),
      totalReviews: num(overall.totalReviews ?? overall.total_reviews),
      completedTasks: num(overall.completedTasks ?? overall.completed_tasks ?? overall.completed),
      pendingTasks: num(overall.pendingTasks ?? overall.pending_tasks ?? overall.pending),
      onTimeCompletion: num(
        overall.onTimeCompletion ??
          overall.on_time_pct ??
          overall.onTime ??
          overall.onTimeRate ??
          overall.on_time_completion
      ),
    },
    byDepartment,
    byStatus,
    openAlerts,
    trends: {
      ratings,
      tasksCompleted,
      onTimeCompletion,
      monthlyPerformance,
    },
  }
}

export function emptyAnalyticsV1(): JtsAnalyticsV1 {
  return {
    overall: {
      avgRating: 0,
      totalReviews: 0,
      completedTasks: 0,
      pendingTasks: 0,
      onTimeCompletion: 0,
    },
    byDepartment: [],
    byStatus: [],
    openAlerts: [],
    trends: {
      ratings: [],
      tasksCompleted: [],
      onTimeCompletion: [],
      monthlyPerformance: [],
    },
  }
}
