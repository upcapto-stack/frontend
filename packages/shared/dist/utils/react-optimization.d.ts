/**
 * React Optimization Utilities
 * Helpers for memoization and performance optimization
 */
import React, { ComponentType } from 'react';
/**
 * Memoize component with custom comparison
 */
export declare function memoizeComponent<P extends object>(Component: ComponentType<P>, areEqual?: (prevProps: P, nextProps: P) => boolean): React.MemoExoticComponent<React.ComponentType<P>>;
/**
 * Memoize expensive computation
 */
export declare function useExpensiveComputation<T>(computeFn: () => T, deps: React.DependencyList): T;
/**
 * Memoize callback function
 */
export declare function useStableCallback<T extends (...args: any[]) => any>(callback: T, deps: React.DependencyList): T;
/**
 * Debounce hook for expensive operations
 */
export declare function useDebounce<T>(value: T, delay: number): T;
/**
 * Throttle hook for rate limiting
 */
export declare function useThrottle<T>(value: T, limit: number): T;
