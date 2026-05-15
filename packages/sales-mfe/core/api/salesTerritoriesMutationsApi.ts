import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'

export async function deleteSalesTerritory(territoryId: string): Promise<void> {
  const response = await fetchWithBrowserAuth(`/api/territories/${territoryId}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error(`Failed to delete territory: ${response.statusText}`)
  }
}
