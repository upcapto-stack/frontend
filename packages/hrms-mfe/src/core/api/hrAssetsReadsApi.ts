import { apiClient } from '@etelios/shared'

export async function fetchHrAssets(): Promise<unknown> {
  const response = await apiClient.get('/api/hr/assets')
  return response.data
}
