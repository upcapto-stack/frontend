/**
 * Cache Middleware for Next.js API Routes
 * Adds HTTP cache headers and response caching
 * 
 * @module CacheMiddleware
 * @author HRMS Team
 * @version 2.0.0
 */

import { NextRequest, NextResponse } from 'next/server'

export interface CacheControl {
  public?: boolean
  private?: boolean
  maxAge?: number // seconds
  sMaxAge?: number // seconds (for shared caches)
  staleWhileRevalidate?: number // seconds
  staleIfError?: number // seconds
  mustRevalidate?: boolean
  noCache?: boolean
  noStore?: boolean
  immutable?: boolean
}

export interface CacheMiddlewareOptions {
  cacheControl?: CacheControl
  etag?: boolean
  vary?: string[]
  skip?: (req: NextRequest) => boolean
}

/**
 * Build Cache-Control header value
 */
function buildCacheControlHeader(control: CacheControl): string {
  const directives: string[] = []

  if (control.public) directives.push('public')
  if (control.private) directives.push('private')
  if (control.noCache) directives.push('no-cache')
  if (control.noStore) directives.push('no-store')
  if (control.mustRevalidate) directives.push('must-revalidate')
  if (control.immutable) directives.push('immutable')

  if (control.maxAge !== undefined) {
    directives.push(`max-age=${control.maxAge}`)
  }

  if (control.sMaxAge !== undefined) {
    directives.push(`s-maxage=${control.sMaxAge}`)
  }

  if (control.staleWhileRevalidate !== undefined) {
    directives.push(`stale-while-revalidate=${control.staleWhileRevalidate}`)
  }

  if (control.staleIfError !== undefined) {
    directives.push(`stale-if-error=${control.staleIfError}`)
  }

  return directives.join(', ')
}

/**
 * Generate ETag from response body
 */
function generateETag(body: string): string {
  // Simple hash function for ETag
  let hash = 0
  for (let i = 0; i < body.length; i++) {
    const char = body.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return `"${Math.abs(hash).toString(36)}"`
}

/**
 * Cache middleware factory
 */
export function createCacheMiddleware(options: CacheMiddlewareOptions = {}) {
  return async (req: NextRequest, res: NextResponse): Promise<NextResponse> => {
    // Skip caching if requested
    if (options.skip && options.skip(req)) {
      return res
    }

    // Clone response to modify headers
    const response = res.clone()
    const headers = new Headers(response.headers)

    // Add Cache-Control header
    if (options.cacheControl) {
      const cacheControlValue = buildCacheControlHeader(options.cacheControl)
      headers.set('Cache-Control', cacheControlValue)
    }

    // Add Vary header
    if (options.vary && options.vary.length > 0) {
      headers.set('Vary', options.vary.join(', '))
    }

    // Add ETag if enabled
    if (options.etag) {
      try {
        const body = await response.text()
        const etag = generateETag(body)
        headers.set('ETag', etag)

        // Check if client has matching ETag
        const clientETag = req.headers.get('if-none-match')
        if (clientETag === etag) {
          return new NextResponse(null, {
            status: 304, // Not Modified
            headers,
          })
        }

        // Return response with body and ETag
        return new NextResponse(body, {
          status: response.status,
          headers,
        })
      } catch (error) {
        console.error('Error generating ETag:', error)
      }
    }

    // Return response with cache headers
    return new NextResponse(response.body, {
      status: response.status,
      headers,
    })
  }
}

/**
 * Predefined cache strategies
 */
export const cacheStrategies = {
  /**
   * No caching - for sensitive data
   */
  noCache: (): CacheControl => ({
    private: true,
    noCache: true,
    noStore: true,
    mustRevalidate: true,
  }),

  /**
   * Short-lived cache (5 minutes)
   */
  short: (): CacheControl => ({
    public: true,
    maxAge: 300, // 5 minutes
    sMaxAge: 300,
    staleWhileRevalidate: 60, // Allow stale for 1 minute while revalidating
  }),

  /**
   * Medium cache (30 minutes)
   */
  medium: (): CacheControl => ({
    public: true,
    maxAge: 1800, // 30 minutes
    sMaxAge: 1800,
    staleWhileRevalidate: 300, // Allow stale for 5 minutes
  }),

  /**
   * Long-lived cache (1 hour)
   */
  long: (): CacheControl => ({
    public: true,
    maxAge: 3600, // 1 hour
    sMaxAge: 3600,
    staleWhileRevalidate: 600, // Allow stale for 10 minutes
  }),

  /**
   * Very long cache (24 hours)
   */
  veryLong: (): CacheControl => ({
    public: true,
    maxAge: 86400, // 24 hours
    sMaxAge: 86400,
    staleWhileRevalidate: 3600, // Allow stale for 1 hour
  }),

  /**
   * Immutable cache (1 year) - for versioned assets
   */
  immutable: (): CacheControl => ({
    public: true,
    maxAge: 31536000, // 1 year
    immutable: true,
  }),

  /**
   * Private cache (browser only, 5 minutes)
   */
  private: (): CacheControl => ({
    private: true,
    maxAge: 300,
    mustRevalidate: true,
  }),

  /**
   * CDN cache (1 hour browser, 24 hours CDN)
   */
  cdn: (): CacheControl => ({
    public: true,
    maxAge: 3600, // 1 hour browser
    sMaxAge: 86400, // 24 hours CDN
    staleWhileRevalidate: 3600,
    staleIfError: 86400, // Serve stale on error for 24 hours
  }),
}

/**
 * Helper to set cache headers on NextResponse
 */
export function setCacheHeaders(
  response: NextResponse,
  cacheControl: CacheControl,
  options: { etag?: string; vary?: string[] } = {}
): NextResponse {
  const headers = new Headers(response.headers)

  // Set Cache-Control
  const cacheControlValue = buildCacheControlHeader(cacheControl)
  headers.set('Cache-Control', cacheControlValue)

  // Set ETag if provided
  if (options.etag) {
    headers.set('ETag', options.etag)
  }

  // Set Vary if provided
  if (options.vary && options.vary.length > 0) {
    headers.set('Vary', options.vary.join(', '))
  }

  return new NextResponse(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}

export default createCacheMiddleware

