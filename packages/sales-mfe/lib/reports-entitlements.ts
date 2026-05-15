/**
 * Enterprise plan gates for P&amp;L-backed reports (same rules as financial-mfe).
 */
type JwtPayload = {
  entitlements?: { flags?: { gstEngine?: boolean; plReports?: boolean } }
}

function decodeJwtPayload(token: string): JwtPayload | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3 || !parts[1]) return null
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const pad = base64.length % 4
    const padded = pad ? base64 + '='.repeat(4 - pad) : base64
    const json = decodeURIComponent(
      atob(padded)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(json) as JwtPayload
  } catch {
    return null
  }
}

export function canViewPLReports(token: string | null): boolean {
  if (process.env.NEXT_PUBLIC_REPORTS_FORCE_ENTERPRISE_FEATURES === 'true') return true
  if (!token) return false
  const p = decodeJwtPayload(token)
  if (!p) return false
  const flags = p.entitlements?.flags
  if (process.env.NODE_ENV === 'development') {
    if (flags?.plReports === false && flags?.gstEngine === false) return false
    if (p.entitlements == null || flags == null) return true
  }
  return flags?.plReports === true || flags?.gstEngine === true
}
