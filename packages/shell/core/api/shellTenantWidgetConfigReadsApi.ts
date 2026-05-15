/** Tenant dashboard widget layout — BFF `GET /api/tenants/:id/widget-config`. */

import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import type { Layouts } from 'react-grid-layout'

export type ShellWidgetConfig = {
  layouts: Layouts
  hiddenWidgets: string[]
  widgetSettings: Record<string, unknown>
}

export async function fetchShellTenantWidgetConfig(tenantId: string): Promise<ShellWidgetConfig | null> {
  const id = tenantId.trim()
  if (!id) return null
  const res = await fetch(`/api/tenants/${encodeURIComponent(id)}/widget-config`, {
    credentials: 'include',
    headers: { ...getBrowserApiHeaders() },
  })
  if (!res.ok) return null
  const raw = (await res.json().catch(() => null)) as ShellWidgetConfig | null
  if (!raw || typeof raw !== 'object') return null
  return {
    layouts: (raw.layouts ?? {}) as Layouts,
    hiddenWidgets: Array.isArray(raw.hiddenWidgets) ? raw.hiddenWidgets : [],
    widgetSettings:
      raw.widgetSettings && typeof raw.widgetSettings === 'object' && !Array.isArray(raw.widgetSettings)
        ? (raw.widgetSettings as Record<string, unknown>)
        : {},
  }
}
