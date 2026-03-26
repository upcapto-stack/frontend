'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { jtsClient } from '@/lib/api/jts-client'
import { getUserRole, getCurrentEmployeeId } from '@/lib/auth-helpers'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { jtsToast } from '@/lib/jts-notify'
import { handleBackToShell } from '@/lib/navigation-helpers'

export default function CreateTaskPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const [userRole, setUserRole] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'>('MEDIUM')
  const [assigneeId, setAssigneeId] = useState('')
  const [reviewerId, setReviewerId] = useState('')
  const [dueAt, setDueAt] = useState('')
  const [requiresReview, setRequiresReview] = useState(false)
  const [requiresEvidence, setRequiresEvidence] = useState(false)
  const [requiresTimer, setRequiresTimer] = useState(false)
  const [estimatedHours, setEstimatedHours] = useState('')
  const [parentTaskId, setParentTaskId] = useState('')
  const [dependencyTaskIdsRaw, setDependencyTaskIdsRaw] = useState('')

  useEffect(() => {
    setUserRole(getUserRole())
    const me = getCurrentEmployeeId()
    if (me) setAssigneeId(me)
  }, [])

  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  const submit = async () => {
    if (!title.trim() || !assigneeId.trim()) {
      jtsToast.error('Title and assignee are required.')
      return
    }
    const deps = dependencyTaskIdsRaw
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean)

    setSaving(true)
    try {
      const t = await jtsClient.createTask({
        title: title.trim(),
        description: description.trim() || '—',
        priority,
        assignedToEmployeeId: assigneeId.trim(),
        dueAt: dueAt ? new Date(dueAt).toISOString() : undefined,
        estimatedHours: estimatedHours ? Number(estimatedHours) : undefined,
        source: 'SELF',
        requiresApproval: false,
        reviewerEmployeeId: reviewerId.trim() || undefined,
        requiresReview: requiresReview || undefined,
        requiresEvidence: requiresEvidence || undefined,
        requiresTimer: requiresTimer || undefined,
        parentTaskId: parentTaskId.trim() || undefined,
        dependencyTaskIds: deps.length > 0 ? deps : undefined,
      })
      jtsToast.success('Task created.')
      router.push(`/tasks/${t.id}${isEmployee ? '?view=employee' : ''}`)
    } catch (e) {
      jtsToast.error(e instanceof Error ? e.message : 'Create failed')
    } finally {
      setSaving(false)
    }
  }

  const form = (
    <Card>
      <CardHeader>
        <CardTitle>Create task</CardTitle>
        <p className="text-sm text-muted-foreground font-normal">
          Posts to <code className="text-xs">POST /jts/tasks</code>. Assignee must be a valid employee id in your tenant.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" />
        </div>
        <div>
          <Label htmlFor="desc">Description</Label>
          <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="prio">Priority</Label>
            <select
              id="prio"
              value={priority}
              onChange={(e) => setPriority(e.target.value as typeof priority)}
              className="w-full mt-1 px-3 py-2 text-sm border rounded-md bg-background"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>
          <div>
            <Label htmlFor="due">Due (local)</Label>
            <Input id="due" type="datetime-local" value={dueAt} onChange={(e) => setDueAt(e.target.value)} />
          </div>
        </div>
        <div>
          <Label htmlFor="assignee">Assigned to (employee id)</Label>
          <Input id="assignee" value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} />
        </div>
        <div>
          <Label htmlFor="reviewer">Reviewer (optional)</Label>
          <Input id="reviewer" value={reviewerId} onChange={(e) => setReviewerId(e.target.value)} />
        </div>
        <div>
          <Label htmlFor="parent">Parent task id (optional)</Label>
          <Input
            id="parent"
            value={parentTaskId}
            onChange={(e) => setParentTaskId(e.target.value)}
            placeholder="UUID of parent task"
          />
        </div>
        <div>
          <Label htmlFor="deps">Dependency task ids (optional)</Label>
          <Input
            id="deps"
            value={dependencyTaskIdsRaw}
            onChange={(e) => setDependencyTaskIdsRaw(e.target.value)}
            placeholder="Comma or space separated task UUIDs"
          />
        </div>
        <div>
          <Label htmlFor="est">Estimated hours (optional)</Label>
          <Input id="est" type="number" min={0} step={0.25} value={estimatedHours} onChange={(e) => setEstimatedHours(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={requiresReview} onChange={(e) => setRequiresReview(e.target.checked)} />
            Requires review
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={requiresEvidence} onChange={(e) => setRequiresEvidence(e.target.checked)} />
            Requires evidence
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={requiresTimer} onChange={(e) => setRequiresTimer(e.target.checked)} />
            Requires timer
          </label>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => void submit()} disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Create
          </Button>
          <Button variant="outline" asChild>
            <Link href={isEmployee ? '/tasks?view=employee' : '/tasks'}>Cancel</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={() => handleBackToShell('hrms_referrer')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
          {form}
        </div>
      </div>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <Button variant="outline" size="sm" asChild>
          <Link href="/tasks">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to tasks
          </Link>
        </Button>
        {form}
      </div>
    </AppLayout>
  )
}
