'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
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
  FileText,
  Users,
  Shield,
} from 'lucide-react'
import { jtsClient } from '@/lib/api/jts-client'
import type { TaskApproval } from '@/lib/types/task.types'
import { JTS_APPROVAL_TYPES } from '@etelios/shared/lib/jts'
import { getNavTier, type NavTier } from '@etelios/shared/lib/hrms-nav-access'
import { jtsToast } from '@/lib/jts-notify'
import { PromptActionModal } from '@/components/jts/PromptActionModal'
import { summarizeApprovalPayload } from '@/lib/jts-approval-payload'
import { getJtsApproverObjectId } from '@/lib/auth-helpers'
import { coalesceEffectivePermissionStrings, useAuthStore } from '@etelios/shared'

function safeDisplayDate(value: string): string {
  if (!value || value === '—') return '—'
  const t = Date.parse(value)
  if (Number.isNaN(t)) return value
  return new Date(t).toLocaleString()
}

const DELAY_WARN_H = 24
const DELAY_LATE_H = 48

type ApprovalRow = {
  id: string
  taskId: string
  taskTitle: string
  employeeName: string
  employeeId: string
  approverEmployeeId: string
  approverLabel: string
  submittedDate: string
  submittedAtIso: string
  dueDate: string
  priority: string
  status: string
  description: string
  attachments: number
  approvalTypeKey: string
  approvalType: string
  waitingHours: number
  delayTier: 'ok' | 'warning' | 'delayed' | 'overdue'
  payload?: Record<string, unknown>
}

function getWaitingMeta(submittedIso: string, dueDateRaw?: string) {
  const sub = new Date(submittedIso).getTime()
  const now = Date.now()
  const hours = Number.isNaN(sub) ? 0 : Math.max(0, (now - sub) / 36e5)
  let dueOverdue = false
  if (dueDateRaw && dueDateRaw !== '—') {
    const d = new Date(dueDateRaw).getTime()
    if (!Number.isNaN(d) && now > d) dueOverdue = true
  }
  let delayTier: ApprovalRow['delayTier'] = 'ok'
  if (dueOverdue) delayTier = 'overdue'
  else if (hours >= DELAY_LATE_H) delayTier = 'delayed'
  else if (hours >= DELAY_WARN_H) delayTier = 'warning'
  return { hours, delayTier, dueOverdue }
}

function delayBadgeClass(tier: ApprovalRow['delayTier']) {
  switch (tier) {
    case 'overdue':
      return 'bg-red-100 text-red-900 dark:bg-red-950/50 dark:text-red-200 border-red-200 dark:border-red-900'
    case 'delayed':
      return 'bg-amber-100 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100 border-amber-200 dark:border-amber-900'
    case 'warning':
      return 'bg-yellow-100 text-yellow-950 dark:bg-yellow-950/30 dark:text-yellow-100 border-yellow-200 dark:border-yellow-900'
    default:
      return 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100 border-emerald-200 dark:border-emerald-900'
  }
}

function delayBadgeLabel(row: ApprovalRow) {
  if (row.delayTier === 'overdue') return 'Overdue (past due date)'
  if (row.delayTier === 'delayed') return `Delayed · ${row.waitingHours.toFixed(0)}h waiting`
  if (row.delayTier === 'warning') return `Waiting · ${row.waitingHours.toFixed(0)}h`
  return `Fresh · ${row.waitingHours.toFixed(0)}h`
}

function mapToRows(raw: TaskApproval[]): ApprovalRow[] {
  return raw.map((a) => {
    const submittedAtIso =
      typeof a.createdAt === 'string' ? a.createdAt : new Date(a.createdAt).toISOString()
    const dueDate = (a as { dueDate?: string }).dueDate || '—'
    const meta = getWaitingMeta(submittedAtIso, dueDate === '—' ? undefined : dueDate)
    const apprId = a.approverEmployeeId || '—'
    const apprLabel =
      (a as { approverName?: string }).approverName?.trim() || apprId
    return {
      id: a.id,
      taskId: a.taskId,
      taskTitle: (a as { taskTitle?: string }).taskTitle || `Task ${a.taskId.slice(0, 8)}…`,
      employeeName: (a as { requestedByName?: string }).requestedByName || a.requestedByEmployeeId || '—',
      employeeId: a.requestedByEmployeeId || '—',
      approverEmployeeId: apprId,
      approverLabel: apprLabel,
      submittedDate: submittedAtIso.split('T')[0],
      submittedAtIso,
      dueDate,
      priority: (a as { priority?: string }).priority || 'MEDIUM',
      status: a.status,
      description: a.reason || 'Pending approval',
      attachments: (a as { attachments?: number }).attachments ?? 0,
      approvalTypeKey: String(a.approvalType || 'UNSPECIFIED').toUpperCase(),
      approvalType: String(a.approvalType || 'General').replace(/_/g, ' '),
      waitingHours: meta.hours,
      delayTier: meta.delayTier,
      payload: a.payload,
    }
  })
}

type MainTab = 'mine' | 'tenant' | 'by_manager'

export default function TaskApprovalsPage() {
  const authUser = useAuthStore((s) => s.user)
  const [navTier, setNavTier] = useState<NavTier>('employee')
  const [mainTab, setMainTab] = useState<MainTab>('mine')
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

  useEffect(() => {
    setNavTier(getNavTier({ permissions: coalesceEffectivePermissionStrings(authUser ?? null) }))
  }, [authUser])

  const isElevated = navTier === 'admin' || navTier === 'hr'

  const loadApprovals = useCallback(async () => {
    const approverId = getJtsApproverObjectId()
    setLoading(true)
    setLoadError(null)
    try {
      let list: TaskApproval[] = []
      if (isElevated && mainTab !== 'mine') {
        list = await jtsClient.getPendingApprovalsTenant()
      } else if (approverId) {
        list = await jtsClient.getPendingApprovals(approverId)
      } else {
        list = await jtsClient.getPendingApprovalsMe()
      }
      const raw = Array.isArray(list) ? list : []
      const pendingOnly = raw.filter((a) => !a.status || a.status === 'PENDING')
      setApprovals(mapToRows(pendingOnly))

      if (!isElevated || mainTab === 'mine') {
        if (!approverId && pendingOnly.length === 0) {
          setLoadError(
            'No pending approvals found. Ensure JTS returns data for /approvals/pending/me, or use a session whose JWT user id is a 24-character JTS object id.'
          )
        }
      }
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : 'Failed to load approvals')
      setApprovals([])
    } finally {
      setLoading(false)
    }
  }, [isElevated, mainTab])

  useEffect(() => {
    void loadApprovals()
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

  const selectedApproval = approvals.find((a) => a.id === showDetailsModal)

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

  const pendingCount = displayedApprovals.length
  const delayedCount = displayedApprovals.filter(
    (a) => a.delayTier === 'delayed' || a.delayTier === 'overdue'
  ).length
  const overdueCount = displayedApprovals.filter((a) => a.delayTier === 'overdue').length
  const avgWaitHours =
    displayedApprovals.length > 0
      ? (
          displayedApprovals.reduce((sum, a) => sum + a.waitingHours, 0) / displayedApprovals.length
        ).toFixed(1)
      : '0.0'

  const showGrouped = isElevated && mainTab === 'by_manager'

  const groupedByApprover = useMemo(() => {
    const m = new Map<string, ApprovalRow[]>()
    for (const r of displayedApprovals) {
      const key = r.approverLabel || r.approverEmployeeId || 'Unknown approver'
      if (!m.has(key)) m.set(key, [])
      m.get(key)!.push(r)
    }
    return Array.from(m.entries()).sort((a, b) => {
      const weight = (rows: ApprovalRow[]) =>
        rows.reduce(
          (n, x) =>
            n +
            (x.delayTier === 'overdue' ? 1000 : 0) +
            (x.delayTier === 'delayed' ? 100 : 0) +
            x.waitingHours,
          0
        )
      return weight(b[1]) - weight(a[1])
    })
  }, [displayedApprovals])

  const showApproverOnCards = Boolean(isElevated && mainTab !== 'mine') || showGrouped

  const renderApprovalCard = (approval: ApprovalRow) => (
    <Card key={approval.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-end gap-2 mb-2">
              <div className="flex-1 min-w-[12rem]">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{approval.taskTitle}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{approval.description}</p>
              </div>
              <Badge className={`text-xs border ${delayBadgeClass(approval.delayTier)}`}>
                {delayBadgeLabel(approval)}
              </Badge>
              <Badge className={getPriorityColor(approval.priority)}>{approval.priority}</Badge>
              <Badge variant="outline" className="text-xs font-normal">
                {approval.approvalType}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-600 dark:text-gray-400">
              {showApproverOnCards && (
                <div className="flex items-center gap-2 text-foreground font-medium">
                  <User className="h-4 w-4 shrink-0" />
                  <span>
                    Approver: {approval.approverLabel}
                    {approval.approverEmployeeId && approval.approverEmployeeId !== approval.approverLabel ? (
                      <span className="text-muted-foreground font-normal"> ({approval.approverEmployeeId})</span>
                    ) : null}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>
                  Requester: {approval.employeeName}{' '}
                  <span className="text-gray-400">({approval.employeeId})</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Submitted: {new Date(approval.submittedAtIso).toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Due: {safeDisplayDate(approval.dueDate)}</span>
              </div>
              {approval.attachments > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 dark:text-blue-400">{approval.attachments} attachment(s)</span>
                </div>
              )}
              {approval.payload && Object.keys(approval.payload).length > 0 && (
                <div className="text-xs text-amber-800 dark:text-amber-200 space-y-0.5 rounded border border-amber-500/30 bg-amber-500/5 p-2 w-full">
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
            <Button variant="outline" size="sm" onClick={() => handleViewDetails(approval.id)}>
              <FileText className="h-4 w-4 mr-2" />
              View Details
            </Button>
            <Button onClick={() => handleApprove(approval.id)} className="bg-green-600 hover:bg-green-700 text-white">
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
  )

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
                {isElevated
                  ? 'My queue, full tenant backlog, or grouped by approver — with wait-time and delay markers.'
                  : 'Review and approve pending items assigned to you.'}
              </p>
              {isElevated && mainTab !== 'mine' && !loading && pendingCount === 0 && (
                <p className="text-xs text-muted-foreground mt-2 max-w-2xl">
                  If this list is empty but you expect data, your API may only return /approvals/pending for the signed-in
                  user. Confirm tenant-wide pending is enabled (e.g. scope=tenant) for admin tokens.
                </p>
              )}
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

          {isElevated && (
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant={mainTab === 'mine' ? 'default' : 'outline'}
                className="gap-1.5"
                onClick={() => setMainTab('mine')}
              >
                <Shield className="h-3.5 w-3.5 opacity-70" />
                My queue
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mainTab === 'tenant' ? 'default' : 'outline'}
                onClick={() => setMainTab('tenant')}
              >
                All pending
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mainTab === 'by_manager' ? 'default' : 'outline'}
                className="gap-1.5"
                onClick={() => setMainTab('by_manager')}
              >
                <Users className="h-3.5 w-3.5 opacity-70" />
                By approver
              </Button>
            </div>
          )}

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
                  <p className="text-sm text-gray-600 dark:text-gray-400">Delayed / stale</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{delayedCount}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">≥{DELAY_LATE_H}h wait or past due</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-amber-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Past due date</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{overdueCount}</p>
                </div>
                <Clock className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg. wait</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{avgWaitHours}h</p>
                </div>
                <Clock className="h-8 w-8 text-slate-500" />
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
          {showGrouped ? (
            <>
              {groupedByApprover.map(([approverKey, rows]) => {
                const nDelayed = rows.filter((r) => r.delayTier === 'delayed' || r.delayTier === 'overdue').length
                const maxH = Math.max(...rows.map((r) => r.waitingHours), 0)
                const groupKey = rows[0]?.approverEmployeeId && rows[0].approverEmployeeId !== '—'
                  ? rows[0].approverEmployeeId
                  : approverKey
                return (
                  <div key={groupKey} className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 px-1">
                      <h2 className="text-base font-semibold text-foreground">{approverKey}</h2>
                      <Badge variant="outline" className="font-normal">
                        {rows.length} pending
                      </Badge>
                      {nDelayed > 0 ? (
                        <Badge className="bg-amber-600/90 text-white border-0">{nDelayed} delayed</Badge>
                      ) : null}
                      <span className="text-xs text-muted-foreground">Oldest wait ~{maxH.toFixed(0)}h</span>
                    </div>
                    <div className="space-y-3 pl-0 sm:pl-2 border-l-2 border-muted ml-1">
                      {rows.map((approval) => renderApprovalCard(approval))}
                    </div>
                  </div>
                )
              })}
            </>
          ) : (
            displayedApprovals.map((approval) => renderApprovalCard(approval))
          )}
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
                  <Label>Approver</Label>
                  <p className="text-gray-900 dark:text-white">
                    {selectedApproval.approverLabel}
                    {selectedApproval.approverEmployeeId ? ` (${selectedApproval.approverEmployeeId})` : ''}
                  </p>
                </div>
                <div>
                  <Label>Wait / delay</Label>
                  <Badge className={`mt-1 border ${delayBadgeClass(selectedApproval.delayTier)}`}>
                    {delayBadgeLabel(selectedApproval)}
                  </Badge>
                </div>
                <div>
                  <Label>Submitted</Label>
                  <p className="text-gray-900 dark:text-white">
                    {new Date(selectedApproval.submittedAtIso).toLocaleString()}
                  </p>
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

