/**
 * Redis Client Configuration
 * Shared Redis client for all services
 *
 * @module RedisClient
 * @author HRMS Team
 * @version 2.0.0
 */
import Redis from 'ioredis';
/**
 * Get Redis client instance (singleton)
 */
export declare function getRedisClient(): Redis;
/**
 * Check if Redis is connected
 */
export declare function isRedisConnected(): boolean;
/**
 * Close Redis connection
 */
export declare function closeRedis(): Promise<void>;
/**
 * Test Redis connection
 */
export declare function testRedisConnection(): Promise<boolean>;
declare const _default: {
    getRedisClient: typeof getRedisClient;
    isRedisConnected: typeof isRedisConnected;
    closeRedis: typeof closeRedis;
    testRedisConnection: typeof testRedisConnection;
};
export default _default;
