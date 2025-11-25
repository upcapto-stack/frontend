/**
 * Cache Middleware for Next.js API Routes
 * Adds HTTP cache headers and response caching
 *
 * @module CacheMiddleware
 * @author HRMS Team
 * @version 2.0.0
 */
import { NextRequest, NextResponse } from 'next/server';
export interface CacheControl {
    public?: boolean;
    private?: boolean;
    maxAge?: number;
    sMaxAge?: number;
    staleWhileRevalidate?: number;
    staleIfError?: number;
    mustRevalidate?: boolean;
    noCache?: boolean;
    noStore?: boolean;
    immutable?: boolean;
}
export interface CacheMiddlewareOptions {
    cacheControl?: CacheControl;
    etag?: boolean;
    vary?: string[];
    skip?: (req: NextRequest) => boolean;
}
/**
 * Cache middleware factory
 */
export declare function createCacheMiddleware(options?: CacheMiddlewareOptions): (req: NextRequest, res: NextResponse) => Promise<NextResponse>;
/**
 * Predefined cache strategies
 */
export declare const cacheStrategies: {
    /**
     * No caching - for sensitive data
     */
    noCache: () => CacheControl;
    /**
     * Short-lived cache (5 minutes)
     */
    short: () => CacheControl;
    /**
     * Medium cache (30 minutes)
     */
    medium: () => CacheControl;
    /**
     * Long-lived cache (1 hour)
     */
    long: () => CacheControl;
    /**
     * Very long cache (24 hours)
     */
    veryLong: () => CacheControl;
    /**
     * Immutable cache (1 year) - for versioned assets
     */
    immutable: () => CacheControl;
    /**
     * Private cache (browser only, 5 minutes)
     */
    private: () => CacheControl;
    /**
     * CDN cache (1 hour browser, 24 hours CDN)
     */
    cdn: () => CacheControl;
};
/**
 * Helper to set cache headers on NextResponse
 */
export declare function setCacheHeaders(response: NextResponse, cacheControl: CacheControl, options?: {
    etag?: string;
    vary?: string[];
}): NextResponse;
export default createCacheMiddleware;
