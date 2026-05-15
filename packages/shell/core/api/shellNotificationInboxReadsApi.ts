/** Shell notification inbox — merge multiple BFF paths into one normalized list. */

import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  category: 'order' | 'customer' | 'inventory' | 'system' | 'finance' | 'employee' | 'sales' | 'general'
  title: string
  message: string
  timestamp: string
  read: boolean
  actionable?: boolean
  actionLabel?: string
  actionUrl?: string
  metadata?: Record<string, unknown>
}

/**
 * Primary inbox: always `/v1/notifications/me`.
 * Extra list/admin URLs caused empty UI for some tenants (403/404/non-JSON) — merge is opt-in.
 * - `NEXT_PUBLIC_NOTIFICATION_INBOX_MERGE_ALL=true` → also tries list + admin feeds
 * - `NEXT_PUBLIC_NOTIFICATION_INBOX_EXTRAS` → comma-separated paths
 */
export function getInboxApiUrls(): string[] {
  const primary = '/api/v1/notifications/me?limit=50'
  const mergeAll = process.env.NEXT_PUBLIC_NOTIFICATION_INBOX_MERGE_ALL === 'true'
  const secondary = mergeAll
    ? ['/api/v1/notifications?limit=50', '/api/admin/notifications?limit=30']
    : []
  const extra =
    typeof process !== 'undefined' && process.env.NEXT_PUBLIC_NOTIFICATION_INBOX_EXTRAS
      ? process.env.NEXT_PUBLIC_NOTIFICATION_INBOX_EXTRAS.split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : []
  return [...new Set([primary, ...secondary, ...extra])]
}

export async function fetchNotificationsFromUrl(url: string): Promise<Notification[]> {
  try {
    const res = await fetch(url, {
      credentials: 'include',
      headers: { ...getBrowserApiHeaders() },
    })
    if (!res.ok) return []
    const text = await res.text()
    if (!text.trim()) return []
    let json: unknown
    try {
      json = JSON.parse(text) as unknown
    } catch {
      return []
    }
    return normalizeApiNotifications(json)
  } catch {
    return []
  }
}

export function mergeInboxDeduped(sources: Notification[][]): Notification[] {
  const byId = new Map<string, Notification>()
  for (const list of sources) {
    for (const n of list) {
      if (!byId.has(n.id)) {
        byId.set(n.id, n)
      }
    }
  }
  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )
}

function mapApiSeverityToType(raw: unknown): Notification['type'] {
  const s = String(raw ?? '').toLowerCase()
  if (s.includes('error') || s.includes('fail') || s.includes('critical')) return 'error'
  if (s.includes('warn')) return 'warning'
  if (s.includes('success')) return 'success'
  return 'info'
}

function mapApiCategory(raw: unknown): Notification['category'] {
  const s = String(raw ?? 'general').toLowerCase()
  if (s.includes('hr') || s.includes('employee') || s.includes('leave') || s.includes('attendance'))
    return 'employee'
  if (s.includes('sales') || s.includes('order') || s.includes('pos')) return 'sales'
  if (s.includes('inventory') || s.includes('stock') || s.includes('warehouse')) return 'inventory'
  if (s.includes('finance') || s.includes('payroll') || s.includes('invoice') || s.includes('ledger'))
    return 'finance'
  if (s.includes('customer') || s.includes('crm')) return 'customer'
  if (s.includes('system') || s.includes('jts') || s.includes('task') || s.includes('module')) return 'system'
  const allowed: Notification['category'][] = [
    'order',
    'customer',
    'inventory',
    'system',
    'finance',
    'employee',
    'sales',
    'general',
  ]
  return (allowed.includes(s as Notification['category']) ? s : 'general') as Notification['category']
}

export function normalizeApiNotifications(payload: unknown): Notification[] {
  const rawList: unknown[] = (() => {
    if (Array.isArray(payload)) return payload
    if (!payload || typeof payload !== 'object') return []
    const p = payload as Record<string, unknown>
    if (Array.isArray(p.data)) return p.data
    if (Array.isArray(p.notifications)) return p.notifications
    if (Array.isArray(p.items)) return p.items
    if (Array.isArray(p.results)) return p.results
    if (Array.isArray(p.records)) return p.records
    if (Array.isArray(p.rows)) return p.rows
    const inner = p.data
    if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
      const d = inner as Record<string, unknown>
      if (Array.isArray(d.items)) return d.items
      if (Array.isArray(d.notifications)) return d.notifications
      if (Array.isArray(d.data)) return d.data
      if (Array.isArray(d.records)) return d.records
      if (Array.isArray(d.list)) return d.list
      const dd = d.data
      if (dd && typeof dd === 'object' && !Array.isArray(dd)) {
        const o = dd as Record<string, unknown>
        if (Array.isArray(o.items)) return o.items
        if (Array.isArray(o.notifications)) return o.notifications
      }
    }
    return []
  })()

  return rawList.map((raw, index) => {
    const r = raw as Record<string, unknown>
    const id = String(r.id ?? r._id ?? `api-${index}`)
    const ts =
      typeof r.createdAt === 'string'
        ? r.createdAt
        : typeof r.timestamp === 'string'
          ? r.timestamp
          : typeof r.updatedAt === 'string'
            ? r.updatedAt
            : new Date().toISOString()
    return {
      id,
      type: mapApiSeverityToType(r.type ?? r.severity ?? r.level),
      category: mapApiCategory(r.category ?? r.module ?? r.scope ?? r.channel ?? r.source ?? r.domain),
      title: String(r.title ?? r.subject ?? 'Notification'),
      message: String(r.message ?? r.body ?? r.content ?? r.description ?? ''),
      timestamp: ts,
      read: Boolean(r.read ?? r.isRead ?? r.readAt),
      actionable: Boolean(
        r.actionUrl ??
          (typeof r.action === 'object' &&
            r.action !== null &&
            'url' in r.action &&
            typeof (r.action as { url?: string }).url === 'string')
      ),
      actionLabel: typeof r.actionLabel === 'string' ? r.actionLabel : undefined,
      actionUrl: typeof r.actionUrl === 'string' ? r.actionUrl : undefined,
      metadata: r,
    }
  })
}

/** Fetches all configured inbox URLs, merges, dedupes, and caps length. */
export async function fetchMergedNotificationInbox(maxNotifications: number): Promise<Notification[]> {
  const urls = getInboxApiUrls()
  const batches = await Promise.all(urls.map((u) => fetchNotificationsFromUrl(u).catch(() => [] as Notification[])))
  return mergeInboxDeduped(batches).slice(0, maxNotifications)
}
