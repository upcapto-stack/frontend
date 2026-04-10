'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { Label } from '@/components/ui/label'
import { handleBackToShell } from '@/lib/navigation-helpers'
import {
  Star,
  Award,
  CheckCircle,
  Clock,
  Filter,
  Search,
  Download,
  Eye,
  ArrowLeft,
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import {
  getCurrentEmployeeId,
  getCurrentEmployeeIdStrict,
  getCurrentEmployeeName,
} from '@/lib/auth-helpers'
import { apiClient, coalesceEffectivePermissionStrings, useAuthStore } from '@etelios/shared'
import { getNavTier, type NavTier } from '@etelios/shared/lib/hrms-nav-access'
import { parseReviewsFromApi, type JtsReviewRow } from '@/lib/jts-reviews-map'

type ManagerTeamState = { status: 'na' } | { status: 'loading' } | { status: 'ready'; ids: Set<string> }

function idsMatch(a: string, b: string): boolean {
  const x = String(a || '').trim().toLowerCase()
  const y = String(b || '').trim().toLowerCase()
  return Boolean(x && y && x === y)
}

function extractHrEmployeesForTeam(raw: unknown): { employeeId: string; reportingManager?: string }[] {
  const r = raw as Record<string, unknown> | unknown[] | null | undefined
  let list: unknown[] = []
  if (Array.isArray(r)) list = r
  else if (r && typeof r === 'object') {
    const d = (r as Record<string, unknown>).data
    if (Array.isArray(d)) list = d
    else if (d && typeof d === 'object' && Array.isArray((d as Record<string, unknown>).data)) {
      list = (d as Record<string, unknown>).data as unknown[]
    }
  }
  return list
    .map((item) => {
      const o = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>
      return {
        employeeId: String(o.employeeId || o.id || '').trim(),
        reportingManager: String(o.reportingManager || o.reporting_manager || o.managerName || ''),
      }
    })
    .filter((e) => e.employeeId)
}

async function fetchManagerTeamEmployeeIds(): Promise<string[]> {
  const myId = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()
  if (!myId) return []
  try {
    const res = await apiClient.get('/api/hr/employees', {
      params: { manager: myId, limit: 300, page: 1 },
    })
    let rows = extractHrEmployeesForTeam(res.data)
    if (!rows.length) {
      const allRes = await apiClient.get('/api/hr/employees', { params: { limit: 500, page: 1 } })
      rows = extractHrEmployeesForTeam(allRes.data)
      const myLower = myId.toLowerCase()
      const nameLower = getCurrentEmployeeName().toLowerCase()
      rows = rows.filter((e) => {
        const rm = String(e.reportingManager || '').toLowerCase()
        if (!rm) return false
        return rm.includes(myLower) || (nameLower.length > 2 && rm.includes(nameLower))
      })
    }
    return rows.map((e) => e.employeeId)
  } catch {
    return []
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case 'COMPLETED':
      return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
    case 'IN_PROGRESS':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
    case 'PENDING':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
  }
}

function getRatingColor(rating: number) {
  if (rating >= 4.5) return 'text-green-600 dark:text-green-400'
  if (rating >= 4.0) return 'text-blue-600 dark:text-blue-400'
  if (rating >= 3.5) return 'text-yellow-600 dark:text-yellow-400'
  return 'text-red-600 dark:text-red-400'
}

function JTSPerformanceReviewsContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const authUser = useAuthStore((s) => s.user)
  const [navTier, setNavTier] = useState<NavTier | null>(null)
  const [managerTeam, setManagerTeam] = useState<ManagerTeamState>({ status: 'na' })
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterDept, setFilterDept] = useState('all')
  const [filterPeriod, setFilterPeriod] = useState('all')
  const [showFilter, setShowFilter] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState<string | null>(null)
  const [showExportModal, setShowExportModal] = useState(false)
  const [allReviews, setAllReviews] = useState<JtsReviewRow[]>([])
  const [reviewsLoading, setReviewsLoading] = useState(true)
  const [reviewsError, setReviewsError] = useState<string | null>(null)

  useEffect(() => {
    const t = getNavTier({ permissions: coalesceEffectivePermissionStrings(authUser ?? null) })
    setNavTier(t)
    if (t === 'manager') {
      setManagerTeam({ status: 'loading' })
      void fetchManagerTeamEmployeeIds().then((ids) => {
        setManagerTeam({ status: 'ready', ids: new Set(ids) })
      })
    } else {
      setManagerTeam({ status: 'na' })
    }
  }, [authUser])

  useEffect(() => {
    if (navTier === null) return
    let cancelled = false
    ;(async () => {
      setReviewsLoading(true)
      try {
        const { jtsClient } = await import('@/lib/api/jts-client')
        const me = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()
        const raw =
          navTier === 'employee' && me
            ? await jtsClient.getReviews({ employeeId: me })
            : await jtsClient.getReviews()
        if (!cancelled) {
          setAllReviews(parseReviewsFromApi(raw))
          setReviewsError(null)
        }
      } catch (e) {
        if (!cancelled) {
          setAllReviews([])
          setReviewsError(e instanceof Error ? e.message : 'Failed to load reviews')
        }
      } finally {
        if (!cancelled) setReviewsLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [navTier])

  const scopedReviews = useMemo(() => {
    if (!navTier) return []
    if (navTier === 'admin' || navTier === 'hr') return allReviews
    if (navTier === 'employee') {
      const me = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()
      const myName = (getCurrentEmployeeName() || '').trim().toLowerCase()
      return allReviews.filter((r) => {
        if (me && idsMatch(r.employeeId, me)) return true
        if (myName.length > 2 && r.employeeName.trim().toLowerCase() === myName) return true
        return false
      })
    }
    if (navTier === 'manager') {
      if (managerTeam.status !== 'ready') return []
      const ids = managerTeam.ids
      if (ids.size === 0) return []
      return allReviews.filter((r) => {
        const rid = String(r.employeeId || '').trim()
        if (ids.has(rid)) return true
        return [...ids].some((tid) => idsMatch(rid, tid))
      })
    }
    return allReviews
  }, [navTier, allReviews, managerTeam])

  const isEmployeeLayout = viewParam === 'employee' || navTier === 'employee'

  const scopeLoading = navTier === 'manager' && managerTeam.status === 'loading'
  const listLoading = reviewsLoading || scopeLoading || navTier === null

  const departments = useMemo(() => {
    const s = new Set<string>()
    for (const r of scopedReviews) {
      if (r.department) s.add(String(r.department))
    }
    return ['all', ...Array.from(s).sort()]
  }, [scopedReviews])

  const periods = useMemo(() => {
    const s = new Set<string>()
    for (const r of scopedReviews) {
      if (r.reviewPeriod) s.add(String(r.reviewPeriod))
    }
    return ['all', ...Array.from(s).sort()]
  }, [scopedReviews])

  const filteredReviews = useMemo(() => {
    return scopedReviews.filter((r) => {
      if (filterStatus !== 'all' && r.status !== filterStatus) return false
      if (filterDept !== 'all' && String(r.department) !== filterDept) return false
      if (filterPeriod !== 'all' && String(r.reviewPeriod) !== filterPeriod) return false
      if (!searchTerm.trim()) return true
      const q = searchTerm.toLowerCase()
      return (
        r.employeeName.toLowerCase().includes(q) ||
        r.employeeId.toLowerCase().includes(q) ||
        toDeptValue(r.department).toLowerCase().includes(q)
      )
    })
  }, [scopedReviews, searchTerm, filterStatus, filterDept, filterPeriod])

  const avgRatingDisplay =
    scopedReviews.length > 0
      ? (scopedReviews.reduce((sum, r) => sum + r.overallRating, 0) / scopedReviews.length).toFixed(1)
      : '—'

  const selectedReview = scopedReviews.find((r) => r.id === showDetailsModal)

  const headerActions = (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={() => setShowFilter(true)}>
        <Filter className="h-4 w-4 mr-2" />
        Filter
      </Button>
      <Button variant="outline" size="sm" onClick={() => setShowExportModal(true)}>
        <Download className="h-4 w-4 mr-2" />
        Export
      </Button>
    </div>
  )

  const searchRow = (
    <div className="mt-4 flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search employees or reviews..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <select
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">All Status</option>
        <option value="COMPLETED">Completed</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="PENDING">Pending</option>
      </select>
    </div>
  )

  const uniqueReviewedPeople = useMemo(() => {
    const s = new Set<string>()
    for (const r of scopedReviews) {
      const id = String(r.employeeId || r.employeeName).trim()
      if (id) s.add(id)
    }
    return s.size
  }, [scopedReviews])

  const statsRow = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">In scope</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{scopedReviews.length}</p>
            </div>
            <Award className="h-8 w-8 text-blue-500" />
         </div>
        </CardContent>
      </Card>
      {(navTier === 'admin' || navTier === 'hr') && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">People</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{uniqueReviewedPeople}</p>
              </div>
              <Award className="h-8 w-8 text-violet-500 opacity-90" />
            </div>
          </CardContent>
        </Card>
      )}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {scopedReviews.filter((r) => r.status === 'COMPLETED').length}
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
              <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {scopedReviews.filter((r) => r.status === 'IN_PROGRESS').length}
              </p>
            </div>
            <Clock className="h-8 w-8 text-blue-500" />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
              <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                {scopedReviews.filter((r) => r.status === 'PENDING').length}
              </p>
            </div>
            <Clock className="h-8 w-8 text-amber-500" />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Rating</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{avgRatingDisplay}</p>
            </div>
            <Star className="h-8 w-8 text-yellow-500" />
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const list = (
    <div className="space-y-4">
      {filteredReviews.map((review) => (
        <Card key={review.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {review.employeeName}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {review.employeeId} • {toDeptValue(review.department)} • {review.reviewPeriod}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(review.status)}>{review.status.replace('_', ' ')}</Badge>
                    <div className={`text-2xl font-bold ${getRatingColor(review.overallRating)}`}>
                      {review.overallRating}
                    </div>
                    <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Goals</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${review.goals > 0 ? (review.goalsCompleted / review.goals) * 100 : 0}%`,
                          }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {review.goalsCompleted}/{review.goals}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Tasks</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{
                            width: `${
                              review.tasksTotal > 0 ? (review.tasksCompleted / review.tasksTotal) * 100 : 0
                            }%`,
                          }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {review.tasksCompleted}/{review.tasksTotal}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Reviewed By</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{review.reviewedBy}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(review.reviewDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 lg:flex-col lg:items-stretch">
                <Button variant="outline" size="sm" onClick={() => setShowDetailsModal(review.id)}>
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      {filteredReviews.length === 0 && !listLoading && (
        <Card>
          <CardContent className="p-12 text-center">
            <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              {navTier === 'manager' && managerTeam.status === 'ready' && managerTeam.ids.size === 0
                ? 'No team members found — set reporting manager on HR records or verify the manager query.'
                : navTier === 'employee' &&
                    !(getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()) &&
                    scopedReviews.length === 0
                  ? 'Link your employee profile to see reviews tied to your ID.'
                  : 'No performance reviews in your scope'}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const filterModal = (
    <Modal isOpen={showFilter} onClose={() => setShowFilter(false)} title="Filter performance reviews" size="md">
      <div className="space-y-4">
        <div>
          <Label>Status</Label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white mt-1"
          >
            <option value="all">All Status</option>
            <option value="COMPLETED">Completed</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="PENDING">Pending</option>
          </select>
        </div>
        <div>
          <Label>Department</Label>
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white mt-1"
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                {d === 'all' ? 'All Departments' : toDeptValue(d)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label>Review period</Label>
          <select
            value={filterPeriod}
            onChange={(e) => setFilterPeriod(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white mt-1"
          >
            {periods.map((p) => (
              <option key={p} value={p}>
                {p === 'all' ? 'All Periods' : p}
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="outline" onClick={() => setShowFilter(false)}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  )

  const exportModal = (
    <Modal isOpen={showExportModal} onClose={() => setShowExportModal(false)} title="Export reviews" size="md">
      <p className="text-sm text-muted-foreground">
        Export is not available until the backend exposes a reviews export endpoint.
      </p>
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="outline" onClick={() => setShowExportModal(false)}>
          Close
        </Button>
      </div>
    </Modal>
  )

  const detailsModal =
    selectedReview && showDetailsModal ? (
      <Modal
        isOpen={!!showDetailsModal}
        onClose={() => setShowDetailsModal(null)}
        title="Performance review details"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <Label>Employee</Label>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {selectedReview.employeeName} ({selectedReview.employeeId})
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {toDeptValue(selectedReview.department)} • {selectedReview.reviewPeriod}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Overall rating</Label>
              <div className="flex items-center gap-2">
                <p className={`text-2xl font-bold ${getRatingColor(selectedReview.overallRating)}`}>
                  {selectedReview.overallRating}
                </p>
                <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" />
              </div>
            </div>
            <div>
              <Label>Status</Label>
              <Badge className={getStatusColor(selectedReview.status)}>
                {selectedReview.status.replace('_', ' ')}
              </Badge>
            </div>
            <div>
              <Label>Goals completed</Label>
              <p className="text-gray-900 dark:text-white">
                {selectedReview.goalsCompleted} / {selectedReview.goals}
              </p>
            </div>
            <div>
              <Label>Tasks completed</Label>
              <p className="text-gray-900 dark:text-white">
                {selectedReview.tasksCompleted} / {selectedReview.tasksTotal}
              </p>
            </div>
            <div>
              <Label>Reviewed by</Label>
              <p className="text-gray-900 dark:text-white">{selectedReview.reviewedBy}</p>
            </div>
            <div>
              <Label>Review date</Label>
              <p className="text-gray-900 dark:text-white">
                {new Date(selectedReview.reviewDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={() => setShowDetailsModal(null)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    ) : null

  const statusHints = (
    <>
      {listLoading && <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Loading reviews…</p>}
      {reviewsError && <p className="text-sm text-amber-600 dark:text-amber-400 mt-2">{reviewsError}</p>}
      {!listLoading && !reviewsError && allReviews.length > 0 && scopedReviews.length === 0 && (
        <p className="text-sm text-amber-600 dark:text-amber-400 mt-2">
          API returned reviews, but none match your role scope (check employee IDs / team linkage).
        </p>
      )}
    </>
  )

  if (navTier === null) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
      </div>
    )
  }

  if (isEmployeeLayout) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm" onClick={() => handleBackToShell()} className="flex items-center space-x-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    My Performance Reviews
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">View your performance reviews and ratings</p>
                  {statusHints}
                </div>
              </div>
              {headerActions}
            </div>
            {searchRow}
          </div>
          {statsRow}
          {list}
          {filterModal}
          {exportModal}
          {detailsModal}
        </div>
      </div>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {navTier === 'admin' || navTier === 'hr'
                  ? 'Performance Reviews — organization'
                  : navTier === 'manager'
                    ? 'Performance Reviews — team'
                    : 'Performance Reviews'}
              </h1>
              {statusHints}
            </div>
            {headerActions}
          </div>
          {searchRow}
        </div>
        {statsRow}
        {list}
        {filterModal}
        {exportModal}
        {detailsModal}
      </div>
    </AppLayout>
  )
}

export default function JTSPerformanceReviewsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
        </div>
      }
    >
      <JTSPerformanceReviewsContent />
    </Suspense>
  )
}
