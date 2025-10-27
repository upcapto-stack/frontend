/**
 * Performance Optimization Utilities
 * Code splitting, lazy loading, and performance monitoring
 */

import { lazy, ComponentType } from 'react'
import { Search, Monitor, Search as SearchIcon, Monitor as MonitorIcon } from 'lucide-react'


// Lazy load with retry logic
export function lazyWithRetry<T extends ComponentType<any>>(
  componentImport: () => Promise<{ default: T }>,
  retries = 3,
  interval = 1000
): ComponentType<any> {
  return lazy(async () => {
    for (let i = 0; i < retries; i++) {
      try {
        return await componentImport()
      } catch (error) {
        if (i === retries - 1) throw error
        
        // Wait before retry
        await new Promise(resolve => setTimeout(resolve, interval * (i + 1)))
      }
    }
    throw new Error('Failed to load component after retries')
  })
}

// Preload component
export function preloadComponent(componentImport: () => Promise<any>): void {
  componentImport()
}

// Image optimization helper
export function getOptimizedImageUrl(
  url: string,
  width?: number,
  quality?: number
): string {
  const params = new URLSearchParams()
  if (width) params.set('w', width.toString())
  if (quality) params.set('q', quality.toString())
  
  return `${url}?${params.toString()}`
}

// Debounce function
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }
    
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Throttle function
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false
  
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Performance monitoring
export class PerformanceMonitor {
  private static marks: Map<string, number> = new Map()

  static start(label: string): void {
    this.marks.set(label, performance.now())
  }

  static end(label: string): number {
    const startTime = this.marks.get(label)
    if (!startTime) {
      console.warn(`No start mark found for: ${label}`)
      return 0
    }

    const duration = performance.now() - startTime
    this.marks.delete(label)
    
    console.log(`⏱️ ${label}: ${duration.toFixed(2)}ms`)
    return duration
  }

  static measure(label: string, fn: () => void): void {
    this.start(label)
    fn()
    this.end(label)
  }

  static async measureAsync(label: string, fn: () => Promise<void>): Promise<void> {
    this.start(label)
    await fn()
    this.end(label)
  }
}

// Cache with TTL
export class CacheWithTTL<T = any> {
  private cache: Map<string, { value: T; expiry: number }> = new Map()

  set(key: string, value: T, ttl: number = 300000): void {
    const expiry = Date.now() + ttl
    this.cache.set(key, { value, expiry })
  }

  get(key: string): T | null {
    const item = this.cache.get(key)
    if (!item) return null

    if (Date.now() > item.expiry) {
      this.cache.delete(key)
      return null
    }

    return item.value
  }

  clear(): void {
    this.cache.clear()
  }

  delete(key: string): void {
    this.cache.delete(key)
  }
}

// Intersection Observer hook for lazy loading
export function createIntersectionObserver(
  callback: (entry: IntersectionObserverEntry) => void,
  options?: IntersectionObserverInit
): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null
  }

  return new IntersectionObserver((entries) => {
    entries.forEach(callback)
  }, options)
}

// Prefetch link
export function prefetchRoute(href: string): void {
  if (typeof window === 'undefined') return

  const link = document.createElement('link')
  link.rel = 'prefetch'
  link.href = href
  document.head.appendChild(link)
}

// Preconnect to origin
export function preconnect(origin: string): void {
  if (typeof window === 'undefined') return

  const link = document.createElement('link')
  link.rel = 'preconnect'
  link.href = origin
  document.head.appendChild(link)
}

// Web Vitals logging
export function logWebVitals(metric: any): void {
  console.log(metric)
  
  // Send to analytics
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', metric.name, {
      value: Math.round(metric.value),
      metric_id: metric.id,
      metric_value: metric.value,
      metric_delta: metric.delta,
    })
  }
}

// Bundle size analyzer
export function analyzeBundleSize(): void {
  if (process.env.NODE_ENV === 'development') {
    import('webpack-bundle-analyzer').then(({ BundleAnalyzerPlugin }) => {
      console.log('Bundle analysis available at http://localhost:8888')
    })
  }
}

export default {
  lazyWithRetry,
  preloadComponent,
  debounce,
  throttle,
  PerformanceMonitor,
  CacheWithTTL,
  prefetchRoute,
  preconnect,
  logWebVitals,
}
