/**
 * Rate Limiter Implementation
 * Supports: Redis-based, Memory-based, and Sliding Window algorithms
 *
 * @module RateLimiter
 * @author HRMS Team
 * @version 2.0.0
 */
import { Redis } from 'ioredis';
export interface RateLimitConfig {
    windowMs: number;
    maxRequests: number;
    keyPrefix?: string;
    skipSuccessfulRequests?: boolean;
    skipFailedRequests?: boolean;
    message?: string;
    statusCode?: number;
}
export interface RateLimitResult {
    allowed: boolean;
    remaining: number;
    resetTime: number;
    retryAfter?: number;
}
/**
 * Redis-based Rate Limiter (Recommended for Production)
 * Uses sliding window algorithm for accurate rate limiting
 */
export declare class RedisRateLimiter {
    private redis;
    private config;
    constructor(redis: Redis, config: RateLimitConfig);
    /**
     * Check if request should be rate limited
     * @param identifier - Unique identifier (user ID, IP, API key, etc.)
     */
    checkLimit(identifier: string): Promise<RateLimitResult>;
    /**
     * Reset rate limit for an identifier
     */
    reset(identifier: string): Promise<void>;
    /**
     * Get current usage for an identifier
     */
    getUsage(identifier: string): Promise<number>;
}
/**
 * Memory-based Rate Limiter (For Development/Small Scale)
 * Not recommended for production with multiple instances
 */
export declare class MemoryRateLimiter {
    private store;
    private config;
    private cleanupInterval;
    constructor(config: RateLimitConfig);
    checkLimit(identifier: string): Promise<RateLimitResult>;
    reset(identifier: string): Promise<void>;
    getUsage(identifier: string): Promise<number>;
    private cleanup;
    destroy(): void;
}
/**
 * Multi-tier Rate Limiter
 * Combines multiple rate limits (e.g., per-second, per-minute, per-hour)
 */
export declare class MultiTierRateLimiter {
    private limiters;
    constructor(limiters: Array<{
        name: string;
        limiter: RedisRateLimiter | MemoryRateLimiter;
    }>);
    checkLimit(identifier: string): Promise<RateLimitResult & {
        violatedTier?: string;
    }>;
}
/**
 * Rate Limit by IP Address
 */
export declare function getRateLimitIdentifier(req: any): string;
/**
 * Rate Limit by User ID (for authenticated requests)
 */
export declare function getRateLimitIdentifierByUser(req: any): string;
/**
 * Rate Limit by API Key
 */
export declare function getRateLimitIdentifierByApiKey(req: any): string;
/**
 * Common Rate Limit Configurations
 */
export declare const RATE_LIMIT_PRESETS: {
    STRICT: {
        windowMs: number;
        maxRequests: number;
    };
    STANDARD: {
        windowMs: number;
        maxRequests: number;
    };
    GENEROUS: {
        windowMs: number;
        maxRequests: number;
    };
    PER_SECOND: {
        windowMs: number;
        maxRequests: number;
    };
    PER_MINUTE: {
        windowMs: number;
        maxRequests: number;
    };
    PER_HOUR: {
        windowMs: number;
        maxRequests: number;
    };
    AUTH: {
        windowMs: number;
        maxRequests: number;
    };
    SEARCH: {
        windowMs: number;
        maxRequests: number;
    };
};
declare const _default: {
    RedisRateLimiter: typeof RedisRateLimiter;
    MemoryRateLimiter: typeof MemoryRateLimiter;
    MultiTierRateLimiter: typeof MultiTierRateLimiter;
    getRateLimitIdentifier: typeof getRateLimitIdentifier;
    getRateLimitIdentifierByUser: typeof getRateLimitIdentifierByUser;
    getRateLimitIdentifierByApiKey: typeof getRateLimitIdentifierByApiKey;
    RATE_LIMIT_PRESETS: {
        STRICT: {
            windowMs: number;
            maxRequests: number;
        };
        STANDARD: {
            windowMs: number;
            maxRequests: number;
        };
        GENEROUS: {
            windowMs: number;
            maxRequests: number;
        };
        PER_SECOND: {
            windowMs: number;
            maxRequests: number;
        };
        PER_MINUTE: {
            windowMs: number;
            maxRequests: number;
        };
        PER_HOUR: {
            windowMs: number;
            maxRequests: number;
        };
        AUTH: {
            windowMs: number;
            maxRequests: number;
        };
        SEARCH: {
            windowMs: number;
            maxRequests: number;
        };
    };
};
export default _default;
