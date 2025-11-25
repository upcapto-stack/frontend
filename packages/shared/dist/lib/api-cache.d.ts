/**
 * API Response Caching with TTL
 * Uses memory cache with configurable TTL
 */
declare class APICache {
    private cache;
    private defaultTTL;
    constructor(defaultTTL?: number);
    /**
     * Get cached data
     */
    get<T>(key: string): T | null;
    /**
     * Set cache data
     */
    set<T>(key: string, data: T, ttl?: number): void;
    /**
     * Delete cache entry
     */
    delete(key: string): void;
    /**
     * Clear all cache
     */
    clear(): void;
    /**
     * Invalidate cache by pattern
     */
    invalidatePattern(pattern: string | RegExp): number;
    /**
     * Cleanup expired entries
     */
    private cleanup;
    /**
     * Get cache stats
     */
    getStats(): {
        size: number;
        keys: string[];
    };
}
export declare const apiCache: APICache;
/**
 * Cached fetch wrapper
 */
export declare function cachedFetch<T>(url: string, options?: RequestInit, ttl?: number): Promise<T>;
export default apiCache;
