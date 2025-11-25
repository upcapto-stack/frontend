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
export var CircuitState;
(function (CircuitState) {
    CircuitState["CLOSED"] = "CLOSED";
    CircuitState["OPEN"] = "OPEN";
    CircuitState["HALF_OPEN"] = "HALF_OPEN";
})(CircuitState || (CircuitState = {}));
export class CircuitBreakerError extends Error {
    constructor(message, circuitState) {
        super(message);
        this.circuitState = circuitState;
        this.name = 'CircuitBreakerError';
    }
}
/**
 * Circuit Breaker Implementation
 */
export class CircuitBreaker {
    constructor(config) {
        this.config = config;
        this.state = CircuitState.CLOSED;
        this.failureCount = 0;
        this.successCount = 0;
        this.totalRequests = 0;
    }
    /**
     * Execute function with circuit breaker protection
     */
    async execute(fn, fallback) {
        this.totalRequests++;
        // Check if circuit is open
        if (this.state === CircuitState.OPEN) {
            const now = Date.now();
            // Check if timeout has passed
            if (this.nextAttemptTime && now < this.nextAttemptTime) {
                // Circuit still open, fail fast
                if (fallback) {
                    console.log('Circuit breaker OPEN, using fallback');
                    return await fallback();
                }
                throw new CircuitBreakerError(`Circuit breaker is OPEN. Next attempt at ${new Date(this.nextAttemptTime).toISOString()}`, CircuitState.OPEN);
            }
            // Timeout passed, transition to HALF_OPEN
            this.transitionTo(CircuitState.HALF_OPEN);
        }
        try {
            // Execute the function
            const result = await fn();
            // Success
            this.onSuccess();
            return result;
        }
        catch (error) {
            // Failure
            this.onFailure(error);
            // Use fallback if available
            if (fallback) {
                console.log('Request failed, using fallback');
                return await fallback();
            }
            throw error;
        }
    }
    /**
     * Handle successful execution
     */
    onSuccess() {
        this.lastSuccessTime = Date.now();
        if (this.state === CircuitState.HALF_OPEN) {
            this.successCount++;
            // Check if we have enough successes to close the circuit
            if (this.successCount >= this.config.successThreshold) {
                this.transitionTo(CircuitState.CLOSED);
            }
        }
        else if (this.state === CircuitState.CLOSED) {
            // Reset failure count on success
            this.failureCount = 0;
            this.clearResetTimer();
        }
        // Call callback
        if (this.config.onSuccess) {
            this.config.onSuccess();
        }
    }
    /**
     * Handle failed execution
     */
    onFailure(error) {
        this.lastFailureTime = Date.now();
        this.failureCount++;
        if (this.state === CircuitState.HALF_OPEN) {
            // If failure in half-open state, immediately go back to open
            this.transitionTo(CircuitState.OPEN);
        }
        else if (this.state === CircuitState.CLOSED) {
            // Check if we've reached failure threshold
            if (this.failureCount >= this.config.failureThreshold) {
                this.transitionTo(CircuitState.OPEN);
            }
            else {
                // Set reset timer if configured
                if (this.config.resetTimeout) {
                    this.setResetTimer();
                }
            }
        }
        // Call callback
        if (this.config.onFailure) {
            this.config.onFailure(error);
        }
    }
    /**
     * Transition to new state
     */
    transitionTo(newState) {
        const oldState = this.state;
        if (oldState === newState)
            return;
        this.state = newState;
        // Reset counters based on new state
        if (newState === CircuitState.OPEN) {
            this.nextAttemptTime = Date.now() + this.config.timeout;
            this.successCount = 0;
        }
        else if (newState === CircuitState.HALF_OPEN) {
            this.successCount = 0;
            this.failureCount = 0;
        }
        else if (newState === CircuitState.CLOSED) {
            this.failureCount = 0;
            this.successCount = 0;
            this.nextAttemptTime = undefined;
        }
        // Clear reset timer
        this.clearResetTimer();
        // Call callback
        if (this.config.onStateChange) {
            this.config.onStateChange(oldState, newState);
        }
        console.log(`Circuit breaker state changed: ${oldState} -> ${newState}`);
    }
    /**
     * Set timer to reset failure count
     */
    setResetTimer() {
        this.clearResetTimer();
        if (this.config.resetTimeout) {
            this.resetTimer = setTimeout(() => {
                this.failureCount = 0;
                console.log('Circuit breaker failure count reset');
            }, this.config.resetTimeout);
        }
    }
    /**
     * Clear reset timer
     */
    clearResetTimer() {
        if (this.resetTimer) {
            clearTimeout(this.resetTimer);
            this.resetTimer = undefined;
        }
    }
    /**
     * Get current stats
     */
    getStats() {
        return {
            state: this.state,
            failures: this.failureCount,
            successes: this.successCount,
            totalRequests: this.totalRequests,
            lastFailureTime: this.lastFailureTime,
            lastSuccessTime: this.lastSuccessTime,
            nextAttemptTime: this.nextAttemptTime,
        };
    }
    /**
     * Manually open circuit
     */
    open() {
        this.transitionTo(CircuitState.OPEN);
    }
    /**
     * Manually close circuit
     */
    close() {
        this.transitionTo(CircuitState.CLOSED);
    }
    /**
     * Reset circuit breaker
     */
    reset() {
        this.failureCount = 0;
        this.successCount = 0;
        this.totalRequests = 0;
        this.lastFailureTime = undefined;
        this.lastSuccessTime = undefined;
        this.nextAttemptTime = undefined;
        this.clearResetTimer();
        this.state = CircuitState.CLOSED;
    }
    /**
     * Check if circuit is open
     */
    isOpen() {
        return this.state === CircuitState.OPEN;
    }
    /**
     * Check if circuit is closed
     */
    isClosed() {
        return this.state === CircuitState.CLOSED;
    }
    /**
     * Check if circuit is half-open
     */
    isHalfOpen() {
        return this.state === CircuitState.HALF_OPEN;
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
};
export default CircuitBreaker;
