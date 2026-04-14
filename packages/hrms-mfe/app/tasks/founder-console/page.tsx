'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getEscalationsConsole, jtsClient } from '@/lib/api/jts-client'
import { formatSlaExecutiveSummaryRows } from '@/lib/jts-sla-alerts-map'
import type { Task, TaskFilters } from '@/lib/types/task.types'
import { ArrowLeft, Loader2, AlertTriangle } from 'lucide-react'
import { formatDueAt } from '@/lib/jts-formatters'
import { getWorkflowRisks } from '@/lib/jts-lifecycle'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'
import { useAuthStore } from '@etelios/shared'

type TaskWithSla = Task & { slaStatus?: string }

function slaRiskLabels(task: Task): string[] {
  const labels: string[] = []
  const t = task as TaskWithSla
  const s = String(t.slaStatus || '').trim().toUpperCase()
  if (s && s !== 'OK' && s !== 'ON_TRACK' && s !== 'HEALTHY') {
    labels.push(s.replace(/_/g, ' '))
  }
  if (task.dueAt && !['COMPLETED', 'CANCELLED', 'ARCHIVED'].includes(task.status)) {
    const diffMs = new Date(task.dueAt).getTime() - Date.now()
    if (diffMs < 0) labels.push('Overdue')
  }
  return labels
}

function founderConsoleAlertBadges(task: Task): string[] {
  return Array.from(new Set([...slaRiskLabels(task), ...getWorkflowRisks(task)]))
}

function dedupeTasksById(tasks: Task[]): Task[] {
  const seen = new Set<string>()
  return tasks.filter((t) => {
    if (!t?.id || seen.has(t.id)) return false
    seen.add(t.id)
    return true
  })
}

export default function FounderConsolePage() {
  const authUser = useAuthStore((s) => s.user)
  const tier = getNavTierForUser(authUser ?? null)
  const canAccessFounderConsole = tier === 'admin'
  const [alerts, setAlerts] = useState<Task[]>([])
  const [critical, setCritical] = useState<Task[]>([])
  const [execSummary, setExecSummary] = useState<unknown | null>(null)
  const [escalationSnapshot, setEscalationSnapshot] = useState<unknown | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!canAccessFounderConsole) {
      setLoading(false)
      return
    }
    const run = async () => {
      setLoading(true)
      try {
        const filters: TaskFilters = { priority: 'CRITICAL', limit: 200 }
        const [slaTasks, taskRes, exec, esc] = await Promise.all([
          jtsClient.getSLAAlerts({ limit: 50 }).catch(() => [] as Task[]),
          jtsClient.getTasks(filters).catch(() => ({ data: [] as Task[] })),
          jtsClient.getSlaExecutiveSummary().catch(() => null),
          getEscalationsConsole().catch(() => null),
        ])
        setExecSummary(exec)
        setEscalationSnapshot(esc)
        const criticalList = taskRes.data ?? []
        const fromApi = Array.isArray(slaTasks) ? slaTasks : []
        let alertTasks =
          fromApi.length > 0
            ? fromApi
            : criticalList.filter(
                (t) =>
                  slaRiskLabels(t).length > 0 ||
                  getWorkflowRisks(t).some((r) => /escalation|blocked/i.test(r))
              )
        setAlerts(dedupeTasksById(alertTasks))
        setCritical(criticalList)
      } finally {
        setLoading(false)
      }
    }
    void run()
  }, [canAccessFounderConsole])

  if (!canAccessFounderConsole) {
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto py-10">
          <Card>
            <CardHeader>
              <CardTitle>Access Restricted</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Founder Console is available for admin tier only.
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    )
  }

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
              SLA breach and at-risk tasks from <code className="text-xs">getSLAAlerts</code> (limit 50; fallback from
              critical <code className="text-xs">getTasks</code> when the alerts list is empty), optional{' '}
              <code className="text-xs">getSlaExecutiveSummary</code>, <code className="text-xs">getEscalationsConsole</code>{' '}
              (<code className="text-xs">GET /jts/escalations/console</code>), plus all critical-priority tasks.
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
                <div className="rounded border border-border p-3 dark:bg-muted/30">
                  <p className="text-muted-foreground">SLA Alerts</p>
                  <p className="text-xl font-semibold text-foreground">{alerts.length}</p>
                </div>
                <div className="rounded border border-border p-3 dark:bg-muted/30">
                  <p className="text-muted-foreground">Critical</p>
                  <p className="text-xl font-semibold text-foreground">{critical.length}</p>
                </div>
                {formatSlaExecutiveSummaryRows(execSummary).map((row) => (
                  <div key={row.label} className="rounded border border-border p-3 dark:bg-muted/30">
                    <p className="text-muted-foreground">{row.label}</p>
                    <p className="text-xl font-semibold text-foreground">{row.value}</p>
                  </div>
                ))}
                <div className="rounded border border-border p-3 dark:bg-muted/30">
                  <p className="text-muted-foreground">Escalated</p>
                  <p className="text-xl font-semibold text-foreground">{critical.filter((t) => (t.escalationLevel || 0) > 0).length}</p>
                </div>
                <div className="rounded border border-border p-3 dark:bg-muted/30">
                  <p className="text-muted-foreground">Blocked</p>
                  <p className="text-xl font-semibold text-foreground">{critical.filter((t) => t.isBlocked || t.status === 'BLOCKED').length}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Escalations console (API)</CardTitle>
                <p className="text-sm text-muted-foreground font-normal mt-1">
                  <code className="text-xs">GET /api/jts/escalations/console</code> — empty panel if the call fails (auth,
                  RBAC, or <code className="text-xs">ROUTE_NOT_FOUND</code> on older builds).
                </p>
              </CardHeader>
              <CardContent>
                {escalationSnapshot != null ? (
                  <pre className="text-xs overflow-x-auto max-h-64 overflow-y-auto rounded-md border border-border p-3 bg-muted/30">
                    {JSON.stringify(escalationSnapshot, null, 2)}
                  </pre>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No data loaded (endpoint unreachable, 403/404, or not returned for this tenant).
                  </p>
                )}
              </CardContent>
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">SLA alerts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {alerts.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No SLA or escalation alerts right now.</p>
                ) : (
                  alerts.map((t) => (
                    <Link
                      key={t.id}
                      href={`/tasks/${t.id}`}
                      className="block rounded-md border border-border p-3 text-sm hover:bg-muted/50 dark:hover:bg-muted/40"
                    >
                      <span className="font-medium text-foreground">{t.title}</span>
                      <span className="text-muted-foreground block text-xs mt-1">Due {formatDueAt(t.dueAt)}</span>
                      <div className="flex gap-1 flex-wrap mt-2">
                        {founderConsoleAlertBadges(t).map((r) => (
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
                      className="block rounded-md border border-border p-3 text-sm hover:bg-muted/50 dark:hover:bg-muted/40"
                    >
                      <span className="font-medium text-foreground">{t.title}</span>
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
