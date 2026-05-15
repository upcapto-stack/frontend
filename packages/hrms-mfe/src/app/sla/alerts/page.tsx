'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, useMemo, useCallback, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { Label } from '@/components/ui/label'
import { handleBackToShell } from '@/lib/navigation-helpers'
import { 
  AlertTriangle, 
  Clock, 
  XCircle, 
  CheckCircle2,
  Filter,
  Search,
  Bell,
  MessageSquare,
  ArrowLeft,
  Settings
} from 'lucide-react'
import { getCurrentEmployeeId, getCurrentEmployeeIdStrict } from '@/lib/auth-helpers'
import { useAuthStore } from '@etelios/shared'
import { jtsClient } from '@/lib/api/jts-client'
import {
  mapSlaAlertList,
  formatSlaExecutiveSummaryRows,
  type SlaAlertRow,
} from '@/lib/jts-sla-alerts-map'
import { getNavTierForUser, type NavTier } from '@etelios/shared/lib/hrms-nav-access'

function SLAAlertsContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const authUser = useAuthStore((s) => s.user)
  const [navTier, setNavTier] = useState<NavTier>('employee')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSeverity, setFilterSeverity] = useState('all')
  const [filterSlaType, setFilterSlaType] = useState('all')
  const [filterEmployee, setFilterEmployee] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedAlerts, setSelectedAlerts] = useState<string[]>([])
  const [showFilter, setShowFilter] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState<string | null>(null)
  const [showActionModal, setShowActionModal] = useState<string | null>(null)
  const [actionNote, setActionNote] = useState('')
  const [slaAlerts, setSlaAlerts] = useState<SlaAlertRow[]>([])
  const [loadingAlerts, setLoadingAlerts] = useState(false)
  const [execSummary, setExecSummary] = useState<unknown | null>(null)
  const [acknowledgingLogId, setAcknowledgingLogId] = useState<string | null>(null)
  const [actionError, setActionError] = useState('')
  const [actionLoading, setActionLoading] = useState(false)
  const [bulkLoading, setBulkLoading] = useState(false)

  useEffect(() => {
    setNavTier(getNavTierForUser(authUser ?? null))
  }, [authUser])

  const isEmployee = viewParam === 'employee' || navTier === 'employee'
  const isCompanyOversight = navTier === 'admin' || navTier === 'hr' || navTier === 'manager'

  const handleFilter = () => {
    setShowFilter(true)
  }

  const handleConfigureSLA = () => {
    window.location.href = '/sla/config'
  }

  const handleViewDetails = (alertId: string) => {
    setShowDetailsModal(alertId)
  }

  const handleTakeAction = (alertId: string) => {
    setShowActionModal(alertId)
  }

  const handleSubmitAction = async () => {
    if (!actionNote.trim()) {
      setActionError('Please enter an action note')
      return
    }
    const target = slaAlerts.find((a) => a.id === showActionModal)
    if (!target?.breachLogId) {
      setActionError('Cannot submit action: this alert has no breach log id')
      return
    }
    try {
      setActionLoading(true)
      setActionError('')
      await jtsClient.acknowledgeSlaBreachEvent(target.breachLogId, { note: actionNote })
      setActionNote('')
      setShowActionModal(null)
      await loadAlerts()
    } catch (e: any) {
      setActionError(e?.message || 'Action submit nahi ho saka')
    } finally {
      setActionLoading(false)
    }
  }

  const loadAlerts = useCallback(async () => {
    setLoadingAlerts(true)
    try {
      const dataPromise = (async () => {
        if (isEmployee) {
          const me = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()
          return me
            ? await jtsClient.getSLAAlerts({ employeeId: me, limit: 50 })
            : await jtsClient.getSLAAlerts({ limit: 50 })
        }
        if (isCompanyOversight) {
          let d = await jtsClient.getSLAAlerts({ scope: 'tenant', limit: 50 })
          if (!d.length) d = await jtsClient.getSLAAlerts({ limit: 50 })
          return d
        }
        return jtsClient.getSLAAlerts({ limit: 50 })
      })()

      const [exec, data] = await Promise.all([
        isCompanyOversight ? jtsClient.getSlaExecutiveSummary().catch(() => null) : Promise.resolve(null),
        dataPromise,
      ])

      if (isCompanyOversight) setExecSummary(exec)
      else setExecSummary(null)

      const list = Array.isArray(data) ? data : []
      setSlaAlerts(mapSlaAlertList(list as unknown[]))
    } catch (e) {
      console.error('Failed to load SLA alerts:', e)
      setSlaAlerts([])
      setExecSummary(null)
    } finally {
      setLoadingAlerts(false)
    }
  }, [isEmployee, isCompanyOversight])

  useEffect(() => {
    void loadAlerts()
  }, [loadAlerts])

  const handleAcknowledgeBreach = async (logId: string) => {
    setAcknowledgingLogId(logId)
    try {
      await jtsClient.acknowledgeSlaBreachEvent(logId)
      await loadAlerts()
    } catch (e) {
      console.error(e)
      alert(e instanceof Error ? e.message : 'Could not acknowledge breach event')
    } finally {
      setAcknowledgingLogId(null)
    }
  }

  const selectedAlert = slaAlerts.find(a => a.id === showDetailsModal || a.id === showActionModal)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
      case 'WARNING':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      case 'BREACHED':
        return 'bg-red-200 text-red-900 dark:bg-red-900/40 dark:text-red-200'
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'WARNING':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case 'BREACHED':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Clock className="h-5 w-5 text-blue-500" />
    }
  }

  const filteredAlerts = useMemo(() => {
    const q = searchTerm.toLowerCase()
    return slaAlerts.filter((alert) => {
      const matchesSearch =
        searchTerm === '' ||
        alert.taskTitle.toLowerCase().includes(q) ||
        alert.employeeName.toLowerCase().includes(q) ||
        (alert.taskCode && alert.taskCode.toLowerCase().includes(q)) ||
        (alert.teamLabel && alert.teamLabel.toLowerCase().includes(q))

      const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity
      const matchesSlaType = filterSlaType === 'all' || alert.slaType === filterSlaType
      const matchesStatus = filterStatus === 'all' || alert.status === filterStatus

      return matchesSearch && matchesSeverity && matchesSlaType && matchesStatus
    })
  }, [slaAlerts, searchTerm, filterSeverity, filterSlaType, filterStatus])

  const handleSelectAlert = (alertId: string) => {
    setSelectedAlerts((prev) =>
      prev.includes(alertId) ? prev.filter((id) => id !== alertId) : [...prev, alertId]
    )
  }

  const handleSelectAll = () => {
    if (selectedAlerts.length === filteredAlerts.length) {
      setSelectedAlerts([])
    } else {
      setSelectedAlerts(filteredAlerts.map((a) => a.id))
    }
  }

  const handleBulkAction = async (action: string) => {
    if (selectedAlerts.length === 0) {
      return
    }
    try {
      setBulkLoading(true)
      await jtsClient.bulkTasks({
        action: action as any,
        taskIds: selectedAlerts,
      })
      setSelectedAlerts([])
      await loadAlerts()
    } catch (e: any) {
      console.error('Bulk action failed:', e?.message)
    } finally {
      setBulkLoading(false)
    }
  }

  const stats = {
    critical: filteredAlerts.filter((a) => a.severity === 'CRITICAL').length,
    warning: filteredAlerts.filter((a) => a.severity === 'WARNING').length,
    breached: filteredAlerts.filter((a) => a.severity === 'BREACHED').length,
    total: filteredAlerts.length,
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
                  onClick={() => handleBackToShell()}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    My SLA Alerts
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Tasks approaching or past their due time.
                  </p>
                </div>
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
                placeholder="Search alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Severities</option>
              <option value="CRITICAL">Critical</option>
              <option value="WARNING">Warning</option>
              <option value="BREACHED">Breached</option>
              <option value="INFO">Info</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="border-red-200 dark:border-red-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Critical</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.critical}</p>
                </div>
                <XCircle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-yellow-200 dark:border-yellow-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Warning</p>
                  <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.warning}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-red-300 dark:border-red-900">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Breached</p>
                  <p className="text-2xl font-bold text-red-700 dark:text-red-300">{stats.breached}</p>
                </div>
                <XCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Alerts</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                </div>
                <Bell className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts List */}
        {loadingAlerts && (
          <Card>
            <CardContent className="p-8 text-center text-gray-600 dark:text-gray-400">Loading SLA alerts...</CardContent>
          </Card>
        )}
        <div className="space-y-4">
          {filteredAlerts.map((alert) => (
            <Card 
              key={alert.id} 
              className={`hover:shadow-md transition-shadow ${
                alert.severity === 'CRITICAL' || alert.severity === 'BREACHED' 
                  ? 'border-red-200 dark:border-red-800' 
                  : alert.severity === 'WARNING'
                  ? 'border-yellow-200 dark:border-yellow-800'
                  : ''
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-1">
                      {getSeverityIcon(alert.severity)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {alert.taskTitle}
                        </h3>
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                        <Badge variant="outline">
                          {alert.slaType}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div>
                          <span className="font-medium">Employee:</span> {alert.employeeName}
                        </div>
                        {alert.teamLabel && (
                          <div>
                            <span className="font-medium">Team:</span> {alert.teamLabel}
                          </div>
                        )}
                        {alert.taskCode && (
                          <div>
                            <span className="font-medium">Task code:</span> {alert.taskCode}
                          </div>
                        )}
                        <div>
                          <span className="font-medium">Time Remaining:</span>{' '}
                          <span className={alert.severity === 'BREACHED' ? 'text-red-600 dark:text-red-400 font-semibold' : ''}>
                            {alert.timeRemaining}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium">Assigned By:</span> {alert.assignedBy}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/tasks/${encodeURIComponent(alert.taskId)}`}>Open task</Link>
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleViewDetails(alert.id)}>
                      View Details
                    </Button>
                    {alert.breachLogId && (
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={acknowledgingLogId === alert.breachLogId}
                        onClick={() => void handleAcknowledgeBreach(alert.breachLogId!)}
                      >
                        {acknowledgingLogId === alert.breachLogId ? 'Acknowledging…' : 'Acknowledge breach'}
                      </Button>
                    )}
                    {(alert.severity === 'CRITICAL' || alert.severity === 'BREACHED') && (
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white" onClick={() => handleTakeAction(alert.id)}>
                        Take Action
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No active SLA alerts</p>
            </CardContent>
          </Card>
        )}

        {/* Filter Modal */}
        <Modal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          title="Filter SLA Alerts"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Severity</Label>
              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Severities</option>
                <option value="CRITICAL">Critical</option>
                <option value="WARNING">Warning</option>
                <option value="BREACHED">Breached</option>
                <option value="INFO">Info</option>
              </select>
            </div>
            <div>
              <Label>SLA Type</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Types</option>
                <option value="Task Completion">Task Completion</option>
                <option value="Response Time">Response Time</option>
                <option value="Resolution Time">Resolution Time</option>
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
        {selectedAlert && showDetailsModal && (
          <Modal
            isOpen={!!showDetailsModal}
            onClose={() => setShowDetailsModal(null)}
            title="SLA Alert Details"
            size="lg"
          >
            <div className="space-y-4">
              <div>
                <Label>Task Title</Label>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{selectedAlert.taskTitle}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Employee</Label>
                  <p className="text-gray-900 dark:text-white">{selectedAlert.employeeName}</p>
                </div>
                <div>
                  <Label>Severity</Label>
                  <Badge className={getSeverityColor(selectedAlert.severity)}>
                    {selectedAlert.severity}
                  </Badge>
                </div>
                <div>
                  <Label>SLA Type</Label>
                  <p className="text-gray-900 dark:text-white">{selectedAlert.slaType}</p>
                </div>
                <div>
                  <Label>Time Remaining</Label>
                  <p className={`font-semibold ${selectedAlert.severity === 'BREACHED' ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-white'}`}>
                    {selectedAlert.timeRemaining}
                  </p>
                </div>
                <div>
                  <Label>Assigned By</Label>
                  <p className="text-gray-900 dark:text-white">{selectedAlert.assignedBy}</p>
                </div>
                <div>
                  <Label>Priority</Label>
                  <p className="text-gray-900 dark:text-white">{selectedAlert.priority}</p>
                </div>
                {selectedAlert.taskCode && (
                  <div>
                    <Label>Task code</Label>
                    <p className="text-gray-900 dark:text-white">{selectedAlert.taskCode}</p>
                  </div>
                )}
                {selectedAlert.teamLabel && (
                  <div>
                    <Label>Team</Label>
                    <p className="text-gray-900 dark:text-white">{selectedAlert.teamLabel}</p>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" asChild>
                  <Link href={`/tasks/${encodeURIComponent(selectedAlert.taskId)}`}>Open task</Link>
                </Button>
                {selectedAlert.breachLogId && (
                  <Button
                    variant="secondary"
                    disabled={acknowledgingLogId === selectedAlert.breachLogId}
                    onClick={() => void handleAcknowledgeBreach(selectedAlert.breachLogId!)}
                  >
                    {acknowledgingLogId === selectedAlert.breachLogId ? 'Acknowledging…' : 'Acknowledge breach'}
                  </Button>
                )}
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => setShowDetailsModal(null)}>
                  Close
                </Button>
                {(selectedAlert.severity === 'CRITICAL' || selectedAlert.severity === 'BREACHED') && (
                  <Button
                    onClick={() => {
                      setShowDetailsModal(null)
                      handleTakeAction(selectedAlert.id)
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    Take Action
                  </Button>
                )}
              </div>
            </div>
          </Modal>
        )}

        {/* Take Action Modal */}
        {selectedAlert && showActionModal && (
          <Modal
            isOpen={!!showActionModal}
            onClose={() => {
              setShowActionModal(null)
              setActionNote('')
            }}
            title="Take Action on Critical Alert"
            size="lg"
          >
            <div className="space-y-4">
              <div>
                <Label>Alert Information</Label>
                <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <p className="font-semibold text-gray-900 dark:text-white">{selectedAlert.taskTitle}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Employee: {selectedAlert.employeeName}</p>
                  <p className="text-sm text-red-600 dark:text-red-400">Time Remaining: {selectedAlert.timeRemaining}</p>
                </div>
              </div>
              <div>
                <Label>Action Note *</Label>
                <textarea
                  value={actionNote}
                  onChange={(e) => setActionNote(e.target.value)}
                  placeholder="Describe the action you're taking..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[120px]"
                />
              </div>
              <div>
                <Label>Action Type</Label>
                <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option>Escalate to Manager</option>
                  <option>Extend Deadline</option>
                  <option>Reassign Task</option>
                  <option>Mark as Resolved</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => {
                  setShowActionModal(null)
                  setActionNote('')
                }}>
                  Cancel
                </Button>
                <Button onClick={handleSubmitAction} className="bg-red-600 hover:bg-red-700 text-white">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Submit Action
                </Button>
              </div>
            </div>
          </Modal>
        )}
        </div>
      </div>
    )
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">SLA alerts</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Near-due and overdue tasks.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleConfigureSLA}>
                  <Settings className="h-4 w-4 mr-2" />
                  Configure SLA
                </Button>
                <Button variant="outline" onClick={handleFilter}>
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </div>

          {isCompanyOversight && formatSlaExecutiveSummaryRows(execSummary).length > 0 && (
            <Card className="mb-6 border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Executive summary</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                {formatSlaExecutiveSummaryRows(execSummary).map((row) => (
                  <div key={row.label} className="rounded border border-border p-3">
                    <p className="text-muted-foreground">{row.label}</p>
                    <p className="font-semibold text-foreground">{row.value}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Search and Quick Filters */}
          <div className="mb-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search alerts by task title or employee name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Severities</option>
              <option value="CRITICAL">Critical</option>
              <option value="WARNING">Warning</option>
              <option value="BREACHED">Breached</option>
              <option value="INFO">Info</option>
            </select>
            <select
              value={filterSlaType}
              onChange={(e) => setFilterSlaType(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All SLA Types</option>
              <option value="Task Completion">Task Completion</option>
              <option value="Response Time">Response Time</option>
              <option value="Resolution Time">Resolution Time</option>
            </select>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="border-red-200 dark:border-red-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Critical</p>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                      {filteredAlerts.filter(a => a.severity === 'CRITICAL').length}
                    </p>
                  </div>
                  <XCircle className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-yellow-200 dark:border-yellow-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Warning</p>
                    <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                      {filteredAlerts.filter(a => a.severity === 'WARNING').length}
                    </p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-red-300 dark:border-red-900">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Breached</p>
                    <p className="text-2xl font-bold text-red-700 dark:text-red-300">
                      {filteredAlerts.filter(a => a.severity === 'BREACHED').length}
                    </p>
                  </div>
                  <XCircle className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Alerts</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {filteredAlerts.length}
                    </p>
                  </div>
                  <Bell className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bulk Actions */}
          {selectedAlerts.length > 0 && (
            <Card className="mb-6 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedAlerts.length} alert(s) selected
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleBulkAction('Escalate')}
                    >
                      Escalate Selected
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleBulkAction('Extend Deadline')}
                    >
                      Extend Deadline
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleBulkAction('Mark as Resolved')}
                    >
                      Mark Resolved
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedAlerts([])}
                    >
                      Clear Selection
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Alerts List */}
          {loadingAlerts && (
            <Card>
              <CardContent className="p-8 text-center text-gray-600 dark:text-gray-400">Loading SLA alerts...</CardContent>
            </Card>
          )}
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <Card 
                key={alert.id} 
                className={`hover:shadow-md transition-shadow ${
                  alert.severity === 'CRITICAL' || alert.severity === 'BREACHED' 
                    ? 'border-red-200 dark:border-red-800' 
                    : alert.severity === 'WARNING'
                    ? 'border-yellow-200 dark:border-yellow-800'
                    : ''
                } ${selectedAlerts.includes(alert.id) ? 'ring-2 ring-blue-500' : ''}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <input
                      type="checkbox"
                      checked={selectedAlerts.includes(alert.id)}
                      onChange={() => handleSelectAlert(alert.id)}
                      className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div className="flex items-start gap-4 flex-1">
                      <div className="mt-1">
                        {getSeverityIcon(alert.severity)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {alert.taskTitle}
                          </h3>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity}
                          </Badge>
                          <Badge variant="outline">
                            {alert.slaType}
                          </Badge>
                          <Badge variant="outline" className="bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300">
                            {alert.priority}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <div>
                            <span className="font-medium">Employee:</span> {alert.employeeName}
                          </div>
                          {alert.teamLabel && (
                            <div>
                              <span className="font-medium">Team:</span> {alert.teamLabel}
                            </div>
                          )}
                          {alert.taskCode && (
                            <div>
                              <span className="font-medium">Task code:</span> {alert.taskCode}
                            </div>
                          )}
                          <div>
                            <span className="font-medium">Time Remaining:</span>{' '}
                            <span className={alert.severity === 'BREACHED' ? 'text-red-600 dark:text-red-400 font-semibold' : ''}>
                              {alert.timeRemaining}
                            </span>
                          </div>
                          <div>
                            <span className="font-medium">Assigned By:</span> {alert.assignedBy}
                          </div>
                          <div>
                            <span className="font-medium">Status:</span>{' '}
                            <Badge variant="outline" className={alert.status === 'BREACHED' ? 'border-red-300 text-red-600' : ''}>
                              {alert.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/tasks/${encodeURIComponent(alert.taskId)}`}>Open task</Link>
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleViewDetails(alert.id)}>
                        View Details
                      </Button>
                      {alert.breachLogId && (
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={acknowledgingLogId === alert.breachLogId}
                          onClick={() => void handleAcknowledgeBreach(alert.breachLogId!)}
                        >
                          {acknowledgingLogId === alert.breachLogId ? 'Acknowledging…' : 'Acknowledge breach'}
                        </Button>
                      )}
                      {(alert.severity === 'CRITICAL' || alert.severity === 'BREACHED') && (
                        <Button 
                          size="sm" 
                          className="bg-red-600 hover:bg-red-700 text-white" 
                          onClick={() => handleTakeAction(alert.id)}
                        >
                          Take Action
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredAlerts.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">
                  {searchTerm || filterSeverity !== 'all' || filterSlaType !== 'all' 
                    ? 'No alerts found matching your filters' 
                    : 'No active SLA alerts'}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Filter Modal */}
          <Modal
            isOpen={showFilter}
            onClose={() => setShowFilter(false)}
            title="Filter SLA Alerts"
            size="md"
          >
            <div className="space-y-4">
              <div>
                <Label>Severity</Label>
                <select
                  value={filterSeverity}
                  onChange={(e) => setFilterSeverity(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="all">All Severities</option>
                  <option value="CRITICAL">Critical</option>
                  <option value="WARNING">Warning</option>
                  <option value="BREACHED">Breached</option>
                  <option value="INFO">Info</option>
                </select>
              </div>
              <div>
                <Label>SLA Type</Label>
                <select
                  value={filterSlaType}
                  onChange={(e) => setFilterSlaType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="all">All Types</option>
                  <option value="Task Completion">Task Completion</option>
                  <option value="Response Time">Response Time</option>
                  <option value="Resolution Time">Resolution Time</option>
                </select>
              </div>
              <div>
                <Label>Status</Label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="ACTIVE">Active</option>
                  <option value="BREACHED">Breached</option>
                  <option value="RESOLVED">Resolved</option>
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
                <Button variant="outline" onClick={() => {
                  setFilterSeverity('all')
                  setFilterSlaType('all')
                  setFilterStatus('all')
                  setSearchTerm('')
                  setShowFilter(false)
                }}>
                  Reset
                </Button>
                <Button onClick={() => setShowFilter(false)}>
                  Apply Filters
                </Button>
              </div>
            </div>
          </Modal>

          {/* Details Modal */}
          {selectedAlert && showDetailsModal && (
            <Modal
              isOpen={!!showDetailsModal}
              onClose={() => setShowDetailsModal(null)}
              title="SLA Alert Details"
              size="lg"
            >
              <div className="space-y-4">
                <div>
                  <Label>Task Title</Label>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{selectedAlert.taskTitle}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Employee</Label>
                    <p className="text-gray-900 dark:text-white">{selectedAlert.employeeName}</p>
                  </div>
                  <div>
                    <Label>Severity</Label>
                    <Badge className={getSeverityColor(selectedAlert.severity)}>
                      {selectedAlert.severity}
                    </Badge>
                  </div>
                  <div>
                    <Label>SLA Type</Label>
                    <p className="text-gray-900 dark:text-white">{selectedAlert.slaType}</p>
                  </div>
                  <div>
                    <Label>Time Remaining</Label>
                    <p className={`font-semibold ${selectedAlert.severity === 'BREACHED' ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-white'}`}>
                      {selectedAlert.timeRemaining}
                    </p>
                  </div>
                  <div>
                    <Label>Assigned By</Label>
                    <p className="text-gray-900 dark:text-white">{selectedAlert.assignedBy}</p>
                  </div>
                  <div>
                    <Label>Priority</Label>
                    <p className="text-gray-900 dark:text-white">{selectedAlert.priority}</p>
                  </div>
                  <div>
                    <Label>Status</Label>
                    <Badge variant="outline" className={selectedAlert.status === 'BREACHED' ? 'border-red-300 text-red-600' : ''}>
                      {selectedAlert.status}
                    </Badge>
                  </div>
                  <div>
                    <Label>Breach Time</Label>
                    <p className="text-gray-900 dark:text-white">
                      {new Date(selectedAlert.breachTime).toLocaleString()}
                    </p>
                  </div>
                  {selectedAlert.taskCode && (
                    <div>
                      <Label>Task code</Label>
                      <p className="text-gray-900 dark:text-white">{selectedAlert.taskCode}</p>
                    </div>
                  )}
                  {selectedAlert.teamLabel && (
                    <div>
                      <Label>Team</Label>
                      <p className="text-gray-900 dark:text-white">{selectedAlert.teamLabel}</p>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" asChild>
                    <Link href={`/tasks/${encodeURIComponent(selectedAlert.taskId)}`}>Open task</Link>
                  </Button>
                  {selectedAlert.breachLogId && (
                    <Button
                      variant="secondary"
                      disabled={acknowledgingLogId === selectedAlert.breachLogId}
                      onClick={() => void handleAcknowledgeBreach(selectedAlert.breachLogId!)}
                    >
                      {acknowledgingLogId === selectedAlert.breachLogId ? 'Acknowledging…' : 'Acknowledge breach'}
                    </Button>
                  )}
                </div>
                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button variant="outline" onClick={() => setShowDetailsModal(null)}>
                    Close
                  </Button>
                  {(selectedAlert.severity === 'CRITICAL' || selectedAlert.severity === 'BREACHED') && (
                    <Button
                      onClick={() => {
                        setShowDetailsModal(null)
                        handleTakeAction(selectedAlert.id)
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white"
                    >
                      Take Action
                    </Button>
                  )}
                </div>
              </div>
            </Modal>
          )}

          {/* Take Action Modal */}
          {selectedAlert && showActionModal && (
            <Modal
              isOpen={!!showActionModal}
              onClose={() => {
                setShowActionModal(null)
                setActionNote('')
              }}
              title="Take Action on Alert"
              size="lg"
            >
              <div className="space-y-4">
                <div>
                  <Label>Alert Information</Label>
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedAlert.taskTitle}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Employee: {selectedAlert.employeeName}</p>
                    <p className="text-sm text-red-600 dark:text-red-400">Time Remaining: {selectedAlert.timeRemaining}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Severity: {selectedAlert.severity}</p>
                  </div>
                </div>
                <div>
                  <Label>Action Note *</Label>
                  <textarea
                    value={actionNote}
                    onChange={(e) => setActionNote(e.target.value)}
                    placeholder="Describe the action you're taking..."
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[120px]"
                  />
                </div>
                <div>
                  <Label>Action Type</Label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                    <option>Escalate to Manager</option>
                    <option>Extend Deadline</option>
                    <option>Reassign Task</option>
                    <option>Mark as Resolved</option>
                    <option>Add Resources</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button variant="outline" onClick={() => {
                    setShowActionModal(null)
                    setActionNote('')
                  }}>
                    Cancel
                  </Button>
                  <Button onClick={handleSubmitAction} className="bg-red-600 hover:bg-red-700 text-white">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Submit Action
                  </Button>
                </div>
              </div>
            </Modal>
          )}
        </div>
      </div>
    </AppLayout>
  )
}

export default function SLAAlertsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <SLAAlertsContent />
    </Suspense>
  )
}

