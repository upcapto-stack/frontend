'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@etelios/shared/stores'
import { reportsQueryKeys } from '@/core/api/queryKeys'
import {
  createDeadStockJtsTask,
  createLabQcConcernTask,
  fetchAttendancePayroll,
  fetchAuditMismatches,
  fetchCLStock,
  fetchDamageReport,
  fetchDeadStock,
  fetchGstLiability,
  fetchJTSProductivity,
  fetchLabBreakageValue,
  fetchLabDelay,
  fetchLabPending,
  fetchLabQCRejections,
  fetchLensPowerStock,
  fetchPLStatement,
  fetchTechnicianBreakage,
  fetchVendorReturnPending,
  fetchVendorScorecard,
} from '@/core/api/reportsReadsApi'
import { fetchReportStoresList } from '@/core/api/reportsStoresApi'
import {
  completeJtsTask,
  createLabTrainingJtsTask,
  resolveVendorReturnPending,
} from '@/core/api/reportsMutationsApi'

export function useReportStores() {
  const tenantId = useAuthStore((s) => s.user?.tenantId ?? '')
  return useQuery({
    queryKey: reportsQueryKeys.stores(tenantId),
    queryFn: fetchReportStoresList,
    enabled: Boolean(tenantId),
  })
}

export function useLensPowerStockQuery(params: {
  storeId: string
  brand?: string
  index?: string
  enabled?: boolean
}) {
  const { storeId, brand, index, enabled = true } = params
  const key = { storeId, brand: brand ?? '', index: index ?? '' }
  return useQuery({
    queryKey: reportsQueryKeys.lensPowerStock(key),
    queryFn: () => fetchLensPowerStock({ storeId, brand, index }),
    enabled: enabled && Boolean(storeId),
  })
}

export function useCLStockQuery(params: {
  storeId: string
  brand?: string
  modality?: string
  enabled?: boolean
}) {
  const { storeId, brand, modality, enabled = true } = params
  return useQuery({
    queryKey: reportsQueryKeys.clStock({ storeId, brand: brand ?? '', modality: modality ?? '' }),
    queryFn: () => fetchCLStock({ storeId, brand, modality }),
    enabled: enabled && Boolean(storeId),
  })
}

export function useDeadStockQuery(storeId: string, enabled = true) {
  return useQuery({
    queryKey: reportsQueryKeys.deadStock(storeId),
    queryFn: () => fetchDeadStock({ storeId }),
    enabled: enabled && Boolean(storeId),
  })
}

export function useAuditMismatchesQuery(storeId: string, month: string, enabled = true) {
  return useQuery({
    queryKey: reportsQueryKeys.auditMismatches(storeId, month),
    queryFn: () => fetchAuditMismatches({ storeId, month }),
    enabled: enabled && Boolean(storeId) && Boolean(month),
  })
}

export function useDamageReportQuery(params: {
  storeId: string
  dateFrom: string
  dateTo: string
  enabled?: boolean
}) {
  const { storeId, dateFrom, dateTo, enabled = true } = params
  return useQuery({
    queryKey: reportsQueryKeys.damage({ storeId, dateFrom, dateTo }),
    queryFn: () => fetchDamageReport({ storeId, dateFrom, dateTo }),
    enabled: enabled && Boolean(storeId && dateFrom && dateTo),
  })
}

export function useVendorScorecardQuery(dateFrom: string, dateTo: string, enabled = true) {
  return useQuery({
    queryKey: reportsQueryKeys.vendorScorecard({ dateFrom, dateTo }),
    queryFn: () => fetchVendorScorecard({ dateFrom, dateTo }),
    enabled: enabled && Boolean(dateFrom && dateTo),
  })
}

export function useVendorReturnPendingQuery(minDays?: string) {
  return useQuery({
    queryKey: reportsQueryKeys.vendorReturns(minDays),
    queryFn: () => fetchVendorReturnPending({ minDays }),
  })
}

export function useLabPendingQuery(storeId: string, enabled = true) {
  return useQuery({
    queryKey: reportsQueryKeys.labPending(storeId),
    queryFn: () => fetchLabPending({ storeId }),
    enabled: enabled && Boolean(storeId),
  })
}

export function useLabDelayQuery(params: {
  storeId: string
  dateFrom: string
  dateTo: string
  enabled?: boolean
}) {
  const { storeId, dateFrom, dateTo, enabled = true } = params
  return useQuery({
    queryKey: reportsQueryKeys.labDelay({ storeId, dateFrom, dateTo }),
    queryFn: () => fetchLabDelay({ storeId, dateFrom, dateTo }),
    enabled: enabled && Boolean(storeId && dateFrom && dateTo),
  })
}

export function useLabQCQuery(params: {
  storeId: string
  dateFrom: string
  dateTo: string
  enabled?: boolean
}) {
  const { storeId, dateFrom, dateTo, enabled = true } = params
  return useQuery({
    queryKey: reportsQueryKeys.labQc({ storeId, dateFrom, dateTo }),
    queryFn: () => fetchLabQCRejections({ storeId, dateFrom, dateTo }),
    enabled: enabled && Boolean(storeId && dateFrom && dateTo),
  })
}

export function useLabBreakageValueQuery(params: {
  storeId: string
  dateFrom: string
  dateTo: string
  enabled?: boolean
}) {
  const { storeId, dateFrom, dateTo, enabled = true } = params
  return useQuery({
    queryKey: reportsQueryKeys.labBreakage({ storeId, dateFrom, dateTo }),
    queryFn: () => fetchLabBreakageValue({ storeId, dateFrom, dateTo }),
    enabled: enabled && Boolean(storeId && dateFrom && dateTo),
  })
}

export function useGstLiabilityQuery(month: string, enabled = true) {
  return useQuery({
    queryKey: reportsQueryKeys.gst(month),
    queryFn: () => fetchGstLiability({ month }),
    enabled: enabled && Boolean(month),
  })
}

export function usePLStatementQuery(month: string, enabled = true) {
  return useQuery({
    queryKey: reportsQueryKeys.pl(month),
    queryFn: () => fetchPLStatement({ month }),
    enabled: enabled && Boolean(month),
  })
}

export function useAttendancePayrollQuery(storeId: string, month: string, enabled = true) {
  return useQuery({
    queryKey: reportsQueryKeys.attendancePayroll(storeId, month),
    queryFn: () => fetchAttendancePayroll({ storeId, month }),
    enabled: enabled && Boolean(storeId && month),
  })
}

export function useJTSProductivityQuery(storeId: string, month: string, enabled = true) {
  return useQuery({
    queryKey: reportsQueryKeys.jtsProductivity(storeId, month),
    queryFn: () => fetchJTSProductivity({ storeId, month }),
    enabled: enabled && Boolean(storeId && month),
  })
}

export function useTechnicianBreakageQuery(storeId: string, month: string, enabled = true) {
  return useQuery({
    queryKey: reportsQueryKeys.techBreakage(storeId, month),
    queryFn: () => fetchTechnicianBreakage({ storeId, month }),
    enabled: enabled && Boolean(storeId && month),
  })
}

export function useDeadStockJtsMutation() {
  return useMutation({
    mutationFn: createDeadStockJtsTask,
  })
}

export function useLabQcJtsMutation() {
  return useMutation({
    mutationFn: createLabQcConcernTask,
  })
}

/** Prefer completing the linked JTS task; otherwise call analytics resolve. */
export function useVendorReturnResolveMutation() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ returnId, jtsTaskId }: { returnId: string; jtsTaskId?: string | null }) => {
      if (jtsTaskId) {
        await completeJtsTask(jtsTaskId, 'Resolved from vendor returns report')
      } else {
        await resolveVendorReturnPending(returnId)
      }
    },
    onSettled: () => {
      void qc.invalidateQueries({
        predicate: (q) => Array.isArray(q.queryKey) && q.queryKey[0] === 'reports' && q.queryKey[1] === 'vendor',
      })
    },
  })
}

export function useLabTrainingJtsMutation() {
  return useMutation({
    mutationFn: createLabTrainingJtsTask,
  })
}
