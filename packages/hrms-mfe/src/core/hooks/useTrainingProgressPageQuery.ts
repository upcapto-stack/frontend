'use client'

import { useQuery } from '@tanstack/react-query'
import { coreQueryKeys, fetchTrainingProgressPage } from '@/core/api'

export function useTrainingProgressPageQuery(params: Record<string, string>) {
  return useQuery({
    queryKey: coreQueryKeys.trainingProgressPage(params),
    queryFn: () => fetchTrainingProgressPage(params),
    staleTime: 30 * 1000,
  })
}
