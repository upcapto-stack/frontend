import { describe, expect, it } from 'vitest'
import { normalizeTenantIdValue } from './tenant-resolver'

describe('normalizeTenantIdValue', () => {
  it('trims non-empty strings', () => {
    expect(normalizeTenantIdValue('  tid  ')).toBe('tid')
  })

  it('stringifies finite numbers', () => {
    expect(normalizeTenantIdValue(42)).toBe('42')
  })

  it('returns undefined for empty or invalid', () => {
    expect(normalizeTenantIdValue('')).toBeUndefined()
    expect(normalizeTenantIdValue('   ')).toBeUndefined()
    expect(normalizeTenantIdValue(null)).toBeUndefined()
    expect(normalizeTenantIdValue(undefined)).toBeUndefined()
    expect(normalizeTenantIdValue(Number.NaN)).toBeUndefined()
  })
})
