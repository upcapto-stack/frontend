/** GET `/api/statutory/my-documents` — same import path and handling as `app/hr/documents/page.tsx`. */
export async function fetchMyDocuments(): Promise<unknown[]> {
  const { apiClient } = await import('@etelios/shared/lib/api-client')
  const response = await apiClient.get('/api/statutory/my-documents')
  return Array.isArray(response.data) ? response.data : []
}
