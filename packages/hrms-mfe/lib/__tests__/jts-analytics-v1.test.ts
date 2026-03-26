import { normalizeJtsAnalyticsV1 } from '../jts-analytics-v1'

const sample = {
  success: true,
  data: {
    overall: {
      avgRating: 4.2,
      totalReviews: 10,
      completedTasks: 100,
      pendingTasks: 5,
      onTimeCompletion: 88,
    },
    byDepartment: [
      { name: 'Sales', avgRating: 4, tasksCompleted: 50, tasksPending: 2, onTime: 90 },
    ],
    byStatus: [
      { status: 'IN_PROGRESS', count: 12 },
      { status: 'COMPLETED', count: 40 },
    ],
    trends: {
      ratings: [4, 4.1],
      tasksCompleted: [10, 20],
      onTimeCompletion: [80, 88],
      monthlyPerformance: [
        { date: '2026-01-01', score: 70 },
        { date: '2026-02-01', score: 75 },
      ],
    },
    openAlerts: [{ taskId: 't1', message: 'SLA' }],
  },
}

describe('normalizeJtsAnalyticsV1', () => {
  it('maps v1 contract sample', () => {
    const a = normalizeJtsAnalyticsV1(sample)
    expect(a.overall.completedTasks).toBe(100)
    expect(a.byDepartment).toHaveLength(1)
    expect(a.byDepartment[0].name).toBe('Sales')
    expect(a.byStatus).toHaveLength(2)
    expect(a.openAlerts).toHaveLength(1)
    expect(a.trends.monthlyPerformance).toHaveLength(2)
    expect(a.trends.ratings).toEqual([4, 4.1])
  })
})
