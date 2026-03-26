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
import { getUserRole } from '@/lib/auth-helpers'
import { parseReviewsFromApi, type JtsReviewRow } from '@/lib/jts-reviews-map'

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
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const [userRole, setUserRole] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterDept, setFilterDept] = useState('all')
  const [filterPeriod, setFilterPeriod] = useState('all')
  const [showFilter, setShowFilter] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState<string | null>(null)
  const [showExportModal, setShowExportModal] = useState(false)
  const [reviews, setReviews] = useState<JtsReviewRow[]>([])
  const [reviewsLoading, setReviewsLoading] = useState(true)
  const [reviewsError, setReviewsError] = useState<string | null>(null)

  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  useEffect(() => {
    setUserRole(getUserRole())
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setReviewsLoading(true)
      try {
        const { jtsClient } = await import('@/lib/api/jts-client')
        const raw = await jtsClient.getReviews()
        if (!cancelled) {
          setReviews(parseReviewsFromApi(raw))
          setReviewsError(null)
        }
      } catch (e) {
        if (!cancelled) {
          setReviews([])
          setReviewsError(e instanceof Error ? e.message : 'Failed to load reviews')
        }
      } finally {
        if (!cancelled) setReviewsLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const departments = useMemo(() => {
    const s = new Set<string>()
    for (const r of reviews) {
      if (r.department) s.add(String(r.department))
    }
    return ['all', ...Array.from(s).sort()]
  }, [reviews])

  const periods = useMemo(() => {
    const s = new Set<string>()
    for (const r of reviews) {
      if (r.reviewPeriod) s.add(String(r.reviewPeriod))
    }
    return ['all', ...Array.from(s).sort()]
  }, [reviews])

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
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
  }, [reviews, searchTerm, filterStatus, filterDept, filterPeriod])

  const avgRatingDisplay =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.overallRating, 0) / reviews.length).toFixed(1)
      : '—'

  const selectedReview = reviews.find((r) => r.id === showDetailsModal)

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

  const statsRow = (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Reviews</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{reviews.length}</p>
            </div>
            <Award className="h-8 w-8 text-blue-500" />
         </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {reviews.filter((r) => r.status === 'COMPLETED').length}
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
                {reviews.filter((r) => r.status === 'IN_PROGRESS').length}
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
      {reviews.length === 0 && !reviewsLoading && (
        <Card>
          <CardContent className="p-12 text-center">
            <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No performance reviews found</p>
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
      {reviewsLoading && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Loading reviews…</p>
      )}
      {reviewsError && <p className="text-sm text-amber-600 dark:text-amber-400 mt-2">{reviewsError}</p>}
      {!reviewsLoading && !reviewsError && reviews.length === 0 && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">No reviews returned from API.</p>
      )}
    </>
  )

  if (isEmployee) {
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
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">Performance Reviews</h1>
              <p className="text-gray-600 dark:text-gray-400">Performance reviews from the JTS reviews API (read-only)</p>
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
