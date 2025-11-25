/**
 * Rate Limiter Implementation
 * Supports: Redis-based, Memory-based, and Sliding Window algorithms
 *
 * @module RateLimiter
 * @author HRMS Team
 * @version 2.0.0
 */
/**
 * Redis-based Rate Limiter (Recommended for Production)
 * Uses sliding window algorithm for accurate rate limiting
 */
export class RedisRateLimiter {
    constructor(redis, config) {
        this.redis = redis;
        this.config = {
            keyPrefix: 'ratelimit:',
            skipSuccessfulRequests: false,
            skipFailedRequests: false,
            message: 'Too many requests, please try again later',
            statusCode: 429,
            ...config,
        };
    }
    /**
     * Check if request should be rate limited
     * @param identifier - Unique identifier (user ID, IP, API key, etc.)
     */
    async checkLimit(identifier) {
        const key = `${this.config.keyPrefix}${identifier}`;
        const now = Date.now();
        const windowStart = now - this.config.windowMs;
        try {
            // Use Redis pipeline for atomic operations
            const pipeline = this.redis.pipeline();
            // Remove old entries outside the time window
            pipeline.zremrangebyscore(key, 0, windowStart);
            // Count requests in current window
            pipeline.zcard(key);
            // Add current request
            pipeline.zadd(key, now, `${now}-${Math.random()}`);
            // Set expiry on the key
            pipeline.expire(key, Math.ceil(this.config.windowMs / 1000));
            const results = await pipeline.exec();
            if (!results) {
                throw new Error('Redis pipeline failed');
            }
            // Get count from zcard result
            const count = results[1][1] + 1; // +1 for current request
            const allowed = count <= this.config.maxRequests;
            const remaining = Math.max(0, this.config.maxRequests - count);
            const resetTime = now + this.config.windowMs;
            return {
                allowed,
                remaining,
                resetTime,
                retryAfter: allowed ? undefined : Math.ceil(this.config.windowMs / 1000),
            };
        }
        catch (error) {
            console.error('Redis rate limiter error:', error);
            // Fail open - allow request if Redis is down
            return {
                allowed: true,
                remaining: this.config.maxRequests,
                resetTime: now + this.config.windowMs,
            };
        }
    }
    /**
     * Reset rate limit for an identifier
     */
    async reset(identifier) {
        const key = `${this.config.keyPrefix}${identifier}`;
        await this.redis.del(key);
    }
    /**
     * Get current usage for an identifier
     */
    async getUsage(identifier) {
        const key = `${this.config.keyPrefix}${identifier}`;
        const now = Date.now();
        const windowStart = now - this.config.windowMs;
        const count = await this.redis.zcount(key, windowStart, now);
        return count;
    }
}
/**
 * Memory-based Rate Limiter (For Development/Small Scale)
 * Not recommended for production with multiple instances
 */
export class MemoryRateLimiter {
    constructor(config) {
        this.store = new Map();
        this.config = {
            keyPrefix: 'ratelimit:',
            skipSuccessfulRequests: false,
            skipFailedRequests: false,
            message: 'Too many requests, please try again later',
            statusCode: 429,
            ...config,
        };
        // Cleanup old entries every minute
        this.cleanupInterval = setInterval(() => this.cleanup(), 60000);
    }
    async checkLimit(identifier) {
        const key = `${this.config.keyPrefix}${identifier}`;
        const now = Date.now();
        const windowStart = now - this.config.windowMs;
        let record = this.store.get(key);
        if (!record || record.resetTime < now) {
            // Create new record
            record = {
                requests: [],
                resetTime: now + this.config.windowMs,
            };
        }
        // Filter requests within the window
        record.requests = record.requests.filter((time) => time > windowStart);
        // Add current request
        record.requests.push(now);
        // Update store
        this.store.set(key, record);
        const count = record.requests.length;
        const allowed = count <= this.config.maxRequests;
        const remaining = Math.max(0, this.config.maxRequests - count);
        return {
            allowed,
            remaining,
            resetTime: record.resetTime,
            retryAfter: allowed ? undefined : Math.ceil((record.resetTime - now) / 1000),
        };
    }
    async reset(identifier) {
        const key = `${this.config.keyPrefix}${identifier}`;
        this.store.delete(key);
    }
    async getUsage(identifier) {
        const key = `${this.config.keyPrefix}${identifier}`;
        const record = this.store.get(key);
        if (!record)
            return 0;
        const now = Date.now();
        const windowStart = now - this.config.windowMs;
        return record.requests.filter((time) => time > windowStart).length;
    }
    cleanup() {
        const now = Date.now();
        for (const [key, record] of this.store.entries()) {
            if (record.resetTime < now) {
                this.store.delete(key);
            }
        }
    }
    destroy() {
        clearInterval(this.cleanupInterval);
        this.store.clear();
    }
}
/**
 * Multi-tier Rate Limiter
 * Combines multiple rate limits (e.g., per-second, per-minute, per-hour)
 */
export class MultiTierRateLimiter {
    constructor(limiters) {
        this.limiters = limiters;
    }
    async checkLimit(identifier) {
        for (const { name, limiter } of this.limiters) {
            const result = await limiter.checkLimit(identifier);
            if (!result.allowed) {
                return {
                    ...result,
                    violatedTier: name,
                };
            }
        }
        // All limits passed - return the most restrictive one
        const results = await Promise.all(this.limiters.map(({ limiter }) => limiter.checkLimit(identifier)));
        return results.reduce((min, current) => current.remaining < min.remaining ? current : min);
    }
}
/**
 * Rate Limit by IP Address
 */
export function getRateLimitIdentifier(req) {
    // Try to get real IP from headers (for proxies/load balancers)
    const forwarded = req.headers['x-forwarded-for'];
    const realIp = req.headers['x-real-ip'];
    if (forwarded) {
        return (typeof forwarded === 'string' ? forwarded.split(',')[0] : forwarded[0]).trim();
    }
    if (realIp) {
        return typeof realIp === 'string' ? realIp : realIp[0];
    }
    return req.socket?.remoteAddress || 'unknown';
}
/**
 * Rate Limit by User ID (for authenticated requests)
 */
export function getRateLimitIdentifierByUser(req) {
    const userId = req.user?.id || req.headers['x-user-id'];
    return userId ? `user:${userId}` : getRateLimitIdentifier(req);
}
/**
 * Rate Limit by API Key
 */
export function getRateLimitIdentifierByApiKey(req) {
    const apiKey = req.headers['x-api-key'] || req.query?.api_key;
    return apiKey ? `apikey:${apiKey}` : getRateLimitIdentifier(req);
}
/**
 * Common Rate Limit Configurations
 */
export const RATE_LIMIT_PRESETS = {
    // Very strict - for sensitive endpoints
    STRICT: {
        windowMs: 15 * 60 * 1000, // 15 minutes
        maxRequests: 10,
    },
    // Standard - for most API endpoints
    STANDARD: {
        windowMs: 15 * 60 * 1000, // 15 minutes
        maxRequests: 100,
    },
    // Generous - for public endpoints
    GENEROUS: {
        windowMs: 15 * 60 * 1000, // 15 minutes
        maxRequests: 1000,
    },
    // Per-second limit (for abuse prevention)
    PER_SECOND: {
        windowMs: 1000, // 1 second
        maxRequests: 10,
    },
    // Per-minute limit
    PER_MINUTE: {
        windowMs: 60 * 1000, // 1 minute
        maxRequests: 60,
    },
    // Per-hour limit
    PER_HOUR: {
        windowMs: 60 * 60 * 1000, // 1 hour
        maxRequests: 1000,
    },
    // Authentication endpoints
    AUTH: {
        windowMs: 15 * 60 * 1000, // 15 minutes
        maxRequests: 5,
    },
    // Search endpoints
    SEARCH: {
        windowMs: 60 * 1000, // 1 minute
        maxRequests: 30,
    },
};
export default {
    RedisRateLimiter,
    MemoryRateLimiter,
    MultiTierRateLimiter,
    getRateLimitIdentifier,
    getRateLimitIdentifierByUser,
    getRateLimitIdentifierByApiKey,
    RATE_LIMIT_PRESETS,
};
