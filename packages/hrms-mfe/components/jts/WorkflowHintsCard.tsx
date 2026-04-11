'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { jtsClient } from '@/lib/api/jts-client'
import type { Task } from '@/lib/types/task.types'
import {
  getAllowedNextStatuses,
  canTransition,
  isActionAllowed,
} from '@etelios/shared/lib/jts'
import { toJtsTaskStatus } from '@/lib/jts-role-map'
import type { JtsRbacRole } from '@etelios/shared/lib/jts'
import { jtsToast } from '@/lib/jts-notify'
import { PromptActionModal } from './PromptActionModal'

export function WorkflowHintsCard({
  task,
  actorJtsRole,
  onTaskUpdated,
}: {
  task: Task
  actorJtsRole: JtsRbacRole
  onTaskUpdated: (t: Task) => void
}) {
  const jtsRole = actorJtsRole
  const from = toJtsTaskStatus(task.status)
  const next = getAllowedNextStatuses(from, { actorRole: jtsRole })
  const reopenFrom = toJtsTaskStatus(task.status)
  const canReopen =
    (task.status === 'COMPLETED' || task.status === 'REOPENED') &&
    canTransition(reopenFrom, 'IN_PROGRESS', { actorRole: jtsRole }) &&
    isActionAllowed(jtsRole, 'REOPEN')
  const canCancel =
    canTransition(from, 'CANCELLED', { actorRole: jtsRole }) && isActionAllowed(jtsRole, 'CANCEL')
  const canExtend =
    ['IN_PROGRESS', 'ON_HOLD', 'ACCEPTED', 'ASSIGNED'].includes(task.status) &&
    isActionAllowed(jtsRole, 'REQUEST_EXTENSION')

  const [reopenOpen, setReopenOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [extendOpen, setExtendOpen] = useState(false)
  const [extendDays, setExtendDays] = useState('7')
  const [extendReason, setExtendReason] = useState('Extension requested')
  const [extendLoading, setExtendLoading] = useState(false)

  return (
    <>
      <Card className="border-dashed border-amber-200/80 dark:border-amber-800/50 bg-amber-50/30 dark:bg-amber-950/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Workflow hints</CardTitle>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-normal leading-snug">
            Role map: {jtsRole}. Next statuses are UX hints only — the API enforces rules.
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Allowed next statuses</p>
            <div className="flex flex-wrap gap-1">
              {next.length === 0 ? (
                <span className="text-sm text-gray-500 dark:text-gray-400">None for this role</span>
              ) : (
                next.map((s) => (
                  <Badge key={s} variant="secondary" className="text-xs font-normal">
                    {s}
                  </Badge>
                ))
              )}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {canReopen && (
              <Button size="sm" variant="secondary" className="w-full justify-start" onClick={() => setReopenOpen(true)}>
                {task.status === 'REOPENED' ? 'Resume to in progress' : 'Reopen task'}
              </Button>
            )}
            {canCancel && (
              <Button size="sm" variant="destructive" className="w-full justify-start" onClick={() => setCancelOpen(true)}>
                Cancel task
              </Button>
            )}
            {canExtend && (
              <Button size="sm" variant="outline" className="w-full justify-start" onClick={() => setExtendOpen(true)}>
                Request due-date extension
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <PromptActionModal
        open={reopenOpen}
        onOpenChange={setReopenOpen}
        title="Reopen task"
        description="Optional note for audit."
        placeholder="Reason (optional)"
        confirmLabel="Reopen"
        required={false}
        onConfirm={async (reason) => {
          try {
            const t = await jtsClient.reopenTask(task.id, reason.trim() ? { reason: reason.trim() } : undefined)
            onTaskUpdated(t)
            jtsToast.success(
              t.status === 'IN_PROGRESS' ? 'Task is now in progress.' : 'Task reopened.'
            )
            setReopenOpen(false)
          } catch {
            jtsToast.error('Reopen failed.')
          }
        }}
      />

      <PromptActionModal
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Cancel task"
        description="Cancellation requires a reason."
        placeholder="Cancel reason"
        confirmLabel="Cancel task"
        variant="destructive"
        required
        onConfirm={async (reason) => {
          try {
            const t = await jtsClient.cancelTask(task.id, reason.trim())
            onTaskUpdated(t)
            jtsToast.success('Task cancelled.')
            setCancelOpen(false)
          } catch {
            jtsToast.error('Cancel failed — backend may not implement POST /cancel yet.')
          }
        }}
      />

      <Dialog open={extendOpen} onOpenChange={setExtendOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Request extension</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="ext-days">Extend by (days)</Label>
              <Input
                id="ext-days"
                type="number"
                min={1}
                value={extendDays}
                onChange={(e) => setExtendDays(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="ext-reason">Reason</Label>
              <Textarea id="ext-reason" value={extendReason} onChange={(e) => setExtendReason(e.target.value)} rows={3} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setExtendOpen(false)} disabled={extendLoading}>
              Close
            </Button>
            <Button
              disabled={extendLoading || !extendReason.trim()}
              onClick={async () => {
                const d = parseInt(extendDays || '7', 10)
                const days = Number.isFinite(d) && d > 0 ? d : 7
                const due = new Date(task.dueAt)
                due.setDate(due.getDate() + days)
                setExtendLoading(true)
                try {
                  await jtsClient.requestTaskExtension(task.id, {
                    requestedDueAt: due.toISOString(),
                    reason: extendReason.trim() || 'Extension requested',
                    approverEmployeeId: task.approverEmployeeId?.trim() || undefined,
                  })
                  try {
                    const fresh = await jtsClient.getTask(task.id)
                    onTaskUpdated(fresh)
                  } catch {
                    // Extension endpoint may succeed while read endpoint lags; keep UX success path.
                  }
                  jtsToast.success('Extension request submitted.')
                  setExtendOpen(false)
                } catch {
                  jtsToast.error('Extension request failed.')
                } finally {
                  setExtendLoading(false)
                }
              }}
            >
              Submit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
