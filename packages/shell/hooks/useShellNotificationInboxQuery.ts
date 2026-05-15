'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS, QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { fetchMergedNotificationInbox } from '@/core/api/shellNotificationInboxReadsApi'

export function useShellNotificationInboxQuery(enabled: boolean, maxNotifications: number) {
  return useQuery({
    queryKey: shellQueryKeys.notificationInbox(maxNotifications),
    queryFn: () => fetchMergedNotificationInbox(maxNotifications),
    enabled,
    staleTime: QUERY_STALE_TIME_MS,
    gcTime: QUERY_GC_TIME_MS,
    refetchInterval: 120_000,
    refetchIntervalInBackground: true,
  })
}
