/**
 * Performance optimization utilities
 * @fileoverview Collection of performance optimization functions and hooks
 */

import React, { useCallback, useMemo, useRef, useEffect, useState } from 'react';

/**
 * Debounce function for performance optimization
 * @param func Function to debounce
 * @param delay Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Throttle function for performance optimization
 * @param func Function to throttle
 * @param limit Time limit in milliseconds
 * @returns Throttled function
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Memoization utility for expensive calculations
 * @param fn Function to memoize
 * @returns Memoized function
 */
export function memoize<T extends (...args: any[]) => any>(fn: T): T {
  const cache = new Map();
  
  return ((...args: Parameters<T>) => {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn(...args);
    cache.set(key, result);
    return result;
  }) as T;
}

/**
 * Image lazy loading utility
 * @param src Image source URL
 * @param placeholder Placeholder image URL
 * @returns Object with image state
 */
export function useLazyImage(src: string, placeholder?: string) {
  const [imageSrc, setImageSrc] = useState(placeholder || '');
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImageSrc(src);
      setIsLoaded(true);
    };
    img.onerror = () => {
      setIsError(true);
    };
    img.src = src;
  }, [src]);

  return { imageSrc, isLoaded, isError };
}

/**
 * Virtual scrolling hook for large lists
 * @param items Array of items
 * @param itemHeight Height of each item
 * @param containerHeight Height of container
 * @returns Virtual scroll state
 */
export function useVirtualScroll<T>(
  items: T[],
  itemHeight: number,
  containerHeight: number
) {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.min(
    visibleStart + Math.ceil(containerHeight / itemHeight) + 1,
    items.length
  );
  
  const visibleItems = items.slice(visibleStart, visibleEnd);
  const totalHeight = items.length * itemHeight;
  const offsetY = visibleStart * itemHeight;

  return {
    visibleItems,
    totalHeight,
    offsetY,
    setScrollTop
  };
}

/**
 * Bundle size optimization - dynamic imports
 * @param importFn Function that returns a dynamic import
 * @returns Promise with the imported module
 */
export function dynamicImport<T>(
  importFn: () => Promise<{ default: T }>
): Promise<T> {
  return importFn().then(module => module.default);
}

/**
 * Code splitting utility for components
 * @param componentImport Dynamic import function
 * @param fallback Fallback component
 * @returns Lazy component
 */
export function lazyComponent<T extends React.ComponentType<any>>(
  componentImport: () => Promise<{ default: T }>,
  fallback?: React.ComponentType
) {
  return React.lazy(componentImport);
}

/**
 * Performance monitoring
 * @param name Performance mark name
 * @returns Object with start/end methods
 */
export function createPerformanceMonitor(name: string) {
  const start = () => {
    performance.mark(`${name}-start`);
  };

  const end = () => {
    performance.mark(`${name}-end`);
    performance.measure(name, `${name}-start`, `${name}-end`);
    
    const measure = performance.getEntriesByName(name)[0];
    return measure.duration;
  };

  return { start, end };
}

/**
 * Memory usage monitoring
 * @returns Current memory usage
 */
export function getMemoryUsage() {
  if ('memory' in performance) {
    const memory = (performance as any).memory;
    return {
      used: Math.round(memory.usedJSHeapSize / 1024 / 1024),
      total: Math.round(memory.totalJSHeapSize / 1024 / 1024),
      limit: Math.round(memory.jsHeapSizeLimit / 1024 / 1024)
    };
  }
  return null;
}

/**
 * Bundle analyzer for development
 * @returns Bundle analysis data
 */
export function analyzeBundle() {
  if (process.env.NODE_ENV === 'development') {
    const scripts = document.querySelectorAll('script[src]');
    const styles = document.querySelectorAll('link[rel="stylesheet"]');
    
    return {
      scripts: Array.from(scripts).map(s => s.getAttribute('src')),
      styles: Array.from(styles).map(s => s.getAttribute('href')),
      totalSize: scripts.length + styles.length
    };
  }
  return null;
}
