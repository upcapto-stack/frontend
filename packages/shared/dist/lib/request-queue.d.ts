/**
 * Request Queue Manager
 * Manages concurrent API requests with priority support
 *
 * @module RequestQueue
 * @author HRMS Team
 * @version 2.0.0
 */
export declare enum RequestPriority {
    LOW = 0,
    NORMAL = 5,
    HIGH = 10,
    CRITICAL = 15
}
export interface QueuedRequest<T = any> {
    id: string;
    fn: () => Promise<T>;
    priority: RequestPriority;
    resolve: (value: T) => void;
    reject: (error: any) => void;
    timestamp: number;
    timeout?: number;
    retries?: number;
    maxRetries?: number;
}
export interface QueueStats {
    pending: number;
    running: number;
    completed: number;
    failed: number;
    totalProcessed: number;
    averageWaitTime: number;
    averageProcessTime: number;
}
/**
 * Priority Queue for managing concurrent requests
 */
export declare class RequestQueue {
    private queue;
    private running;
    private completed;
    private failed;
    private waitTimes;
    private processTimes;
    private maxConcurrent;
    private defaultTimeout;
    private defaultMaxRetries;
    constructor(config?: {
        maxConcurrent?: number;
        defaultTimeout?: number;
        defaultMaxRetries?: number;
    });
    /**
     * Add request to queue with priority
     */
    enqueue<T>(fn: () => Promise<T>, options?: {
        priority?: RequestPriority;
        timeout?: number;
        maxRetries?: number;
        id?: string;
    }): Promise<T>;
    /**
     * Process queued requests
     */
    private processQueue;
    /**
     * Execute a single request
     */
    private executeRequest;
    /**
     * Execute function with timeout
     */
    private executeWithTimeout;
    /**
     * Generate unique request ID
     */
    private generateId;
    /**
     * Get queue statistics
     */
    getStats(): QueueStats;
    /**
     * Clear all pending requests
     */
    clear(): void;
    /**
     * Update max concurrent requests
     */
    setMaxConcurrent(max: number): void;
    /**
     * Check if queue is empty
     */
    isEmpty(): boolean;
    /**
     * Get current queue size
     */
    size(): number;
    /**
     * Get number of running requests
     */
    runningCount(): number;
}
export declare function getGlobalQueue(config?: {
    maxConcurrent?: number;
    defaultTimeout?: number;
    defaultMaxRetries?: number;
}): RequestQueue;
/**
 * Helper function to enqueue request using global queue
 */
export declare function enqueueRequest<T>(fn: () => Promise<T>, options?: {
    priority?: RequestPriority;
    timeout?: number;
    maxRetries?: number;
    id?: string;
}): Promise<T>;
export default RequestQueue;
