import { describe, expect, it } from 'vitest'
import {
  coalesceEffectivePermissionStrings,
  effectivePermissionSet,
  hasAnyPermission,
  hasPermission,
  hasWildcard,
  legacyResourceActionPermissionAliases,
  normalizeRoutePathForRbac,
  parseEffectiveCodesFromJwtToken,
  parseEffectiveCodesFromPermissionPayload,
  parsePermRevFromPermissionPayload,
  routePermissionAliasesForPath,
  userCanAccessResourceAction,
  userCanAccessRouteByPermissions,
} from './permissions'

describe('parseEffectiveCodesFromPermissionPayload', () => {
  it('unwraps { data: { permissions } }', () => {
    expect(parseEffectiveCodesFromPermissionPayload({ data: { permissions: ['a', 'b', 'a'] } })).toEqual(['a', 'b'])
  })

  it('reads top-level permissions array', () => {
    expect(parseEffectiveCodesFromPermissionPayload({ permissions: ['x'] })).toEqual(['x'])
  })

  it('parses scope string into codes', () => {
    expect(parseEffectiveCodesFromPermissionPayload({ scope: ' alpha , beta  ' })).toEqual(['alpha', 'beta'])
  })

  it('returns null when no known keys', () => {
    expect(parseEffectiveCodesFromPermissionPayload({ other: [] })).toBeNull()
  })
})

describe('parsePermRevFromPermissionPayload', () => {
  it('reads permRev number', () => {
    expect(parsePermRevFromPermissionPayload({ permRev: 7 })).toBe(7)
  })

  it('coerces string rev', () => {
    expect(parsePermRevFromPermissionPayload({ permissionsRevision: '12' })).toBe(12)
  })
})

describe('parseEffectiveCodesFromJwtToken', () => {
  it('returns codes from synthetic JWT payload', () => {
    const payload = Buffer.from(JSON.stringify({ permissions: ['p1', 'p2'] })).toString('base64url')
    const token = `h.${payload}.s`
    expect(parseEffectiveCodesFromJwtToken(token)).toEqual(['p1', 'p2'])
  })

  it('returns null for empty token', () => {
    expect(parseEffectiveCodesFromJwtToken(null)).toBeNull()
  })
})

describe('hasPermission / hasWildcard / hasAnyPermission', () => {
  it('wildcard grants any code', () => {
    expect(hasPermission({ permissions: ['*'] }, 'anything')).toBe(true)
  })

  it('exact code match', () => {
    expect(hasPermission({ permissions: ['read_employees'] }, 'read_employees')).toBe(true)
    expect(hasPermission({ permissions: ['read_employees'] }, 'write_employees')).toBe(false)
  })

  it('hasAnyPermission', () => {
    expect(hasAnyPermission({ permissions: ['a', 'b'] }, ['z', 'b'])).toBe(true)
    expect(hasAnyPermission({ permissions: ['a'] }, [])).toBe(false)
  })

  it('effectivePermissionSet empty for missing', () => {
    expect([...effectivePermissionSet(null)]).toEqual([])
  })

  it('hasWildcard', () => {
    expect(hasWildcard(new Set(['**']))).toBe(true)
    expect(hasWildcard(new Set(['x']))).toBe(false)
  })
})

describe('userCanAccessResourceAction', () => {
  it('matches one of legacy aliases', () => {
    const ok = userCanAccessResourceAction({ permissions: ['read:employees'] }, 'employees', 'read')
    expect(ok).toBe(true)
  })

  it('denies without user', () => {
    expect(userCanAccessResourceAction(null, 'employees', 'read')).toBe(false)
  })
})

describe('legacyResourceActionPermissionAliases', () => {
  it('includes colon and slash forms', () => {
    const a = legacyResourceActionPermissionAliases('time-tracking', 'read')
    expect(a).toContain('read_time_tracking')
    expect(a).toContain('time-tracking:read')
  })
})

describe('normalizeRoutePathForRbac', () => {
  it('strips module prefix', () => {
    expect(normalizeRoutePathForRbac('/hrms/payroll')).toBe('/payroll')
  })

  it('handles full URL pathname', () => {
    expect(normalizeRoutePathForRbac('https://x.example/hrms/dashboard?q=1')).toBe('/dashboard')
  })
})

describe('routePermissionAliasesForPath', () => {
  it('adds hierarchical route codes', () => {
    const codes = routePermissionAliasesForPath('/a/b')
    expect(codes).toContain('route:/a/b')
    expect(codes).toContain('route:/a')
  })
})

describe('userCanAccessRouteByPermissions', () => {
  it('allows when user has matching route code', () => {
    expect(userCanAccessRouteByPermissions({ permissions: ['route:/settings'] }, '/hrms/settings')).toBe(true)
  })
})

describe('coalesceEffectivePermissionStrings', () => {
  it('flattens string permissions', () => {
    expect(coalesceEffectivePermissionStrings({ permissions: [' x ', 'y'] })).toEqual(['x', 'y'])
  })

  it('expands module/resource/actions objects', () => {
    const user = {
      permissions: [{ module: 'hr', resource: 'employees', actions: ['read'] }],
    }
    const out = coalesceEffectivePermissionStrings(user)
    expect(out.some((c) => c.includes('hr') && c.includes('employees'))).toBe(true)
  })
})
