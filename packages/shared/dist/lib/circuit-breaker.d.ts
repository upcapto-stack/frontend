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
export declare enum CircuitState {
    CLOSED = "CLOSED",// Normal operation
    OPEN = "OPEN",// Circuit is open, requests fail fast
    HALF_OPEN = "HALF_OPEN"
}
export interface CircuitBreakerConfig {
    failureThreshold: number;
    successThreshold: number;
    timeout: number;
    resetTimeout?: number;
    onStateChange?: (from: CircuitState, to: CircuitState) => void;
    onFailure?: (error: Error) => void;
    onSuccess?: () => void;
}
export interface CircuitBreakerStats {
    state: CircuitState;
    failures: number;
    successes: number;
    totalRequests: number;
    lastFailureTime?: number;
    lastSuccessTime?: number;
    nextAttemptTime?: number;
}
export declare class CircuitBreakerError extends Error {
    circuitState: CircuitState;
    constructor(message: string, circuitState: CircuitState);
}
/**
 * Circuit Breaker Implementation
 */
export declare class CircuitBreaker {
    private config;
    private state;
    private failureCount;
    private successCount;
    private totalRequests;
    private lastFailureTime?;
    private lastSuccessTime?;
    private nextAttemptTime?;
    private resetTimer?;
    constructor(config: CircuitBreakerConfig);
    /**
     * Execute function with circuit breaker protection
     */
    execute<T>(fn: () => Promise<T>, fallback?: () => Promise<T>): Promise<T>;
    /**
     * Handle successful execution
     */
    private onSuccess;
    /**
     * Handle failed execution
     */
    private onFailure;
    /**
     * Transition to new state
     */
    private transitionTo;
    /**
     * Set timer to reset failure count
     */
    private setResetTimer;
    /**
     * Clear reset timer
     */
    private clearResetTimer;
    /**
     * Get current stats
     */
    getStats(): CircuitBreakerStats;
    /**
     * Manually open circuit
     */
    open(): void;
    /**
     * Manually close circuit
     */
    close(): void;
    /**
     * Reset circuit breaker
     */
    reset(): void;
    /**
     * Check if circuit is open
     */
    isOpen(): boolean;
    /**
     * Check if circuit is closed
     */
    isClosed(): boolean;
    /**
     * Check if circuit is half-open
     */
    isHalfOpen(): boolean;
}
/**
 * Common Circuit Breaker Configurations
 */
export declare const CIRCUIT_BREAKER_PRESETS: {
    STRICT: {
        failureThreshold: number;
        successThreshold: number;
        timeout: number;
        resetTimeout: number;
    };
    STANDARD: {
        failureThreshold: number;
        successThreshold: number;
        timeout: number;
        resetTimeout: number;
    };
    LENIENT: {
        failureThreshold: number;
        successThreshold: number;
        timeout: number;
        resetTimeout: number;
    };
    FAST: {
        failureThreshold: number;
        successThreshold: number;
        timeout: number;
        resetTimeout: number;
    };
};
export default CircuitBreaker;
