'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ENGAGEMENT_CONTACTS_DEFAULT_STATS,
  fetchEngagementContactsList,
  fetchEngagementContactStats,
  postEngagementContact,
  type EngagementContactCreateBody,
} from '@/core/api/crmEngagementContactsApi'
import { crmQueryKeys } from '@/core/api/queryKeys'

const REFETCH_MS = 30_000

export function useEngagementContactStats() {
  return useQuery({
    queryKey: crmQueryKeys.engagementContactStats(),
    queryFn: fetchEngagementContactStats,
    refetchInterval: REFETCH_MS,
  })
}

export function useEngagementContactsList() {
  return useQuery({
    queryKey: crmQueryKeys.engagementContactsList(),
    queryFn: fetchEngagementContactsList,
    refetchInterval: REFETCH_MS,
  })
}

export function useCreateEngagementContact() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: EngagementContactCreateBody) => postEngagementContact(body),
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: crmQueryKeys.engagementContactsList() })
      await queryClient.invalidateQueries({ queryKey: crmQueryKeys.engagementContactStats() })
    },
  })
}

export { ENGAGEMENT_CONTACTS_DEFAULT_STATS }
