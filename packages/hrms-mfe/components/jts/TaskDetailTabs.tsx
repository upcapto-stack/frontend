'use client'

import { useCallback, useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { jtsClient } from '@/lib/api/jts-client'
import type {
  Task,
  SLAStatus,
  JtsTaskComment,
  JtsTaskAttachment,
  TaskTimerSession,
  JtsTaskReview,
  TaskApproval,
} from '@/lib/types/task.types'
import { formatDueAt, formatIsoShort } from '@/lib/jts-formatters'
import type { JtsTimelineEvent, JtsSubtask } from '@etelios/shared/lib/jts'
import {
  Clock,
  FileText,
  ListChecks,
  MessageSquare,
  Paperclip,
  Activity,
  Gauge,
  Play,
  Pause,
  CheckCircle,
  ShieldAlert,
  ScrollText,
  Inbox,
  Download,
} from 'lucide-react'
import { JtsEmptyState, JtsErrorState } from './jts-states'
import { jtsToast } from '@/lib/jts-notify'
import { canCompleteTask, canSubmitForReview } from '@/lib/jts-lifecycle'
import type { TaskViewerPerspective } from '@/lib/jts-task-viewer'

function formatPayloadSnippet(payload: Record<string, unknown> | undefined): string | null {
  if (!payload || Object.keys(payload).length === 0) return null
  try {
    return JSON.stringify(payload, null, 2)
  } catch {
    return String(payload)
  }
}

function makeStableListKey(prefix: string, idx: number, ...parts: Array<unknown>): string {
  const normalized = parts
    .map((p) => (p == null ? '' : String(p).trim()))
    .filter(Boolean)
    .join('|')
  return `${prefix}:${normalized || 'item'}:${idx}`
}

function TimelineAuditBlock({ events }: { events: JtsTimelineEvent[] }) {
  if (events.length === 0) return null
  return (
    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      <p className="text-sm font-medium mb-3 text-gray-900 dark:text-white">Audit timeline</p>
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {events.map((ev, idx) => (
          <div key={makeStableListKey('timeline', idx, ev.id, ev.type, ev.at, ev.actorEmployeeId)} className="text-sm border-l-2 border-amber-400/60 pl-3">
            <span className="font-medium text-gray-900 dark:text-white">{ev.type}</span>
            <span className="text-gray-500 dark:text-gray-400 ml-2">{formatIsoShort(ev.at as string)}</span>
            {ev.actorEmployeeId && (
              <p className="text-xs text-gray-500 mt-0.5">Actor: {ev.actorEmployeeId}</p>
            )}
            {ev.actorRole && (
              <p className="text-xs text-gray-500 mt-0.5">Role: {ev.actorRole}</p>
            )}
            {formatPayloadSnippet(ev.payload as Record<string, unknown> | undefined) && (
              <pre className="mt-1 text-[10px] leading-snug bg-muted/60 rounded p-2 overflow-x-auto max-h-24">
                {formatPayloadSnippet(ev.payload as Record<string, unknown> | undefined)}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export type TaskDetailTabsProps = {
  task: Task
  slaStatus: SLAStatus | null
  timeline: JtsTimelineEvent[]
  timerRunning: boolean
  timerDuration: string
  setTimerRunning: (v: boolean) => void
  onStartTimer: () => Promise<void>
  onPauseTimer: () => Promise<void>
  onCompleteTask: () => Promise<void>
  onTaskUpdated: (t: Task) => void
  getSLAColor: (status: string) => string
  formatTimeRemaining: (minutes: number) => string
  /** Submit for review, block, complete, timer controls are for the assignee. */
  viewerPerspective: TaskViewerPerspective
}

export function TaskDetailTabs({
  task,
  slaStatus,
  timeline,
  timerRunning,
  timerDuration,
  setTimerRunning,
  onStartTimer,
  onPauseTimer,
  onCompleteTask,
  onTaskUpdated,
  getSLAColor,
  formatTimeRemaining,
  viewerPerspective,
}: TaskDetailTabsProps) {
  const isAssignee = viewerPerspective === 'assignee'
  const showTimerTab = task.requiresTimer === true
  const [tab, setTab] = useState('overview')

  useEffect(() => {
    if (!showTimerTab && tab === 'timer') setTab('overview')
  }, [showTimerTab, tab])
  const [comments, setComments] = useState<JtsTaskComment[]>([])
  const [commentsLoading, setCommentsLoading] = useState(false)
  const [commentsErr, setCommentsErr] = useState<string | null>(null)
  const [newComment, setNewComment] = useState('')
  const [posting, setPosting] = useState(false)

  const [attachments, setAttachments] = useState<JtsTaskAttachment[]>([])
  const [attLoading, setAttLoading] = useState(false)
  const [attErr, setAttErr] = useState<string | null>(null)

  const [subtasks, setSubtasks] = useState<JtsSubtask[]>([])
  const [subLoading, setSubLoading] = useState(false)
  const [subErr, setSubErr] = useState<string | null>(null)

  const [sessions, setSessions] = useState<TaskTimerSession[]>([])
  const [sessLoading, setSessLoading] = useState(false)
  const [sessErr, setSessErr] = useState<string | null>(null)

  const [reviews, setReviews] = useState<JtsTaskReview[]>([])
  const [revLoading, setRevLoading] = useState(false)
  const [revErr, setRevErr] = useState<string | null>(null)
  const [taskApprovals, setTaskApprovals] = useState<TaskApproval[]>([])
  const [appLoading, setAppLoading] = useState(false)
  const [appErr, setAppErr] = useState<string | null>(null)
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('')
  const [subtaskBusy, setSubtaskBusy] = useState(false)

  const loadComments = useCallback(async () => {
    setCommentsLoading(true)
    setCommentsErr(null)
    try {
      const list = await jtsClient.getTaskComments(task.id)
      setComments(list)
    } catch (e) {
      setComments([])
      setCommentsErr(
        e instanceof Error ? e.message : 'Comments are unavailable (endpoint may not be deployed yet).'
      )
    } finally {
      setCommentsLoading(false)
    }
  }, [task.id])

  const loadAttachments = useCallback(async () => {
    setAttLoading(true)
    setAttErr(null)
    try {
      const list = await jtsClient.getTaskAttachments(task.id)
      setAttachments(list)
    } catch (e) {
      setAttachments([])
      setAttErr(
        e instanceof Error ? e.message : 'Attachments API unavailable.'
      )
    } finally {
      setAttLoading(false)
    }
  }, [task.id])

  const loadSubtasks = useCallback(async () => {
    setSubLoading(true)
    setSubErr(null)
    try {
      const list = await jtsClient.getTaskSubtasks(task.id)
      setSubtasks(list)
    } catch (e) {
      setSubtasks([])
      setSubErr(e instanceof Error ? e.message : 'Subtasks unavailable.')
    } finally {
      setSubLoading(false)
    }
  }, [task.id])

  const loadSessions = useCallback(async () => {
    setSessLoading(true)
    setSessErr(null)
    try {
      const list = await jtsClient.getTaskTimerSessions(task.id)
      setSessions(list)
    } catch (e) {
      setSessions([])
      setSessErr(
        e instanceof Error ? e.message : 'Timer sessions unavailable.'
      )
    } finally {
      setSessLoading(false)
    }
  }, [task.id])

  const loadReviews = useCallback(async () => {
    setRevLoading(true)
    setRevErr(null)
    try {
      const list = await jtsClient.getTaskReviews(task.id)
      setReviews(list)
    } catch (e) {
      setReviews([])
      setRevErr(e instanceof Error ? e.message : 'Reviews unavailable.')
    } finally {
      setRevLoading(false)
    }
  }, [task.id])

  const loadTaskApprovals = useCallback(async () => {
    setAppLoading(true)
    setAppErr(null)
    try {
      const list = await jtsClient.getTaskApprovals(task.id)
      setTaskApprovals(list)
    } catch (e) {
      setTaskApprovals([])
      setAppErr(e instanceof Error ? e.message : 'Approvals unavailable.')
    } finally {
      setAppLoading(false)
    }
  }, [task.id])

  useEffect(() => {
    if (tab === 'comments') void loadComments()
    if (tab === 'attachments') void loadAttachments()
    if (tab === 'checklist') void loadSubtasks()
    if (tab === 'timer') void loadSessions()
    if (tab === 'reviews') {
      void loadReviews()
      void loadTaskApprovals()
    }
  }, [tab, loadComments, loadAttachments, loadSubtasks, loadSessions, loadReviews, loadTaskApprovals])

  const downloadAttachment = async (a: JtsTaskAttachment) => {
    try {
      if (a.fileUrl) {
        window.open(a.fileUrl, '_blank', 'noopener,noreferrer')
        return
      }
      const presign = await jtsClient.presignTaskAttachmentDownload(task.id, a.id)
      const url = presign.downloadUrl || presign.url
      if (url) window.open(url, '_blank', 'noopener,noreferrer')
      else jtsToast.error('No download URL returned.')
    } catch {
      jtsToast.error('Download failed.')
    }
  }

  const addSubtask = async () => {
    const title = newSubtaskTitle.trim()
    if (!title) return
    setSubtaskBusy(true)
    try {
      await jtsClient.createTaskSubtask(task.id, { title })
      setNewSubtaskTitle('')
      await loadSubtasks()
      jtsToast.success('Subtask added.')
    } catch {
      jtsToast.error('Could not add subtask.')
    } finally {
      setSubtaskBusy(false)
    }
  }

  const patchSubtaskDone = async (sub: JtsSubtask, completed: boolean) => {
    setSubtaskBusy(true)
    try {
      await jtsClient.patchTaskSubtaskStatus(task.id, sub.id, {
        status: completed ? 'COMPLETED' : 'OPEN',
      })
      await loadSubtasks()
    } catch {
      jtsToast.error('Could not update subtask status.')
    } finally {
      setSubtaskBusy(false)
    }
  }

  const submitComment = async () => {
    const body = newComment.trim()
    if (!body) return
    setPosting(true)
    try {
      const c = await jtsClient.postTaskComment(task.id, { body })
      setComments((prev) => [...prev, c])
      setNewComment('')
    } catch {
      jtsToast.error('Failed to post comment — backend may not implement POST /comments yet.')
    } finally {
      setPosting(false)
    }
  }

  const policyBits = [
    task.requiresReview && 'Requires review',
    task.requiresEvidence && 'Requires evidence',
    task.requiresTimer && 'Requires timer',
  ].filter(Boolean) as string[]
  const submitGuard = canSubmitForReview(task, subtasks, attachments)
  const completeGuard = canCompleteTask(task, subtasks, attachments)

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Task workspace
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="flex flex-wrap h-auto gap-1 p-1 bg-muted/80">
            <TabsTrigger value="overview" className="text-xs sm:text-sm">
              Overview
            </TabsTrigger>
            <TabsTrigger value="checklist" className="text-xs sm:text-sm">
              <ListChecks className="h-3 w-3 mr-1 hidden sm:inline" />
              Checklist
            </TabsTrigger>
            <TabsTrigger value="comments" className="text-xs sm:text-sm">
              <MessageSquare className="h-3 w-3 mr-1 hidden sm:inline" />
              Comments
            </TabsTrigger>
            <TabsTrigger value="attachments" className="text-xs sm:text-sm">
              <Paperclip className="h-3 w-3 mr-1 hidden sm:inline" />
              Files
            </TabsTrigger>
            <TabsTrigger value="reviews" className="text-xs sm:text-sm">
              <ScrollText className="h-3 w-3 mr-1 hidden sm:inline" />
              Reviews
            </TabsTrigger>
            <TabsTrigger value="sla" className="text-xs sm:text-sm">
              <Gauge className="h-3 w-3 mr-1 hidden sm:inline" />
              SLA
            </TabsTrigger>
            <TabsTrigger value="activity" className="text-xs sm:text-sm">
              <Activity className="h-3 w-3 mr-1 hidden sm:inline" />
              Activity
            </TabsTrigger>
            {showTimerTab && (
              <TabsTrigger value="timer" className="text-xs sm:text-sm">
                <Clock className="h-3 w-3 mr-1 hidden sm:inline" />
                Timer
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Task code</span>
                <p className="font-medium text-gray-900 dark:text-white">{task.taskCode ?? task.id.slice(0, 8)}</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Due</span>
                <p className="font-medium">{formatDueAt(task.dueAt)}</p>
              </div>
              {task.reviewerEmployee && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Reviewer</span>
                  <p className="font-medium">{task.reviewerEmployee.name}</p>
                </div>
              )}
              {typeof task.escalationLevel === 'number' && task.escalationLevel > 0 && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Escalation</span>
                  <p className="font-medium">Level {task.escalationLevel}</p>
                </div>
              )}
            </div>
            {task.isBlocked && (
              <div className="flex items-start gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm">
                <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-900 dark:text-amber-100">Blocked</p>
                  <p className="text-amber-800/90 dark:text-amber-200/90">{task.blockedReason ?? 'No reason provided.'}</p>
                </div>
              </div>
            )}
            {policyBits.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {policyBits.map((p) => (
                  <Badge key={p} variant="secondary">
                    {p}
                  </Badge>
                ))}
              </div>
            )}
            {!showTimerTab && (
              <p className="text-xs text-muted-foreground">
                The Timer tab is available only when this task was created with <strong>requiresTimer</strong>.
              </p>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              {isAssignee && ['IN_PROGRESS', 'ON_HOLD'].includes(task.status) && task.requiresReview !== false && (
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={!submitGuard.allowed}
                  title={submitGuard.reason}
                  onClick={async () => {
                    if (!submitGuard.allowed) {
                      jtsToast.error(submitGuard.reason || 'Action blocked by workflow policy.')
                      return
                    }
                    try {
                      const t = await jtsClient.submitTaskForReview(task.id)
                      onTaskUpdated(t)
                    } catch {
                      jtsToast.error('Submit for review failed — backend may not implement POST /submit-review yet.')
                    }
                  }}
                >
                  Submit for review
                </Button>
              )}
              {isAssignee && !task.isBlocked && ['IN_PROGRESS', 'ACCEPTED', 'ASSIGNED'].includes(task.status) && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    const reason = window.prompt('Block reason (required)')
                    if (!reason?.trim()) return
                    try {
                      const t = await jtsClient.blockTask(task.id, reason.trim())
                      onTaskUpdated(t)
                    } catch {
                      jtsToast.error('Block failed — backend may not implement POST /block yet.')
                    }
                  }}
                >
                  Block
                </Button>
              )}
              {isAssignee && task.isBlocked && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    try {
                      const t = await jtsClient.unblockTask(task.id)
                      onTaskUpdated(t)
                    } catch {
                      jtsToast.error('Unblock failed — backend may not implement POST /unblock yet.')
                    }
                  }}
                >
                  Unblock
                </Button>
              )}
              {isAssignee &&
                !showTimerTab &&
                ['IN_PROGRESS', 'ON_HOLD', 'PENDING_REVIEW'].includes(task.status) && (
                  <Button
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-700"
                    disabled={!completeGuard.allowed}
                    title={completeGuard.reason}
                    onClick={() => {
                      if (!completeGuard.allowed) {
                        jtsToast.error(completeGuard.reason || 'Completion blocked by workflow policy.')
                        return
                      }
                      void onCompleteTask()
                    }}
                  >
                    Complete task
                  </Button>
                )}
              {!isAssignee && (
                <p className="text-xs text-muted-foreground w-full">
                  Submit for review, block, and complete actions are available to the assignee.
                </p>
              )}
            </div>
            {isAssignee && !submitGuard.allowed && task.requiresReview !== false && (
              <JtsErrorState message={submitGuard.reason || 'Review submission blocked by policy.'} />
            )}
          </TabsContent>

          <TabsContent value="checklist" className="mt-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                placeholder="New checklist item title"
                value={newSubtaskTitle}
                onChange={(e) => setNewSubtaskTitle(e.target.value)}
                disabled={subtaskBusy}
                className="flex-1"
              />
              <Button size="sm" disabled={subtaskBusy || !newSubtaskTitle.trim()} onClick={() => void addSubtask()}>
                Add item
              </Button>
            </div>
            {subLoading ? (
              <p className="text-sm text-muted-foreground">Loading checklist…</p>
            ) : subErr ? (
              <JtsErrorState message={subErr} />
            ) : subtasks.length === 0 ? (
              <JtsEmptyState title="No subtasks" hint="Add items above or wait for API checklist rows." />
            ) : (
              <ul className="space-y-2">
                {subtasks.map((s, idx) => (
                  <li
                    key={makeStableListKey('subtask', idx, s.id, s.title)}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-sm"
                  >
                    <span>{s.title}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant={s.completed ? 'default' : 'secondary'} className="text-xs">
                        {s.completed ? 'Done' : 'Open'}
                      </Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs"
                        disabled={subtaskBusy}
                        onClick={() => void patchSubtaskDone(s, !s.completed)}
                      >
                        {s.completed ? 'Reopen' : 'Mark done'}
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </TabsContent>

          <TabsContent value="comments" className="mt-4 space-y-4">
            {commentsLoading ? (
              <p className="text-sm text-muted-foreground">Loading comments…</p>
            ) : commentsErr ? (
              <JtsErrorState message={commentsErr} />
            ) : comments.length === 0 ? (
              <JtsEmptyState title="No comments yet" />
            ) : (
              <ul className="space-y-3 max-h-64 overflow-y-auto">
                {comments.map((c, idx) => (
                  <li key={makeStableListKey('comment', idx, c.id, c.createdAt, c.authorEmployeeId, c.authorName, c.body)} className="rounded-md border border-border p-3 text-sm">
                    <p className="text-gray-900 dark:text-white whitespace-pre-wrap">{c.body}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {c.authorName ?? c.authorEmployeeId} · {formatIsoShort(c.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <div className="space-y-2">
              <Textarea
                placeholder="Add a comment…"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
              />
              <Button size="sm" onClick={() => void submitComment()} disabled={posting || !newComment.trim()}>
                Post comment
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="attachments" className="mt-4 space-y-4">
            {attLoading ? (
              <p className="text-sm text-muted-foreground">Loading files…</p>
            ) : attErr ? (
              <JtsErrorState message={attErr} />
            ) : null}
            {attachments.length > 0 && (
              <ul className="space-y-2">
                {attachments.map((a, idx) => (
                  <li
                    key={makeStableListKey('attachment', idx, a.id, a.fileName, a.fileUrl)}
                    className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                  >
                    <span className="truncate">{a.fileName}</span>
                    <div className="flex gap-1 shrink-0">
                      {a.fileUrl ? (
                        <Button size="sm" variant="outline" asChild>
                          <a href={a.fileUrl} target="_blank" rel="noreferrer">
                            Open
                          </a>
                        </Button>
                      ) : null}
                      <Button size="sm" variant="secondary" onClick={() => void downloadAttachment(a)}>
                        <Download className="h-3.5 w-3.5 mr-1" />
                        Get link
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {task.attachments && task.attachments.length > 0 && (
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">On task record</p>
                <ul className="space-y-2">
                  {task.attachments.map((file, i) => (
                    <li key={makeStableListKey('task-attachment', i, file)} className="flex items-center gap-2 text-sm border rounded-md px-3 py-2">
                      <FileText className="h-4 w-4 shrink-0 opacity-60" />
                      <span className="truncate">{file}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {!attLoading && attachments.length === 0 && (!task.attachments || task.attachments.length === 0) && !attErr && (
              <JtsEmptyState title="No attachments" hint="Use Get link for presigned download when files exist without a public URL." />
            )}
          </TabsContent>

          <TabsContent value="reviews" className="mt-4 space-y-6">
            <div>
              <p className="text-sm font-medium flex items-center gap-2 mb-2">
                <ScrollText className="h-4 w-4" />
                Review history
              </p>
              {revLoading ? (
                <p className="text-xs text-muted-foreground">Loading…</p>
              ) : revErr ? (
                <JtsErrorState message={revErr} />
              ) : reviews.length === 0 ? (
                <JtsEmptyState title="No review records" />
              ) : (
                <ul className="space-y-2 text-sm max-h-56 overflow-y-auto">
                  {reviews.map((r, idx) => (
                    <li
                      key={makeStableListKey('rev', idx, r.id, r.createdAt, r.status)}
                      className="rounded-md border border-border px-3 py-2"
                    >
                      <div className="flex justify-between gap-2">
                        <span className="font-medium">{r.status ?? '—'}</span>
                        <span className="text-xs text-muted-foreground">
                          {r.createdAt ? formatIsoShort(r.createdAt) : '—'}
                        </span>
                      </div>
                      {(r.notes || r.remarks) && (
                        <p className="text-muted-foreground mt-1 whitespace-pre-wrap">{r.notes || r.remarks}</p>
                      )}
                      {typeof r.rating === 'number' && (
                        <p className="text-xs text-muted-foreground mt-1">Rating: {r.rating}</p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <p className="text-sm font-medium flex items-center gap-2 mb-2">
                <Inbox className="h-4 w-4" />
                Task-level approvals
              </p>
              {appLoading ? (
                <p className="text-xs text-muted-foreground">Loading…</p>
              ) : appErr ? (
                <JtsErrorState message={appErr} />
              ) : taskApprovals.length === 0 ? (
                <JtsEmptyState title="No approvals on this task" />
              ) : (
                <ul className="space-y-2 text-sm max-h-56 overflow-y-auto">
                  {taskApprovals.map((ap, idx) => (
                    <li
                      key={makeStableListKey('appr', idx, ap.id, ap.status, ap.approvalType)}
                      className="rounded-md border border-border px-3 py-2"
                    >
                      <div className="flex justify-between gap-2">
                        <Badge variant="outline" className="text-xs">
                          {ap.status}
                        </Badge>
                        {ap.approvalType && (
                          <span className="text-xs text-muted-foreground">{ap.approvalType}</span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 font-mono truncate">{ap.id}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </TabsContent>

          <TabsContent value="sla" className="mt-4">
            {slaStatus ? (
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 mb-1">Time remaining</p>
                  <p className={`text-2xl font-bold ${getSLAColor(slaStatus.status)}`}>
                    {formatTimeRemaining(slaStatus.remainingMinutes)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400 mb-1">Due</p>
                  <p className="font-medium">{formatDueAt(task.dueAt)}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400 mb-1">Progress</p>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-green-600"
                      style={{ width: `${Math.min(slaStatus.percentComplete, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs mt-1">{slaStatus.percentComplete.toFixed(0)}%</p>
                </div>
              </div>
            ) : (
              <JtsEmptyState title="SLA not available" />
            )}
          </TabsContent>

          <TabsContent value="activity" className="mt-4">
            <div className="space-y-4 text-sm">
              {task.startedAt && (
                <div>
                  <p className="font-medium">Task started</p>
                  <p className="text-muted-foreground">{formatIsoShort(task.startedAt as string)}</p>
                </div>
              )}
              <div>
                <p className="font-medium">Task created</p>
                <p className="text-muted-foreground">{formatIsoShort(task.createdAt as string)}</p>
              </div>
            </div>
            <TimelineAuditBlock events={timeline} />
          </TabsContent>

          {showTimerTab && (
          <TabsContent value="timer" className="mt-4 space-y-4">
            <div className="rounded-lg border border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="font-semibold">Live timer</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{timerDuration}</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    {timerRunning ? (
                      <>
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        Running
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3" /> Stopped
                      </>
                    )}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  {isAssignee && timerRunning ? (
                    <>
                      <Button size="sm" variant="outline" onClick={() => void onPauseTimer()}>
                        <Pause className="h-4 w-4 mr-1" />
                        Pause
                      </Button>
                      <Button
                        size="sm"
                        className="bg-purple-600 hover:bg-purple-700"
                        disabled={!completeGuard.allowed}
                        title={completeGuard.reason}
                        onClick={() => {
                          if (!completeGuard.allowed) {
                            jtsToast.error(completeGuard.reason || 'Completion blocked by workflow policy.')
                            return
                          }
                          void onCompleteTask()
                        }}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Complete
                      </Button>
                    </>
                  ) : isAssignee ? (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => void onStartTimer()}>
                      <Play className="h-4 w-4 mr-1" />
                      Start
                    </Button>
                  ) : (
                    <p className="text-xs text-muted-foreground max-w-xs">
                      Timer controls are available to the assignee.
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Session history</p>
              {isAssignee && !completeGuard.allowed && (
                <div className="mb-3">
                  <JtsErrorState message={completeGuard.reason || 'Completion blocked by workflow policy.'} />
                </div>
              )}
              {sessLoading ? (
                <p className="text-xs text-muted-foreground">Loading sessions…</p>
              ) : sessErr ? (
                <JtsErrorState message={sessErr} />
              ) : sessions.length === 0 ? (
                <JtsEmptyState title="No sessions recorded" hint="GET /timer/sessions returns history when available." />
              ) : (
                <ul className="space-y-2 text-sm">
                  {sessions.map((s, idx) => (
                    <li key={makeStableListKey('session', idx, s.id, s.startedAt, s.durationSeconds)} className="flex justify-between border rounded-md px-3 py-2">
                      <span>{formatIsoShort(s.startedAt)}</span>
                      <span className="text-muted-foreground">
                        {s.durationSeconds != null ? `${s.durationSeconds}s` : '—'}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </TabsContent>
          )}
        </Tabs>
      </CardContent>
    </Card>
  )
}
