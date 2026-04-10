'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { Label } from '@/components/ui/label'
import {
  TrendingUp,
  BarChart3,
  Target,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  Filter,
  RefreshCw,
  Award,
} from 'lucide-react'
import { emptyAnalyticsV1, normalizeJtsAnalyticsV1 } from '@/lib/jts-analytics-v1'
import { getNavTier, type NavTier } from '@etelios/shared/lib/hrms-nav-access'
import { getCurrentEmployeeId, getCurrentEmployeeIdStrict } from '@/lib/auth-helpers'
import { coalesceEffectivePermissionStrings, useAuthStore } from '@etelios/shared'

type ManagerAnalyticsTab = 'self' | 'team'

export default function JTSPerformanceAnalyticsPage() {
  const authUser = useAuthStore((s) => s.user)
  const [navTier, setNavTier] = useState<NavTier | null>(null)
  const [managerTab, setManagerTab] = useState<ManagerAnalyticsTab>('team')
  const [timeRange, setTimeRange] = useState('6months')
  const [department, setDepartment] = useState('all')
  const [teamId, setTeamId] = useState('')
  const [showFilter, setShowFilter] = useState(false)
  const [liveAnalytics, setLiveAnalytics] = useState<unknown>(null)
  const [liveError, setLiveError] = useState<string | null>(null)
  const [analyticsLoading, setAnalyticsLoading] = useState(true)

  useEffect(() => {
    setNavTier(getNavTier({ permissions: coalesceEffectivePermissionStrings(authUser ?? null) }))
  }, [authUser])

  const loadAnalytics = useCallback(async () => {
    if (navTier === null) return
    setAnalyticsLoading(true)
    try {
      const { jtsClient } = await import('@/lib/api/jts-client')
      const me = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()
      const base: Record<string, string> = {
        timeRange,
        ...(department !== 'all' ? { department } : {}),
        ...(teamId.trim() ? { teamId: teamId.trim() } : {}),
      }

      if (navTier === 'employee' && me) {
        base.employeeId = me
      } else if (navTier === 'manager' && me) {
        if (managerTab === 'self') {
          base.employeeId = me
        } else {
          base.managerId = me
        }
      }

      const data = await jtsClient.getAnalytics(base)
      setLiveAnalytics(data)
      setLiveError(null)
    } catch (e) {
      setLiveError(e instanceof Error ? e.message : 'Failed to load analytics')
      setLiveAnalytics(null)
    } finally {
      setAnalyticsLoading(false)
    }
  }, [timeRange, department, teamId, navTier, managerTab])

  useEffect(() => {
    void loadAnalytics()
  }, [loadAnalytics])

  const analytics = useMemo(() => {
    if (!liveAnalytics || typeof liveAnalytics !== 'object') return emptyAnalyticsV1()
    return normalizeJtsAnalyticsV1(liveAnalytics)
  }, [liveAnalytics])

  const scopeLabel = useMemo(() => {
    if (!navTier) return 'Loading…'
    if (navTier === 'employee') return 'Your performance'
    if (navTier === 'manager') {
      return managerTab === 'self' ? 'Your performance' : 'Team performance'
    }
    if (navTier === 'hr') return 'Organization (HR)'
    if (navTier === 'admin') return 'Organization'
    return 'Organization'
  }, [navTier, managerTab])

  const handleFilter = () => {
    setShowFilter(true)
  }

  const handleRefresh = () => {
    void loadAnalytics()
  }

  if (navTier === null) {
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto flex min-h-[40vh] items-center justify-center text-muted-foreground">
          Loading…
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Performance analytics
                </h1>
                <Badge variant="secondary" className="font-normal">
                  {scopeLabel}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Scoped by your role: employees see their own metrics; managers can switch to team; HR and admins see the
                organization.
              </p>
              {navTier === 'manager' && (
                <div className="flex flex-wrap gap-2 mt-3">
                  <Button
                    type="button"
                    size="sm"
                    variant={managerTab === 'self' ? 'default' : 'outline'}
                    onClick={() => setManagerTab('self')}
                  >
                    My performance
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={managerTab === 'team' ? 'default' : 'outline'}
                    onClick={() => setManagerTab('team')}
                  >
                    Team
                  </Button>
                </div>
              )}
              {analyticsLoading && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Loading analytics…</p>
              )}
              {liveError && (
                <p className="text-sm text-amber-600 dark:text-amber-400 mt-2">
                  {liveError} — charts show zeros until the API responds.
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="1year">Last Year</option>
              </select>
              <Button variant="outline" size="sm" onClick={handleFilter}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm" onClick={handleRefresh}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Performance Rating</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {analytics.overall.avgRating}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    From JTS analytics API
                  </p>
                </div>
                <Award className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Reviews</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {analytics.overall.totalReviews}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {navTier === 'employee' || (navTier === 'manager' && managerTab === 'self')
                      ? 'Your scope'
                      : 'Rollup for current filters'}
                  </p>
                </div>
                <BarChart3 className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Tasks Completed</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {analytics.overall.completedTasks}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {analytics.overall.pendingTasks} pending
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">On-Time Completion</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {analytics.overall.onTimeCompletion}%
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">From JTS analytics API</p>
                </div>
                <Clock className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Trends */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              Performance Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Rating Trend */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Average Rating Trend
                  </span>
                </div>
                {analytics.trends.ratings.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400 py-8 text-center border border-dashed rounded-lg">
                    No trend series from API yet (expects `trends.ratings`).
                  </p>
                ) : (
                  <div className="flex items-end gap-2 h-32">
                    {analytics.trends.ratings.map((rating, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        <div
                          className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                          style={{ height: `${(rating / 5) * 100}%` }}
                          title={`Month ${index + 1}: ${rating}`}
                        />
                        <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          M{index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Tasks Completed Trend */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Tasks Completed Trend
                  </span>
                </div>
                {analytics.trends.tasksCompleted.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400 py-8 text-center border border-dashed rounded-lg">
                    No trend series from API yet (expects `trends.tasksCompleted`).
                  </p>
                ) : (
                  <div className="flex items-end gap-2 h-32">
                    {analytics.trends.tasksCompleted.map((count, index) => {
                      const maxCount = Math.max(
                        ...analytics.trends.tasksCompleted,
                        1
                      )
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <div
                            className="w-full bg-green-500 rounded-t hover:bg-green-600 transition-colors"
                            style={{ height: `${(count / maxCount) * 100}%` }}
                            title={`Month ${index + 1}: ${count} tasks`}
                          />
                          <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            M{index + 1}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {analytics.trends.monthlyPerformance.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Monthly performance (score)
                    </span>
                  </div>
                  <div className="flex items-end gap-2 h-32">
                    {analytics.trends.monthlyPerformance.map((pt) => {
                      const maxScore = Math.max(
                        ...analytics.trends.monthlyPerformance.map((p) => p.score),
                        1
                      )
                      return (
                        <div key={pt.date} className="flex-1 flex flex-col items-center min-w-0">
                          <div
                            className="w-full bg-violet-500 rounded-t hover:bg-violet-600 transition-colors"
                            style={{ height: `${(pt.score / maxScore) * 100}%` }}
                            title={`${pt.date}: ${pt.score}`}
                          />
                          <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 truncate max-w-full">
                            {pt.date.slice(0, 7)}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-orange-500" />
                Tasks by status
              </CardTitle>
            </CardHeader>
            <CardContent>
              {analytics.byStatus.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">
                  No <code className="text-xs">byStatus</code> data from API yet.
                </p>
              ) : (
                <ul className="space-y-2 text-sm">
                  {analytics.byStatus.map((row) => (
                    <li
                      key={row.status}
                      className="flex justify-between border border-gray-200 dark:border-gray-700 rounded-md px-3 py-2"
                    >
                      <span className="font-medium text-gray-900 dark:text-white">{row.status}</span>
                      <Badge variant="secondary">{row.count}</Badge>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" />
                Open alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              {analytics.openAlerts.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">
                  No <code className="text-xs">openAlerts</code> from API.
                </p>
              ) : (
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-300 max-h-64 overflow-y-auto">
                  {analytics.openAlerts.map((a, i) => (
                    <li key={i} className="border rounded-md p-2 bg-gray-50 dark:bg-gray-900/40 font-mono break-all">
                      {typeof a === 'string' ? a : JSON.stringify(a)}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Department Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-500" />
              Performance by Department
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.byDepartment.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400 py-6 text-center">
                  No department breakdown from API yet (expects `byDepartment` array).
                </p>
              ) : (
                analytics.byDepartment.map((dept) => {
                  const total = dept.tasksCompleted + dept.tasksPending
                  const pct = total > 0 ? Math.round((dept.tasksCompleted / total) * 100) : 0
                  return (
                    <div
                      key={dept.name}
                      className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {dept.tasksCompleted} completed • {dept.tasksPending} pending
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Rating</p>
                            <p className="text-xl font-bold text-gray-900 dark:text-white">
                              {dept.avgRating}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600 dark:text-gray-400">On-Time</p>
                            <p className="text-xl font-bold text-green-600 dark:text-green-400">
                              {dept.onTime}%
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-gray-600 dark:text-gray-400">Task Completion</span>
                            <span className="text-xs font-medium text-gray-900 dark:text-white">{pct}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-gray-600 dark:text-gray-400">On-Time Rate</span>
                            <span className="text-xs font-medium text-gray-900 dark:text-white">
                              {dept.onTime}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${dept.onTime}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </CardContent>
        </Card>

        {/* Filter Modal */}
        <Modal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          title="Filter Analytics"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Time Range</Label>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="1year">Last Year</option>
              </select>
            </div>
            <div>
              <Label>Department</Label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Departments</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
            <div>
              <Label htmlFor="team-id">Team ID (optional)</Label>
              <input
                id="team-id"
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                placeholder="e.g. team-123"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <Label>Metric Type</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Metrics</option>
                <option value="rating">Performance Rating</option>
                <option value="tasks">Task Completion</option>
                <option value="ontime">On-Time Completion</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowFilter(false)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  setShowFilter(false)
                  void loadAnalytics()
                }}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </Modal>

      </div>
    </AppLayout>
  )
}

