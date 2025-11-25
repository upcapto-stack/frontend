/**
 * Cache Manager Implementation
 * Supports: Redis, Memory, and Multi-tier caching strategies
 *
 * @module CacheManager
 * @author HRMS Team
 * @version 2.0.0
 */
/**
 * Redis Cache Implementation (Recommended for Production)
 */
export class RedisCache {
    constructor(redis, defaultTTL = 3600) {
        this.defaultTTL = defaultTTL;
        this.stats = {
            hits: 0,
            misses: 0,
            sets: 0,
            deletes: 0,
            hitRate: 0,
        };
        this.redis = redis;
    }
    /**
     * Get value from cache
     */
    async get(key, options = {}) {
        try {
            const fullKey = this.buildKey(key, options.prefix);
            const value = await this.redis.get(fullKey);
            if (value === null) {
                this.stats.misses++;
                return null;
            }
            this.stats.hits++;
            this.updateHitRate();
            // Deserialize if custom deserializer provided
            if (options.deserialize) {
                return options.deserialize(value);
            }
            return JSON.parse(value);
        }
        catch (error) {
            console.error('Redis cache get error:', error);
            return null;
        }
    }
    /**
     * Set value in cache
     */
    async set(key, value, options = {}) {
        try {
            const fullKey = this.buildKey(key, options.prefix);
            const ttl = options.ttl || this.defaultTTL;
            // Serialize if custom serializer provided
            const serialized = options.serialize
                ? options.serialize(value)
                : JSON.stringify(value);
            // Set with expiry
            await this.redis.setex(fullKey, ttl, serialized);
            // Store tags for group invalidation
            if (options.tags && options.tags.length > 0) {
                await this.storeTags(fullKey, options.tags);
            }
            this.stats.sets++;
            return true;
        }
        catch (error) {
            console.error('Redis cache set error:', error);
            return false;
        }
    }
    /**
     * Delete value from cache
     */
    async delete(key, prefix) {
        try {
            const fullKey = this.buildKey(key, prefix);
            await this.redis.del(fullKey);
            this.stats.deletes++;
            return true;
        }
        catch (error) {
            console.error('Redis cache delete error:', error);
            return false;
        }
    }
    /**
     * Check if key exists
     */
    async has(key, prefix) {
        try {
            const fullKey = this.buildKey(key, prefix);
            const exists = await this.redis.exists(fullKey);
            return exists === 1;
        }
        catch (error) {
            console.error('Redis cache has error:', error);
            return false;
        }
    }
    /**
     * Clear all cache (use with caution!)
     */
    async clear(prefix) {
        try {
            if (prefix) {
                // Delete all keys with prefix
                const pattern = `${prefix}*`;
                const keys = await this.redis.keys(pattern);
                if (keys.length > 0) {
                    await this.redis.del(...keys);
                }
            }
            else {
                // Clear entire Redis database (dangerous!)
                await this.redis.flushdb();
            }
            return true;
        }
        catch (error) {
            console.error('Redis cache clear error:', error);
            return false;
        }
    }
    /**
     * Invalidate cache by tags
     */
    async invalidateByTags(tags) {
        try {
            let deletedCount = 0;
            for (const tag of tags) {
                const tagKey = `tag:${tag}`;
                const keys = await this.redis.smembers(tagKey);
                if (keys.length > 0) {
                    await this.redis.del(...keys);
                    deletedCount += keys.length;
                }
                // Delete tag set
                await this.redis.del(tagKey);
            }
            return deletedCount;
        }
        catch (error) {
            console.error('Redis cache invalidateByTags error:', error);
            return 0;
        }
    }
    /**
     * Get or set cache (cache-aside pattern)
     */
    async getOrSet(key, fetcher, options = {}) {
        // Try to get from cache
        const cached = await this.get(key, options);
        if (cached !== null) {
            return cached;
        }
        // Fetch from source
        const value = await fetcher();
        // Store in cache (don't await to avoid blocking)
        this.set(key, value, options).catch((error) => {
            console.error('Failed to cache value:', error);
        });
        return value;
    }
    /**
     * Store tags for a key
     */
    async storeTags(key, tags) {
        for (const tag of tags) {
            const tagKey = `tag:${tag}`;
            await this.redis.sadd(tagKey, key);
        }
    }
    /**
     * Build full cache key
     */
    buildKey(key, prefix) {
        return prefix ? `${prefix}:${key}` : key;
    }
    /**
     * Update hit rate
     */
    updateHitRate() {
        const total = this.stats.hits + this.stats.misses;
        this.stats.hitRate = total > 0 ? (this.stats.hits / total) * 100 : 0;
    }
    /**
     * Get cache statistics
     */
    getStats() {
        return { ...this.stats };
    }
    /**
     * Reset statistics
     */
    resetStats() {
        this.stats = {
            hits: 0,
            misses: 0,
            sets: 0,
            deletes: 0,
            hitRate: 0,
        };
    }
}
/**
 * Memory Cache Implementation (For Development/Small Scale)
 */
export class MemoryCache {
    constructor(defaultTTL = 3600) {
        this.defaultTTL = defaultTTL;
        this.store = new Map();
        this.tagIndex = new Map(); // tag -> keys
        this.stats = {
            hits: 0,
            misses: 0,
            sets: 0,
            deletes: 0,
            hitRate: 0,
        };
        // Cleanup expired entries every minute
        this.cleanupInterval = setInterval(() => this.cleanup(), 60000);
    }
    async get(key, options = {}) {
        const fullKey = this.buildKey(key, options.prefix);
        const entry = this.store.get(fullKey);
        if (!entry) {
            this.stats.misses++;
            return null;
        }
        // Check if expired
        if (Date.now() > entry.expiry) {
            this.store.delete(fullKey);
            this.stats.misses++;
            return null;
        }
        this.stats.hits++;
        this.updateHitRate();
        return entry.value;
    }
    async set(key, value, options = {}) {
        const fullKey = this.buildKey(key, options.prefix);
        const ttl = (options.ttl || this.defaultTTL) * 1000; // Convert to ms
        const expiry = Date.now() + ttl;
        this.store.set(fullKey, { value, expiry, tags: options.tags });
        // Index tags
        if (options.tags && options.tags.length > 0) {
            for (const tag of options.tags) {
                if (!this.tagIndex.has(tag)) {
                    this.tagIndex.set(tag, new Set());
                }
                this.tagIndex.get(tag).add(fullKey);
            }
        }
        this.stats.sets++;
        return true;
    }
    async delete(key, prefix) {
        const fullKey = this.buildKey(key, prefix);
        const entry = this.store.get(fullKey);
        if (entry && entry.tags) {
            // Remove from tag index
            for (const tag of entry.tags) {
                this.tagIndex.get(tag)?.delete(fullKey);
            }
        }
        const deleted = this.store.delete(fullKey);
        if (deleted) {
            this.stats.deletes++;
        }
        return deleted;
    }
    async has(key, prefix) {
        const fullKey = this.buildKey(key, prefix);
        const entry = this.store.get(fullKey);
        if (!entry)
            return false;
        // Check if expired
        if (Date.now() > entry.expiry) {
            this.store.delete(fullKey);
            return false;
        }
        return true;
    }
    async clear(prefix) {
        if (prefix) {
            // Delete all keys with prefix
            for (const key of this.store.keys()) {
                if (key.startsWith(prefix)) {
                    this.delete(key);
                }
            }
        }
        else {
            this.store.clear();
            this.tagIndex.clear();
        }
        return true;
    }
    async invalidateByTags(tags) {
        let deletedCount = 0;
        for (const tag of tags) {
            const keys = this.tagIndex.get(tag);
            if (keys) {
                for (const key of keys) {
                    this.store.delete(key);
                    deletedCount++;
                }
                this.tagIndex.delete(tag);
            }
        }
        return deletedCount;
    }
    async getOrSet(key, fetcher, options = {}) {
        const cached = await this.get(key, options);
        if (cached !== null) {
            return cached;
        }
        const value = await fetcher();
        await this.set(key, value, options);
        return value;
    }
    buildKey(key, prefix) {
        return prefix ? `${prefix}:${key}` : key;
    }
    updateHitRate() {
        const total = this.stats.hits + this.stats.misses;
        this.stats.hitRate = total > 0 ? (this.stats.hits / total) * 100 : 0;
    }
    cleanup() {
        const now = Date.now();
        for (const [key, entry] of this.store.entries()) {
            if (now > entry.expiry) {
                this.delete(key);
            }
        }
    }
    getStats() {
        return {
            ...this.stats,
            size: this.store.size,
        };
    }
    resetStats() {
        this.stats = {
            hits: 0,
            misses: 0,
            sets: 0,
            deletes: 0,
            hitRate: 0,
        };
    }
    destroy() {
        clearInterval(this.cleanupInterval);
        this.store.clear();
        this.tagIndex.clear();
    }
}
/**
 * Multi-tier Cache (L1: Memory, L2: Redis)
 * Provides fastest possible access with memory fallback to Redis
 */
export class MultiTierCache {
    constructor(redis, options = {}) {
        this.l1Cache = new MemoryCache(options.l1TTL || 300); // 5 minutes in memory
        this.l2Cache = new RedisCache(redis, options.l2TTL || 3600); // 1 hour in Redis
    }
    async get(key, options = {}) {
        // Try L1 (memory) first
        let value = await this.l1Cache.get(key, options);
        if (value !== null) {
            return value;
        }
        // Try L2 (Redis)
        value = await this.l2Cache.get(key, options);
        if (value !== null) {
            // Populate L1 cache
            await this.l1Cache.set(key, value, options);
            return value;
        }
        return null;
    }
    async set(key, value, options = {}) {
        // Set in both layers
        const [l1Result, l2Result] = await Promise.all([
            this.l1Cache.set(key, value, options),
            this.l2Cache.set(key, value, options),
        ]);
        return l1Result && l2Result;
    }
    async delete(key, prefix) {
        const [l1Result, l2Result] = await Promise.all([
            this.l1Cache.delete(key, prefix),
            this.l2Cache.delete(key, prefix),
        ]);
        return l1Result || l2Result;
    }
    async invalidateByTags(tags) {
        const [l1Count, l2Count] = await Promise.all([
            this.l1Cache.invalidateByTags(tags),
            this.l2Cache.invalidateByTags(tags),
        ]);
        return l1Count + l2Count;
    }
    async getOrSet(key, fetcher, options = {}) {
        // Try to get from cache
        const cached = await this.get(key, options);
        if (cached !== null) {
            return cached;
        }
        // Fetch from source
        const value = await fetcher();
        // Store in cache
        await this.set(key, value, options);
        return value;
    }
    getStats() {
        return {
            l1: this.l1Cache.getStats(),
            l2: this.l2Cache.getStats(),
        };
    }
}
/**
 * Common Cache TTL Presets
 */
export const CACHE_TTL = {
    SHORT: 300, // 5 minutes
    MEDIUM: 1800, // 30 minutes
    LONG: 3600, // 1 hour
    VERY_LONG: 86400, // 24 hours
    WEEK: 604800, // 7 days
};
/**
 * Common Cache Key Prefixes
 */
export const CACHE_PREFIX = {
    USER: 'user',
    EMPLOYEE: 'employee',
    DEPARTMENT: 'dept',
    ATTENDANCE: 'attendance',
    PAYROLL: 'payroll',
    REPORT: 'report',
    API: 'api',
    SESSION: 'session',
};
export default {
    RedisCache,
    MemoryCache,
    MultiTierCache,
    CACHE_TTL,
    CACHE_PREFIX,
};
