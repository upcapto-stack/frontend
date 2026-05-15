import { apiClient } from '@etelios/shared'

export async function fetchHrStoreById(storeId: string): Promise<unknown> {
  const response = await apiClient.get(`/api/hr/stores/${storeId}`)
  return response.data
}
