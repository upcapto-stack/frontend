'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '@etelios/shared/hooks/useAuth'

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL ?? '').replace(/\/+$/, '')

function useReportData<T>(endpoint: string, params: Record<string, string>, enabled = true) {
  const { token, user, isReady } = useAuth()
  const tenantId = user?.tenantId ?? ''
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const paramKey = useMemo(() => JSON.stringify(params), [params])

  const fetchData = useCallback(async () => {
    if (!enabled || !isReady || !token || !tenantId) return
    setLoading(true)
    setError(null)
    try {
      const qs = new URLSearchParams(
        Object.fromEntries(Object.entries(params).filter(([, v]) => Boolean(v)))
      ).toString()
      if (!API_BASE) throw new Error('NEXT_PUBLIC_API_BASE_URL is not set')
      const res = await fetch(`${API_BASE}${endpoint}?${qs}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Tenant-Id': tenantId,
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(15_000),
      })
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string }
        throw new Error(body.message ?? `HTTP ${res.status}`)
      }
      const json = (await res.json()) as { data?: T }
      setData(json.data ?? null)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [endpoint, paramKey, token, tenantId, enabled, isReady])

  useEffect(() => {
    void fetchData()
  }, [fetchData])

  return { data, loading, error, refetch: fetchData }
}

export const SLA_HOURS: Record<string, number> = {
  rx_received: 8,
  sent_to_lab: 48,
  qc_check: 12,
  rework: 24,
  ready_dispatch: 4,
}

export interface LabPendingData {
  storeId: string
  generatedAt: string
  byStage: Record<string, { count: number; avgAgeHours: number; slaBreached: number }>
  totalPending: number
  totalSlaBreached: number
}

export interface LabDelayData {
  period: { from: string; to: string }
  byStage: Array<{
    stage: string
    totalOrders: number
    slaBreached: number
    slaBreachRate: number
    avgDelayHours: number
    maxDelayHours: number
  }>
  summary: {
    totalSlaBreaches: number
    overallBreachRate: number
    worstStage: string
    avgResolutionHours: number
  }
}

export interface QCRejectionsData {
  totalRejections: number
  rejectionRate: number
  byReason: Array<{ reason: string; count: number; percent: number }>
  byVendorLab: Array<{ labName: string; rejections: number; rate: number }>
}

export interface LabBreakageData {
  totalBreakages: number
  totalValue: number
  byType: Array<{ type: string; count: number; value: number }>
  byStaff: Array<{ employeeId: string; name: string; breakages: number; value: number }>
}

export function useLabPending(storeId: string) {
  return useReportData<LabPendingData>('/api/analytics/lab/pending', { storeId }, Boolean(storeId))
}

export function useLabDelay(storeId: string, dateFrom: string, dateTo: string) {
  return useReportData<LabDelayData>(
    '/api/analytics/lab/delay',
    { storeId, dateFrom, dateTo },
    Boolean(storeId) && Boolean(dateFrom) && Boolean(dateTo)
  )
}

export function useQCRejections(storeId: string, dateFrom: string, dateTo: string) {
  return useReportData<QCRejectionsData>(
    '/api/analytics/lab/qc-rejections',
    { storeId, dateFrom, dateTo },
    Boolean(storeId) && Boolean(dateFrom) && Boolean(dateTo)
  )
}

export function useLabBreakage(storeId: string, dateFrom: string, dateTo: string) {
  return useReportData<LabBreakageData>(
    '/api/analytics/lab/breakage-value',
    { storeId, dateFrom, dateTo },
    Boolean(storeId) && Boolean(dateFrom) && Boolean(dateTo)
  )
}
