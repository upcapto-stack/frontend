'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchManagerTeamEmployeeIds } from '@/core/api'

export function useManagerTeamEmployeeIdsQuery(
  managerId: string | null | undefined,
  managerNameLower: string,
  enabled: boolean
) {
  return useQuery({
    queryKey: coreQueryKeys.hrManagerTeamIds(managerId ?? ''),
    queryFn: () =>
      fetchManagerTeamEmployeeIds({
        managerId: managerId as string,
        managerNameLower,
      }),
    enabled: Boolean(enabled && managerId),
    staleTime: 5 * 60 * 1000,
  })
}
