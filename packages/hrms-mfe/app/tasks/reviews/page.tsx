'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { handleBackToShell } from '@/lib/back-navigation'
import { 
  Star, 
  Users, 
  TrendingUp, 
  MessageSquare, 
  Calendar,
  Award,
  CheckCircle,
  AlertCircle,
  Clock,
  Filter,
  Search,
  Download,
  Eye,
  Edit,
  ArrowLeft
} from 'lucide-react'

// Helper function to get user role
function getUserRole(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.role || null
    }
  } catch (e) {
    console.warn('Error getting user role:', e)
  }
  return null
}

function JTSPerformanceReviewsContent() {
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const [userRole, setUserRole] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showFilter, setShowFilter] = useState(false)
  const [showNewReviewModal, setShowNewReviewModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState<string | null>(null)
  const [showEditModal, setShowEditModal] = useState<string | null>(null)
  const [showExportModal, setShowExportModal] = useState(false)
  const [exportFormat, setExportFormat] = useState('excel')

  // Force employee view if view=employee query parameter is present
  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  useEffect(() => {
    const role = getUserRole()
    setUserRole(role)
  }, [])

  const handleFilter = () => {
    setShowFilter(true)
  }

  const handleExport = () => {
    setShowExportModal(true)
  }

  const handleExportConfirm = () => {
    alert(`Exporting performance reviews in ${exportFormat.toUpperCase()} format...`)
    setShowExportModal(false)
  }

  const handleNewReview = () => {
    setShowNewReviewModal(true)
  }

  const handleViewDetails = (reviewId: string) => {
    setShowDetailsModal(reviewId)
  }

  const handleEditReview = (reviewId: string) => {
    setShowEditModal(reviewId)
  }

  const reviews = [
    {
      id: '1',
      employeeName: 'Rajesh Kumar',
      employeeId: 'EMP001',
      department: 'Sales',
      reviewPeriod: 'Q4 2024',
      overallRating: 4.2,
      status: 'COMPLETED',
      reviewedBy: 'Priya Sharma',
      reviewDate: '2024-01-15',
      goals: 5,
      goalsCompleted: 4,
      tasksCompleted: 45,
      tasksTotal: 50
    },
    {
      id: '2',
      employeeName: 'Sneha Patel',
      employeeId: 'EMP002',
      department: 'HR',
      reviewPeriod: 'Q4 2024',
      overallRating: 4.5,
      status: 'PENDING',
      reviewedBy: 'Amit Verma',
      reviewDate: '2024-01-20',
      goals: 6,
      goalsCompleted: 5,
      tasksCompleted: 38,
      tasksTotal: 42
    },
    {
      id: '3',
      employeeName: 'Vikram Singh',
      employeeId: 'EMP003',
      department: 'IT',
      reviewPeriod: 'Q4 2024',
      overallRating: 3.8,
      status: 'IN_PROGRESS',
      reviewedBy: 'Neha Gupta',
      reviewDate: '2024-01-18',
      goals: 4,
      goalsCompleted: 3,
      tasksCompleted: 32,
      tasksTotal: 40
    }
  ]

  const selectedReview = reviews.find(r => r.id === showDetailsModal || r.id === showEditModal)

  const getStatusColor = (status: string) => {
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

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return 'text-green-600 dark:text-green-400'
    if (rating >= 4.0) return 'text-blue-600 dark:text-blue-400'
    if (rating >= 3.5) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  // Employee View - No AppLayout
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleBackToShell('hrms_referrer')}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    My Performance Reviews
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    View your performance reviews and ratings
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleFilter}>
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" onClick={handleExport}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

          {/* Search and Filters */}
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
        </div>

        {/* Stats */}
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
                    {reviews.filter(r => r.status === 'COMPLETED').length}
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
                    {reviews.filter(r => r.status === 'IN_PROGRESS').length}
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {(reviews.reduce((sum, r) => sum + r.overallRating, 0) / reviews.length).toFixed(1)}
                  </p>
                </div>
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.map((review) => (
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
                          {review.employeeId} • {review.department} • {review.reviewPeriod}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(review.status)}>
                          {review.status.replace('_', ' ')}
                        </Badge>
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
                              style={{ width: `${(review.goalsCompleted / review.goals) * 100}%` }}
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
                              style={{ width: `${(review.tasksCompleted / review.tasksTotal) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {review.tasksCompleted}/{review.tasksTotal}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Reviewed By</p>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {review.reviewedBy}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(review.reviewDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 lg:flex-col lg:items-stretch">
                    <Button variant="outline" size="sm" onClick={() => handleViewDetails(review.id)}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleEditReview(review.id)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Review
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {reviews.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No performance reviews found</p>
            </CardContent>
          </Card>
        )}

        {/* Filter Modal */}
        <Modal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          title="Filter Performance Reviews"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Status</Label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="COMPLETED">Completed</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="PENDING">Pending</option>
              </select>
            </div>
            <div>
              <Label>Department</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Departments</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
            <div>
              <Label>Review Period</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Periods</option>
                <option value="Q4 2024">Q4 2024</option>
                <option value="Q3 2024">Q3 2024</option>
                <option value="Q2 2024">Q2 2024</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowFilter(false)}>
                Close
              </Button>
              <Button onClick={() => setShowFilter(false)}>
                Apply Filters
              </Button>
            </div>
          </div>
        </Modal>

        {/* New Review Modal */}
        <Modal
          isOpen={showNewReviewModal}
          onClose={() => setShowNewReviewModal(false)}
          title="Create New Performance Review"
          size="lg"
        >
          <div className="space-y-4">
            <div>
              <Label>Employee *</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option>Select Employee</option>
                <option>Rajesh Kumar (EMP001)</option>
                <option>Sneha Patel (EMP002)</option>
                <option>Vikram Singh (EMP003)</option>
              </select>
            </div>
            <div>
              <Label>Review Period *</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option>Q4 2024</option>
                <option>Q3 2024</option>
                <option>Q2 2024</option>
              </select>
            </div>
            <div>
              <Label>Reviewer *</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option>Select Reviewer</option>
                <option>Priya Sharma</option>
                <option>Amit Verma</option>
                <option>Neha Gupta</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowNewReviewModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                alert('Performance review created successfully!')
                setShowNewReviewModal(false)
              }}>
                Create Review
              </Button>
            </div>
          </div>
        </Modal>

        {/* Details Modal */}
        {selectedReview && showDetailsModal && (
          <Modal
            isOpen={!!showDetailsModal}
            onClose={() => setShowDetailsModal(null)}
            title="Performance Review Details"
            size="lg"
          >
            <div className="space-y-4">
              <div>
                <Label>Employee</Label>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {selectedReview.employeeName} ({selectedReview.employeeId})
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedReview.department} • {selectedReview.reviewPeriod}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Overall Rating</Label>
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
                  <Label>Goals Completed</Label>
                  <p className="text-gray-900 dark:text-white">
                    {selectedReview.goalsCompleted} / {selectedReview.goals}
                  </p>
                </div>
                <div>
                  <Label>Tasks Completed</Label>
                  <p className="text-gray-900 dark:text-white">
                    {selectedReview.tasksCompleted} / {selectedReview.tasksTotal}
                  </p>
                </div>
                <div>
                  <Label>Reviewed By</Label>
                  <p className="text-gray-900 dark:text-white">{selectedReview.reviewedBy}</p>
                </div>
                <div>
                  <Label>Review Date</Label>
                  <p className="text-gray-900 dark:text-white">
                    {new Date(selectedReview.reviewDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => setShowDetailsModal(null)}>
                  Close
                </Button>
                <Button onClick={() => {
                  setShowDetailsModal(null)
                  handleEditReview(selectedReview.id)
                }}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Review
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Edit Modal */}
        {selectedReview && showEditModal && (
          <Modal
            isOpen={!!showEditModal}
            onClose={() => setShowEditModal(null)}
            title="Edit Performance Review"
            size="lg"
          >
            <div className="space-y-4">
              <div>
                <Label>Overall Rating</Label>
                <select
                  defaultValue={selectedReview.overallRating.toString()}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>1.0</option>
                  <option>1.5</option>
                  <option>2.0</option>
                  <option>2.5</option>
                  <option>3.0</option>
                  <option>3.5</option>
                  <option>4.0</option>
                  <option>4.5</option>
                  <option>5.0</option>
                </select>
              </div>
              <div>
                <Label>Status</Label>
                <select
                  defaultValue={selectedReview.status}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>PENDING</option>
                  <option>IN_PROGRESS</option>
                  <option>COMPLETED</option>
                </select>
              </div>
              <div>
                <Label>Comments</Label>
                <textarea
                  placeholder="Add review comments..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[120px]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowEditModal(null)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  alert('Review updated successfully!')
                  setShowEditModal(null)
                }}>
                  <Edit className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Export Modal */}
        <Modal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          title="Export Performance Reviews"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Export Format</Label>
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="excel">Excel (.xlsx)</option>
                <option value="csv">CSV (.csv)</option>
                <option value="pdf">PDF (.pdf)</option>
              </select>
            </div>
            <div>
              <Label>Include Data</Label>
              <div className="space-y-2 mt-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Employee Information</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Ratings & Scores</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Goals & Tasks</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Comments</span>
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowExportModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleExportConfirm}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </Modal>
        </div>
      </div>
    )
  }

  // Admin View - With AppLayout
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Performance Reviews
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage and conduct performance reviews for employees
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleFilter}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button size="sm" onClick={handleNewReview}>
                <MessageSquare className="h-4 w-4 mr-2" />
                New Review
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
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
        </div>

        {/* Stats */}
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
                    {reviews.filter(r => r.status === 'COMPLETED').length}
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
                    {reviews.filter(r => r.status === 'IN_PROGRESS').length}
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {(reviews.reduce((sum, r) => sum + r.overallRating, 0) / reviews.length).toFixed(1)}
                  </p>
                </div>
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.map((review) => (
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
                          {review.employeeId} • {review.department} • {review.reviewPeriod}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(review.status)}>
                          {review.status.replace('_', ' ')}
                        </Badge>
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
                              style={{ width: `${(review.goalsCompleted / review.goals) * 100}%` }}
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
                              style={{ width: `${(review.tasksCompleted / review.tasksTotal) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {review.tasksCompleted}/{review.tasksTotal}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Reviewed By</p>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {review.reviewedBy}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(review.reviewDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 lg:flex-col lg:items-stretch">
                    <Button variant="outline" size="sm" onClick={() => handleViewDetails(review.id)}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleEditReview(review.id)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Review
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {reviews.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No performance reviews found</p>
            </CardContent>
          </Card>
        )}

        {/* Filter Modal */}
        <Modal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          title="Filter Performance Reviews"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Status</Label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="COMPLETED">Completed</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="PENDING">Pending</option>
              </select>
            </div>
            <div>
              <Label>Department</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Departments</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
            <div>
              <Label>Review Period</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Periods</option>
                <option value="Q4 2024">Q4 2024</option>
                <option value="Q3 2024">Q3 2024</option>
                <option value="Q2 2024">Q2 2024</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowFilter(false)}>
                Close
              </Button>
              <Button onClick={() => setShowFilter(false)}>
                Apply Filters
              </Button>
            </div>
          </div>
        </Modal>

        {/* New Review Modal */}
        <Modal
          isOpen={showNewReviewModal}
          onClose={() => setShowNewReviewModal(false)}
          title="Create New Performance Review"
          size="lg"
        >
          <div className="space-y-4">
            <div>
              <Label>Employee *</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option>Select Employee</option>
                <option>Rajesh Kumar (EMP001)</option>
                <option>Sneha Patel (EMP002)</option>
                <option>Vikram Singh (EMP003)</option>
              </select>
            </div>
            <div>
              <Label>Review Period *</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option>Q4 2024</option>
                <option>Q3 2024</option>
                <option>Q2 2024</option>
              </select>
            </div>
            <div>
              <Label>Reviewer *</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option>Select Reviewer</option>
                <option>Priya Sharma</option>
                <option>Amit Verma</option>
                <option>Neha Gupta</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowNewReviewModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                alert('Performance review created successfully!')
                setShowNewReviewModal(false)
              }}>
                Create Review
              </Button>
            </div>
          </div>
        </Modal>

        {/* Details Modal */}
        {selectedReview && showDetailsModal && (
          <Modal
            isOpen={!!showDetailsModal}
            onClose={() => setShowDetailsModal(null)}
            title="Performance Review Details"
            size="lg"
          >
            <div className="space-y-4">
              <div>
                <Label>Employee</Label>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {selectedReview.employeeName} ({selectedReview.employeeId})
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedReview.department} • {selectedReview.reviewPeriod}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Overall Rating</Label>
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
                  <Label>Goals Completed</Label>
                  <p className="text-gray-900 dark:text-white">
                    {selectedReview.goalsCompleted} / {selectedReview.goals}
                  </p>
                </div>
                <div>
                  <Label>Tasks Completed</Label>
                  <p className="text-gray-900 dark:text-white">
                    {selectedReview.tasksCompleted} / {selectedReview.tasksTotal}
                  </p>
                </div>
                <div>
                  <Label>Reviewed By</Label>
                  <p className="text-gray-900 dark:text-white">{selectedReview.reviewedBy}</p>
                </div>
                <div>
                  <Label>Review Date</Label>
                  <p className="text-gray-900 dark:text-white">
                    {new Date(selectedReview.reviewDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => setShowDetailsModal(null)}>
                  Close
                </Button>
                <Button onClick={() => {
                  setShowDetailsModal(null)
                  handleEditReview(selectedReview.id)
                }}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Review
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Edit Modal */}
        {selectedReview && showEditModal && (
          <Modal
            isOpen={!!showEditModal}
            onClose={() => setShowEditModal(null)}
            title="Edit Performance Review"
            size="lg"
          >
            <div className="space-y-4">
              <div>
                <Label>Overall Rating</Label>
                <select
                  defaultValue={selectedReview.overallRating.toString()}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>1.0</option>
                  <option>1.5</option>
                  <option>2.0</option>
                  <option>2.5</option>
                  <option>3.0</option>
                  <option>3.5</option>
                  <option>4.0</option>
                  <option>4.5</option>
                  <option>5.0</option>
                </select>
              </div>
              <div>
                <Label>Status</Label>
                <select
                  defaultValue={selectedReview.status}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option>PENDING</option>
                  <option>IN_PROGRESS</option>
                  <option>COMPLETED</option>
                </select>
              </div>
              <div>
                <Label>Comments</Label>
                <textarea
                  placeholder="Add review comments..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[120px]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowEditModal(null)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  alert('Review updated successfully!')
                  setShowEditModal(null)
                }}>
                  <Edit className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Export Modal */}
        <Modal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          title="Export Performance Reviews"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Export Format</Label>
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="excel">Excel (.xlsx)</option>
                <option value="csv">CSV (.csv)</option>
                <option value="pdf">PDF (.pdf)</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowExportModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleExportConfirm}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  )
}

export default function JTSPerformanceReviewsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <JTSPerformanceReviewsContent />
    </Suspense>
  )
}

