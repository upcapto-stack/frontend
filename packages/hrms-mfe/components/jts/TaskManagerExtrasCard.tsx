'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { jtsClient } from '@/lib/api/jts-client'
import type { Task } from '@/lib/types/task.types'
import { jtsToast } from '@/lib/jts-notify'
import { UserCog, Star } from 'lucide-react'
import { getCurrentEmployeeIdStrict, getCurrentEmployeeId } from '@/lib/auth-helpers'

export type TaskManagerExtrasCardProps = {
  task: Task
  /** Manager / HR / admin surfaces */
  show: boolean
  onTaskUpdated: (t: Task) => void
}

export function TaskManagerExtrasCard({ task, show, onTaskUpdated }: TaskManagerExtrasCardProps) {
  const [busy, setBusy] = useState(false)
  const [assigneeId, setAssigneeId] = useState('')
  const [reassignReason, setReassignReason] = useState('')
  const [rating, setRating] = useState<string>('4')
  const [rateComments, setRateComments] = useState('')

  if (!show) return null

  const me =
    getCurrentEmployeeIdStrict() ??
    getCurrentEmployeeId() ??
    ''

  const reassign = async () => {
    setBusy(true)
    try {
      const t = await jtsClient.reassignTask(task.id, {
        assignedToEmployeeId: assigneeId.trim(),
        reason: reassignReason.trim() || undefined,
      })
      onTaskUpdated(t)
      jtsToast.success('Task reassigned.')
    } catch (e) {
      jtsToast.error(e instanceof Error ? e.message : 'Reassign failed')
    } finally {
      setBusy(false)
    }
  }

  const rate = async () => {
    const n = Number(rating)
    if (!Number.isFinite(n) || n < 1 || n > 5) return
    setBusy(true)
    try {
      await jtsClient.rateTask(task.id, {
        ratedByEmployeeId: me,
        qualityScore: n,
        timelinessScore: n,
        thoroughnessScore: n,
        comments: rateComments.trim() || undefined,
      })
      jtsToast.success('Rating saved.')
    } catch (e) {
      jtsToast.error(e instanceof Error ? e.message : 'Rating failed')
    } finally {
      setBusy(false)
    }
  }

  const canRate = ['COMPLETED', 'PENDING_REVIEW'].includes(task.status)

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <UserCog className="h-4 w-4" />
          Manager tools
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 text-sm">
        <div className="space-y-2">
          <Label htmlFor="reassign-emp">Reassign (catalog employee id)</Label>
          <Input
            id="reassign-emp"
            placeholder="Assignee employee Mongo id"
            value={assigneeId}
            onChange={(e) => setAssigneeId(e.target.value)}
          />
          <Textarea
            placeholder="Reason (optional)"
            value={reassignReason}
            onChange={(e) => setReassignReason(e.target.value)}
            rows={2}
            className="text-sm"
          />
          <Button size="sm" variant="secondary" disabled={busy || !assigneeId.trim()} onClick={() => void reassign()}>
            Reassign
          </Button>
        </div>

        <div className="space-y-2 border-t border-border pt-4">
          <div className="flex items-center gap-2 font-medium">
            <Star className="h-4 w-4" />
            Rate task (POST /rate)
          </div>
          <p className="text-xs text-muted-foreground">
            Uses your session employee id when the backend requires it. Typically after completion.
          </p>
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1">
              <Label className="text-xs">Score (1–5)</Label>
              <Select value={rating} onValueChange={setRating}>
                <SelectTrigger className="w-[100px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['1', '2', '3', '4', '5'].map((n) => (
                    <SelectItem key={n} value={n}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Textarea
            placeholder="Comments (optional)"
            value={rateComments}
            onChange={(e) => setRateComments(e.target.value)}
            rows={2}
            className="text-sm"
          />
          <Button
            size="sm"
            variant="outline"
            disabled={busy || !canRate || !me}
            title={!me ? 'Employee id required in session' : undefined}
            onClick={() => void rate()}
          >
            Submit rating
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
