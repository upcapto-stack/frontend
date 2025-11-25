import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api'

// Generic API hook
export function useApi<T>(
  apiCall: () => Promise<T>,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await apiCall()
      setData(result)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
      console.error('API Error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, dependencies)

  return { data, loading, error, refetch: fetchData }
}

// Platform Metrics Hook - NO FALLBACK - Show real errors
export function usePlatformMetrics() {
  const { data, loading, error, refetch } = useApi(() => apiClient.getPlatformMetrics())
  
  // Return real data or null - don't hide errors with fallback
  return { data, loading, error, refetch }
}

// Tenants Hook - NO FALLBACK - Show real errors
export function useTenants(params?: { search?: string; status?: string; page?: number; limit?: number }) {
  const { data, loading, error, refetch } = useApi(
    () => apiClient.getTenants(params),
    [params?.search, params?.status, params?.page, params?.limit]
  )
  
  // Return real data or null - don't hide errors with fallback
  return { data, loading, error, refetch }
}

// Users Hook
export function useUsers(params?: { search?: string; role?: string; tenantId?: string; page?: number; limit?: number }) {
  return useApi(
    () => apiClient.getUsers(params),
    [params?.search, params?.role, params?.tenantId, params?.page, params?.limit]
  )
}

// System Alerts Hook - NO FALLBACK - Show real errors
export function useSystemAlerts() {
  const { data, loading, error, refetch } = useApi(() => apiClient.getSystemAlerts())
  
  // Return real data or null - don't hide errors with fallback
  return { data, loading, error, refetch }
}

// Recent Activities Hook - NO FALLBACK - Show real errors
export function useRecentActivities(limit: number = 10) {
  const { data, loading, error, refetch } = useApi(() => apiClient.getRecentActivities(limit), [limit])
  
  // Return real data or null - don't hide errors with fallback
  return { data, loading, error, refetch }
}

// Analytics Hook
export function useAnalytics(timeRange: string = '7d') {
  return useApi(() => apiClient.getAnalytics(timeRange), [timeRange])
}

// System Health Hook
export function useSystemHealth() {
  return useApi(() => apiClient.getSystemHealth())
}

// Billing Hook
export function useBilling(params?: { tenantId?: string; timeRange?: string }) {
  return useApi(
    () => apiClient.getBillingData(params),
    [params?.tenantId, params?.timeRange]
  )
}

// Security Metrics Hook
export function useSecurityMetrics() {
  return useApi(() => apiClient.getSecurityMetrics())
}

// Settings Hook
export function useSettings() {
  return useApi(() => apiClient.getSettings())
}
