'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TaskTable, type TaskRow } from '@etelios/shared/components/jts'
import { apiClient, useAuthStore } from '@etelios/shared'
import { jtsClient } from '@/lib/api/jts-client'
import {
  getCurrentEmployeeId,
  getCurrentEmployeeIdStrict,
  getCurrentEmployeeName,
} from '@/lib/auth-helpers'
import { getNavTierForUser, type NavTier } from '@etelios/shared/lib/hrms-nav-access'
import type { Task } from '@/lib/types/task.types'
import { ArrowLeft, Loader2, AlertTriangle } from 'lucide-react'

type QueueTab = 'mine' | 'team' | 'tenant'

type ManagerTeamState = { status: 'na' } | { status: 'loading' } | { status: 'ready'; ids: Set<string> }

function idsMatch(a: string, b: string): boolean {
  const x = String(a || '').trim().toLowerCase()
  const y = String(b || '').trim().toLowerCase()
  return Boolean(x && y && x === y)
}

function extractHrEmployeesForTeam(raw: unknown): { employeeId: string; reportingManager?: string }[] {
  const r = raw as Record<string, unknown> | unknown[] | null | undefined
  let list: unknown[] = []
  if (Array.isArray(r)) list = r
  else if (r && typeof r === 'object') {
    const d = (r as Record<string, unknown>).data
    if (Array.isArray(d)) list = d
    else if (d && typeof d === 'object' && Array.isArray((d as Record<string, unknown>).data)) {
      list = (d as Record<string, unknown>).data as unknown[]
    }
  }
  return list
    .map((item) => {
      const o = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>
      return {
        employeeId: String(o.employeeId || o.id || '').trim(),
        reportingManager: String(o.reportingManager || o.reporting_manager || o.managerName || ''),
      }
    })
    .filter((e) => e.employeeId)
}

function dedupeTasksById(tasks: Task[]): Task[] {
  const seen = new Set<string>()
  return tasks.filter((t) => {
    if (!t?.id || seen.has(t.id)) return false
    seen.add(t.id)
    return true
  })
}

function reviewerMatchesTask(task: Task, reviewerId: string): boolean {
  const candidates = [
    task.reviewerEmployeeId,
    task.reviewerEmployee?.employeeId,
    task.reviewerEmployee?.id,
  ].filter(Boolean) as string[]
  return candidates.some((c) => idsMatch(c, reviewerId))
}

async function fetchManagerTeamEmployeeIds(): Promise<string[]> {
  const myId = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()
  if (!myId) return []
  try {
    const res = await apiClient.get('/api/hr/employees', {
      params: { manager: myId, limit: 300, page: 1 },
    })
    let rows = extractHrEmployeesForTeam(res.data)
    if (!rows.length) {
      const allRes = await apiClient.get('/api/hr/employees', { params: { limit: 500, page: 1 } })
      rows = extractHrEmployeesForTeam(allRes.data)
      const myLower = myId.toLowerCase()
      const nameLower = getCurrentEmployeeName().toLowerCase()
      rows = rows.filter((e) => {
        const rm = String(e.reportingManager || '').toLowerCase()
        if (!rm) return false
        return rm.includes(myLower) || (nameLower.length > 2 && rm.includes(nameLower))
      })
    }
    return rows.map((e) => e.employeeId)
  } catch {
    return []
  }
}

async function fetchPendingReviewTasks(filters: { reviewerEmployeeId?: string }): Promise<Task[]> {
  const qParams: Record<string, string | number | boolean> = {}
  if (filters.reviewerEmployeeId) qParams.reviewerEmployeeId = filters.reviewerEmployeeId

  try {
    const fromUnified = await jtsClient.getReviewsQueue(
      Object.keys(qParams).length > 0 ? qParams : undefined
    )
    if (fromUnified.length > 0) {
      let tasks = fromUnified.filter((t) => t.status === 'PENDING_REVIEW')
      if (tasks.length === 0) tasks = [...fromUnified]
      if (filters.reviewerEmployeeId) {
        tasks = tasks.filter((t) => reviewerMatchesTask(t, filters.reviewerEmployeeId!))
      }
      tasks = dedupeTasksById(tasks)
      if (tasks.length > 0) return tasks
    }
  } catch {
    /* use paginated fallback */
  }

  const all: Task[] = []
  const limit = 100
  for (let page = 1; page <= 15; page += 1) {
    const res = await jtsClient.getTasks({
      status: 'PENDING_REVIEW',
      limit,
      page,
      ...(filters.reviewerEmployeeId ? { reviewerEmployeeId: filters.reviewerEmployeeId } : {}),
    })
    const chunk = res.data ?? []
    all.push(...chunk)
    if (chunk.length < limit) break
  }
  return dedupeTasksById(all)
}

function taskToRow(t: Task): TaskRow {
  const assigneeLabel =
    t.assignedToEmployee?.name ||
    t.assignedToEmployee?.employeeId ||
    (t.assignedToEmployeeId ? String(t.assignedToEmployeeId) : '')
  const reviewerLabel =
    t.reviewerEmployee?.name ||
    t.reviewerEmployee?.employeeId ||
    (t.reviewerEmployeeId ? String(t.reviewerEmployeeId) : '')
  return {
    id: t.id,
    title: t.title,
    priority: t.priority,
    status: t.status,
    dueAt: t.dueAt != null && String(t.dueAt).trim() && String(t.dueAt) !== 'undefined' ? String(t.dueAt) : '',
    slaStatus: ((t as Task & { slaStatus?: string }).slaStatus ?? 'ON_TRACK') as TaskRow['slaStatus'],
    taskCode: t.taskCode,
    isBlocked: t.isBlocked,
    escalationLevel: t.escalationLevel,
    assigneeLabel: assigneeLabel || undefined,
    reviewerLabel: reviewerLabel || undefined,
  }
}

function inTeam(task: Task, team: Set<string>): boolean {
  const keys = new Set<string>()
  if (task.assignedToEmployeeId) keys.add(String(task.assignedToEmployeeId).trim())
  if (task.assignedToEmployee?.employeeId) keys.add(String(task.assignedToEmployee.employeeId).trim())
  if (task.assignedToEmployee?.id) keys.add(String(task.assignedToEmployee.id).trim())
  if (task.reviewerEmployeeId) keys.add(String(task.reviewerEmployeeId).trim())
  if (task.reviewerEmployee?.employeeId) keys.add(String(task.reviewerEmployee.employeeId).trim())
  if (task.reviewerEmployee?.id) keys.add(String(task.reviewerEmployee.id).trim())
  for (const k of keys) {
    if (!k) continue
    if (team.has(k)) return true
    for (const tid of team) {
      if (idsMatch(k, tid)) return true
    }
  }
  return false
}

export default function ReviewQueuePage() {
  const router = useRouter()
  const authUser = useAuthStore((s) => s.user)
  const [navTier, setNavTier] = useState<NavTier | null>(null)
  const [managerTeam, setManagerTeam] = useState<ManagerTeamState>({ status: 'na' })
  const [activeTab, setActiveTab] = useState<QueueTab>('mine')
  const [rows, setRows] = useState<TaskRow[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    const t = getNavTierForUser(authUser ?? null)
    setNavTier(t)
    if (t === 'manager') {
      setManagerTeam({ status: 'loading' })
      void fetchManagerTeamEmployeeIds().then((ids) => {
        setManagerTeam({ status: 'ready', ids: new Set(ids) })
      })
    } else {
      setManagerTeam({ status: 'na' })
    }
  }, [authUser])

  useEffect(() => {
    if (navTier === null) return
    const me = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()
    if (navTier === 'admin' || navTier === 'hr') {
      setActiveTab(me ? 'mine' : 'tenant')
    } else if (navTier === 'manager') {
      setActiveTab('mine')
    }
  }, [navTier])

  const loadQueue = useCallback(async () => {
    if (navTier === null) return
    const me = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()

    if ((navTier === 'employee' || (navTier === 'manager' && activeTab === 'mine')) && !me) {
      setErr('No employee id in session.')
      setRows([])
      setLoading(false)
      return
    }

    setLoading(true)
    setErr(null)
    try {
      let tasks: Task[] = []
      if (navTier === 'employee') {
        tasks = await fetchPendingReviewTasks({ reviewerEmployeeId: me! })
      } else if (navTier === 'manager') {
        if (activeTab === 'mine') {
          tasks = await fetchPendingReviewTasks({ reviewerEmployeeId: me! })
        } else if (managerTeam.status === 'loading') {
          tasks = []
        } else if (managerTeam.status === 'ready') {
          const team = managerTeam.ids
          if (team.size === 0) {
            tasks = []
          } else {
            const all = await fetchPendingReviewTasks({})
            tasks = all.filter((t) => inTeam(t, team))
          }
        }
      } else if (navTier === 'admin' || navTier === 'hr') {
        if (activeTab === 'mine' && me) {
          tasks = await fetchPendingReviewTasks({ reviewerEmployeeId: me })
        } else {
          tasks = await fetchPendingReviewTasks({})
        }
      }

      setRows(tasks.map(taskToRow))
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Failed to load queue')
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [navTier, activeTab, managerTeam])

  useEffect(() => {
    void loadQueue()
  }, [loadQueue])

  const stats = {
    total: rows.length,
    overdue: rows.filter((r) => {
      const d = new Date(r.dueAt).getTime()
      return !Number.isNaN(d) && d < Date.now()
    }).length,
    breached: rows.filter((r) => {
      const s = String(r.slaStatus)
      return s === 'BREACHED' || s === 'BREACH'
    }).length,
  }

  const teamLoading = navTier === 'manager' && activeTab === 'team' && managerTeam.status === 'loading'
  const showSpinner = loading || teamLoading

  const adminHasMine = Boolean(getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()) &&
    (navTier === 'admin' || navTier === 'hr')

  const queueBody = (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Pending reviews</p>
            <p className="text-2xl font-semibold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-amber-200/60 dark:border-amber-900/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Past due</p>
              <p className="text-2xl font-semibold text-amber-600 dark:text-amber-400">{stats.overdue}</p>
            </div>
            <AlertTriangle className="h-7 w-7 text-amber-500 opacity-80" />
          </CardContent>
        </Card>
        <Card className="border-red-200/60 dark:border-red-900/50">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">SLA breached</p>
            <p className="text-2xl font-semibold text-red-600 dark:text-red-400">{stats.breached}</p>
          </CardContent>
        </Card>
      </div>

      {err && (
        <Card className="border-destructive/40 mb-4">
          <CardContent className="py-4 text-sm text-destructive">{err}</CardContent>
        </Card>
      )}

      {showSpinner ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <TaskTable
          data={rows}
          isLoading={false}
          showAssigneeReviewer
          onRowClick={(id) => router.push(`/tasks/review/${id}`)}
        />
      )}

      {!showSpinner && rows.length === 0 && !err && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="text-base">Nothing in this queue</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {navTier === 'manager' && activeTab === 'team' && managerTeam.status === 'ready' && managerTeam.ids.size === 0
              ? 'No team members found. Set reporting manager on HR records.'
              : 'No pending reviews for this view.'}
          </CardContent>
        </Card>
      )}
    </>
  )

  if (navTier === null) {
    return (
      <AppLayout>
        <div className="flex min-h-[40vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Review queue</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Tasks waiting for a review decision. Open a row to approve or send back.
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/tasks">
              <ArrowLeft className="h-4 w-4 mr-2" />
              My tasks
            </Link>
          </Button>
        </div>

        {navTier === 'employee' && queueBody}

        {navTier === 'manager' && (
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as QueueTab)} className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 h-auto p-1">
              <TabsTrigger value="mine" className="py-2">
                My queue
              </TabsTrigger>
              <TabsTrigger value="team" className="py-2" disabled={managerTeam.status === 'loading'}>
                Team
              </TabsTrigger>
            </TabsList>
            <TabsContent value="mine" className="mt-6">
              {queueBody}
            </TabsContent>
            <TabsContent value="team" className="mt-6">
              {queueBody}
            </TabsContent>
          </Tabs>
        )}

        {(navTier === 'admin' || navTier === 'hr') &&
          (adminHasMine ? (
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as QueueTab)} className="w-full">
              <TabsList className="grid w-full max-w-lg grid-cols-2 h-auto p-1">
                <TabsTrigger value="mine" className="py-2">
                  My queue
                </TabsTrigger>
                <TabsTrigger value="tenant" className="py-2">
                  All pending reviews
                </TabsTrigger>
              </TabsList>
              <TabsContent value="mine" className="mt-6">
                {queueBody}
              </TabsContent>
              <TabsContent value="tenant" className="mt-6">
                {queueBody}
              </TabsContent>
            </Tabs>
          ) : (
            queueBody
          ))}
      </div>
    </AppLayout>
  )
}
