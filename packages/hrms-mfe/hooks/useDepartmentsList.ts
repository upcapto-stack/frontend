'use client'

import { useState, useEffect, useCallback } from 'react'
import { apiClient } from '@etelios/shared'
import { AxiosError } from 'axios'

const DEFAULT_PARAMS = { limit: 200, page: 1 }

export interface UseDepartmentsListResult {
  departments: any[]
  loading: boolean
  error: AxiosError | null
  accessError: string | null
  refetch: () => Promise<void>
}

/**
 * Single source of truth for fetching departments list.
 * Use across hr/departments, step2, and any page that needs the full list.
 */
export function useDepartmentsList(enabled = true): UseDepartmentsListResult {
  const [departments, setDepartments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<AxiosError | null>(null)
  const [accessError, setAccessError] = useState<string | null>(null)

  const refetch = useCallback(async () => {
    if (!enabled) return
    setLoading(true)
    setAccessError(null)
    setError(null)
    try {
      const response = await apiClient.get('/api/hr/departments', {
        params: DEFAULT_PARAMS,
      })
      const result = response.data
      const deptData = Array.isArray(result) ? result : (result?.data ?? [])
      setDepartments(deptData)
    } catch (err) {
      const axiosErr = err as AxiosError<{ error?: string; message?: string }>
      const status = axiosErr.response?.status
      const errData = axiosErr.response?.data
      if (status === 403) {
        setAccessError(errData?.message || errData?.error || 'You don’t have permission to view departments.')
        setDepartments([])
      } else {
        setError(axiosErr)
        setDepartments([])
      }
    } finally {
      setLoading(false)
    }
  }, [enabled])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { departments, loading, error, accessError, refetch }
}
