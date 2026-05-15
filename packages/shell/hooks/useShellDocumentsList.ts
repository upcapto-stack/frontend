'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS, QUERY_STALE_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { fetchShellDocumentsList } from '@/core/api/shellDocumentsReadsApi'

export function useShellDocumentsList() {
  return useQuery({
    queryKey: shellQueryKeys.documentsList(),
    queryFn: fetchShellDocumentsList,
    staleTime: QUERY_STALE_TIME_MS,
    gcTime: QUERY_GC_TIME_MS,
    retry: 1,
    retryDelay: 1000,
  })
}
