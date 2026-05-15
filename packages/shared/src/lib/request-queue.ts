/**
 * Request Queue Manager
 * Manages concurrent API requests with priority support
 * 
 * @module RequestQueue
 * @author HRMS Team
 * @version 2.0.0
 */

export enum RequestPriority {
  LOW = 0,
  NORMAL = 5,
  HIGH = 10,
  CRITICAL = 15,
}

export interface QueuedRequest<T = any> {
  id: string
  fn: () => Promise<T>
  priority: RequestPriority
  resolve: (value: T) => void
  reject: (error: any) => void
  timestamp: number
  timeout?: number
  retries?: number
  maxRetries?: number
}

export interface QueueStats {
  pending: number
  running: number
  completed: number
  failed: number
  totalProcessed: number
  averageWaitTime: number
  averageProcessTime: number
}

/**
 * Priority Queue for managing concurrent requests
 */
export class RequestQueue {
  private queue: QueuedRequest[] = []
  private running: Set<string> = new Set()
  private completed: number = 0
  private failed: number = 0
  private waitTimes: number[] = []
  private processTimes: number[] = []
  
  private maxConcurrent: number
  private defaultTimeout: number
  private defaultMaxRetries: number

  constructor(config: {
    maxConcurrent?: number
    defaultTimeout?: number
    defaultMaxRetries?: number
  } = {}) {
    this.maxConcurrent = config.maxConcurrent || 10
    this.defaultTimeout = config.defaultTimeout || 30000 // 30 seconds
    this.defaultMaxRetries = config.defaultMaxRetries || 2
  }

  /**
   * Add request to queue with priority
   */
  async enqueue<T>(
    fn: () => Promise<T>,
    options: {
      priority?: RequestPriority
      timeout?: number
      maxRetries?: number
      id?: string
    } = {}
  ): Promise<T> {
    const id = options.id || this.generateId()
    const priority = options.priority || RequestPriority.NORMAL
    const timeout = options.timeout || this.defaultTimeout
    const maxRetries = options.maxRetries ?? this.defaultMaxRetries

    return new Promise<T>((resolve, reject) => {
      const request: QueuedRequest<T> = {
        id,
        fn,
        priority,
        resolve,
        reject,
        timestamp: Date.now(),
        timeout,
        retries: 0,
        maxRetries,
      }

      // Insert in priority order (higher priority first)
      const insertIndex = this.queue.findIndex((r) => r.priority < priority)
      if (insertIndex === -1) {
        this.queue.push(request)
      } else {
        this.queue.splice(insertIndex, 0, request)
      }

      // Try to process queue
      this.processQueue()
    })
  }

  /**
   * Process queued requests
   */
  private async processQueue(): Promise<void> {
    // Check if we can process more requests
    while (this.running.size < this.maxConcurrent && this.queue.length > 0) {
      const request = this.queue.shift()
      if (!request) break

      this.running.add(request.id)
      this.executeRequest(request)
    }
  }

  /**
   * Execute a single request
   */
  private async executeRequest<T>(request: QueuedRequest<T>): Promise<void> {
    const startTime = Date.now()
    const waitTime = startTime - request.timestamp

    // Record wait time
    this.waitTimes.push(waitTime)
    if (this.waitTimes.length > 100) {
      this.waitTimes.shift() // Keep only last 100
    }

    try {
      // Execute with timeout
      const result = await this.executeWithTimeout(request.fn, request.timeout!)

      // Record process time
      const processTime = Date.now() - startTime
      this.processTimes.push(processTime)
      if (this.processTimes.length > 100) {
        this.processTimes.shift()
      }

      // Success
      this.completed++
      request.resolve(result)
    } catch (error) {
      // Check if we should retry
      if (request.retries! < request.maxRetries!) {
        request.retries!++
        console.log(`Retrying request ${request.id} (attempt ${request.retries}/${request.maxRetries})`)
        
        // Re-enqueue with same priority
        this.queue.unshift(request)
      } else {
        // Max retries reached, fail the request
        this.failed++
        request.reject(error)
      }
    } finally {
      // Remove from running set
      this.running.delete(request.id)

      // Process next request
      this.processQueue()
    }
  }

  /**
   * Execute function with timeout
   */
  private executeWithTimeout<T>(fn: () => Promise<T>, timeout: number): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`Request timeout after ${timeout}ms`))
      }, timeout)

      void (async () => {
        try {
          const result = await fn()
          clearTimeout(timer)
          resolve(result)
        } catch (error) {
          clearTimeout(timer)
          reject(error)
        }
      })()
    })
  }

  /**
   * Generate unique request ID
   */
  private generateId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  /**
   * Get queue statistics
   */
  getStats(): QueueStats {
    const avgWaitTime =
      this.waitTimes.length > 0
        ? this.waitTimes.reduce((a, b) => a + b, 0) / this.waitTimes.length
        : 0

    const avgProcessTime =
      this.processTimes.length > 0
        ? this.processTimes.reduce((a, b) => a + b, 0) / this.processTimes.length
        : 0

    return {
      pending: this.queue.length,
      running: this.running.size,
      completed: this.completed,
      failed: this.failed,
      totalProcessed: this.completed + this.failed,
      averageWaitTime: Math.round(avgWaitTime),
      averageProcessTime: Math.round(avgProcessTime),
    }
  }

  /**
   * Clear all pending requests
   */
  clear(): void {
    for (const request of this.queue) {
      request.reject(new Error('Queue cleared'))
    }
    this.queue = []
  }

  /**
   * Update max concurrent requests
   */
  setMaxConcurrent(max: number): void {
    this.maxConcurrent = max
    this.processQueue()
  }

  /**
   * Check if queue is empty
   */
  isEmpty(): boolean {
    return this.queue.length === 0 && this.running.size === 0
  }

  /**
   * Get current queue size
   */
  size(): number {
    return this.queue.length
  }

  /**
   * Get number of running requests
   */
  runningCount(): number {
    return this.running.size
  }
}

/**
 * Global request queue instance (singleton)
 */
let globalQueue: RequestQueue | null = null

export function getGlobalQueue(config?: {
  maxConcurrent?: number
  defaultTimeout?: number
  defaultMaxRetries?: number
}): RequestQueue {
  if (!globalQueue) {
    globalQueue = new RequestQueue(config)
  }
  return globalQueue
}

/**
 * Helper function to enqueue request using global queue
 */
export async function enqueueRequest<T>(
  fn: () => Promise<T>,
  options?: {
    priority?: RequestPriority
    timeout?: number
    maxRetries?: number
    id?: string
  }
): Promise<T> {
  const queue = getGlobalQueue()
  return queue.enqueue(fn, options)
}

export default RequestQueue
