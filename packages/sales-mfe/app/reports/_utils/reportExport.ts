import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { salesMfeApiUrl } from '@/lib/sales-mfe-base-path'

function triggerDownload(blob: Blob, filename: string) {
  const href = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = href
  a.download = filename
  a.click()
  URL.revokeObjectURL(href)
}

export async function downloadReportCsv(
  path: string,
  params: Record<string, string>,
  filenameBase: string
): Promise<void> {
  const sp = new URLSearchParams({ ...params, export: 'csv' })
  const url = salesMfeApiUrl(`${path}?${sp.toString()}`)
  const res = await fetchWithBrowserAuth(url)
  if (!res.ok) {
    const raw = await res.text().catch(() => '')
    let msg = `CSV export failed (HTTP ${res.status})`
    try {
      const j = JSON.parse(raw) as { message?: string }
      if (j?.message) msg = j.message
    } catch {
      if (raw?.trim()) msg = `${msg}: ${raw.trim().slice(0, 200)}`
    }
    throw new Error(msg)
  }
  const blob = await res.blob()
  triggerDownload(blob, `${filenameBase}-${new Date().toISOString().split('T')[0]}.csv`)
}
