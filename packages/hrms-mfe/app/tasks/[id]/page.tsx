'use client'

export const dynamic = 'force-dynamic'

import { use, useState, useEffect, useMemo, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatusBadge, SLAChip } from '@etelios/shared/components/jts'
import { jtsClient } from '@/lib/api/jts-client'
import type { Task, SLAStatus } from '@/lib/types/task.types'
import type { JtsTimelineEvent } from '@etelios/shared/lib/jts'
import { useAuthStore } from '@etelios/shared'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'
import {
  getCurrentUserEmployeeKeys,
  resolveTaskViewerPerspective,
  taskViewerPerspectiveHint,
} from '@/lib/jts-task-viewer'
import { TaskDetailTabs } from '@/components/jts/TaskDetailTabs'
import { WorkflowHintsCard } from '@/components/jts/WorkflowHintsCard'
import { TaskLifecycleActions } from '@/components/jts/TaskLifecycleActions'
import { TaskManagerExtrasCard } from '@/components/jts/TaskManagerExtrasCard'
import { ConfirmActionModal } from '@/components/jts/ConfirmActionModal'
import { jtsToast } from '@/lib/jts-notify'
import {
  canCompleteTask,
  canUseElevatedLifecycleActions,
  hasDependencyHints,
} from '@/lib/jts-lifecycle'
import { navTierToJtsRbacRole } from '@/lib/jts-role-map'
import { ArrowLeft, User, Target, AlertCircle, Loader2, ShieldAlert, GitBranch } from 'lucide-react'

// Helper function to get user role
// Import auth helpers (replaces localStorage reads)

function normalizeSlaChipStatus(raw: unknown): 'OK' | 'PRE_SLA' | 'BREACH' | 'EXTRA_DELAY' {
  const s = String(raw || '').trim().toUpperCase()
  if (s === 'OK' || s === 'ON_TRACK' || s === 'HEALTHY') return 'OK'
  if (s === 'PRE_SLA' || s === 'WARNING' || s === 'AT_RISK') return 'PRE_SLA'
  if (s === 'BREACH' || s === 'BREACHED' || s === 'OVERDUE') return 'BREACH'
  if (s === 'EXTRA_DELAY' || s === 'SEVERELY_OVERDUE') return 'EXTRA_DELAY'
  return 'OK'
}

/** Static /tasks/* hub routes — if App Router resolves them as [id], recover with a one-time reload. */
const TASKS_HUB_ROUTE_SLUGS = new Set(['founder-console'])

function TaskDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const authUser = useAuthStore((s) => s.user)
  const [task, setTask] = useState<Task | null>(null)
  const [slaStatus, setSlaStatus] = useState<SLAStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerDuration, setTimerDuration] = useState('0:00:00')
  const [timeline, setTimeline] = useState<JtsTimelineEvent[]>([])
  const [detailSubtasks, setDetailSubtasks] = useState<any[]>([])
  const [detailAttachments, setDetailAttachments] = useState<any[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [completeModalOpen, setCompleteModalOpen] = useState(false)
  const [completing, setCompleting] = useState(false)

  const meKeys = useMemo(() => getCurrentUserEmployeeKeys(), [id, authUser?.id, authUser?.permissions])
  const viewerPerspective = useMemo(
    () => (task ? resolveTaskViewerPerspective(task, meKeys) : null),
    [task, meKeys]
  )
  const navTier = getNavTierForUser(authUser ?? null)
  const workflowJtsRole = navTierToJtsRbacRole(navTier)
  /** Minimal chrome (no AppLayout): only the real assignee in an “employee” nav context. `?view=employee` alone must not force this for managers. */
  const useMinimalShell =
    viewerPerspective === 'assignee' && (viewParam === 'employee' || navTier === 'employee')
  const uiPerspective = viewerPerspective ?? 'other'


  useEffect(() => {
    if (!TASKS_HUB_ROUTE_SLUGS.has(id) || typeof window === 'undefined') return
    const key = `jts-hub-recover:${id}`
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
    window.location.reload()
  }, [id])

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true)
        setLoadError(null)
        const [taskData, slaData] = await Promise.all([
          jtsClient.getTask(id),
          jtsClient.getSLAStatus(id).catch(() => null)
        ])
        setTask(taskData)
        setSlaStatus(slaData)
      } catch (error) {
        console.error('Error fetching task:', error)
        setTask(null)
        setLoadError(error instanceof Error ? error.message : 'Could not load this task.')
      } finally {
        setLoading(false)
      }
    }

    fetchTask()
  }, [id])

  useEffect(() => {
    if (!task?.id) return
    let cancelled = false
    jtsClient
      .getTaskTimeline(task.id)
      .then((ev) => {
        if (!cancelled) setTimeline(ev)
      })
      .catch(() => {
        if (!cancelled) setTimeline([])
      })
    return () => {
      cancelled = true
    }
  }, [task?.id])

  useEffect(() => {
    if (!task?.id) return
    let cancelled = false
    Promise.all([
      jtsClient.getTaskSubtasks(task.id).catch(() => []),
      jtsClient.getTaskAttachments(task.id).catch(() => []),
    ]).then(([subs, atts]) => {
      if (cancelled) return
      setDetailSubtasks(subs)
      setDetailAttachments(atts)
    })
    return () => {
      cancelled = true
    }
  }, [task?.id])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
      case 'HIGH': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      case 'LOW': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'ASSIGNED': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
      case 'PENDING_APPROVAL': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const getSLAColor = (status: string) => {
    switch (status) {
      case 'BREACHED': return 'text-red-600 dark:text-red-400'
      case 'WARNING': return 'text-orange-600 dark:text-orange-400'
      case 'ON_TRACK': return 'text-green-600 dark:text-green-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const formatTimeRemaining = (minutes: number) => {
    if (minutes < 0) {
      const absMinutes = Math.abs(minutes)
      const hours = Math.floor(absMinutes / 60)
      const mins = absMinutes % 60
      return `Overdue by ${hours}h ${mins}m`
    }
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  if (loading) {
    if (useMinimalShell) {
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
            <div className="flex items-center justify-center min-h-[400px]">
              <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
          </div>
        </div>
      )
    }
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center min-h-[400px]">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        </div>
      </AppLayout>
    )
  }

  if (!task) {
    const errBody = (
      <div className="max-w-lg mx-auto text-center py-16 px-4">
        <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Task unavailable</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">{loadError ?? 'Task not found or you do not have access.'}</p>
        <Button variant="outline" asChild>
          <Link href={useMinimalShell ? '/tasks?view=employee' : '/tasks'}>Back to tasks</Link>
        </Button>
      </div>
    )
    if (useMinimalShell) {
      return <div className="min-h-screen bg-gray-50 dark:bg-gray-900">{errBody}</div>
    }
    return <AppLayout>{errBody}</AppLayout>
  }

  const handleStartTimer = async () => {
    try {
      await jtsClient.startTimer(task.id)
      setTimerRunning(true)
    } catch {
      jtsToast.error('Failed to start timer')
    }
  }

  const handlePauseTimer = async () => {
    try {
      await jtsClient.pauseTimer(task.id)
      setTimerRunning(false)
    } catch {
      jtsToast.error('Failed to pause timer')
    }
  }

  const confirmCompleteTask = async () => {
    const guard = canCompleteTask(task, detailSubtasks as any, detailAttachments as any)
    if (!guard.allowed) {
      jtsToast.error(guard.reason || 'Completion blocked by workflow policy.')
      return
    }
    setCompleting(true)
    try {
      await jtsClient.completeTask(task.id)
      jtsToast.success('Task completed.')
      setCompleteModalOpen(false)
      router.push(`/tasks${useMinimalShell ? '?view=employee' : ''}`)
    } catch {
      jtsToast.error('Failed to complete task')
    } finally {
      setCompleting(false)
    }
  }
  
  // Assignee-focused view (minimal chrome) — not driven by ?view=employee alone
  if (useMinimalShell) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Back Button */}
          <div className="mb-6">
            <Button 
              variant="outline" 
              onClick={() => router.push(`/tasks?view=employee`)}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tasks
            </Button>
          </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Task Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Task Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-mono">
                      {task.taskCode ?? `ID ${task.id.slice(0, 8)}…`}
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{task.title}</h1>
                  </div>
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </div>
                
                <div className="flex gap-2 mb-6 flex-wrap">
                  <StatusBadge status={task.status as any} />
                  {slaStatus && <SLAChip status={normalizeSlaChipStatus(slaStatus.status)} />}
                  {task.source && (
                    <Badge variant="outline">
                      Source: {task.source}
                    </Badge>
                  )}
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {task.description}
                </p>
              </CardContent>
            </Card>

            {(task.isBlocked || task.status === 'BLOCKED') && (
              <Card className="border-amber-500/50 bg-amber-500/10 dark:bg-amber-950/30">
                <CardContent className="p-4 flex gap-3">
                  <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-900 dark:text-amber-100">Execution blocked</p>
                    <p className="text-sm text-amber-800/90 dark:text-amber-200/90">
                      {task.blockedReason ?? 'No reason recorded.'}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {hasDependencyHints(task) && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <GitBranch className="h-4 w-4" />
                    Dependencies
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground mb-2">
                    Upstream task ids from the API. Open each to verify status before continuing work.
                  </p>
                  <ul className="space-y-1 text-sm">
                    {task.dependencyTaskIds!.map((depId) => (
                      <li key={depId}>
                        <Link
                          href={`/tasks/${depId}${useMinimalShell ? '?view=employee' : ''}`}
                          className="text-blue-600 dark:text-blue-400 hover:underline font-mono text-xs"
                        >
                          {depId}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardContent className="p-6">
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">Lifecycle</p>
                <TaskLifecycleActions
                  task={task}
                  actorJtsRole={workflowJtsRole}
                  onTaskUpdated={setTask}
                  showElevatedActions={canUseElevatedLifecycleActions(workflowJtsRole)}
                  viewerPerspective={uiPerspective}
                  appRole={authUser?.role ?? null}
                />
              </CardContent>
            </Card>

            <TaskDetailTabs
              task={task}
              slaStatus={slaStatus}
              timeline={timeline}
              timerRunning={timerRunning}
              timerDuration={timerDuration}
              setTimerRunning={setTimerRunning}
              onStartTimer={handleStartTimer}
              onPauseTimer={handlePauseTimer}
              onCompleteTask={async () => {
                setCompleteModalOpen(true)
              }}
              onTaskUpdated={setTask}
              getSLAColor={getSLAColor}
              formatTimeRemaining={formatTimeRemaining}
              viewerPerspective={uiPerspective}
            />
          </div>
          
          {/* Right Column - Metadata */}
          <div className="space-y-6">
            {/* SLA Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  SLA Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {slaStatus ? (
                  <>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Time Remaining</p>
                      <p className={`text-3xl font-bold ${getSLAColor(slaStatus.status)}`}>
                        {formatTimeRemaining(slaStatus.remainingMinutes)}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Due Date & Time</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {new Date(task.dueAt).toLocaleString()}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">SLA Duration</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {slaStatus.slaMinutes} minutes ({task.estimatedHours || 0}h)
                      </p>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {slaStatus.percentComplete.toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all ${
                            slaStatus.status === 'BREACHED' ? 'bg-red-600' :
                            slaStatus.status === 'WARNING' ? 'bg-orange-600' :
                            'bg-green-600'
                          }`}
                          style={{ width: `${Math.min(slaStatus.percentComplete, 100)}%` }}
                        ></div>
                      </div>
                      <p className={`text-xs mt-2 ${
                        slaStatus.status === 'BREACHED' ? 'text-red-600 dark:text-red-400' :
                        slaStatus.status === 'WARNING' ? 'text-orange-600 dark:text-orange-400' :
                        'text-green-600 dark:text-green-400'
                      }`}>
                        {slaStatus.status === 'BREACHED' ? '❌ SLA Breached' :
                         slaStatus.status === 'WARNING' ? '⚠️ Warning' :
                         '✅ On track to meet SLA'}
                      </p>
                    </div>
                  </>
                ) : (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">SLA information not available</p>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Assignment Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {task.createdByEmployee && (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Assigned By</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.createdByEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.createdByEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.createdByEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
                
                {task.assignedToEmployee && (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Assigned To</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.assignedToEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.assignedToEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.assignedToEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
                {task.reviewerEmployee && (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Reviewer</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.reviewerEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.reviewerEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.reviewerEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Task Metadata */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Task ID</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">#{task.id}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Created</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {new Date(task.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {task.startedAt && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Started</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {new Date(task.startedAt).toLocaleString()}
                      </span>
                    </div>
                  )}
                  {task.estimatedHours && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Estimated Time</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {task.estimatedHours} hours
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <WorkflowHintsCard task={task} actorJtsRole={workflowJtsRole} onTaskUpdated={setTask} />

            <TaskManagerExtrasCard
              task={task}
              show={canUseElevatedLifecycleActions(workflowJtsRole)}
              onTaskUpdated={setTask}
            />

            <Card>
              <CardHeader>
                <CardTitle>Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Comments, files, checklist, reviews, and approvals live in <strong>Task workspace</strong> tabs.
                  Managers can reassign and rate from <strong>Manager tools</strong> when visible.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        </div>
        <ConfirmActionModal
          open={completeModalOpen}
          onOpenChange={setCompleteModalOpen}
          title="Complete task"
          description="Mark this task as completed? The API may enforce additional rules."
          confirmLabel="Complete"
          loading={completing}
          onConfirm={confirmCompleteTask}
        />
      </div>
    )
  }

  // Admin View - With AppLayout
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <Button variant="outline" asChild>
            <Link href="/tasks">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tasks
            </Link>
          </Button>
        </div>

        {viewerPerspective && viewerPerspective !== 'assignee' && (
          <div className="mb-4 rounded-md border border-border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Your view: </span>
            {taskViewerPerspectiveHint(viewerPerspective)}
          </div>
        )}
        
        {/* Main Content - Same as employee view */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Task Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Task Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-mono">
                      {task.taskCode ?? `ID ${task.id.slice(0, 8)}…`}
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{task.title}</h1>
                  </div>
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </div>
                
                <div className="flex gap-2 mb-6 flex-wrap">
                  <StatusBadge status={task.status as any} />
                  {slaStatus && <SLAChip status={normalizeSlaChipStatus(slaStatus.status)} />}
                  {task.source && (
                    <Badge variant="outline">
                      Source: {task.source}
                    </Badge>
                  )}
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {task.description}
                </p>
              </CardContent>
            </Card>

            {(task.isBlocked || task.status === 'BLOCKED') && (
              <Card className="border-amber-500/50 bg-amber-500/10 dark:bg-amber-950/30">
                <CardContent className="p-4 flex gap-3">
                  <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-900 dark:text-amber-100">Execution blocked</p>
                    <p className="text-sm text-amber-800/90 dark:text-amber-200/90">
                      {task.blockedReason ?? 'No reason recorded.'}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {hasDependencyHints(task) && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <GitBranch className="h-4 w-4" />
                    Dependencies
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground mb-2">
                    Upstream task ids from the API. Open each to verify status before continuing work.
                  </p>
                  <ul className="space-y-1 text-sm">
                    {task.dependencyTaskIds!.map((depId) => (
                      <li key={depId}>
                        <Link
                          href={`/tasks/${depId}`}
                          className="text-blue-600 dark:text-blue-400 hover:underline font-mono text-xs"
                        >
                          {depId}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardContent className="p-6">
                <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">Lifecycle</p>
                <TaskLifecycleActions
                  task={task}
                  actorJtsRole={workflowJtsRole}
                  onTaskUpdated={setTask}
                  showElevatedActions={canUseElevatedLifecycleActions(workflowJtsRole)}
                  viewerPerspective={uiPerspective}
                  appRole={authUser?.role ?? null}
                />
              </CardContent>
            </Card>

            <TaskDetailTabs
              task={task}
              slaStatus={slaStatus}
              timeline={timeline}
              timerRunning={timerRunning}
              timerDuration={timerDuration}
              setTimerRunning={setTimerRunning}
              onStartTimer={handleStartTimer}
              onPauseTimer={handlePauseTimer}
              onCompleteTask={async () => {
                setCompleteModalOpen(true)
              }}
              onTaskUpdated={setTask}
              getSLAColor={getSLAColor}
              formatTimeRemaining={formatTimeRemaining}
              viewerPerspective={uiPerspective}
            />
          </div>
          
          {/* Right Column - Metadata */}
          <div className="space-y-6">
            {/* SLA Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                  SLA Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {slaStatus ? (
                  <>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Time Remaining</p>
                      <p className={`text-3xl font-bold ${getSLAColor(slaStatus.status)}`}>
                        {formatTimeRemaining(slaStatus.remainingMinutes)}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Due Date & Time</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {new Date(task.dueAt).toLocaleString()}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">SLA Duration</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {slaStatus.slaMinutes} minutes ({task.estimatedHours || 0}h)
                      </p>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {slaStatus.percentComplete.toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all ${
                            slaStatus.status === 'BREACHED' ? 'bg-red-600' :
                            slaStatus.status === 'WARNING' ? 'bg-orange-600' :
                            'bg-green-600'
                          }`}
                          style={{ width: `${Math.min(slaStatus.percentComplete, 100)}%` }}
                        ></div>
                      </div>
                      <p className={`text-xs mt-2 ${
                        slaStatus.status === 'BREACHED' ? 'text-red-600 dark:text-red-400' :
                        slaStatus.status === 'WARNING' ? 'text-orange-600 dark:text-orange-400' :
                        'text-green-600 dark:text-green-400'
                      }`}>
                        {slaStatus.status === 'BREACHED' ? '❌ SLA Breached' :
                         slaStatus.status === 'WARNING' ? '⚠️ Warning' :
                         '✅ On track to meet SLA'}
                      </p>
                    </div>
                  </>
                ) : (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">SLA information not available</p>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Assignment Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {task.createdByEmployee && (
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Assigned By</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.createdByEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.createdByEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.createdByEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
                
                {task.assignedToEmployee && (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Assigned To</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.assignedToEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.assignedToEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.assignedToEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
                {task.reviewerEmployee && (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Reviewer</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                        {task.reviewerEmployee.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{task.reviewerEmployee.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{task.reviewerEmployee.employeeId}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Task Metadata */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Task ID</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">#{task.id}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Created</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {new Date(task.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {task.startedAt && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Started</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {new Date(task.startedAt).toLocaleString()}
                      </span>
                    </div>
                  )}
                  {task.estimatedHours && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Estimated Time</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {task.estimatedHours} hours
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <WorkflowHintsCard task={task} actorJtsRole={workflowJtsRole} onTaskUpdated={setTask} />

            <TaskManagerExtrasCard
              task={task}
              show={canUseElevatedLifecycleActions(workflowJtsRole)}
              onTaskUpdated={setTask}
            />

            <Card>
              <CardHeader>
                <CardTitle>Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Comments, files, checklist, reviews, and approvals live in <strong>Task workspace</strong> tabs.
                  Managers can reassign and rate from <strong>Manager tools</strong> when visible.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        <ConfirmActionModal
          open={completeModalOpen}
          onOpenChange={setCompleteModalOpen}
          title="Complete task"
          description="Mark this task as completed? The API may enforce additional rules."
          confirmLabel="Complete"
          loading={completing}
          onConfirm={confirmCompleteTask}
        />
      </div>
    </AppLayout>
  )
}

export default function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <TaskDetailContent params={params} />
    </Suspense>
  )
}
