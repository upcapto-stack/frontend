/**
 * Request Queue Manager
 * Manages concurrent API requests with priority support
 *
 * @module RequestQueue
 * @author HRMS Team
 * @version 2.0.0
 */
export var RequestPriority;
(function (RequestPriority) {
    RequestPriority[RequestPriority["LOW"] = 0] = "LOW";
    RequestPriority[RequestPriority["NORMAL"] = 5] = "NORMAL";
    RequestPriority[RequestPriority["HIGH"] = 10] = "HIGH";
    RequestPriority[RequestPriority["CRITICAL"] = 15] = "CRITICAL";
})(RequestPriority || (RequestPriority = {}));
/**
 * Priority Queue for managing concurrent requests
 */
export class RequestQueue {
    constructor(config = {}) {
        this.queue = [];
        this.running = new Set();
        this.completed = 0;
        this.failed = 0;
        this.waitTimes = [];
        this.processTimes = [];
        this.maxConcurrent = config.maxConcurrent || 10;
        this.defaultTimeout = config.defaultTimeout || 30000; // 30 seconds
        this.defaultMaxRetries = config.defaultMaxRetries || 2;
    }
    /**
     * Add request to queue with priority
     */
    async enqueue(fn, options = {}) {
        const id = options.id || this.generateId();
        const priority = options.priority || RequestPriority.NORMAL;
        const timeout = options.timeout || this.defaultTimeout;
        const maxRetries = options.maxRetries ?? this.defaultMaxRetries;
        return new Promise((resolve, reject) => {
            const request = {
                id,
                fn,
                priority,
                resolve,
                reject,
                timestamp: Date.now(),
                timeout,
                retries: 0,
                maxRetries,
            };
            // Insert in priority order (higher priority first)
            const insertIndex = this.queue.findIndex((r) => r.priority < priority);
            if (insertIndex === -1) {
                this.queue.push(request);
            }
            else {
                this.queue.splice(insertIndex, 0, request);
            }
            // Try to process queue
            this.processQueue();
        });
    }
    /**
     * Process queued requests
     */
    async processQueue() {
        // Check if we can process more requests
        while (this.running.size < this.maxConcurrent && this.queue.length > 0) {
            const request = this.queue.shift();
            if (!request)
                break;
            this.running.add(request.id);
            this.executeRequest(request);
        }
    }
    /**
     * Execute a single request
     */
    async executeRequest(request) {
        const startTime = Date.now();
        const waitTime = startTime - request.timestamp;
        // Record wait time
        this.waitTimes.push(waitTime);
        if (this.waitTimes.length > 100) {
            this.waitTimes.shift(); // Keep only last 100
        }
        try {
            // Execute with timeout
            const result = await this.executeWithTimeout(request.fn, request.timeout);
            // Record process time
            const processTime = Date.now() - startTime;
            this.processTimes.push(processTime);
            if (this.processTimes.length > 100) {
                this.processTimes.shift();
            }
            // Success
            this.completed++;
            request.resolve(result);
        }
        catch (error) {
            // Check if we should retry
            if (request.retries < request.maxRetries) {
                request.retries++;
                console.log(`Retrying request ${request.id} (attempt ${request.retries}/${request.maxRetries})`);
                // Re-enqueue with same priority
                this.queue.unshift(request);
            }
            else {
                // Max retries reached, fail the request
                this.failed++;
                request.reject(error);
            }
        }
        finally {
            // Remove from running set
            this.running.delete(request.id);
            // Process next request
            this.processQueue();
        }
    }
    /**
     * Execute function with timeout
     */
    executeWithTimeout(fn, timeout) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                reject(new Error(`Request timeout after ${timeout}ms`));
            }, timeout);
            void (async () => {
                try {
                    const result = await fn();
                    clearTimeout(timer);
                    resolve(result);
                }
                catch (error) {
                    clearTimeout(timer);
                    reject(error);
                }
            })();
        });
    }
    /**
     * Generate unique request ID
     */
    generateId() {
        return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
     * Get queue statistics
     */
    getStats() {
        const avgWaitTime = this.waitTimes.length > 0
            ? this.waitTimes.reduce((a, b) => a + b, 0) / this.waitTimes.length
            : 0;
        const avgProcessTime = this.processTimes.length > 0
            ? this.processTimes.reduce((a, b) => a + b, 0) / this.processTimes.length
            : 0;
        return {
            pending: this.queue.length,
            running: this.running.size,
            completed: this.completed,
            failed: this.failed,
            totalProcessed: this.completed + this.failed,
            averageWaitTime: Math.round(avgWaitTime),
            averageProcessTime: Math.round(avgProcessTime),
        };
    }
    /**
     * Clear all pending requests
     */
    clear() {
        for (const request of this.queue) {
            request.reject(new Error('Queue cleared'));
        }
        this.queue = [];
    }
    /**
     * Update max concurrent requests
     */
    setMaxConcurrent(max) {
        this.maxConcurrent = max;
        this.processQueue();
    }
    /**
     * Check if queue is empty
     */
    isEmpty() {
        return this.queue.length === 0 && this.running.size === 0;
    }
    /**
     * Get current queue size
     */
    size() {
        return this.queue.length;
    }
    /**
     * Get number of running requests
     */
    runningCount() {
        return this.running.size;
    }
}
/**
 * Global request queue instance (singleton)
 */
let globalQueue = null;
export function getGlobalQueue(config) {
    if (!globalQueue) {
        globalQueue = new RequestQueue(config);
    }
    return globalQueue;
}
/**
 * Helper function to enqueue request using global queue
 */
export async function enqueueRequest(fn, options) {
    const queue = getGlobalQueue();
    return queue.enqueue(fn, options);
}
export default RequestQueue;
