/**
 * Performance Monitoring and Metrics
 * Tracks Core Web Vitals and custom metrics
 */

export interface PerformanceMetrics {
  // Core Web Vitals
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay
  cls?: number; // Cumulative Layout Shift
  fcp?: number; // First Contentful Paint
  ttfb?: number; // Time to First Byte
  // Custom metrics
  pageLoadTime?: number;
  apiResponseTime?: number;
  renderTime?: number;
}

class PerformanceMonitor {
  private metrics: PerformanceMetrics = {};
  private observers: PerformanceObserver[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      this.init();
    }
  }

  private init() {
    // Track Core Web Vitals
    this.trackLCP();
    this.trackFID();
    this.trackCLS();
    this.trackFCP();
    this.trackTTFB();
    this.trackPageLoad();
  }

  private trackLCP() {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as any;
        const lcpValue = lastEntry.renderTime || lastEntry.loadTime;
        if (lcpValue !== undefined) {
          this.metrics.lcp = lcpValue;
          this.reportMetric('lcp', lcpValue);
        }
      });
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
      this.observers.push(observer);
    } catch (e) {
      console.warn('LCP tracking not supported');
    }
  }

  private trackFID() {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          this.metrics.fid = entry.processingStart - entry.startTime;
          this.reportMetric('fid', this.metrics.fid);
        });
      });
      observer.observe({ entryTypes: ['first-input'] });
      this.observers.push(observer);
    } catch (e) {
      console.warn('FID tracking not supported');
    }
  }

  private trackCLS() {
    try {
      let clsValue = 0;
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            this.metrics.cls = clsValue;
            this.reportMetric('cls', clsValue);
          }
        });
      });
      observer.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(observer);
    } catch (e) {
      console.warn('CLS tracking not supported');
    }
  }

  private trackFCP() {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (entry.name === 'first-contentful-paint' && entry.startTime !== undefined) {
            this.metrics.fcp = entry.startTime;
            this.reportMetric('fcp', entry.startTime);
          }
        });
      });
      observer.observe({ entryTypes: ['paint'] });
      this.observers.push(observer);
    } catch (e) {
      console.warn('FCP tracking not supported');
    }
  }

  private trackTTFB() {
    if (performance.timing) {
      const ttfb = performance.timing.responseStart - performance.timing.requestStart;
      this.metrics.ttfb = ttfb;
      this.reportMetric('ttfb', ttfb);
    }
  }

  private trackPageLoad() {
    if (performance.timing) {
      const pageLoadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
      this.metrics.pageLoadTime = pageLoadTime;
      this.reportMetric('pageLoadTime', pageLoadTime);
    }
  }

  /**
   * Track API response time
   */
  trackAPIResponse(url: string, startTime: number, endTime: number) {
    const responseTime = endTime - startTime;
    this.metrics.apiResponseTime = responseTime;
    this.reportMetric('apiResponseTime', responseTime, { url });
    
    // Log slow API calls (sanitize URL to prevent exposing sensitive information)
    if (responseTime > 1000) {
      const sanitizedUrl = url.replace(/https?:\/\/[^\/]+/, '[backend]')
      console.warn(`Slow API call: ${sanitizedUrl} took ${responseTime}ms`);
    }
  }

  /**
   * Track component render time
   */
  trackRender(componentName: string, startTime: number, endTime: number) {
    const renderTime = endTime - startTime;
    this.reportMetric('renderTime', renderTime, { component: componentName });
    
    // Log slow renders
    if (renderTime > 100) {
      console.warn(`Slow render: ${componentName} took ${renderTime}ms`);
    }
  }

  /**
   * Report metric to analytics/monitoring service
   */
  private reportMetric(name: string, value: number, metadata?: Record<string, any>) {
    // Send to your analytics service (e.g., Sentry, Google Analytics, etc.)
    if (process.env.NODE_ENV === 'production') {
      // Example: Send to Sentry
      if (typeof window !== 'undefined' && (window as any).Sentry) {
        (window as any).Sentry.metrics.distribution(name, value, {
          unit: 'millisecond',
          tags: metadata || {},
        });
      }
      
      // Example: Send to custom analytics endpoint
      if (process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT) {
        fetch(process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, value, metadata, timestamp: Date.now() }),
          keepalive: true,
        }).catch(() => {
          // Silently fail analytics
        });
      }
    }
  }

  /**
   * Get current metrics
   */
  getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  /**
   * Cleanup observers
   */
  destroy() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
  }
}

// Singleton instance
export const performanceMonitor = typeof window !== 'undefined' 
  ? new PerformanceMonitor() 
  : null;

export default performanceMonitor;

