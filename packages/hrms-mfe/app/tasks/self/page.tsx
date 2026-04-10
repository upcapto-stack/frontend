'use client'

import { Suspense, useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { jtsToast } from '@/lib/jts-notify'
import { jtsClient } from '@/lib/api/jts-client'
import { coalesceEffectivePermissionStrings, useAuthStore } from '@etelios/shared'
import { getNavTier } from '@etelios/shared/lib/hrms-nav-access'
import { ArrowLeft } from 'lucide-react'

const SELF_TASK_TYPES = [
  { value: 'GENERAL', label: 'General' },
  { value: 'ADHOC', label: 'Ad hoc' },
  { value: 'CORRECTION', label: 'Correction / fix' },
  { value: 'IMPROVEMENT', label: 'Improvement' },
  { value: 'ADMIN', label: 'Administrative' },
  { value: 'TRAINING', label: 'Training' },
  { value: 'OTHER', label: 'Other' },
] as const

function CreateSelfTaskContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const queryClient = useQueryClient()
  const authUser = useAuthStore((s) => s.user)
  const [mounted, setMounted] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [reason, setReason] = useState('')
  const [taskType, setTaskType] = useState<string>('GENERAL')
  const [priority, setPriority] = useState<string>('MEDIUM')
  const [dueDate, setDueDate] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const navTier = authUser
    ? getNavTier({ permissions: coalesceEffectivePermissionStrings(authUser) })
    : null
  const useMinimalTaskShell =
    viewParam === 'employee' || navTier === 'employee' || navTier === 'manager'
  const tasksListPath = useMinimalTaskShell ? '/tasks?view=employee' : '/tasks'
  const afterSubmitPath = useMinimalTaskShell
    ? '/tasks?view=employee&scope=self'
    : '/tasks?scope=self'

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      jtsToast.error('Title is required')
      return
    }
    if (!taskType.trim()) {
      jtsToast.error('Task type is required')
      return
    }
    setSubmitting(true)
    try {
      const body: Parameters<typeof jtsClient.createSelfTask>[0] = {
        title: title.trim(),
        taskType: taskType.trim(),
        description: description.trim() || undefined,
        reason: reason.trim() || undefined,
        priority: priority !== 'MEDIUM' ? priority : undefined,
        dueAt: dueDate ? new Date(`${dueDate}T12:00:00`).toISOString() : undefined,
      }
      await jtsClient.createSelfTask(body)
      await queryClient.invalidateQueries({ queryKey: ['jts', 'self-tasks'] })
      await queryClient.invalidateQueries({ queryKey: ['jts', 'tasks'] })
      jtsToast.success('Self task submitted for approval')
      router.push(afterSubmitPath)
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Failed to create self task'
      jtsToast.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  if (!mounted) {
    return (
      <div
        className="min-h-screen bg-gray-50 dark:bg-gray-900"
        aria-busy
        aria-label="Loading"
      />
    )
  }

  const formInner = (
    <Card>
      <CardHeader>
        <CardTitle>Create Self-Task</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="text-sm font-medium">Title</label>
            <input
              className="mt-1 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short title for approvers"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">Task type</label>
            <select
              className="mt-1 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm"
              value={taskType}
              onChange={(e) => setTaskType(e.target.value)}
              required
            >
              {SELF_TASK_TYPES.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Reason / justification</label>
            <textarea
              className="mt-1 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm min-h-[80px]"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Why you need this self-task (sent to approvers)"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Details (optional)</label>
            <textarea
              className="mt-1 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm min-h-[100px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Steps, links, or extra context"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Priority</label>
              <select
                className="mt-1 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="CRITICAL">Critical</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Target due date (optional)</label>
              <input
                type="date"
                className="mt-1 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit for approval'}
            </Button>
            <Button type="button" variant="outline" asChild>
              <Link href={tasksListPath}>Cancel</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )

  if (useMinimalTaskShell) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-6">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => router.push(tasksListPath)}
            className="flex items-center gap-2 w-fit"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          {formInner}
        </div>
      </div>
    )
  }

  return <AppLayout><div className="max-w-3xl mx-auto space-y-6">{formInner}</div></AppLayout>
}

export default function CreateSelfTaskPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-600 dark:text-gray-400">
          Loading…
        </div>
      }
    >
      <CreateSelfTaskContent />
    </Suspense>
  )
}
