/**
 * Redis Client Configuration
 * Shared Redis client for all services
 *
 * @module RedisClient
 * @author HRMS Team
 * @version 2.0.0
 */
import Redis from 'ioredis';
let redis = null;
/**
 * Get Redis client instance (singleton)
 */
export function getRedisClient() {
    if (!redis) {
        const isProduction = process.env.NODE_ENV === 'production';
        const enableRedis = process.env.ENABLE_CACHING === 'true' || process.env.ENABLE_RATE_LIMITING === 'true';
        if (!enableRedis) {
            throw new Error('Redis is not enabled. Set ENABLE_CACHING or ENABLE_RATE_LIMITING to true.');
        }
        redis = new Redis({
            host: process.env.REDIS_HOST || 'localhost',
            port: parseInt(process.env.REDIS_PORT || '6379'),
            password: process.env.REDIS_PASSWORD,
            db: parseInt(process.env.REDIS_DB || '0'),
            tls: process.env.REDIS_TLS === 'true' ? {} : undefined,
            // Connection settings
            connectTimeout: 10000,
            maxRetriesPerRequest: 3,
            retryStrategy: (times) => {
                const delay = Math.min(times * 50, 2000);
                return delay;
            },
            // Reconnect settings
            enableReadyCheck: true,
            enableOfflineQueue: true,
            lazyConnect: false,
            // Logging
            showFriendlyErrorStack: !isProduction,
        });
        // Event handlers
        redis.on('connect', () => {
            console.log('✅ Redis connected:', process.env.REDIS_HOST);
        });
        redis.on('ready', () => {
            console.log('✅ Redis ready for operations');
        });
        redis.on('error', (err) => {
            console.error('❌ Redis error:', err.message);
        });
        redis.on('close', () => {
            console.log('⚠️  Redis connection closed');
        });
        redis.on('reconnecting', (delay) => {
            console.log(`🔄 Redis reconnecting in ${delay}ms...`);
        });
        redis.on('end', () => {
            console.log('⚠️  Redis connection ended');
        });
    }
    return redis;
}
/**
 * Check if Redis is connected
 */
export function isRedisConnected() {
    return redis !== null && redis.status === 'ready';
}
/**
 * Close Redis connection
 */
export async function closeRedis() {
    if (redis) {
        await redis.quit();
        redis = null;
        console.log('✅ Redis connection closed gracefully');
    }
}
/**
 * Test Redis connection
 */
export async function testRedisConnection() {
    try {
        const client = getRedisClient();
        const result = await client.ping();
        return result === 'PONG';
    }
    catch (error) {
        console.error('Redis connection test failed:', error);
        return false;
    }
}
// Graceful shutdown
if (typeof process !== 'undefined') {
    process.on('SIGTERM', async () => {
        console.log('SIGTERM received, closing Redis connection...');
        await closeRedis();
    });
    process.on('SIGINT', async () => {
        console.log('SIGINT received, closing Redis connection...');
        await closeRedis();
    });
}
export default {
    getRedisClient,
    isRedisConnected,
    closeRedis,
    testRedisConnection,
};
