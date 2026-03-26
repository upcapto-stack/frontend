/**
 * Map GET /jts/reviews (unknown shape) to UI rows.
 */
export type JtsReviewRow = {
  id: string
  employeeName: string
  employeeId: string
  department: string
  reviewPeriod: string
  overallRating: number
  status: string
  reviewedBy: string
  reviewDate: string
  goals: number
  goalsCompleted: number
  tasksCompleted: number
  tasksTotal: number
}

function extractReviewArray(raw: unknown): unknown[] {
  if (Array.isArray(raw)) return raw
  if (raw && typeof raw === 'object') {
    const r = raw as Record<string, unknown>
    if (Array.isArray(r.data)) return r.data as unknown[]
    if (Array.isArray(r.reviews)) return r.reviews as unknown[]
    const d = r.data
    if (d && typeof d === 'object' && Array.isArray((d as Record<string, unknown>).reviews)) {
      return (d as { reviews: unknown[] }).reviews
    }
  }
  return []
}

export function parseReviewsFromApi(raw: unknown): JtsReviewRow[] {
  const list = extractReviewArray(raw)
  return list.map((item, i) => {
    const o = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>
    const n = (v: unknown) => (typeof v === 'number' && !Number.isNaN(v) ? v : Number(v) || 0)
    return {
      id: String(o.id ?? o._id ?? `review-${i}`),
      employeeName: String(o.employeeName ?? o.employee_name ?? o.name ?? '—'),
      employeeId: String(o.employeeId ?? o.employee_id ?? ''),
      department: String(o.department ?? o.dept ?? ''),
      reviewPeriod: String(o.reviewPeriod ?? o.review_period ?? o.period ?? ''),
      overallRating: n(o.overallRating ?? o.overall_rating ?? o.rating),
      status: String(o.status ?? 'PENDING'),
      reviewedBy: String(o.reviewedBy ?? o.reviewed_by ?? o.reviewer ?? ''),
      reviewDate: String(o.reviewDate ?? o.review_date ?? o.createdAt ?? ''),
      goals: n(o.goals),
      goalsCompleted: n(o.goalsCompleted ?? o.goals_completed),
      tasksCompleted: n(o.tasksCompleted ?? o.tasks_completed),
      tasksTotal: n(o.tasksTotal ?? o.tasks_total ?? o.tasks),
    }
  })
}
