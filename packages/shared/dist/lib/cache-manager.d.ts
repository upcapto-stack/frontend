/**
 * Cache Manager Implementation
 * Supports: Redis, Memory, and Multi-tier caching strategies
 *
 * @module CacheManager
 * @author HRMS Team
 * @version 2.0.0
 */
import { Redis } from 'ioredis';
export interface CacheOptions {
    ttl?: number;
    prefix?: string;
    tags?: string[];
    serialize?: (value: any) => string;
    deserialize?: (value: string) => any;
}
export interface CacheStats {
    hits: number;
    misses: number;
    sets: number;
    deletes: number;
    hitRate: number;
    size?: number;
}
/**
 * Redis Cache Implementation (Recommended for Production)
 */
export declare class RedisCache {
    private defaultTTL;
    private redis;
    private stats;
    constructor(redis: Redis, defaultTTL?: number);
    /**
     * Get value from cache
     */
    get<T>(key: string, options?: CacheOptions): Promise<T | null>;
    /**
     * Set value in cache
     */
    set<T>(key: string, value: T, options?: CacheOptions): Promise<boolean>;
    /**
     * Delete value from cache
     */
    delete(key: string, prefix?: string): Promise<boolean>;
    /**
     * Check if key exists
     */
    has(key: string, prefix?: string): Promise<boolean>;
    /**
     * Clear all cache (use with caution!)
     */
    clear(prefix?: string): Promise<boolean>;
    /**
     * Invalidate cache by tags
     */
    invalidateByTags(tags: string[]): Promise<number>;
    /**
     * Get or set cache (cache-aside pattern)
     */
    getOrSet<T>(key: string, fetcher: () => Promise<T>, options?: CacheOptions): Promise<T>;
    /**
     * Store tags for a key
     */
    private storeTags;
    /**
     * Build full cache key
     */
    private buildKey;
    /**
     * Update hit rate
     */
    private updateHitRate;
    /**
     * Get cache statistics
     */
    getStats(): CacheStats;
    /**
     * Reset statistics
     */
    resetStats(): void;
}
/**
 * Memory Cache Implementation (For Development/Small Scale)
 */
export declare class MemoryCache {
    private defaultTTL;
    private store;
    private tagIndex;
    private stats;
    private cleanupInterval;
    constructor(defaultTTL?: number);
    get<T>(key: string, options?: CacheOptions): Promise<T | null>;
    set<T>(key: string, value: T, options?: CacheOptions): Promise<boolean>;
    delete(key: string, prefix?: string): Promise<boolean>;
    has(key: string, prefix?: string): Promise<boolean>;
    clear(prefix?: string): Promise<boolean>;
    invalidateByTags(tags: string[]): Promise<number>;
    getOrSet<T>(key: string, fetcher: () => Promise<T>, options?: CacheOptions): Promise<T>;
    private buildKey;
    private updateHitRate;
    private cleanup;
    getStats(): CacheStats;
    resetStats(): void;
    destroy(): void;
}
/**
 * Multi-tier Cache (L1: Memory, L2: Redis)
 * Provides fastest possible access with memory fallback to Redis
 */
export declare class MultiTierCache {
    private l1Cache;
    private l2Cache;
    constructor(redis: Redis, options?: {
        l1TTL?: number;
        l2TTL?: number;
    });
    get<T>(key: string, options?: CacheOptions): Promise<T | null>;
    set<T>(key: string, value: T, options?: CacheOptions): Promise<boolean>;
    delete(key: string, prefix?: string): Promise<boolean>;
    invalidateByTags(tags: string[]): Promise<number>;
    getOrSet<T>(key: string, fetcher: () => Promise<T>, options?: CacheOptions): Promise<T>;
    getStats(): {
        l1: CacheStats;
        l2: CacheStats;
    };
}
/**
 * Common Cache TTL Presets
 */
export declare const CACHE_TTL: {
    SHORT: number;
    MEDIUM: number;
    LONG: number;
    VERY_LONG: number;
    WEEK: number;
};
/**
 * Common Cache Key Prefixes
 */
export declare const CACHE_PREFIX: {
    USER: string;
    EMPLOYEE: string;
    DEPARTMENT: string;
    ATTENDANCE: string;
    PAYROLL: string;
    REPORT: string;
    API: string;
    SESSION: string;
};
declare const _default: {
    RedisCache: typeof RedisCache;
    MemoryCache: typeof MemoryCache;
    MultiTierCache: typeof MultiTierCache;
    CACHE_TTL: {
        SHORT: number;
        MEDIUM: number;
        LONG: number;
        VERY_LONG: number;
        WEEK: number;
    };
    CACHE_PREFIX: {
        USER: string;
        EMPLOYEE: string;
        DEPARTMENT: string;
        ATTENDANCE: string;
        PAYROLL: string;
        REPORT: string;
        API: string;
        SESSION: string;
    };
};
export default _default;
