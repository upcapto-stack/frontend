/**
 * Single source of truth for Shell BFF → real API (not the app origin or same logical origin).
 * Behind ALB+ECS + split DNS: Host may be internal; client-facing name is in X-Forwarded-Host / Forwarded.
 */

import type { NextRequest } from 'next/server'

const FORBIDDEN_BACKEND_EXACT_HOSTS = new Set(['app.etelios.com', 'www.app.etelios.com'])

export class BackendConfigError extends Error {
  constructor(
    message: string,
    public readonly code:
      | 'MISSING_BACKEND_URL'
      | 'INVALID_UPSTREAM_URL'
      | 'SELF_REFERENTIAL_UPSTREAM'
      | 'LOCALHOST_BACKEND_IN_PRODUCTION',
  ) {
    super(message)
    this.name = 'BackendConfigError'
  }
}

function isProductionNode(): boolean {
  return process.env.NODE_ENV === 'production'
}

/**
 * Normalizes a Host / pseudo-host (IPv4 `a:b`, IPv6 `[::1]:n`, or domain:port) PRESERVING port.
 * Port is significant for the self-referential check: shell on :3000 vs backend on :4000 are different
 * services on the same hostname and must NOT be treated as self-calls.
 */
export function hostHeaderToHost(host: string | null | undefined): string {
  if (!host) return ''
  const t = host.trim()
  if (!t) return ''
  const withScheme = t.includes('://') ? t : `https://${t}`
  try {
    return new URL(withScheme).host.toLowerCase()
  } catch {
    return t.toLowerCase()
  }
}

/**
 * Inbound “who am I as seen by the client / ALB?” — not only `Host` (can be private IP, internal FQDN, or ALB).
 * Returns hosts WITH port so the self-referential comparison stays symmetric.
 */
function collectRequestIdentityHosts(request: NextRequest): Set<string> {
  const out = new Set<string>()

  const addRaw = (raw: string | null) => {
    for (const part of (raw || '').split(',')) {
      const h = hostHeaderToHost(part)
      if (h) out.add(h)
    }
  }

  addRaw(request.headers.get('host'))
  // ALB: often preserves client host here when Host to target is internal; clients may not always set this.
  addRaw(request.headers.get('x-forwarded-host'))
  addRaw(request.headers.get('x-original-host'))
  // RFC 7239 (some proxies)
  const forwarded = request.headers.get('forwarded') || request.headers.get('Forwarded')
  if (forwarded) {
    for (const seg of forwarded.split(',')) {
      const m = /(?:^|;\s*)host=((?:[^";]+)|"[^"]+")/i.exec(seg.trim())
      if (m) {
        const v = m[1].trim().replace(/^"|"$/g, '')
        const h = hostHeaderToHost(v)
        if (h) out.add(h)
      }
    }
  }

  // Split DNS / private listener: if Host is only 10.x and nothing else matches, ops can set known public FQDNs to block same-origin mistakes.
  const extra = process.env.BFF_SAME_ORIGIN_CHECK_EXTRA_HOSTNAMES?.split(',') ?? []
  for (const p of extra) {
    const h = hostHeaderToHost(p.trim())
    if (h) out.add(h)
  }

  return out
}

function appendApiToBase(base: string): string {
  const b = base.replace(/\/+$/, '')
  if (!b) return ''
  return b.endsWith('/api') ? b : `${b}/api`
}

/**
 * Raw value from env (order preserved). No validation; may be empty.
 * Prefer {@link getBackendApiBaseForBffRequest} in Route Handlers.
 */
export function getBackendApiBaseUrl(): string {
  return (
    process.env.BACKEND_API_BASE_URL?.trim() ||
    process.env.INTERNAL_API_BASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_DEFAULT_BACKEND_URL?.trim() ||
    ''
  )
}

/**
 * Validates a non-empty backend base and optional request host (self-call / hairpin check).
 * For "missing" checks use {@link getBackendApiBaseForBffRequest} or validate env in prod only via {@link getBackendApiUrl}.
 * @throws BackendConfigError
 */
export function assertValidBackendBaseUrl(
  base: string,
  request?: NextRequest
): void {
  const trimmed = (base || '').trim()
  if (!trimmed) {
    if (isProductionNode()) {
      throw new BackendConfigError(
        'BACKEND_API_BASE_URL, INTERNAL_API_BASE_URL, NEXT_PUBLIC_API_BASE_URL, or NEXT_PUBLIC_DEFAULT_BACKEND_URL must be set',
        'MISSING_BACKEND_URL'
      )
    }
    return
  }

  let u: URL
  try {
    u = new URL(trimmed)
  } catch {
    throw new BackendConfigError('Backend base URL is not a valid absolute http(s) URL', 'INVALID_UPSTREAM_URL')
  }

  if (u.protocol !== 'http:' && u.protocol !== 'https:') {
    throw new BackendConfigError('Backend base URL must use http or https', 'INVALID_UPSTREAM_URL')
  }

  const hostname = u.hostname.toLowerCase()
  const hostWithPort = u.host.toLowerCase()
  if (FORBIDDEN_BACKEND_EXACT_HOSTS.has(hostname)) {
    throw new BackendConfigError(
      'Invalid upstream target: self-referential API call (backend host must not be the app host)',
      'SELF_REFERENTIAL_UPSTREAM'
    )
  }
  if (isProductionNode() && (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1')) {
    throw new BackendConfigError(
      'Localhost/loopback is not allowed as BFF backend base in production',
      'LOCALHOST_BACKEND_IN_PRODUCTION'
    )
  }
  if (request) {
    const identityHosts = collectRequestIdentityHosts(request)
    for (const id of identityHosts) {
      if (hostWithPort === id) {
        throw new BackendConfigError(
          'Invalid upstream target: self-referential API call (backend host must not match the shell request host / forwarded host, port included)',
          'SELF_REFERENTIAL_UPSTREAM'
        )
      }
    }
  }
}

/**
 * Resolves and validates backend for a BFF Route Handler. Use this for login and other critical POSTs.
 * Fails fast if the backend base is unset in any environment.
 */
export function getBackendApiBaseForBffRequest(request: NextRequest): { base: string; api: string } {
  const base = getBackendApiBaseUrl().trim()
  if (!base) {
    throw new BackendConfigError(
      'BACKEND_API_BASE_URL, INTERNAL_API_BASE_URL, NEXT_PUBLIC_API_BASE_URL, or NEXT_PUBLIC_DEFAULT_BACKEND_URL must be set',
      'MISSING_BACKEND_URL'
    )
  }
  assertValidBackendBaseUrl(base, request)
  return { base, api: appendApiToBase(base) }
}

/**
 * `/api` prefix for upstream (e.g. `https://api.example.com` → `https://api.example.com/api`).
 * In **production** validates env (no app host, no localhost) when base is non-empty.
 */
export function getBackendApiUrl(): string {
  const base = getBackendApiBaseUrl().trim()
  if (!base) {
    if (isProductionNode()) {
      assertValidBackendBaseUrl('')
    }
    return ''
  }
  if (isProductionNode()) {
    assertValidBackendBaseUrl(base)
  }
  return appendApiToBase(base)
}

/** @deprecated Use getBackendApiBaseUrl() */
export function getDefaultBackendAlbUrlForLegacy(): string {
  return getBackendApiBaseUrl()
}

export const DEFAULT_BACKEND_ALB_URL = getBackendApiBaseUrl()
export const API_BASE_URL = getBackendApiBaseUrl()
