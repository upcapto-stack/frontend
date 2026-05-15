import { describe, expect, it } from 'vitest'
import { classifyError, isNetworkError, isRetryableError } from './api-error-classifier'

describe('classifyError', () => {
  it('classifies 401 from Response', () => {
    const r = classifyError(new Error('x'), new Response(null, { status: 401 }))
    expect(r.type).toBe('auth')
    expect(r.status).toBe(401)
    expect(r.retryable).toBe(false)
  })

  it('classifies timeout without response as network', () => {
    const r = classifyError({ message: 'timeout', name: 'Error' })
    expect(r.type).toBe('network')
    expect(r.retryable).toBe(true)
    expect(isNetworkError(r)).toBe(true)
    expect(isRetryableError(r)).toBe(true)
  })

  it('classifies 500 as backend retryable', () => {
    const r = classifyError(new Error('e'), new Response(null, { status: 500 }))
    expect(r.type).toBe('backend')
    expect(r.retryable).toBe(true)
  })

  it('classifies 418 as unknown', () => {
    const r = classifyError(new Error('e'), new Response(null, { status: 418 }))
    expect(r.type).toBe('unknown')
    expect(r.status).toBe(418)
  })
})
