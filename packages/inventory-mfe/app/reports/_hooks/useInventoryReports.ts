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

export interface LensPowerStockData {
  storeId: string
  generatedAt: string
  powerGroups: Array<{
    sphRange: string
    cylRange: string
    items: Array<{
      lensMasterId: string
      brand: string
      model: string
      index: string
      sph: number
      cyl: number
      physicalQty: number
      reservedQty: number
      availableQty: number
      reorderLevel: number
      belowReorder: boolean
    }>
  }>
  summary: { totalSKUs: number; totalUnits: number; belowReorderCount: number; outOfStock: number }
}

export interface CLStockItem {
  clMasterId: string
  brand: string
  model: string
  modality: string
  baseCurve: number
  diameter: number
  power: number
  boxQty: number
  physicalBoxes: number
  availableBoxes: number
  reorderLevel: number
  belowReorder: boolean
}

export interface CLStockData {
  summary: { totalVariants: number; totalUnits: number; belowReorderCount: number }
  byModality: Record<string, CLStockItem[]>
}

export interface DeadStockData {
  generatedAt: string
  totalDeadStockValue: number
  currency: string
  items: Array<{
    lensMasterId: string
    brand: string
    model: string
    index: string
    sph: number
    cyl: number
    physicalQty: number
    lastSoldDate: string
    daysSinceLastSold: number
    estimatedCostPerUnit: number
    totalEstimatedValue: number
    deadStockReason: string
    suggestedAction: string
  }>
  byBrand: Record<string, { units: number; value: number }>
}

export interface AuditMismatchData {
  month: string
  storeId: string
  auditSessions: Array<{
    sessionId: string
    conductedBy: string
    auditDate: string
    totalScanned: number
    mismatches: Array<{
      lensMasterId: string
      brand: string
      model: string
      sph: number
      expectedQty: number
      scannedQty: number
      difference: number
      jtsTaskId?: string
      jtsStatus?: string
    }>
    mismatchCount: number
    mismatchValueINR: number
  }>
  summary: {
    totalSessions: number
    totalMismatches: number
    totalMismatchValue: number
    resolvedMismatches: number
    openMismatches: number
  }
}

export interface DamageReportData {
  summary: {
    totalEntries: number
    totalCost: number
    byFineDecision: Record<string, { count: number; value: number }>
    byType: Record<string, number>
  }
  entries: Array<{
    damageId: string
    date: string
    type: string
    productType: string
    qty: number
    estimatedCostPerUnit: number
    totalCost: number
    fineDecision: string
    fineAmount: number
    fineAppliedTo: string
    financePosted: boolean
    financeExpenseId: string
    reviewStatus: string
  }>
}

export function useLensPowerStock(filters: { storeId: string; brand?: string; index?: string }) {
  return useReportData<LensPowerStockData>(
    '/api/analytics/inventory/lens-power-stock',
    {
      storeId: filters.storeId,
      ...(filters.brand ? { brand: filters.brand } : {}),
      ...(filters.index ? { index: filters.index } : {}),
    },
    Boolean(filters.storeId)
  )
}

export function useCLStock(filters: { storeId: string; brand?: string; modality?: string }) {
  return useReportData<CLStockData>(
    '/api/analytics/inventory/cl-stock',
    {
      storeId: filters.storeId,
      ...(filters.brand ? { brand: filters.brand } : {}),
      ...(filters.modality ? { modality: filters.modality } : {}),
    },
    Boolean(filters.storeId)
  )
}

export function useDeadStock(storeId: string) {
  return useReportData<DeadStockData>('/api/analytics/inventory/dead-stock', { storeId }, Boolean(storeId))
}

export function useAuditMismatches(storeId: string, month: string) {
  return useReportData<AuditMismatchData>(
    '/api/analytics/inventory/audit-mismatches',
    { storeId, month },
    Boolean(storeId) && Boolean(month)
  )
}

export function useDamageReport(storeId: string, dateFrom: string, dateTo: string) {
  return useReportData<DamageReportData>(
    '/api/analytics/inventory/damage',
    { storeId, dateFrom, dateTo },
    Boolean(storeId) && Boolean(dateFrom) && Boolean(dateTo)
  )
}
