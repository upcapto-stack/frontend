/**
 * Rate Limiting Middleware for Next.js API Routes
 *
 * @module RateLimitMiddleware
 * @author HRMS Team
 * @version 2.0.0
 */
import { NextRequest, NextResponse } from 'next/server';
import type { RateLimitResult } from '../lib/rate-limiter';
export interface RateLimitMiddlewareOptions {
    identifier?: (req: NextRequest) => string | Promise<string>;
    onRateLimited?: (req: NextRequest, result: RateLimitResult) => NextResponse;
    skip?: (req: NextRequest) => boolean | Promise<boolean>;
    keyGenerator?: (req: NextRequest) => string;
}
/**
 * Rate limit middleware factory
 * Returns a middleware function that can be used with Next.js API routes
 */
export declare function createRateLimitMiddleware(rateLimiter: any, options?: RateLimitMiddlewareOptions): (req: NextRequest) => Promise<NextResponse | null>;
/**
 * Predefined rate limit strategies
 */
export declare const rateLimitStrategies: {
    /**
     * By IP Address
     */
    byIP: (req: NextRequest) => string;
    /**
     * By User ID (for authenticated routes)
     */
    byUser: (req: NextRequest) => string;
    /**
     * By API Key
     */
    byApiKey: (req: NextRequest) => string;
    /**
     * By User + Endpoint (for per-endpoint user limits)
     */
    byUserAndEndpoint: (req: NextRequest) => string;
};
export default createRateLimitMiddleware;
