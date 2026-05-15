import { apiClient } from '@etelios/shared'

export async function fetchBenefitsStats(): Promise<unknown> {
  const response = await apiClient.get('/api/benefits/stats')
  return response.data
}

export async function fetchBenefitsActivity(): Promise<unknown> {
  const response = await apiClient.get('/api/benefits/activity')
  return response.data
}

export async function fetchBenefitsPendingTasks(): Promise<unknown> {
  const response = await apiClient.get('/api/benefits/pending-tasks')
  return response.data
}

export async function fetchBenefitsAnalytics(): Promise<unknown> {
  const response = await apiClient.get('/api/benefits/analytics')
  return response.data
}

export async function fetchBenefitsEnrollment(): Promise<unknown> {
  const response = await apiClient.get('/api/benefits/enrollment')
  return response.data
}

export async function fetchBenefitsHomePageBundle(): Promise<{
  stats: unknown
  activity: unknown
  tasks: unknown
}> {
  const [statsResponse, activityResponse, tasksResponse] = await Promise.all([
    apiClient.get('/api/benefits/stats'),
    apiClient.get('/api/benefits/activity'),
    apiClient.get('/api/benefits/pending-tasks'),
  ])
  return {
    stats: statsResponse.data,
    activity: activityResponse.data,
    tasks: tasksResponse.data,
  }
}
