import { apiRequest } from '@/lib/config/api-config'

export async function deleteInventoryItem(id: string): Promise<void> {
  await apiRequest(`/items/${id}`, { method: 'DELETE' })
}
