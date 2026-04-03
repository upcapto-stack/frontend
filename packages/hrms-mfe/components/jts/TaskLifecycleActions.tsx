'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { jtsClient } from '@/lib/api/jts-client'
import type { Task } from '@/lib/types/task.types'
import { mapAppRoleToJtsRole } from '@/lib/jts-role-map'
import { canUseAction, canUseElevatedLifecycleActions, isExecutionBlocked } from '@/lib/jts-lifecycle'
import { jtsToast } from '@/lib/jts-notify'
import { PromptActionModal } from '@/components/jts/PromptActionModal'
import type { TaskViewerPerspective } from '@/lib/jts-task-viewer'

export type TaskLifecycleActionsProps = {
  task: Task
  userRole: string | null
  onTaskUpdated: (t: Task) => void
  /** Managers / HR / admin surfaces — reopen, cancel. */
  showElevatedActions?: boolean
  /** Accept / reject / start work apply to the assignee only. */
  viewerPerspective: TaskViewerPerspective
  className?: string
}

export function TaskLifecycleActions({
  task,
  userRole,
  onTaskUpdated,
  showElevatedActions = false,
  viewerPerspective,
  className = '',
}: TaskLifecycleActionsProps) {
  const jtsRole = mapAppRoleToJtsRole(userRole)
  const blocked = isExecutionBlocked(task)
  const isAssignee = viewerPerspective === 'assignee'
  const [rejectOpen, setRejectOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [reopenOpen, setReopenOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  const canRejectAssign = canUseAction(task, jtsRole, 'REJECT_ASSIGNMENT', 'REJECTED')
  const elevated = showElevatedActions && canUseElevatedLifecycleActions(jtsRole)

  const run = async (fn: () => Promise<Task>): Promise<boolean> => {
    setBusy(true)
    try {
      const t = await fn()
      onTaskUpdated(t)
      return true
    } catch (e) {
      jtsToast.error(e instanceof Error ? e.message : 'Action failed')
      return false
    } finally {
      setBusy(false)
    }
  }

  if (['CANCELLED', 'ARCHIVED'].includes(task.status)) {
    return null
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {isAssignee && task.status === 'ASSIGNED' && !blocked && (
        <>
          <Button
            size="sm"
            disabled={busy}
            onClick={() => void run(() => jtsClient.acceptTask(task.id))}
          >
            Accept task
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={busy || !canRejectAssign.allowed}
            title={canRejectAssign.reason}
            onClick={() => {
              if (!canRejectAssign.allowed) {
                jtsToast.error(canRejectAssign.reason || 'Cannot reject assignment.')
                return
              }
              setRejectOpen(true)
            }}
          >
            Reject assignment
          </Button>
        </>
      )}

      {isAssignee && task.status === 'ACCEPTED' && !blocked && (
        <Button
          size="sm"
          variant="secondary"
          disabled={busy}
          onClick={() => void run(() => jtsClient.startTask(task.id))}
        >
          Start work
        </Button>
      )}

      {elevated && task.status === 'COMPLETED' && (
        <Button size="sm" variant="outline" disabled={busy} onClick={() => setReopenOpen(true)}>
          Reopen
        </Button>
      )}

      {elevated &&
        ['ASSIGNED', 'ACCEPTED', 'IN_PROGRESS', 'ON_HOLD', 'BLOCKED', 'PENDING_REVIEW'].includes(task.status) && (
          <Button
            size="sm"
            variant="destructive"
            disabled={busy}
            className="border-red-300"
            onClick={() => setCancelOpen(true)}
          >
            Cancel task
          </Button>
        )}

      <PromptActionModal
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        title="Reject assignment"
        description="Provide a reason for rejecting this assignment."
        placeholder="Reason"
        confirmLabel="Reject"
        variant="destructive"
        required
        multiline
        loading={busy}
        onConfirm={async (reason) => {
          if (await run(() => jtsClient.rejectTask(task.id, reason))) setRejectOpen(false)
        }}
      />

      <PromptActionModal
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Cancel task"
        description="This cancels the task for assignees. Provide a short reason."
        placeholder="Reason"
        confirmLabel="Cancel task"
        variant="destructive"
        required
        multiline
        loading={busy}
        onConfirm={async (reason) => {
          if (await run(() => jtsClient.cancelTask(task.id, reason))) setCancelOpen(false)
        }}
      />

      <PromptActionModal
        open={reopenOpen}
        onOpenChange={setReopenOpen}
        title="Reopen task"
        description="Optional note for audit trail."
        placeholder="Note (optional)"
        confirmLabel="Reopen"
        required={false}
        multiline
        loading={busy}
        onConfirm={async (note) => {
          if (
            await run(() =>
              jtsClient.reopenTask(task.id, note.trim() ? { reason: note.trim() } : undefined)
            )
          )
            setReopenOpen(false)
        }}
      />
    </div>
  )
}
