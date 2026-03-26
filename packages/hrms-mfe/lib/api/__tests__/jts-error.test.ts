import { formatJtsApiErrorMessage, parseJtsApiErrorBody } from '../jts-error'

describe('parseJtsApiErrorBody', () => {
  it('reads message + code', () => {
    const p = parseJtsApiErrorBody({ success: false, code: 'TENANT_MISMATCH', message: 'Bad tenant' })
    expect(p?.code).toBe('TENANT_MISMATCH')
    expect(p?.message).toBe('Bad tenant')
  })

  it('falls back from error string', () => {
    const p = parseJtsApiErrorBody({ error: 'Something broke' })
    expect(p?.message).toBe('Something broke')
  })
})

describe('formatJtsApiErrorMessage', () => {
  it('includes code in non-prod', () => {
    const msg = formatJtsApiErrorMessage(400, { code: 'VALIDATION', message: 'Invalid' }, false)
    expect(msg).toContain('Invalid')
    expect(msg).toContain('code=VALIDATION')
  })

  it('uses safe generic in prod for 500', () => {
    const msg = formatJtsApiErrorMessage(500, { message: 'DB exploded' }, true)
    expect(msg).toBe('Service temporarily unavailable')
  })
})
