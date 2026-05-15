/** Shell auth UI forms — same-origin BFF calls (login, change-password). */

import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

export type ShellLoginFormBody = {
  email: string
  password: string
  rememberMe: boolean
  tenantId?: string
}

export async function postShellAuthLoginForm(body: ShellLoginFormBody): Promise<Response> {
  return fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    credentials: 'include',
  })
}

export type ShellChangePasswordBody = {
  currentPassword: string
  newPassword: string
}

export async function postShellAuthChangePassword(
  body: ShellChangePasswordBody,
  extraHeaders: HeadersInit
): Promise<Response> {
  return fetch('/api/auth/change-password', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
      ...extraHeaders,
    },
    credentials: 'include',
    body: JSON.stringify(body),
  })
}
