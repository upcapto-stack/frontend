/**
 * API Response Caching with TTL
 * Uses memory cache with configurable TTL
 */
class APICache {
    constructor(defaultTTL) {
        this.cache = new Map();
        this.defaultTTL = 5 * 60 * 1000; // 5 minutes
        if (defaultTTL) {
            this.defaultTTL = defaultTTL;
        }
        // Cleanup expired entries every minute
        setInterval(() => this.cleanup(), 60000);
    }
    /**
     * Get cached data
     */
    get(key) {
        const entry = this.cache.get(key);
        if (!entry) {
            return null;
        }
        const now = Date.now();
        if (now - entry.timestamp > entry.ttl) {
            this.cache.delete(key);
            return null;
        }
        return entry.data;
    }
    /**
     * Set cache data
     */
    set(key, data, ttl) {
        this.cache.set(key, {
            data,
            timestamp: Date.now(),
            ttl: ttl || this.defaultTTL,
        });
    }
    /**
     * Delete cache entry
     */
    delete(key) {
        this.cache.delete(key);
    }
    /**
     * Clear all cache
     */
    clear() {
        this.cache.clear();
    }
    /**
     * Invalidate cache by pattern
     */
    invalidatePattern(pattern) {
        let count = 0;
        const regex = typeof pattern === 'string' ? new RegExp(pattern) : pattern;
        for (const key of this.cache.keys()) {
            if (regex.test(key)) {
                this.cache.delete(key);
                count++;
            }
        }
        return count;
    }
    /**
     * Cleanup expired entries
     */
    cleanup() {
        const now = Date.now();
        for (const [key, entry] of this.cache.entries()) {
            if (now - entry.timestamp > entry.ttl) {
                this.cache.delete(key);
            }
        }
    }
    /**
     * Get cache stats
     */
    getStats() {
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys()),
        };
    }
}
// Singleton instance
export const apiCache = new APICache();
/**
 * Cached fetch wrapper
 */
export async function cachedFetch(url, options = {}, ttl) {
    const cacheKey = `api:${url}:${JSON.stringify(options)}`;
    // Try cache first
    const cached = apiCache.get(cacheKey);
    if (cached !== null) {
        return cached;
    }
    // Fetch from API
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    // Cache the response
    apiCache.set(cacheKey, data, ttl);
    return data;
}
export default apiCache;
