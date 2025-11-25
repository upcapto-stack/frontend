/**
 * React Optimization Utilities
 * Helpers for memoization and performance optimization
 */
import React, { memo, useMemo, useCallback } from 'react';
/**
 * Memoize component with custom comparison
 */
export function memoizeComponent(Component, areEqual) {
    return memo(Component, areEqual);
}
/**
 * Memoize expensive computation
 */
export function useExpensiveComputation(computeFn, deps) {
    return useMemo(computeFn, deps);
}
/**
 * Memoize callback function
 */
export function useStableCallback(callback, deps) {
    return useCallback(callback, deps);
}
/**
 * Debounce hook for expensive operations
 */
export function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = React.useState(value);
    React.useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
}
/**
 * Throttle hook for rate limiting
 */
export function useThrottle(value, limit) {
    const [throttledValue, setThrottledValue] = React.useState(value);
    const lastRan = React.useRef(Date.now());
    React.useEffect(() => {
        const handler = setTimeout(() => {
            if (Date.now() - lastRan.current >= limit) {
                setThrottledValue(value);
                lastRan.current = Date.now();
            }
        }, limit - (Date.now() - lastRan.current));
        return () => {
            clearTimeout(handler);
        };
    }, [value, limit]);
    return throttledValue;
}
