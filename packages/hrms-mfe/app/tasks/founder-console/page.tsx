'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { jtsClient } from '@/lib/api/jts-client'
import type { Task } from '@/lib/types/task.types'
import { ArrowLeft, Loader2, AlertTriangle } from 'lucide-react'
import { formatDueAt } from '@/lib/jts-formatters'
import { getWorkflowRisks } from '@/lib/jts-lifecycle'

export default function FounderConsolePage() {
  const [alerts, setAlerts] = useState<Task[]>([])
  const [critical, setCritical] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const run = async () => {
      setLoading(true)
      try {
        const taskRes = await jtsClient
          .getTasks({ priority: 'CRITICAL', limit: 200 } as any)
          .catch(() => ({ data: [] as Task[] }))
        const criticalList = taskRes.data ?? []
        // SLA alert endpoint is not available in current backend contract.
        // Derive alert list from tasks that show SLA/workflow risk markers.
        const derivedAlerts = criticalList.filter((t) =>
          getWorkflowRisks(t).some((r) => /sla|breach|overdue/i.test(r))
        )
        setAlerts(derivedAlerts)
        setCritical(criticalList)
      } finally {
        setLoading(false)
      }
    }
    void run()
  }, [])

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-amber-500" />
              Founder / escalation console
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              SLA breach alerts and critical-priority tasks. Data from <code className="text-xs">getSLAAlerts</code> and{' '}
              <code className="text-xs">getTasks</code> filtered by critical priority.
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/tasks/board">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Board
            </Link>
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Risk snapshot</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <div className="rounded border p-3">
                  <p className="text-muted-foreground">SLA Alerts</p>
                  <p className="text-xl font-semibold">{alerts.length}</p>
                </div>
                <div className="rounded border p-3">
                  <p className="text-muted-foreground">Critical</p>
                  <p className="text-xl font-semibold">{critical.length}</p>
                </div>
                <div className="rounded border p-3">
                  <p className="text-muted-foreground">Escalated</p>
                  <p className="text-xl font-semibold">{critical.filter((t) => (t.escalationLevel || 0) > 0).length}</p>
                </div>
                <div className="rounded border p-3">
                  <p className="text-muted-foreground">Blocked</p>
                  <p className="text-xl font-semibold">{critical.filter((t) => t.isBlocked || t.status === 'BLOCKED').length}</p>
                </div>
              </CardContent>
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">SLA alerts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {alerts.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No SLA alerts returned.</p>
                ) : (
                  alerts.map((t) => (
                    <Link
                      key={t.id}
                      href={`/tasks/${t.id}`}
                      className="block rounded-md border p-3 text-sm hover:bg-muted/50"
                    >
                      <span className="font-medium">{t.title}</span>
                      <span className="text-muted-foreground block text-xs mt-1">Due {formatDueAt(t.dueAt)}</span>
                      <div className="flex gap-1 flex-wrap mt-2">
                        {getWorkflowRisks(t).map((r) => (
                          <Badge key={r} variant="outline" className="text-[10px]">
                            {r}
                          </Badge>
                        ))}
                      </div>
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Critical tasks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {critical.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No critical tasks in list.</p>
                ) : (
                  critical.map((t) => (
                    <Link
                      key={t.id}
                      href={`/tasks/${t.id}`}
                      className="block rounded-md border p-3 text-sm hover:bg-muted/50"
                    >
                      <span className="font-medium">{t.title}</span>
                      <div className="flex gap-2 mt-1">
                        <Badge variant="destructive" className="text-xs">
                          {t.status}
                        </Badge>
                        {(t.escalationLevel || 0) > 0 && (
                          <Badge variant="outline" className="text-xs">
                            Escalation L{t.escalationLevel}
                          </Badge>
                        )}
                        {t.isBlocked && (
                          <Badge variant="outline" className="text-xs">
                            Blocked
                          </Badge>
                        )}
                      </div>
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
