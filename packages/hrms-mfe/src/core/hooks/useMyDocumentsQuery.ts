'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchMyDocuments } from '@/core/api'

export function useMyDocumentsQuery() {
  return useQuery({
    queryKey: coreQueryKeys.statutoryMyDocuments(),
    queryFn: () => fetchMyDocuments(),
    staleTime: 60 * 1000,
  })
}
