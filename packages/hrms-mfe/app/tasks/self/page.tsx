'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { jtsToast } from '@/lib/jts-notify'
import { jtsClient } from '@/lib/api/jts-client'

export default function CreateSelfTaskPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [taskType, setTaskType] = useState('GENERAL')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      jtsToast.error('Title is required')
      return
    }
    setSubmitting(true)
    try {
      await jtsClient.createSelfTask({
        title: title.trim(),
        description: description.trim() || undefined,
        taskType,
      } as any)
      jtsToast.success('Self task submitted for approval')
      router.push('/tasks')
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Failed to create self task'
      jtsToast.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Create Self-Task</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={onSubmit}>
              <div>
                <label className="text-sm font-medium">Title</label>
                <input
                  className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Task title"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <textarea
                  className="mt-1 w-full rounded-md border px-3 py-2 text-sm min-h-[100px]"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Why this self-task is needed"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Task Type</label>
                <input
                  className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                  value={taskType}
                  onChange={(e) => setTaskType(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit for approval'}
                </Button>
                <Button type="button" variant="outline" asChild>
                  <Link href="/tasks">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
