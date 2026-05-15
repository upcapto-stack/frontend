'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { fetchShellWorkforceTasksForEmployee } from '@/core/api/shellWorkforceTasksReadsApi'

const TASKS_STALE_MS = 5 * 60_000

export function useShellWorkforceTasksQuery(employeeKey: string) {
  const key = employeeKey.trim()
  return useQuery({
    queryKey: shellQueryKeys.workforceTasks(key || 'none'),
    queryFn: () => fetchShellWorkforceTasksForEmployee(key),
    enabled: !!key,
    staleTime: TASKS_STALE_MS,
    gcTime: QUERY_GC_TIME_MS,
    refetchOnWindowFocus: false,
  })
}
