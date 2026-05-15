'use client'

import { useAuth } from '@etelios/shared/hooks/useAuth'
import { useAuthStore } from '@etelios/shared/stores'
import { canViewGstEngine, canViewPLReports } from '@/lib/reports-entitlements'
import { useGstLiabilityQuery, usePLStatementQuery } from '@/app/reports/hooks/useReportsQueries'

/**
 * Finance report data hooks (TanStack Query + shared reports API).
 * Entitlements follow JWT `entitlements.flags` via `reports-entitlements` (with dev / force-env behaviour).
 */
export function useFinanceEntitlements() {
  const { user } = useAuth()
  const token = useAuthStore((s) => s.token)
  return {
    user,
    canViewGST: canViewGstEngine(token),
    canViewPL: canViewPLReports(token),
  }
}

export { useGstLiabilityQuery, usePLStatementQuery }
