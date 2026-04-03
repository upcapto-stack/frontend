'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { apiClient, toDisplayTime, toDisplayLocation } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { toDeptValue } from '@/lib/dept-utils'
import {
  getCurrentEmployeeId,
  getCurrentEmployeeIdStrict,
  getCurrentEmployeeName,
} from '@/lib/auth-helpers'
import { jtsClient } from '@/lib/api/jts-client'
import type { Task } from '@/lib/types/task.types'
import { Calendar, RefreshCw, Search, Users, Building2, Clock, LogIn, LogOut, ListTodo, Timer } from 'lucide-react'

export type WorkdayOversightScope = 'tenant' | 'team'

type EmpRow = {
  id: string
  employeeId: string
  name: string
  department?: string
  reportingManager?: string
}

type TaskDaySummary = {
  total: number
  open: number
  done: number
  breached: number
  sample: Array<{ id: string; title: string; status: string }>
}

type OversightRow = EmpRow & {
  roster?: { shift?: string; shiftStart?: string; shiftEnd?: string; storeName?: string; date?: string }
  attendance?: {
    checkIn?: string
    checkOut?: string
    status?: string
    location?: string
    totalHours?: number
  }
  tasksDay?: TaskDaySummary
}

function normalizeEmployees(raw: unknown): EmpRow[] {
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
  return list.map((emp: unknown) => {
    const rec = emp as Record<string, unknown>
    const eid = String(rec.employeeId || rec.id || '').trim()
    const name =
      String(rec.fullName || '').trim() ||
      `${String(rec.firstName || '').trim()} ${String(rec.lastName || '').trim()}`.trim() ||
      String(rec.name || 'Unknown')
    return {
      id: String(rec.id || eid),
      employeeId: eid || String(rec.id || ''),
      name: name || 'Unknown',
      department: toDeptValue(rec.department as string) || toDeptValue(rec.departmentName as string),
      reportingManager: String(rec.reportingManager || rec.reporting_manager || rec.managerName || ''),
    }
  })
}

function attendanceListFromResponse(resData: unknown): Record<string, unknown>[] {
  const d = resData as Record<string, unknown>
  const inner = d?.data
  if (Array.isArray(inner)) return inner as Record<string, unknown>[]
  if (Array.isArray(d)) return d as Record<string, unknown>[]
  return []
}

function rosterListFromResponse(resData: unknown): Record<string, unknown>[] {
  const d = resData as Record<string, unknown>
  if (Array.isArray(d?.data)) return d.data as Record<string, unknown>[]
  if (Array.isArray(d?.roster)) return d.roster as Record<string, unknown>[]
  if (Array.isArray(d)) return d as Record<string, unknown>[]
  return []
}

function taskAssigneeKeys(t: Task): string[] {
  const keys = new Set<string>()
  if (t.assignedToEmployeeId) keys.add(String(t.assignedToEmployeeId).trim())
  if (t.assignedToEmployee?.employeeId) keys.add(String(t.assignedToEmployee.employeeId).trim())
  if (t.assignedToEmployee?.id) keys.add(String(t.assignedToEmployee.id).trim())
  return [...keys].filter(Boolean)
}

function isTaskDone(status: string): boolean {
  const s = String(status || '').toUpperCase()
  return s === 'COMPLETED' || s === 'DONE' || s === 'CANCELLED' || s === 'ARCHIVED'
}

async function fetchTasksForWorkdayDate(date: string): Promise<Task[]> {
  const all: Task[] = []
  const limit = 200
  for (let page = 1; page <= 6; page += 1) {
    const res = await jtsClient.getTasks({ date, page, limit })
    const chunk = Array.isArray(res.data) ? res.data : []
    all.push(...chunk)
    if (chunk.length < limit) break
  }
  return all
}

function buildTaskSummaryByEmployee(tasks: Task[]): Map<string, TaskDaySummary> {
  const byKey = new Map<string, Task[]>()
  for (const t of tasks) {
    for (const k of taskAssigneeKeys(t)) {
      if (!byKey.has(k)) byKey.set(k, [])
      byKey.get(k)!.push(t)
    }
  }
  const out = new Map<string, TaskDaySummary>()
  for (const [k, list] of byKey) {
    const done = list.filter((t) => isTaskDone(String(t.status))).length
    const breached = list.filter((t) => {
      const sla = (t as Task & { slaStatus?: string }).slaStatus
      return String(sla || '').toUpperCase() === 'BREACHED'
    }).length
    const sample = list.slice(0, 3).map((t) => ({ id: t.id, title: t.title, status: String(t.status) }))
    out.set(k, {
      total: list.length,
      open: list.length - done,
      done,
      breached,
      sample,
    })
  }
  return out
}

function resolveTaskSummaryForRow(row: EmpRow, map: Map<string, TaskDaySummary>): TaskDaySummary | undefined {
  const a = map.get(row.employeeId)
  if (a) return a
  if (row.id && row.id !== row.employeeId) return map.get(row.id)
  return undefined
}

function timeEntriesFromResponse(resData: unknown): { duration: number; status: string }[] {
  if (Array.isArray(resData)) {
    return (resData as Record<string, unknown>[]).map((e) => ({
      duration: Number(e.duration) || 0,
      status: String(e.status || ''),
    }))
  }
  const raw = resData as Record<string, unknown>
  const inner = raw?.data
  const arr = Array.isArray(inner) ? inner : []
  return (arr as Record<string, unknown>[]).map((e) => ({
    duration: Number(e.duration) || 0,
    status: String(e.status || ''),
  }))
}

export function WorkdayOversightPanel({
  scope,
  title,
  description,
}: {
  scope: WorkdayOversightScope
  title: string
  description: string
}) {
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'present' | 'absent' | 'in_office'>('all')
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<OversightRow[]>([])
  const [teamIds, setTeamIds] = useState<string[] | null>(scope === 'team' ? null : [])
  const [timeInfo, setTimeInfo] = useState<Map<string, { hours: number; running: boolean }>>(new Map())
  const timeFetchGen = useRef(0)

  useEffect(() => {
    if (scope !== 'team') return
    let cancelled = false
    ;(async () => {
      const myId = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()
      if (!myId) {
        if (!cancelled) setTeamIds([])
        return
      }
      try {
        const res = await apiClient.get('/api/hr/employees', {
          params: { manager: myId, limit: 300, page: 1 },
        })
        let list = normalizeEmployees(res.data)
        if (!list.length) {
          const allRes = await apiClient.get('/api/hr/employees', {
            params: { limit: 500, page: 1 },
          })
          const all = normalizeEmployees(allRes.data)
          const myLower = myId.toLowerCase()
          const nameLower = getCurrentEmployeeName().toLowerCase()
          list = all.filter((e) => {
            const rm = String(e.reportingManager || '').toLowerCase()
            if (!rm) return false
            return rm.includes(myLower) || rm.includes(nameLower)
          })
        }
        if (!cancelled) setTeamIds(list.map((e) => e.employeeId).filter(Boolean))
      } catch {
        if (!cancelled) setTeamIds([])
      }
    })()
    return () => {
      cancelled = true
    }
  }, [scope])

  const loadOversight = useCallback(async () => {
    if (scope === 'team' && teamIds === null) return
    setLoading(true)
    timeFetchGen.current += 1
    setTimeInfo(new Map())
    try {
      const [empRes, attRes, rosterRes, taskList] = await Promise.all([
        apiClient.get('/api/hr/employees', { params: { limit: 500, page: 1 } }),
        apiClient.get('/api/attendance', { params: { date: selectedDate, limit: 500, page: 1 } }),
        apiClient.get('/api/roster', {
          params: { startDate: selectedDate, endDate: selectedDate, limit: 500, page: 1 },
        }),
        fetchTasksForWorkdayDate(selectedDate).catch(() => [] as Task[]),
      ])

      let employees = normalizeEmployees(empRes.data)
      if (scope === 'team' && teamIds && teamIds.length > 0) {
        const allow = new Set(teamIds)
        employees = employees.filter((e) => allow.has(e.employeeId))
      }

      const attRecords = attendanceListFromResponse(attRes.data)
      const rosterRecords = rosterListFromResponse(rosterRes.data)

      const attByEmp = new Map<string, Record<string, unknown>>()
      for (const a of attRecords) {
        const id = String(a.employeeId || a.employee_id || '').trim()
        if (id) attByEmp.set(id, a)
      }

      const rosterByEmp = new Map<string, Record<string, unknown>>()
      for (const r of rosterRecords) {
        const id = String(r.employeeId || r.employee_id || '').trim()
        if (id) rosterByEmp.set(id, r)
      }

      const seen = new Set(employees.map((e) => e.employeeId))
      for (const a of attRecords) {
        const id = String(a.employeeId || a.employee_id || '').trim()
        if (id && !seen.has(id)) {
          seen.add(id)
          employees.push({
            id,
            employeeId: id,
            name: String(a.employeeName || a.name || 'Unknown'),
          })
        }
      }

      const taskByAssignee = buildTaskSummaryByEmployee(taskList)

      const merged: OversightRow[] = employees
        .map((e) => {
          const rawA = attByEmp.get(e.employeeId)
          const rawR = rosterByEmp.get(e.employeeId)
          let attendance: OversightRow['attendance'] | undefined
          if (rawA) {
            const cIn = rawA.clockIn ?? rawA.checkIn
            const cOut = rawA.clockOut ?? rawA.checkOut
            attendance = {
              checkIn: toDisplayTime(cIn) || undefined,
              checkOut: toDisplayTime(cOut) || undefined,
              status: String(rawA.status || ''),
              location: toDisplayLocation(rawA.location) || (typeof rawA.location === 'string' ? rawA.location : undefined),
              totalHours: typeof rawA.totalHours === 'number' ? rawA.totalHours : undefined,
            }
          }
          let roster: OversightRow['roster'] | undefined
          if (rawR) {
            roster = {
              shift: rawR.shift as string | undefined,
              shiftStart: rawR.shiftStart as string | undefined,
              shiftEnd: rawR.shiftEnd as string | undefined,
              storeName: rawR.storeName as string | undefined,
              date: rawR.date as string | undefined,
            }
          }
          const tasksDay = resolveTaskSummaryForRow(e, taskByAssignee)
          return { ...e, roster, attendance, tasksDay }
        })
        .sort((a, b) => a.name.localeCompare(b.name))

      setRows(merged)
    } catch (e) {
      console.error('Workday oversight load failed', e)
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [scope, selectedDate, teamIds])

  useEffect(() => {
    void loadOversight()
  }, [loadOversight])

  useEffect(() => {
    if (!rows.length) {
      setTimeInfo(new Map())
      return
    }
    const gen = timeFetchGen.current
    let cancelled = false
    const acc = new Map<string, { hours: number; running: boolean }>()
    const batchSize = 12

    ;(async () => {
      for (let i = 0; i < rows.length; i += batchSize) {
        if (cancelled || gen !== timeFetchGen.current) return
        const chunk = rows.slice(i, i + batchSize)
        await Promise.all(
          chunk.map(async (row) => {
            try {
              const res = await apiClient.get('/api/hr/time-tracking', {
                params: { employeeId: row.employeeId, date: selectedDate },
              })
              const entries = timeEntriesFromResponse(res.data)
              const hours = entries
                .filter((e) => e.status === 'completed')
                .reduce((s, e) => s + e.duration, 0)
              const running = entries.some((e) => e.status === 'running')
              acc.set(row.employeeId, { hours, running })
            } catch {
              acc.set(row.employeeId, { hours: 0, running: false })
            }
          })
        )
        if (cancelled || gen !== timeFetchGen.current) return
        setTimeInfo(new Map(acc))
      }
    })()

    return () => {
      cancelled = true
    }
  }, [rows, selectedDate])

  const filteredRows = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return rows.filter((r) => {
      const taskMatch =
        r.tasksDay?.sample?.some((t) => t.title.toLowerCase().includes(q)) ?? false
      const matchQ =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.employeeId.toLowerCase().includes(q) ||
        (r.department || '').toLowerCase().includes(q) ||
        taskMatch
      const st = r.attendance?.status || ''
      const hasIn = !!(r.attendance?.checkIn || r.attendance?.checkOut)
      const matchSt =
        filterStatus === 'all' ||
        (filterStatus === 'present' && (st === 'Present' || st === 'CLOCKED_IN' || hasIn)) ||
        (filterStatus === 'absent' && !hasIn && st !== 'Present') ||
        (filterStatus === 'in_office' && !!(r.attendance?.checkIn && !r.attendance?.checkOut))
      return matchQ && matchSt
    })
  }, [rows, searchTerm, filterStatus])

  const stats = useMemo(() => {
    const present = rows.filter(
      (r) =>
        r.attendance?.status === 'Present' ||
        r.attendance?.status === 'CLOCKED_IN' ||
        !!(r.attendance?.checkIn || r.attendance?.checkOut)
    ).length
    const inOffice = rows.filter((r) => !!(r.attendance?.checkIn && !r.attendance?.checkOut)).length
    let taskAssignments = 0
    let taskOpen = 0
    let taskDone = 0
    let slaBreached = 0
    let withTasks = 0
    for (const r of rows) {
      if (r.tasksDay && r.tasksDay.total > 0) {
        withTasks += 1
        taskAssignments += r.tasksDay.total
        taskOpen += r.tasksDay.open
        taskDone += r.tasksDay.done
        slaBreached += r.tasksDay.breached
      }
    }
    let trackedHours = 0
    let runningTimers = 0
    for (const v of timeInfo.values()) {
      trackedHours += v.hours
      if (v.running) runningTimers += 1
    }
    return {
      total: rows.length,
      present,
      absent: rows.length - present,
      inOffice,
      taskAssignments,
      taskOpen,
      taskDone,
      withTasks,
      slaBreached,
      trackedHours,
      runningTimers,
    }
  }, [rows, timeInfo])

  if (scope === 'team' && teamIds === null) {
    return (
      <div className="flex items-center justify-center py-16 text-muted-foreground text-sm">Loading team…</div>
    )
  }

  if (scope === 'team' && teamIds != null && teamIds.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Team workday</CardTitle>
          <CardDescription>
            No direct reports were found for your profile. Ask HR to set reporting manager on employee records, or use
            the manager field on employees if your backend supports it.
          </CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{title}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{description}</p>
        </div>
        <Button variant="outline" onClick={() => void loadOversight()} disabled={loading}>
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      <Card className="border-border/80">
        <CardContent className="p-4 flex flex-col lg:flex-row gap-3 lg:items-end">
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Date</label>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-[180px]"
              />
            </div>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-medium text-muted-foreground block mb-1">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                className="pl-9"
                placeholder="Name, employee ID, department…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">Status</label>
            <select
              className="h-10 w-full sm:w-[180px] rounded-md border border-input bg-background px-3 text-sm"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
            >
              <option value="all">All</option>
              <option value="present">With attendance</option>
              <option value="absent">No punch</option>
              <option value="in_office">Checked in (no out)</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground -mt-2">
        Tasks come from JTS for the selected date. Tracked hours load from HR time-tracking (may take a moment for large
        teams).
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Staff</p>
              <p className="text-2xl font-semibold">{stats.total}</p>
            </div>
            <Users className="h-8 w-8 text-blue-500 opacity-80" />
          </CardContent>
        </Card>
        <Card className="border-green-200/70 dark:border-green-900/60">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">With attendance</p>
            <p className="text-2xl font-semibold text-green-600 dark:text-green-400">{stats.present}</p>
          </CardContent>
        </Card>
        <Card className="border-amber-200/70 dark:border-amber-900/60">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Checked in</p>
            <p className="text-2xl font-semibold text-amber-600 dark:text-amber-400">{stats.inOffice}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">No punch</p>
            <p className="text-2xl font-semibold">{stats.absent}</p>
          </CardContent>
        </Card>
        <Card className="border-violet-200/70 dark:border-violet-900/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">JTS tasks (day)</p>
              <p className="text-2xl font-semibold">{stats.taskAssignments}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{stats.withTasks} people with work</p>
            </div>
            <ListTodo className="h-8 w-8 text-violet-500 opacity-85" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Open / done</p>
            <p className="text-2xl font-semibold">
              {stats.taskOpen} / {stats.taskDone}
            </p>
          </CardContent>
        </Card>
        <Card className="border-sky-200/70 dark:border-sky-900/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Tracked (day)</p>
              <p className="text-2xl font-semibold">{stats.trackedHours.toFixed(1)}h</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{stats.runningTimers} active timers</p>
            </div>
            <Timer className="h-8 w-8 text-sky-500 opacity-85" />
          </CardContent>
        </Card>
        <Card className="border-red-200/70 dark:border-red-900/50">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">SLA breached</p>
            <p className="text-2xl font-semibold text-red-600 dark:text-red-400">{stats.slaBreached}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Full workday view</CardTitle>
          <CardDescription>
            {scope === 'team'
              ? 'Direct reports: roster, attendance, HR time, and JTS tasks for the selected date.'
              : 'All staff: roster, attendance, HR time, and JTS tasks for the selected date.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm min-w-[920px]">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="py-2 pr-3 font-medium">Employee</th>
                <th className="py-2 pr-3 font-medium">ID</th>
                <th className="py-2 pr-3 font-medium">Dept</th>
                <th className="py-2 pr-3 font-medium">Shift / Store</th>
                <th className="py-2 pr-3 font-medium">In</th>
                <th className="py-2 pr-3 font-medium">Out</th>
                <th className="py-2 pr-3 font-medium">Time (day)</th>
                <th className="py-2 pr-3 font-medium">Tasks (day)</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((r) => {
                const tm = timeInfo.get(r.employeeId)
                return (
                <tr key={r.employeeId} className="border-b border-border/60 hover:bg-muted/40 align-top">
                  <td className="py-2.5 pr-3 font-medium text-foreground">{r.name}</td>
                  <td className="py-2.5 pr-3 text-muted-foreground">{r.employeeId}</td>
                  <td className="py-2.5 pr-3">
                    {r.department ? (
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        {r.department}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="py-2.5 pr-3">
                    {r.roster ? (
                      <div className="flex flex-col gap-0.5">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 shrink-0 text-muted-foreground" />
                          {r.roster.shift || '—'}{' '}
                          {r.roster.shiftStart && r.roster.shiftEnd
                            ? `(${r.roster.shiftStart}–${r.roster.shiftEnd})`
                            : ''}
                        </span>
                        {r.roster.storeName ? (
                          <span className="text-xs text-muted-foreground">{r.roster.storeName}</span>
                        ) : null}
                      </div>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="py-2.5 pr-3">
                    {r.attendance?.checkIn ? (
                      <span className="inline-flex items-center gap-1 text-green-600 dark:text-green-400">
                        <LogIn className="w-3.5 h-3.5" />
                        {r.attendance.checkIn}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="py-2.5 pr-3">
                    {r.attendance?.checkOut ? (
                      <span className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400">
                        <LogOut className="w-3.5 h-3.5" />
                        {r.attendance.checkOut}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="py-2.5 pr-3 text-xs">
                    {tm ? (
                      <div className="space-y-0.5">
                        <span className="font-medium">{tm.hours.toFixed(1)}h tracked</span>
                        {tm.running ? (
                          <Badge variant="outline" className="text-[10px] h-5 px-1.5 gap-1 font-normal">
                            <Timer className="w-3 h-3 animate-pulse" />
                            Running
                          </Badge>
                        ) : null}
                      </div>
                    ) : (
                      <span className="text-muted-foreground">…</span>
                    )}
                  </td>
                  <td className="py-2.5 pr-3 max-w-[220px]">
                    {r.tasksDay && r.tasksDay.total > 0 ? (
                      <div className="space-y-1">
                        <div className="flex flex-wrap gap-1 items-center">
                          <Badge variant="secondary" className="text-[10px] font-normal">
                            {r.tasksDay.open} open
                          </Badge>
                          <Badge variant="outline" className="text-[10px] font-normal">
                            {r.tasksDay.done} done
                          </Badge>
                          {r.tasksDay.breached > 0 ? (
                            <Badge variant="destructive" className="text-[10px] font-normal">
                              SLA {r.tasksDay.breached}
                            </Badge>
                          ) : null}
                        </div>
                        <ul className="space-y-0.5">
                          {r.tasksDay.sample.map((t) => (
                            <li key={t.id} className="truncate">
                              <Link
                                href={`/tasks/${t.id}`}
                                className="text-blue-600 dark:text-blue-400 hover:underline text-[11px]"
                              >
                                {t.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {r.tasksDay.total > r.tasksDay.sample.length ? (
                          <Link
                            href="/tasks/board"
                            className="text-[11px] text-muted-foreground hover:text-foreground underline-offset-2 hover:underline"
                          >
                            +{r.tasksDay.total - r.tasksDay.sample.length} more
                          </Link>
                        ) : null}
                      </div>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="py-2.5">
                    <Badge variant={r.attendance?.checkIn ? 'default' : 'secondary'}>
                      {r.attendance?.status || (r.attendance?.checkIn ? 'Present' : 'No record')}
                    </Badge>
                  </td>
                </tr>
                )
              })}
            </tbody>
          </table>
          {!loading && filteredRows.length === 0 && (
            <p className="text-center text-muted-foreground py-10">No rows match your filters.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
