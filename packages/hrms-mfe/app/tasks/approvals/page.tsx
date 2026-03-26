'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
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
import { jtsClient } from '@/lib/api/jts-client'
import type { TaskApproval } from '@/lib/types/task.types'
import { getCurrentEmployeeId, getUserId } from '@/lib/auth-helpers'
import { JTS_APPROVAL_TYPES } from '@etelios/shared/lib/jts'
import { jtsToast } from '@/lib/jts-notify'
import { PromptActionModal } from '@/components/jts/PromptActionModal'
import { summarizeApprovalPayload } from '@/lib/jts-approval-payload'

function safeDisplayDate(value: string): string {
  if (!value || value === '—') return '—'
  const t = Date.parse(value)
  if (Number.isNaN(t)) return value
  return new Date(t).toLocaleString()
}

type ApprovalRow = {
  id: string
  taskId: string
  taskTitle: string
  employeeName: string
  employeeId: string
  submittedDate: string
  dueDate: string
  priority: string
  status: string
  description: string
  attachments: number
  approvalTypeKey: string
  approvalType: string
  payload?: Record<string, unknown>
}

function mapToRows(raw: TaskApproval[]): ApprovalRow[] {
  return raw.map((a) => ({
    id: a.id,
    taskId: a.taskId,
    taskTitle: (a as { taskTitle?: string }).taskTitle || `Task ${a.taskId.slice(0, 8)}…`,
    employeeName: (a as { requestedByName?: string }).requestedByName || a.requestedByEmployeeId || '—',
    employeeId: a.requestedByEmployeeId || '—',
    submittedDate: typeof a.createdAt === 'string' ? a.createdAt.split('T')[0] : new Date(a.createdAt).toISOString().split('T')[0],
    dueDate: (a as { dueDate?: string }).dueDate || '—',
    priority: (a as { priority?: string }).priority || 'MEDIUM',
    status: a.status,
    description: a.reason || 'Pending approval',
    attachments: (a as { attachments?: number }).attachments ?? 0,
    approvalTypeKey: String(a.approvalType || 'UNSPECIFIED').toUpperCase(),
    approvalType: (a.approvalType || 'General').replace(/_/g, ' '),
    payload: a.payload,
  }))
}

export default function TaskApprovalsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showFilter, setShowFilter] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState<string | null>(null)
  const [approvals, setApprovals] = useState<ApprovalRow[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [approvalTypeTab, setApprovalTypeTab] = useState<string>('all')
  const [rejectApprovalId, setRejectApprovalId] = useState<string | null>(null)
  const [rejectLoading, setRejectLoading] = useState(false)

  const loadApprovals = useCallback(async () => {
    const approverId = getCurrentEmployeeId() || getUserId()
    if (!approverId) {
      setLoadError('Sign in required to load approvals.')
      setApprovals([])
      setLoading(false)
      return
    }
    setLoading(true)
    setLoadError(null)
    try {
      const list = await jtsClient.getPendingApprovals(approverId)
      setApprovals(mapToRows(Array.isArray(list) ? list : []))
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : 'Failed to load approvals')
      setApprovals([])
    } finally {
      setLoading(false)
    }
  }, [approvalTypeTab])

  useEffect(() => {
    loadApprovals()
  }, [loadApprovals])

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

  const handleApprove = async (id: string) => {
    try {
      await jtsClient.approveTask(id)
      jtsToast.success('Approved.')
      await loadApprovals()
    } catch {
      jtsToast.error('Approve failed')
    }
  }

  const submitReject = async (reason: string) => {
    if (!rejectApprovalId) return
    setRejectLoading(true)
    try {
      await jtsClient.rejectTaskApproval(rejectApprovalId, reason.trim() || 'Rejected')
      jtsToast.success('Rejected.')
      setRejectApprovalId(null)
      await loadApprovals()
    } catch {
      jtsToast.error('Reject failed')
    } finally {
      setRejectLoading(false)
    }
  }

  const handleFilter = () => {
    setShowFilter(true)
  }

  const handleViewDetails = (id: string) => {
    setShowDetailsModal(id)
  }

  const handleReject = (id: string) => {
    setRejectApprovalId(id)
  }

  const selectedApproval = approvals.find(a => a.id === showDetailsModal)

  const pendingCount = approvals.filter((a) => a.status === 'PENDING').length
  const approvedCount = approvals.filter((a) => a.status === 'APPROVED').length
  const rejectedCount = approvals.filter((a) => a.status === 'REJECTED').length
  const avgResponseHours = approvals.length
    ? (
        approvals.reduce((sum, a) => {
          const submitted = new Date(a.submittedDate).getTime()
          if (Number.isNaN(submitted)) return sum
          return sum + (Date.now() - submitted) / 36e5
        }, 0) / approvals.length
      ).toFixed(1)
    : '0.0'

  const displayedApprovals = useMemo(() => {
    return approvals.filter((a) => {
      if (filterStatus !== 'all' && a.status !== filterStatus) return false
      if (approvalTypeTab !== 'all' && a.approvalTypeKey !== approvalTypeTab) return false
      if (
        searchTerm &&
        !`${a.taskTitle} ${a.employeeName} ${a.employeeId}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      ) {
        return false
      }
      return true
    })
  }, [approvals, filterStatus, approvalTypeTab, searchTerm])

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
              {loadError && (
                <p className="text-sm text-amber-600 dark:text-amber-400 mt-2">{loadError}</p>
              )}
              {loading && (
                <p className="text-sm text-gray-500 mt-2">Loading approvals…</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => loadApprovals()}>
                Refresh
              </Button>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingCount}</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{approvedCount}</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{rejectedCount}</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{avgResponseHours}h</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <Button
            type="button"
            size="sm"
            variant={approvalTypeTab === 'all' ? 'default' : 'outline'}
            onClick={() => setApprovalTypeTab('all')}
          >
            All types
          </Button>
          {JTS_APPROVAL_TYPES.map((t: string) => (
            <Button
              key={t}
              type="button"
              size="sm"
              variant={approvalTypeTab === t ? 'default' : 'outline'}
              className="text-xs"
              onClick={() => setApprovalTypeTab(t)}
            >
              {t.replace(/_/g, ' ')}
            </Button>
          ))}
          <Button
            type="button"
            size="sm"
            variant={approvalTypeTab === 'UNSPECIFIED' ? 'default' : 'outline'}
            onClick={() => setApprovalTypeTab('UNSPECIFIED')}
          >
            Unspecified
          </Button>
        </div>

        {/* Approval List */}
        <div className="space-y-4">
          {displayedApprovals.map((approval) => (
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
                      <Badge variant="outline" className="text-xs font-normal">
                        {approval.approvalType}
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
                        <span>Due: {safeDisplayDate(approval.dueDate)}</span>
                      </div>
                      {approval.attachments > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-blue-600 dark:text-blue-400">
                            {approval.attachments} attachment(s)
                          </span>
                        </div>
                      )}
                      {approval.payload && Object.keys(approval.payload).length > 0 && (
                        <div className="text-xs text-amber-800 dark:text-amber-200 space-y-0.5 rounded border border-amber-500/30 bg-amber-500/5 p-2">
                          {summarizeApprovalPayload(approval.approvalTypeKey, approval.payload).map((row) => (
                            <div key={row.label} className="flex gap-2">
                              <span className="font-medium shrink-0">{row.label}:</span>
                              <span className="truncate">{row.value}</span>
                            </div>
                          ))}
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
                      onClick={() => setRejectApprovalId(approval.id)}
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

        {displayedApprovals.length === 0 && (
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
                  <p className="text-gray-900 dark:text-white">{safeDisplayDate(selectedApproval.dueDate)}</p>
                </div>
              </div>
              {selectedApproval.attachments > 0 && (
                <div>
                  <Label>Attachments</Label>
                  <p className="text-blue-600 dark:text-blue-400">{selectedApproval.attachments} file(s) attached</p>
                </div>
              )}
              {selectedApproval.payload && Object.keys(selectedApproval.payload).length > 0 && (
                <div>
                  <Label>Request details</Label>
                  <dl className="mt-2 text-sm space-y-2 border rounded-md p-3 bg-muted/40">
                    {summarizeApprovalPayload(selectedApproval.approvalTypeKey, selectedApproval.payload).map(
                      (row) => (
                        <div key={row.label}>
                          <dt className="text-xs font-medium text-muted-foreground">{row.label}</dt>
                          <dd className="text-gray-900 dark:text-white break-words">{row.value}</dd>
                        </div>
                      )
                    )}
                  </dl>
                  <details className="mt-2">
                    <summary className="text-xs cursor-pointer text-muted-foreground">Raw JSON</summary>
                    <pre className="mt-1 text-xs bg-gray-100 dark:bg-gray-900 rounded p-3 overflow-auto max-h-40">
                      {JSON.stringify(selectedApproval.payload, null, 2)}
                    </pre>
                  </details>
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
                    setShowDetailsModal(null)
                    handleReject(selectedApproval.id)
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

        <PromptActionModal
          open={!!rejectApprovalId}
          onOpenChange={(open) => {
            if (!open && !rejectLoading) setRejectApprovalId(null)
          }}
          title="Reject approval"
          description="Optional: add a reason for the employee."
          placeholder="Reason (optional)"
          confirmLabel="Reject"
          variant="destructive"
          required={false}
          multiline
          loading={rejectLoading}
          onConfirm={submitReject}
        />
      </div>
    </AppLayout>
  )
}

