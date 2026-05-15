import { apiClient } from '@etelios/shared'

export async function fetchWorkdayConfig(): Promise<unknown> {
  const response = await apiClient.get('/api/workday/config')
  return response.data
}
