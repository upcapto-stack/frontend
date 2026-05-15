'use client'

import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { TaskRow } from '@etelios/shared/components/jts'
import { jtsQueryKeys } from '@/lib/jts-query-keys'
import { getCurrentEmployeeId } from '@/lib/auth-helpers'
import { fetchTasks, fetchTaskSummary } from '../api/tasksApi'
import type { TaskListScope, TaskSummaryKpi } from '../types/tasks.types'

export type UseTasksListFilters = {
  taskListScope: TaskListScope
  searchTerm: string
  statusFilter: string
  priorityFilter: string
  dueFrom: string
  dueTo: string
}

export function useTasksList({
  taskListScope,
  searchTerm,
  statusFilter,
  priorityFilter,
  dueFrom,
  dueTo,
}: UseTasksListFilters) {
  const employeeId = getCurrentEmployeeId()
  const strictEmployeeId =
    employeeId && /^EMP[-_A-Z0-9]+$/i.test(String(employeeId).trim()) ? employeeId : null

  const { data: tasks = [] as TaskRow[], isLoading } = useQuery({
    queryKey:
      taskListScope === 'self'
        ? jtsQueryKeys.mySelfTasks({ searchTerm, statusFilter, priorityFilter })
        : taskListScope === 'assigned_by_me'
          ? jtsQueryKeys.tasks({
              searchTerm,
              statusFilter,
              priorityFilter,
              assignerId: employeeId,
              scope: 'assigned_by_me',
            })
          : jtsQueryKeys.tasks({ searchTerm, statusFilter, priorityFilter, me: employeeId, scope: 'my' }),
    queryFn: () =>
      fetchTasks({ searchTerm, statusFilter, priorityFilter, taskListScope, assignerId: employeeId }),
    staleTime: 10 * 1000,
  })

  const { data: summary } = useQuery({
    queryKey: jtsQueryKeys.taskSummary(strictEmployeeId, undefined),
    queryFn: async () => fetchTaskSummary(strictEmployeeId),
    staleTime: 30 * 1000,
  })

  const effectiveSummary = useMemo((): TaskSummaryKpi | undefined => {
    const fromApi = summary as TaskSummaryKpi | undefined
    const hasAnyApiValue =
      !!fromApi &&
      [fromApi.total, fromApi.completed, fromApi.inProgress, fromApi.pending, fromApi.slaBreached].some(
        (v) => Number(v) > 0
      )
    if (hasAnyApiValue) return fromApi

    const list = Array.isArray(tasks) ? tasks : []
    if (list.length === 0) {
      return fromApi
    }
    const doneStatuses = new Set(['COMPLETED', 'DONE'])
    const inProgressStatuses = new Set(['IN_PROGRESS', 'STARTED'])
    const pendingStatuses = new Set(['PENDING', 'ASSIGNED', 'OPEN', 'TODO'])

    let completed = 0
    let inProgress = 0
    let pending = 0
    let slaBreached = 0

    for (const t of list as TaskRow[]) {
      const s = String(t?.status || '').toUpperCase()
      const sla = String(t?.slaStatus || '').toUpperCase()
      if (doneStatuses.has(s)) completed += 1
      else if (inProgressStatuses.has(s)) inProgress += 1
      else if (pendingStatuses.has(s)) pending += 1
      if (sla === 'BREACH' || sla === 'BREACHED' || sla === 'OVERDUE') slaBreached += 1
    }

    return {
      total: list.length,
      completed,
      inProgress,
      pending,
      slaBreached,
    }
  }, [summary, tasks])

  const filteredTasks = tasks.filter((task) => {
    if (searchTerm && !task.title.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }
    if (statusFilter === 'due-today') {
      const t = new Date(task.dueAt).getTime()
      if (Number.isNaN(t)) return false
      const start = new Date()
      start.setHours(0, 0, 0, 0)
      const end = new Date()
      end.setHours(23, 59, 59, 999)
      if (t < start.getTime() || t > end.getTime()) return false
    } else if (statusFilter === 'overdue') {
      const done = new Set(['COMPLETED', 'DONE', 'CANCELLED', 'ARCHIVED'])
      if (done.has(task.status)) return false
      const t = new Date(task.dueAt).getTime()
      if (Number.isNaN(t) || t >= Date.now()) return false
    } else if (statusFilter !== 'all' && task.status !== statusFilter) {
      return false
    }
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
      return false
    }
    if (dueFrom) {
      const t = new Date(task.dueAt).getTime()
      const from = new Date(dueFrom).setHours(0, 0, 0, 0)
      if (!Number.isNaN(t) && t < from) return false
    }
    if (dueTo) {
      const t = new Date(task.dueAt).getTime()
      const to = new Date(dueTo).setHours(23, 59, 59, 999)
      if (!Number.isNaN(t) && t > to) return false
    }
    return true
  })

  return { tasks, isLoading, summary, effectiveSummary, filteredTasks }
}
