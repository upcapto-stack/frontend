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

export interface VendorScorecardData {
  period: { from: string; to: string }
  vendors: Array<{
    vendorId: string
    vendorName: string
    totalOrders: number
    onTimeDelivery: number
    onTimeRate: number
    avgDeliveryDays: number
    qualityRejections: number
    returnCount: number
    totalOrderValue: number
    score: number
    grade: string
    trend: 'improving' | 'stable' | 'worsening'
  }>
}

export interface VendorReturnsPendingData {
  totalPending: number
  totalValuePending: number
  returns: Array<{
    returnId: string
    vendorId: string
    vendorName: string
    returnReason: string
    qty: number
    estimatedValue: number
    createdAt: string
    daysPending: number
    jtsTaskId: string
    jtsStatus: string
    urgency: 'high' | 'medium' | 'low'
  }>
}

export function useVendorScorecard(dateFrom: string, dateTo: string) {
  return useReportData<VendorScorecardData>(
    '/api/analytics/vendor/scorecard',
    { dateFrom, dateTo },
    Boolean(dateFrom) && Boolean(dateTo)
  )
}

export function useVendorReturnsPending(minDays = '7') {
  return useReportData<VendorReturnsPendingData>(
    '/api/analytics/vendor/return-pending',
    { minDays },
    true
  )
}
