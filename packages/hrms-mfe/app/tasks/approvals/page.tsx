'use client'

import { useState } from 'react'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Filter,
  Search,
  User,
  Calendar,
  AlertTriangle,
  FileText
} from 'lucide-react'

export default function TaskApprovalsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showFilter, setShowFilter] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState<string | null>(null)
  const [approvals, setApprovals] = useState([
    {
      id: '1',
      taskTitle: 'Update inventory system',
      employeeName: 'John Doe',
      employeeId: 'EMP001',
      submittedDate: '2024-01-17',
      dueDate: '2024-01-20',
      priority: 'CRITICAL',
      status: 'PENDING',
      description: 'Task completion request for inventory system update',
      attachments: 2
    },
    {
      id: '2',
      taskTitle: 'Customer follow-up completion',
      employeeName: 'Jane Smith',
      employeeId: 'EMP002',
      submittedDate: '2024-01-17',
      dueDate: '2024-01-19',
      priority: 'HIGH',
      status: 'PENDING',
      description: 'Completed customer follow-up tasks',
      attachments: 1
    },
    {
      id: '3',
      taskTitle: 'Storage room organization',
      employeeName: 'Bob Wilson',
      employeeId: 'EMP003',
      submittedDate: '2024-01-16',
      dueDate: '2024-01-22',
      priority: 'MEDIUM',
      status: 'PENDING',
      description: 'Storage reorganization completed',
      attachments: 0
    }
  ])


  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
      case 'HIGH':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const handleApprove = (id: string) => {
    setApprovals(approvals.map(approval => 
      approval.id === id ? { ...approval, status: 'APPROVED' } : approval
    ))
  }

  const handleReject = (id: string) => {
    setApprovals(approvals.map(approval => 
      approval.id === id ? { ...approval, status: 'REJECTED' } : approval
    ))
  }

  const handleFilter = () => {
    setShowFilter(true)
  }

  const handleViewDetails = (id: string) => {
    setShowDetailsModal(id)
  }

  const selectedApproval = approvals.find(a => a.id === showDetailsModal)

  const pendingApprovals = approvals.filter(a => a.status === 'PENDING')

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Task Approvals
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Review and approve pending task completions
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleFilter}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks or employees..."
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
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingApprovals.length}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Approved Today</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">12</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Rejected Today</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">2</p>
                </div>
                <XCircle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Response</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">2.5h</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Approval List */}
        <div className="space-y-4">
          {pendingApprovals.map((approval) => (
            <Card key={approval.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                          {approval.taskTitle}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {approval.description}
                        </p>
                      </div>
                      <Badge className={getPriorityColor(approval.priority)}>
                        {approval.priority}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>{approval.employeeName}</span>
                        <span className="text-gray-400">({approval.employeeId})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Submitted: {new Date(approval.submittedDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>Due: {new Date(approval.dueDate).toLocaleDateString()}</span>
                      </div>
                      {approval.attachments > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-blue-600 dark:text-blue-400">
                            {approval.attachments} attachment(s)
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 lg:flex-col lg:items-stretch">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewDetails(approval.id)}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button
                      onClick={() => handleApprove(approval.id)}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleReject(approval.id)}
                      variant="outline"
                      className="border-red-300 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20"
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {pendingApprovals.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No pending approvals</p>
            </CardContent>
          </Card>
        )}

        {/* Filter Modal */}
        <Modal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          title="Filter Approvals"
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
                <option value="PENDING">Pending</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>
            <div>
              <Label>Priority</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Priorities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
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

        {/* Details Modal */}
        {selectedApproval && (
          <Modal
            isOpen={!!showDetailsModal}
            onClose={() => setShowDetailsModal(null)}
            title="Task Approval Details"
            size="lg"
          >
            <div className="space-y-4">
              <div>
                <Label>Task Title</Label>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{selectedApproval.taskTitle}</p>
              </div>
              <div>
                <Label>Description</Label>
                <p className="text-gray-700 dark:text-gray-300">{selectedApproval.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Employee</Label>
                  <p className="text-gray-900 dark:text-white">{selectedApproval.employeeName} ({selectedApproval.employeeId})</p>
                </div>
                <div>
                  <Label>Priority</Label>
                  <Badge className={getPriorityColor(selectedApproval.priority)}>
                    {selectedApproval.priority}
                  </Badge>
                </div>
                <div>
                  <Label>Submitted Date</Label>
                  <p className="text-gray-900 dark:text-white">{new Date(selectedApproval.submittedDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <Label>Due Date</Label>
                  <p className="text-gray-900 dark:text-white">{new Date(selectedApproval.dueDate).toLocaleDateString()}</p>
                </div>
              </div>
              {selectedApproval.attachments > 0 && (
                <div>
                  <Label>Attachments</Label>
                  <p className="text-blue-600 dark:text-blue-400">{selectedApproval.attachments} file(s) attached</p>
                </div>
              )}
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => setShowDetailsModal(null)}>
                  Close
                </Button>
                <Button
                  onClick={() => {
                    handleApprove(selectedApproval.id)
                    setShowDetailsModal(null)
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Approve
                </Button>
                <Button
                  onClick={() => {
                    handleReject(selectedApproval.id)
                    setShowDetailsModal(null)
                  }}
                  variant="outline"
                  className="border-red-300 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20"
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </AppLayout>
  )
}

