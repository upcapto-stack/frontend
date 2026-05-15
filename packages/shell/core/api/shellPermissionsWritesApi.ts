/** Shell `/admin/permissions` — BFF writes (overrides, reset, escalation preview). */

import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import {
  logPermissionApi,
  readErrorCode,
  readErrorMessage,
  type ApiErrorPayload,
} from '@/core/api/shellPermissionsModel'

export type EscalationPreviewBody = {
  custom_permissions: string[]
  permission_denials: string[]
}

export type EscalationPreviewSummary = {
  allowed: boolean
  blockingPermission: string | null
  added: string[]
  removed: string[]
}

export type OverridesWriteBody = {
  custom_permissions: string[]
  permission_denials: string[]
}

export function permissionOverridesIfMatch(
  etag: string | null,
  permissionRevision: number | null
): string | undefined {
  if (etag) return etag
  if (permissionRevision != null) return `W/"permrev-${permissionRevision}"`
  return undefined
}

function overridesEndpoint(userId: string): string {
  return `/api/permission/user/${encodeURIComponent(userId)}/overrides`
}

function resetEndpoint(userId: string): string {
  return `/api/permission/user/${encodeURIComponent(userId)}/reset`
}

function escalationPreviewEndpoint(userId: string): string {
  return `/api/permission/user/${encodeURIComponent(userId)}/escalation-preview`
}

export function throwPermissionWriteHttpError(
  context: string,
  endpoint: string,
  status: number,
  payload: ApiErrorPayload
): never {
  if (status === 401) throw new Error('Session expired. Please login again.')
  if (status === 403 && readErrorCode(payload) === 'TENANT_MISMATCH') {
    throw new Error('Tenant mismatch detected. Please re-login with correct tenant.')
  }
  logPermissionApi(context, endpoint, status, payload)
  throw new Error(readErrorMessage(payload, `Request failed (${status})`))
}

export async function postEscalationPreview(
  userId: string,
  body: EscalationPreviewBody
): Promise<EscalationPreviewSummary> {
  const endpoint = escalationPreviewEndpoint(userId)
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getBrowserApiHeaders(),
    },
    credentials: 'include',
    body: JSON.stringify(body),
  })
  const payload = (await res.json().catch(() => ({}))) as ApiErrorPayload
  if (!res.ok) {
    throw new Error(readErrorMessage(payload, `Preview failed (${res.status})`))
  }
  const envelope = payload as Record<string, unknown>
  const root = (envelope?.data ?? envelope) as Record<string, unknown>
  return {
    allowed: root?.allowed !== false,
    blockingPermission:
      typeof root?.blockingPermission === 'string' && root.blockingPermission ? root.blockingPermission : null,
    added: Array.isArray(root?.added) ? (root.added as string[]) : [],
    removed: Array.isArray(root?.removed) ? (root.removed as string[]) : [],
  }
}

export async function patchPermissionUserOverrides(
  userId: string,
  body: OverridesWriteBody,
  ifMatch: string | undefined
): Promise<{ status: number; payload: ApiErrorPayload }> {
  const endpoint = overridesEndpoint(userId)
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...getBrowserApiHeaders(),
  }
  if (ifMatch) headers['If-Match'] = ifMatch
  const res = await fetch(endpoint, {
    method: 'PATCH',
    headers,
    credentials: 'include',
    body: JSON.stringify(body),
  })
  const payload = (await res.json().catch(() => ({}))) as ApiErrorPayload
  return { status: res.status, payload }
}

export async function postPermissionUserReset(
  userId: string,
  ifMatch: string | undefined
): Promise<{ status: number; payload: ApiErrorPayload }> {
  const endpoint = resetEndpoint(userId)
  const headers: Record<string, string> = { ...getBrowserApiHeaders() }
  if (ifMatch) headers['If-Match'] = ifMatch
  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    credentials: 'include',
  })
  const payload = (await res.json().catch(() => ({}))) as ApiErrorPayload
  return { status: res.status, payload }
}

export type OverridesPatchOutcome =
  | { kind: 'success' }
  | { kind: 'revision_conflict'; payload: ApiErrorPayload }

export function interpretOverridesPatchResponse(
  context: string,
  endpoint: string,
  status: number,
  payload: ApiErrorPayload
): OverridesPatchOutcome {
  if (status === 412) {
    logPermissionApi(context, endpoint, status, payload)
    return { kind: 'revision_conflict', payload }
  }
  if (!status || status < 200 || status >= 300) {
    throwPermissionWriteHttpError(context, endpoint, status, payload)
  }
  return { kind: 'success' }
}

export type ResetOverridesOutcome =
  | { kind: 'success' }
  | { kind: 'revision_conflict'; payload: ApiErrorPayload }

export function interpretResetOverridesResponse(
  context: string,
  endpoint: string,
  status: number,
  payload: ApiErrorPayload
): ResetOverridesOutcome {
  if (status === 412) {
    logPermissionApi(context, endpoint, status, payload)
    return { kind: 'revision_conflict', payload }
  }
  if (status >= 200 && status < 300) {
    return { kind: 'success' }
  }
  throwPermissionWriteHttpError(context, endpoint, status, payload)
}
