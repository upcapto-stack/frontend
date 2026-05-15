import { apiClient } from '@etelios/shared'

export async function fetchTransfersList(params: Record<string, string>): Promise<unknown> {
  const response = await apiClient.get('/api/transfers', { params })
  return response.data
}
