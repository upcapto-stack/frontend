/**
 * Circuit Breaker Pattern Implementation
 * Prevents cascading failures and provides graceful degradation
 * 
 * States: CLOSED -> OPEN -> HALF_OPEN -> CLOSED
 * 
 * @module CircuitBreaker
 * @author HRMS Team
 * @version 2.0.0
 */

export enum CircuitState {
  CLOSED = 'CLOSED', // Normal operation
  OPEN = 'OPEN', // Circuit is open, requests fail fast
  HALF_OPEN = 'HALF_OPEN', // Testing if service recovered
}

export interface CircuitBreakerConfig {
  failureThreshold: number // Number of failures before opening circuit
  successThreshold: number // Number of successes to close circuit from half-open
  timeout: number // Time in ms to wait before attempting recovery
  resetTimeout?: number // Time in ms before resetting failure count
  onStateChange?: (from: CircuitState, to: CircuitState) => void
  onFailure?: (error: Error) => void
  onSuccess?: () => void
}

export interface CircuitBreakerStats {
  state: CircuitState
  failures: number
  successes: number
  totalRequests: number
  lastFailureTime?: number
  lastSuccessTime?: number
  nextAttemptTime?: number
}

export class CircuitBreakerError extends Error {
  constructor(message: string, public circuitState: CircuitState) {
    super(message)
    this.name = 'CircuitBreakerError'
  }
}

/**
 * Circuit Breaker Implementation
 */
export class CircuitBreaker {
  private state: CircuitState = CircuitState.CLOSED
  private failureCount: number = 0
  private successCount: number = 0
  private totalRequests: number = 0
  private lastFailureTime?: number
  private lastSuccessTime?: number
  private nextAttemptTime?: number
  private resetTimer?: NodeJS.Timeout

  constructor(private config: CircuitBreakerConfig) {}

  /**
   * Execute function with circuit breaker protection
   */
  async execute<T>(fn: () => Promise<T>, fallback?: () => Promise<T>): Promise<T> {
    this.totalRequests++

    // Check if circuit is open
    if (this.state === CircuitState.OPEN) {
      const now = Date.now()
      
      // Check if timeout has passed
      if (this.nextAttemptTime && now < this.nextAttemptTime) {
        // Circuit still open, fail fast
        if (fallback) {
          console.log('Circuit breaker OPEN, using fallback')
          return await fallback()
        }
        throw new CircuitBreakerError(
          `Circuit breaker is OPEN. Next attempt at ${new Date(this.nextAttemptTime).toISOString()}`,
          CircuitState.OPEN
        )
      }

      // Timeout passed, transition to HALF_OPEN
      this.transitionTo(CircuitState.HALF_OPEN)
    }

    try {
      // Execute the function
      const result = await fn()

      // Success
      this.onSuccess()

      return result
    } catch (error) {
      // Failure
      this.onFailure(error as Error)

      // Use fallback if available
      if (fallback) {
        console.log('Request failed, using fallback')
        return await fallback()
      }

      throw error
    }
  }

  /**
   * Handle successful execution
   */
  private onSuccess(): void {
    this.lastSuccessTime = Date.now()

    if (this.state === CircuitState.HALF_OPEN) {
      this.successCount++

      // Check if we have enough successes to close the circuit
      if (this.successCount >= this.config.successThreshold) {
        this.transitionTo(CircuitState.CLOSED)
      }
    } else if (this.state === CircuitState.CLOSED) {
      // Reset failure count on success
      this.failureCount = 0
      this.clearResetTimer()
    }

    // Call callback
    if (this.config.onSuccess) {
      this.config.onSuccess()
    }
  }

  /**
   * Handle failed execution
   */
  private onFailure(error: Error): void {
    this.lastFailureTime = Date.now()
    this.failureCount++

    if (this.state === CircuitState.HALF_OPEN) {
      // If failure in half-open state, immediately go back to open
      this.transitionTo(CircuitState.OPEN)
    } else if (this.state === CircuitState.CLOSED) {
      // Check if we've reached failure threshold
      if (this.failureCount >= this.config.failureThreshold) {
        this.transitionTo(CircuitState.OPEN)
      } else {
        // Set reset timer if configured
        if (this.config.resetTimeout) {
          this.setResetTimer()
        }
      }
    }

    // Call callback
    if (this.config.onFailure) {
      this.config.onFailure(error)
    }
  }

  /**
   * Transition to new state
   */
  private transitionTo(newState: CircuitState): void {
    const oldState = this.state

    if (oldState === newState) return

    this.state = newState

    // Reset counters based on new state
    if (newState === CircuitState.OPEN) {
      this.nextAttemptTime = Date.now() + this.config.timeout
      this.successCount = 0
    } else if (newState === CircuitState.HALF_OPEN) {
      this.successCount = 0
      this.failureCount = 0
    } else if (newState === CircuitState.CLOSED) {
      this.failureCount = 0
      this.successCount = 0
      this.nextAttemptTime = undefined
    }

    // Clear reset timer
    this.clearResetTimer()

    // Call callback
    if (this.config.onStateChange) {
      this.config.onStateChange(oldState, newState)
    }

    console.log(`Circuit breaker state changed: ${oldState} -> ${newState}`)
  }

  /**
   * Set timer to reset failure count
   */
  private setResetTimer(): void {
    this.clearResetTimer()

    if (this.config.resetTimeout) {
      this.resetTimer = setTimeout(() => {
        this.failureCount = 0
        console.log('Circuit breaker failure count reset')
      }, this.config.resetTimeout)
    }
  }

  /**
   * Clear reset timer
   */
  private clearResetTimer(): void {
    if (this.resetTimer) {
      clearTimeout(this.resetTimer)
      this.resetTimer = undefined
    }
  }

  /**
   * Get current stats
   */
  getStats(): CircuitBreakerStats {
    return {
      state: this.state,
      failures: this.failureCount,
      successes: this.successCount,
      totalRequests: this.totalRequests,
      lastFailureTime: this.lastFailureTime,
      lastSuccessTime: this.lastSuccessTime,
      nextAttemptTime: this.nextAttemptTime,
    }
  }

  /**
   * Manually open circuit
   */
  open(): void {
    this.transitionTo(CircuitState.OPEN)
  }

  /**
   * Manually close circuit
   */
  close(): void {
    this.transitionTo(CircuitState.CLOSED)
  }

  /**
   * Reset circuit breaker
   */
  reset(): void {
    this.failureCount = 0
    this.successCount = 0
    this.totalRequests = 0
    this.lastFailureTime = undefined
    this.lastSuccessTime = undefined
    this.nextAttemptTime = undefined
    this.clearResetTimer()
    this.state = CircuitState.CLOSED
  }

  /**
   * Check if circuit is open
   */
  isOpen(): boolean {
    return this.state === CircuitState.OPEN
  }

  /**
   * Check if circuit is closed
   */
  isClosed(): boolean {
    return this.state === CircuitState.CLOSED
  }

  /**
   * Check if circuit is half-open
   */
  isHalfOpen(): boolean {
    return this.state === CircuitState.HALF_OPEN
  }
}

/**
 * Common Circuit Breaker Configurations
 */
export const CIRCUIT_BREAKER_PRESETS = {
  // Strict - Opens quickly, slow recovery
  STRICT: {
    failureThreshold: 3,
    successThreshold: 5,
    timeout: 60000, // 1 minute
    resetTimeout: 30000, // 30 seconds
  },
  // Standard - Balanced settings
  STANDARD: {
    failureThreshold: 5,
    successThreshold: 3,
    timeout: 30000, // 30 seconds
    resetTimeout: 60000, // 1 minute
  },
  // Lenient - Tolerant of failures
  LENIENT: {
    failureThreshold: 10,
    successThreshold: 2,
    timeout: 15000, // 15 seconds
    resetTimeout: 120000, // 2 minutes
  },
  // Fast - Quick recovery for high-traffic services
  FAST: {
    failureThreshold: 5,
    successThreshold: 2,
    timeout: 5000, // 5 seconds
    resetTimeout: 10000, // 10 seconds
  },
}

export default CircuitBreaker
