import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import type { ShellDocument } from '@/core/api/shellDocumentsModel'

/**
 * Loads documents from same-origin BFF when available.
 * Returns an empty list if the route is missing or errors (current default until `/api/documents` ships).
 */
export async function fetchShellDocumentsList(): Promise<ShellDocument[]> {
  try {
    const res = await fetch('/api/documents', {
      credentials: 'include',
      headers: { ...getBrowserApiHeaders(), 'Content-Type': 'application/json' },
    })
    if (res.status === 404) return []
    if (!res.ok) return []
    const body = (await res.json().catch(() => ({}))) as { documents?: unknown }
    const docs = body.documents
    if (!Array.isArray(docs)) return []
    return docs.filter((d): d is ShellDocument => isShellDocumentRow(d))
  } catch {
    return []
  }
}

function isShellDocumentRow(d: unknown): d is ShellDocument {
  if (!d || typeof d !== 'object') return false
  const o = d as Record<string, unknown>
  return typeof o.id === 'string' && typeof o.name === 'string'
}
