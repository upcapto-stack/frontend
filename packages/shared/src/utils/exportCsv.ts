/**
 * Download a CSV export from an API that honours `export=csv` (same pattern as report BFFs).
 */
export async function downloadCSV(
  endpoint: string,
  params: Record<string, string>,
  filename: string,
  token: string,
  tenantId: string
): Promise<void> {
  const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? '').replace(/\/+$/, '')
  if (!apiBase) {
    throw new Error('NEXT_PUBLIC_API_BASE_URL is not configured')
  }
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const qs = new URLSearchParams({ ...params, export: 'csv' }).toString()
  const res = await fetch(`${apiBase}${path}?${qs}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'X-Tenant-Id': tenantId,
    },
  })
  if (!res.ok) {
    throw new Error('CSV export failed')
  }
  const blob = await res.blob()
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${filename}-${new Date().toISOString().split('T')[0]}.csv`
  a.click()
  URL.revokeObjectURL(url)
}
