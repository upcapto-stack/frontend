import { apiClient } from '@etelios/shared'

export async function fetchHrPerformanceAnalytics(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/performance/analytics', { params })
  return response.data
}

export async function fetchHrPerformanceReviews(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/performance/reviews', { params })
  return response.data
}

export async function fetchHrPerformanceMeMetrics(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/performance/me/metrics', { params })
  return response.data
}

export async function fetchHrPerformanceMeTrends(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/performance/me/trends', { params })
  return response.data
}

export async function fetchHrPerformanceMePeers(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/hr/performance/me/peers', { params })
  return response.data
}

/** Parallel GETs for admin performance dashboard (same URLs/params as legacy page). */
export async function fetchPerformanceMeBundle(params: Record<string, string>): Promise<{
  metrics: unknown
  trends: unknown
  peers: unknown
}> {
  const [metrics, trends, peers] = await Promise.all([
    fetchHrPerformanceMeMetrics(params),
    fetchHrPerformanceMeTrends(params),
    fetchHrPerformanceMePeers(params),
  ])
  return { metrics, trends, peers }
}

export async function fetchPerformanceAdminDashboardBundle(reviewPeriod: string): Promise<{
  stats: unknown
  analytics: unknown
  reviews: unknown
  stores: unknown
}> {
  const [statsResponse, analyticsResponse, reviewsResponse, storesResponse] = await Promise.all([
    apiClient.get('/api/hrms/dashboard/stats'),
    apiClient.get('/api/hr/performance/analytics', { params: { reviewPeriod } }),
    apiClient.get('/api/hr/performance/reviews', { params: { status: 'active', limit: 1 } }),
    apiClient.get('/api/hr/stores', { params: { limit: 100 } }),
  ])
  return {
    stats: statsResponse.data,
    analytics: analyticsResponse.data,
    reviews: reviewsResponse.data,
    stores: storesResponse.data,
  }
}
