/** Shell notification inbox — mark read (BFF). */

import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

export async function patchShellNotificationRead(notificationId: string): Promise<Response> {
  return fetch(`/api/v1/notifications/${encodeURIComponent(notificationId)}/read`, {
    method: 'PATCH',
    credentials: 'include',
    headers: { ...getBrowserApiHeaders() },
  })
}

export async function patchShellNotificationsReadAll(): Promise<Response> {
  return fetch('/api/v1/notifications/me/read-all', {
    method: 'PATCH',
    credentials: 'include',
    headers: { ...getBrowserApiHeaders() },
  })
}
