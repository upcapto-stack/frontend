import { describe, expect, it } from 'vitest'
import { canAccess, getPermissionsForRole } from './rbac'

describe('rbac', () => {
  it('getPermissionsForRole is deprecated empty', () => {
    expect(getPermissionsForRole('admin')).toEqual([])
  })

  it('canAccess delegates to effective permissions', () => {
    expect(canAccess({ permissions: ['read:payroll'] }, 'payroll', 'read')).toBe(true)
    expect(canAccess({ permissions: ['read:payroll'] }, 'payroll', 'write')).toBe(false)
  })
})
