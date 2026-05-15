import { apiClient } from '@etelios/shared'

export async function fetchAppSettings(): Promise<unknown> {
  const response = await apiClient.get('/api/settings')
  return response.data
}

export async function fetchAppSettingsCategory(category: string): Promise<unknown> {
  const response = await apiClient.get('/api/settings', { params: { category } })
  return response.data
}

export async function fetchBranches(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/branches', { params })
  return response.data
}
