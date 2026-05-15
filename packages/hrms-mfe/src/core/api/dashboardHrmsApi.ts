import { apiClient } from '@etelios/shared'

export async function fetchHrmsDashboardStats(): Promise<unknown> {
  const statsResponse = await apiClient.get('/api/hrms/dashboard/stats', { timeout: 8000 })
  return statsResponse.data
}

export async function fetchHrmsDashboardRecentActivities(): Promise<unknown> {
  const activitiesResponse = await apiClient.get('/api/hrms/dashboard/recent-activities', { timeout: 8000 })
  return activitiesResponse.data
}

export async function fetchHrmsDashboardDepartments(): Promise<unknown> {
  const departmentsResponse = await apiClient.get('/api/hrms/dashboard/departments', { timeout: 8000 })
  return departmentsResponse.data
}

/** Parallel dashboard GETs with the same soft-fail behavior as `app/page.tsx`. */
export async function fetchHrmsDashboardBundle(): Promise<{
  stats: unknown
  activities: unknown
  departments: unknown
}> {
  const stats = await fetchHrmsDashboardStats().catch(() => null)
  let activities: unknown = []
  try {
    activities = await fetchHrmsDashboardRecentActivities()
  } catch {
    activities = []
  }
  let departments: unknown = []
  try {
    departments = await fetchHrmsDashboardDepartments()
  } catch {
    departments = []
  }
  return { stats, activities, departments }
}
