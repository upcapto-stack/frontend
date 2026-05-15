import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { shellJsonUpstreamHeaders } from '@/lib/shell-upstream-auth'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`

/** `${BACKEND_API_URL}/${path}` and `${API_BASE_URL}/api/${path}` — `path` must not start with `/`. */
export function shellBffBackendUrlPair(path: string): readonly [string, string] {
  const p = path.replace(/^\/+/, '')
  return [`${BACKEND_API_URL}/${p}`, `${API_BASE_URL}/api/${p}`] as const
}

export type ShellBffGetJsonRelayMessages = {
  unavailableLabel: string
  internalLabel: string
}

export type ShellBffJsonUnwrap = 'data-or-self' | 'data-nullish' | 'array-or-data'

export type ShellBffRelayJsonOptions = {
  extraHeaders?: Record<string, string>
  /** Full header base (e.g. `shellJsonUpstreamHeaders`). Merged with `extraHeaders`. */
  headersBase?: Record<string, string>
  timeoutMs?: number
  unwrap?: ShellBffJsonUnwrap
  /** When set, receives raw parsed JSON and becomes the response body (skips `unwrap`). */
  mapBody?: (data: unknown) => unknown
}

function buildRequestHeaders(
  request: NextRequest,
  opts?: Pick<ShellBffRelayJsonOptions, 'extraHeaders' | 'headersBase'>
): Record<string, string> {
  if (opts?.headersBase) {
    return { ...opts.headersBase, ...opts.extraHeaders }
  }
  const h: Record<string, string> = { 'Content-Type': 'application/json' }
  const auth = request.headers.get('authorization')
  if (auth) h.Authorization = auth
  return { ...h, ...opts?.extraHeaders }
}

function unwrapJson(data: unknown, mode: ShellBffJsonUnwrap): unknown {
  switch (mode) {
    case 'array-or-data':
      if (Array.isArray(data)) return data
      if (data && typeof data === 'object' && data !== null && 'data' in data) {
        const inner = (data as { data: unknown }).data
        return Array.isArray(inner) ? inner : []
      }
      return []
    case 'data-nullish':
      if (data && typeof data === 'object' && data !== null && 'data' in data) {
        return (data as { data: unknown }).data ?? data
      }
      return data
    case 'data-or-self':
    default:
      if (data && typeof data === 'object' && data !== null && 'data' in data) {
        return (data as { data: unknown }).data ?? data
      }
      return data
  }
}

/**
 * Tries each URL in order; returns the first **2xx** JSON response (unwrapped or mapped).
 */
export async function shellBffRelayGetJsonSequential(
  request: NextRequest,
  urls: readonly string[],
  messages: ShellBffGetJsonRelayMessages,
  options?: ShellBffRelayJsonOptions
): Promise<NextResponse> {
  const timeoutMs = options?.timeoutMs ?? 10_000
  const unwrapMode = options?.unwrap ?? 'data-or-self'
  try {
    for (const url of urls) {
      if (!url.startsWith('http')) continue
      try {
        const response = await fetch(url, {
          method: 'GET',
          headers: buildRequestHeaders(request, options),
          credentials: 'include',
          signal: AbortSignal.timeout(timeoutMs),
        })
        if (response.ok) {
          const raw: unknown = await response.json()
          const body = options?.mapBody ? options.mapBody(raw) : unwrapJson(raw, unwrapMode)
          return NextResponse.json(body)
        }
      } catch {
        continue
      }
    }
    return NextResponse.json(
      {
        success: false,
        error: messages.unavailableLabel,
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: messages.internalLabel, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * Tries two canonical backend URL shapes (with/without `/api` on base) and returns the first **2xx** JSON body.
 */
export async function shellBffRelayGetJsonTwoCandidates(
  request: NextRequest,
  path: string,
  messages: ShellBffGetJsonRelayMessages,
  options?: ShellBffRelayJsonOptions
): Promise<NextResponse> {
  return shellBffRelayGetJsonSequential(request, [...shellBffBackendUrlPair(path)], messages, options)
}

/** Four-way probe used by `/api/dashboard/{role}` BFF routes. */
export function shellBffDashboardRoleUrls(roleSlug: string): readonly string[] {
  const s = roleSlug.replace(/^\/+/, '')
  return [
    `${BACKEND_API_URL}/dashboard/${s}`,
    `${API_BASE_URL}/api/dashboard/${s}`,
    `${BACKEND_API_URL}/${s}/dashboard`,
    `${API_BASE_URL}/api/${s}/dashboard`,
  ] as const
}

export async function shellBffRelayGetDashboardRole(
  request: NextRequest,
  roleSlug: string,
  messages?: Partial<ShellBffGetJsonRelayMessages>
): Promise<NextResponse> {
  const slug = roleSlug.replace(/^\/+/, '')
  const resolved: ShellBffGetJsonRelayMessages = {
    unavailableLabel: messages?.unavailableLabel ?? `Failed to fetch ${slug} dashboard stats from backend`,
    internalLabel: messages?.internalLabel ?? `Failed to fetch ${slug} dashboard stats`,
  }
  return shellBffRelayGetJsonSequential(request, shellBffDashboardRoleUrls(slug), resolved, {
    unwrap: 'data-or-self',
    headersBase: shellJsonUpstreamHeaders(request),
  })
}

/** `/api/dashboard/hr` — forwards **Accept** + **Authorization** + **X-Tenant-Id** (JWT-first). */
export async function shellBffRelayGetDashboardHr(request: NextRequest): Promise<NextResponse> {
  return shellBffRelayGetJsonSequential(
    request,
    shellBffDashboardRoleUrls('hr'),
    {
      unavailableLabel: 'Failed to fetch hr dashboard stats from backend',
      internalLabel: 'Failed to fetch hr dashboard stats',
    },
    {
      headersBase: shellJsonUpstreamHeaders(request),
      extraHeaders: { Accept: 'application/json' },
      unwrap: 'data-nullish',
    }
  )
}

export function shellBffDashboardRecentActivitiesUrls(): readonly string[] {
  const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
  return [
    `${API_BASE_URL}${apiPrefix}/dashboard/recent-activities`,
    `${API_BASE_URL}${apiPrefix}/hr/dashboard/recent-activities`,
    `${API_BASE_URL}${apiPrefix}/activities/recent`,
    `${API_BASE_URL}/dashboard/recent-activities`,
  ] as const
}

export async function shellBffRelayDashboardRecentActivitiesGet(request: NextRequest): Promise<NextResponse> {
  return shellBffRelayGetJsonSequential(
    request,
    shellBffDashboardRecentActivitiesUrls(),
    {
      unavailableLabel: 'Failed to fetch recent activities from backend',
      internalLabel: 'Failed to fetch recent activities',
    },
    { unwrap: 'array-or-data', headersBase: shellJsonUpstreamHeaders(request) }
  )
}

export function shellBffDashboardTopSalesUrls(): readonly string[] {
  const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
  return [
    `${API_BASE_URL}${apiPrefix}/dashboard/top-sales`,
    `${API_BASE_URL}${apiPrefix}/hr/dashboard/top-sales`,
    `${API_BASE_URL}${apiPrefix}/sales/dashboard/top-sales`,
    `${API_BASE_URL}/dashboard/top-sales`,
  ] as const
}

export async function shellBffRelayDashboardTopSalesGet(request: NextRequest): Promise<NextResponse> {
  return shellBffRelayGetJsonSequential(
    request,
    shellBffDashboardTopSalesUrls(),
    {
      unavailableLabel: 'Failed to fetch top sales from backend',
      internalLabel: 'Failed to fetch top sales',
    },
    { unwrap: 'array-or-data', headersBase: shellJsonUpstreamHeaders(request) }
  )
}

export function shellBffUserPermissionsProbeUrls(): readonly string[] {
  return [
    `${BACKEND_API_URL}/user/permissions`,
    `${API_BASE_URL}/api/user/permissions`,
    `${BACKEND_API_URL}/auth/permissions`,
    `${API_BASE_URL}/api/auth/permissions`,
    `${BACKEND_API_URL}/users/permissions`,
    `${API_BASE_URL}/api/users/permissions`,
  ] as const
}

/**
 * **PUT** / **POST** / **PATCH** with JSON body — tries each URL; first **2xx** wins.
 */
export async function shellBffRelayWriteJsonSequential(
  request: NextRequest,
  method: 'PUT' | 'POST' | 'PATCH',
  urls: readonly string[],
  body: unknown,
  messages: ShellBffGetJsonRelayMessages,
  options?: ShellBffRelayJsonOptions & { mapOkBody?: (data: unknown) => unknown }
): Promise<NextResponse> {
  const timeoutMs = options?.timeoutMs ?? 15_000
  const serialized = JSON.stringify(body ?? {})
  try {
    for (const url of urls) {
      if (!url.startsWith('http')) continue
      try {
        const response = await fetch(url, {
          method,
          headers: buildRequestHeaders(request, options),
          body: serialized,
          credentials: 'include',
          signal: AbortSignal.timeout(timeoutMs),
        })
        if (response.ok) {
          const data: unknown = await response.json().catch(() => ({}))
          const out = options?.mapOkBody ? options.mapOkBody(data) : unwrapJson(data, 'data-or-self')
          return NextResponse.json(out)
        }
      } catch {
        continue
      }
    }
    return NextResponse.json(
      {
        success: false,
        error: messages.unavailableLabel,
        message: 'Backend API is unavailable. Please try again later.',
      },
      { status: 503 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: messages.internalLabel, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
