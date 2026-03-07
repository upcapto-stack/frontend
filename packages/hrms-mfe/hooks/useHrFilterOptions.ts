'use client'

import { useState, useEffect, useCallback } from 'react'
import { apiClient } from '@etelios/shared'

const LIMIT = 200
const PAGE = 1

export interface HrFilterOptions {
  departments: string[]
  stores: string[]
  managers: string[]
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

/**
 * Fetches HR filter options (departments, stores, managers) in a single parallel request.
 * Use when isAuthReady && tokenAvailable to avoid duplicate API calls across effects.
 */
export function useHrFilterOptions(enabled: boolean): HrFilterOptions {
  const [departments, setDepartments] = useState<string[]>(['All Departments'])
  const [stores, setStores] = useState<string[]>(['All Stores'])
  const [managers, setManagers] = useState<string[]>(['All Managers'])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const fetchOptions = useCallback(async () => {
    if (!enabled) return
    setIsLoading(true)
    setError(null)
    try {
      const [deptSettled, storesSettled, employeesSettled] = await Promise.allSettled([
        apiClient.get('/api/hr/departments', { params: { limit: LIMIT, page: PAGE } }),
        apiClient.get('/api/hr/stores', { params: { limit: LIMIT, page: PAGE } }),
        apiClient.get('/api/hr/employees', { params: { limit: LIMIT, page: PAGE } }),
      ])

      const deptRes = deptSettled.status === 'fulfilled' ? deptSettled.value : null
      const storesRes = storesSettled.status === 'fulfilled' ? storesSettled.value : null
      const employeesRes = employeesSettled.status === 'fulfilled' ? employeesSettled.value : null

      const is403 = (r: PromiseSettledResult<any>) => r.status === 'rejected' && (r.reason?.response?.status === 403)
      if (is403(deptSettled) || is403(storesSettled) || is403(employeesSettled)) {
        setError(null)
      } else if (deptSettled.status === 'rejected' || storesSettled.status === 'rejected' || employeesSettled.status === 'rejected') {
        const err = deptSettled.status === 'rejected' ? deptSettled.reason : storesSettled.status === 'rejected' ? storesSettled.reason : (employeesSettled as PromiseRejectedResult).reason
        setError(err instanceof Error ? err : new Error(String(err)))
        console.error('Error fetching HR filter options:', err)
      }

      const deptData = deptRes ? (Array.isArray(deptRes.data) ? deptRes.data : (deptRes.data as any)?.data ?? []) : []
      const storesData = storesRes ? (Array.isArray(storesRes.data) ? storesRes.data : (storesRes.data as any)?.data ?? []) : []
      const employeesData = employeesRes ? (Array.isArray(employeesRes.data) ? employeesRes.data : (employeesRes.data as any)?.data ?? []) : []

      setDepartments(['All Departments', ...(deptData as any[]).map((d: any) => d.name || d.code || '').filter(Boolean)])
      setStores(['All Stores', ...(storesData as any[]).map((s: any) => s.name || s.storeName || '').filter(Boolean)])

      const uniqueManagers = new Set<string>()
      ;(employeesData as any[]).forEach((emp: any) => {
        if (emp.reportingManager) uniqueManagers.add(emp.reportingManager)
        if (emp.roleFamily?.toLowerCase().includes('manager') || emp.designation?.toLowerCase().includes('manager')) {
          const name = emp.fullName || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || emp.name || ''
          if (name) uniqueManagers.add(name)
        }
      })
      setManagers(['All Managers', ...Array.from(uniqueManagers)])
    } catch (err) {
      const status = (err as any)?.response?.status
      if (status === 403) {
        setError(null)
      } else {
        setError(err instanceof Error ? err : new Error(String(err)))
        console.error('Error fetching HR filter options:', err)
      }
    } finally {
      setIsLoading(false)
    }
  }, [enabled])

  useEffect(() => {
    fetchOptions()
  }, [fetchOptions])

  return {
    departments,
    stores,
    managers,
    isLoading,
    error,
    refetch: fetchOptions,
  }
}
