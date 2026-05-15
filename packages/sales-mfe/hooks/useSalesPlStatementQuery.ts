'use client'

import { useQuery } from '@tanstack/react-query'
import { salesQueryKeys } from '@/core/api/queryKeys'
import { fetchPLStatement } from '@/core/api/salesFinancialReportsApi'

export function useSalesPlStatementQuery(month: string, enabled = true) {
  return useQuery({
    queryKey: salesQueryKeys.financialPl(month),
    queryFn: () => fetchPLStatement({ month }),
    enabled: enabled && Boolean(month),
  })
}
