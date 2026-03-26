'use client'

export const dynamic = 'force-dynamic'

import { use, useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { jtsClient } from '@/lib/api/jts-client'
import type { Task } from '@/lib/types/task.types'
import { StatusBadge } from '@etelios/shared/components/jts'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { jtsToast } from '@/lib/jts-notify'
import type { JtsSubtask, JtsTimelineEvent } from '@etelios/shared/lib/jts'
import type { JtsTaskComment, JtsTaskAttachment } from '@/lib/types/task.types'
import { formatIsoShort } from '@/lib/jts-formatters'

function ReviewTaskInner({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [task, setTask] = useState<Task | null>(null)
  const [loading, setLoading] = useState(true)
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [subtasks, setSubtasks] = useState<JtsSubtask[]>([])
  const [comments, setComments] = useState<JtsTaskComment[]>([])
  const [attachments, setAttachments] = useState<JtsTaskAttachment[]>([])
  const [timeline, setTimeline] = useState<JtsTimelineEvent[]>([])

  useEffect(() => {
    let c = false
    Promise.all([
      jtsClient.getTask(id),
      jtsClient.getTaskSubtasks(id).catch(() => []),
      jtsClient.getTaskComments(id).catch(() => []),
      jtsClient.getTaskAttachments(id).catch(() => []),
      jtsClient.getTaskTimeline(id).catch(() => []),
    ])
      .then(([t, st, cm, at, tl]) => {
        if (c) return
        setTask(t)
        setSubtasks(st)
        setComments(cm)
        setAttachments(at)
        setTimeline(Array.isArray(tl) ? tl : [])
      })
      .catch(() => {
        if (!c) setTask(null)
      })
      .finally(() => {
        if (!c) setLoading(false)
      })
    return () => {
      c = true
    }
  }, [id])

  const decide = async (decision: 'APPROVE' | 'REJECT' | 'REQUEST_CHANGES') => {
    if (decision === 'REQUEST_CHANGES' && !notes.trim()) {
      jtsToast.error('Rework / request changes requires notes for the assignee.')
      return
    }
    setSubmitting(true)
    try {
      await jtsClient.postTaskReviewDecision(id, { decision, notes: notes.trim() || undefined })
      jtsToast.success('Review submitted.')
      router.push('/tasks/review-queue')
    } catch (e) {
      jtsToast.error(e instanceof Error ? e.message : 'Review submission failed — check backend POST /reviews.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    )
  }

  if (!task) {
    return (
      <AppLayout>
        <Card className="max-w-lg mx-auto">
          <CardContent className="py-8 text-center text-sm text-muted-foreground">Task not found.</CardContent>
        </Card>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <Button variant="outline" size="sm" asChild>
          <Link href="/tasks/review-queue">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Queue
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{task.title}</CardTitle>
            <div className="flex gap-2 mt-2">
              <StatusBadge status={task.status as any} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{task.description}</p>
            <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground">
              <div>Priority: <span className="font-medium text-foreground">{task.priority}</span></div>
              <div>Due: <span className="font-medium text-foreground">{String(task.dueAt)}</span></div>
              <div>Requires review: <span className="font-medium text-foreground">{task.requiresReview ? 'Yes' : 'No'}</span></div>
              <div>Requires evidence: <span className="font-medium text-foreground">{task.requiresEvidence ? 'Yes' : 'No'}</span></div>
            </div>
            <div>
              <Label>Checklist</Label>
              {subtasks.length === 0 ? (
                <p className="text-xs text-muted-foreground mt-1">No checklist items from API.</p>
              ) : (
                <ul className="mt-2 space-y-1 text-sm">
                  {subtasks.map((s) => (
                    <li key={s.id} className="flex items-center justify-between border rounded px-2 py-1">
                      <span>{s.title}</span>
                      <span className="text-xs">{s.completed ? 'Done' : 'Open'}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <Label>Evidence / Attachments</Label>
              {attachments.length === 0 ? (
                <p className="text-xs text-muted-foreground mt-1">No attachments returned.</p>
              ) : (
                <ul className="mt-2 space-y-1 text-sm">
                  {attachments.map((a) => (
                    <li key={a.id} className="border rounded px-2 py-1">
                      {a.fileName} {a.isEvidence ? '(evidence)' : ''}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <Label>Recent Comments</Label>
              {comments.length === 0 ? (
                <p className="text-xs text-muted-foreground mt-1">No comments returned.</p>
              ) : (
                <ul className="mt-2 space-y-1 text-sm">
                  {comments.slice(-5).map((c) => (
                    <li key={c.id} className="border rounded px-2 py-1">
                      {c.body}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <Label>Task timeline</Label>
              {timeline.length === 0 ? (
                <p className="text-xs text-muted-foreground mt-1">No timeline events returned.</p>
              ) : (
                <ul className="mt-2 max-h-48 overflow-y-auto space-y-2 text-xs border rounded-md p-2">
                  {timeline.map((ev) => (
                    <li key={ev.id} className="border-l-2 border-primary/40 pl-2">
                      <span className="font-medium">{ev.type}</span>
                      <span className="text-muted-foreground ml-2">{formatIsoShort(ev.at)}</span>
                      {ev.actorEmployeeId && (
                        <span className="block text-muted-foreground">Actor: {ev.actorEmployeeId}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                placeholder="Required for Request changes; optional for Approve / Reject"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Request changes will not submit without notes.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button disabled={submitting} onClick={() => void decide('APPROVE')}>
                Approve
              </Button>
              <Button variant="secondary" disabled={submitting} onClick={() => void decide('REQUEST_CHANGES')}>
                Request changes
              </Button>
              <Button variant="destructive" disabled={submitting} onClick={() => void decide('REJECT')}>
                Reject
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

export default function ReviewTaskPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={
        <AppLayout>
          <div className="flex justify-center py-24">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        </AppLayout>
      }
    >
      <ReviewTaskInner params={params} />
    </Suspense>
  )
}
