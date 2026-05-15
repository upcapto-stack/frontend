import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

export type ShellAuthMeUser = Record<string, unknown>

function pickString(...values: unknown[]): string {
  for (const v of values) {
    if (typeof v === 'string' && v.trim()) return v.trim()
  }
  return ''
}

export async function fetchShellAuthMeProfile(): Promise<ShellAuthMeUser> {
  const res = await fetch('/api/auth/me', {
    credentials: 'include',
    headers: { ...getBrowserApiHeaders() },
  })
  const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
  if (!res.ok) {
    throw new Error(pickString(body.message, body.error) || 'Failed to load profile')
  }
  const user = (body.data as Record<string, unknown> | undefined) || body
  return user as ShellAuthMeUser
}
