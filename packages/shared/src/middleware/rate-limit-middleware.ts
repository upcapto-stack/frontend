/**
 * Rate Limiting Middleware for Next.js API Routes
 * 
 * @module RateLimitMiddleware
 * @author HRMS Team
 * @version 2.0.0
 */

import { NextRequest, NextResponse } from 'next/server'
import type { RateLimitResult } from '../lib/rate-limiter'

export interface RateLimitMiddlewareOptions {
  identifier?: (req: NextRequest) => string | Promise<string>
  onRateLimited?: (req: NextRequest, result: RateLimitResult) => NextResponse
  skip?: (req: NextRequest) => boolean | Promise<boolean>
  keyGenerator?: (req: NextRequest) => string
}

/**
 * Rate limit middleware factory
 * Returns a middleware function that can be used with Next.js API routes
 */
export function createRateLimitMiddleware(
  rateLimiter: any,
  options: RateLimitMiddlewareOptions = {}
) {
  return async (req: NextRequest): Promise<NextResponse | null> => {
    // Check if we should skip rate limiting for this request
    if (options.skip && (await options.skip(req))) {
      return null // Continue to next middleware
    }

    // Get identifier (IP, user ID, API key, etc.)
    const identifier = options.identifier
      ? await options.identifier(req)
      : getDefaultIdentifier(req)

    // Check rate limit
    const result = await rateLimiter.checkLimit(identifier)

    // Add rate limit headers to response
    const headers = new Headers()
    headers.set('X-RateLimit-Limit', String(rateLimiter.config?.maxRequests || 100))
    headers.set('X-RateLimit-Remaining', String(result.remaining))
    headers.set('X-RateLimit-Reset', String(result.resetTime))

    if (!result.allowed) {
      // Rate limit exceeded
      if (result.retryAfter) {
        headers.set('Retry-After', String(result.retryAfter))
      }

      // Call custom handler if provided
      if (options.onRateLimited) {
        return options.onRateLimited(req, result)
      }

      // Default response
      return new NextResponse(
        JSON.stringify({
          error: 'Too Many Requests',
          message: 'Rate limit exceeded. Please try again later.',
          retryAfter: result.retryAfter,
        }),
        {
          status: 429,
          headers,
        }
      )
    }

    // Rate limit passed, continue with rate limit headers
    return NextResponse.next({
      headers,
    })
  }
}

/**
 * Get default identifier from request (IP address)
 */
function getDefaultIdentifier(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')
  const realIp = req.headers.get('x-real-ip')

  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }

  if (realIp) {
    return realIp
  }

  return 'unknown'
}

/**
 * Predefined rate limit strategies
 */
export const rateLimitStrategies = {
  /**
   * By IP Address
   */
  byIP: (req: NextRequest) => {
    return getDefaultIdentifier(req)
  },

  /**
   * By User ID (for authenticated routes)
   */
  byUser: (req: NextRequest) => {
    const userId = req.headers.get('x-user-id')
    return userId ? `user:${userId}` : getDefaultIdentifier(req)
  },

  /**
   * By API Key
   */
  byApiKey: (req: NextRequest) => {
    const apiKey = req.headers.get('x-api-key')
    return apiKey ? `apikey:${apiKey}` : getDefaultIdentifier(req)
  },

  /**
   * By User + Endpoint (for per-endpoint user limits)
   */
  byUserAndEndpoint: (req: NextRequest) => {
    const userId = req.headers.get('x-user-id')
    const pathname = req.nextUrl.pathname
    return userId ? `user:${userId}:${pathname}` : `${getDefaultIdentifier(req)}:${pathname}`
  },
}

export default createRateLimitMiddleware

