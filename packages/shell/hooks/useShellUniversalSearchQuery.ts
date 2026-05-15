'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_GC_TIME_MS } from '@/constants/queryDefaults'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { fetchShellUniversalSearchRemoteHits } from '@/core/api/shellUniversalSearchReadsApi'

const UNIVERSAL_SEARCH_STALE_MS = 30_000

export function useShellUniversalSearchQuery(query: string) {
  const q = query.trim()
  return useQuery({
    queryKey: shellQueryKeys.universalSearch(q),
    queryFn: () => fetchShellUniversalSearchRemoteHits(q),
    enabled: q.length > 0,
    staleTime: UNIVERSAL_SEARCH_STALE_MS,
    gcTime: QUERY_GC_TIME_MS,
    retry: 0,
  })
}
