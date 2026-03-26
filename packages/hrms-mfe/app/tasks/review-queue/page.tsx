'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TaskTable, type TaskRow } from '@etelios/shared/components/jts'
import { jtsClient } from '@/lib/api/jts-client'
import { getCurrentEmployeeId } from '@/lib/auth-helpers'
import { ArrowLeft, Loader2 } from 'lucide-react'

export default function ReviewQueuePage() {
  const router = useRouter()
  const [rows, setRows] = useState<TaskRow[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    const run = async () => {
      const reviewerId = getCurrentEmployeeId()
      if (!reviewerId) {
        setErr('No employee id in session.')
        setLoading(false)
        return
      }
      setLoading(true)
      setErr(null)
      try {
        const res = await jtsClient.getTasks({
          status: 'PENDING_REVIEW',
          reviewerEmployeeId: reviewerId,
        })
        const tasks = res.data ?? []
        setRows(
          tasks.map((t) => ({
            id: t.id,
            title: t.title,
            priority: t.priority,
            status: t.status,
            dueAt: String(t.dueAt),
            slaStatus: (t as { slaStatus?: string }).slaStatus ?? 'ON_TRACK',
          }))
        )
      } catch (e) {
        setErr(e instanceof Error ? e.message : 'Failed to load queue')
        setRows([])
      } finally {
        setLoading(false)
      }
    }
    void run()
  }, [])

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Review queue</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Tasks with <code className="text-xs">PENDING_REVIEW</code> assigned to your reviewer id. Open a task to
              decide.
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/tasks">
              <ArrowLeft className="h-4 w-4 mr-2" />
              My tasks
            </Link>
          </Button>
        </div>

        {err && (
          <Card className="border-destructive/40">
            <CardContent className="py-4 text-sm text-destructive">{err}</CardContent>
          </Card>
        )}

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <TaskTable
            data={rows}
            isLoading={false}
            onRowClick={(id) => router.push(`/tasks/review/${id}`)}
          />
        )}

        {!loading && rows.length === 0 && !err && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Nothing to review</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              When tasks are submitted for review and appear in your queue, they show here.
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}
