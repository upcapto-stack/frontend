'use client'

import { useState, useEffect, useCallback } from 'react'
import { apiClient } from '@etelios/shared'

export interface EmployeeOption {
  code: string
  name: string
  department?: string
}

export interface UseEmployeesListResult {
  employees: EmployeeOption[]
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
}

/**
 * Fetches employees list for dropdowns (e.g. payroll/salaries/add, benefits/enroll).
 */
export function useEmployeesList(enabled = true, limit = 100): UseEmployeesListResult {
  const [employees, setEmployees] = useState<EmployeeOption[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const refetch = useCallback(async () => {
    if (!enabled) return
    setLoading(true)
    setError(null)
    try {
      const response = await apiClient.get('/api/hr/employees', {
        params: { limit },
      })
      const result = response.data
      const data = Array.isArray(result) ? result : (result?.data ?? [])
      setEmployees(
        data.map((emp: any) => ({
          code: emp.code || emp.employeeCode,
          name: emp.name || emp.employeeName,
          department: emp.department,
        }))
      )
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)))
      setEmployees([])
    } finally {
      setLoading(false)
    }
  }, [enabled, limit])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { employees, loading, error, refetch }
}
