import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import { financialMfeApiUrl } from '@/lib/financial-mfe-base-path'

function triggerDownload(blob: Blob, filename: string) {
  const href = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = href
  a.download = filename
  a.click()
  URL.revokeObjectURL(href)
}

function parseUpstreamErrorBody(status: number, text: string): string {
  const trimmed = text.trim()
  if (!trimmed) return `PDF export failed (HTTP ${status})`
  try {
    const j = JSON.parse(trimmed) as { message?: string; code?: string }
    if (typeof j.message === 'string' && j.message.length > 0) {
      let msg = j.message
      if (status === 404 && /not found|does not exist/i.test(msg)) {
        msg +=
          ' The financial API may not implement `export=pdf` yet — use CSV export or enable PDF when the route is available.'
      }
      return msg
    }
  } catch {
    /* plain text */
  }
  return trimmed.length > 280 ? `${trimmed.slice(0, 280)}…` : trimmed
}

/** Backend streams PDF when `export=pdf` is set (same pattern as CSV). */
export async function downloadReportPdf(
  path: string,
  params: Record<string, string>,
  filenameBase: string
): Promise<void> {
  const sp = new URLSearchParams({ ...params, export: 'pdf' })
  const url = financialMfeApiUrl(`${path}?${sp.toString()}`)
  const res = await fetchWithBrowserAuth(url)
  const buf = await res.arrayBuffer()
  if (!res.ok) {
    const text = new TextDecoder().decode(buf)
    throw new Error(parseUpstreamErrorBody(res.status, text))
  }
  const ct = res.headers.get('content-type') || 'application/pdf'
  const blob = new Blob([buf], { type: ct })
  triggerDownload(blob, `${filenameBase}-${new Date().toISOString().split('T')[0]}.pdf`)
}
