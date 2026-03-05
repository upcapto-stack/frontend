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
      const [deptRes, storesRes, employeesRes] = await Promise.all([
        apiClient.get('/api/hr/departments', { params: { limit: LIMIT, page: PAGE } }),
        apiClient.get('/api/hr/stores', { params: { limit: LIMIT, page: PAGE } }),
        apiClient.get('/api/hr/employees', { params: { limit: LIMIT, page: PAGE } }),
      ])

      const deptData = Array.isArray(deptRes.data) ? deptRes.data : (deptRes.data as any)?.data ?? []
      const storesData = Array.isArray(storesRes.data) ? storesRes.data : (storesRes.data as any)?.data ?? []
      const employeesData = Array.isArray(employeesRes.data) ? employeesRes.data : (employeesRes.data as any)?.data ?? []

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
      setError(err instanceof Error ? err : new Error(String(err)))
      console.error('Error fetching HR filter options:', err)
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
