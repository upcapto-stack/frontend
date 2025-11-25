/**
 * Performance Monitoring and Metrics
 * Tracks Core Web Vitals and custom metrics
 */
export interface PerformanceMetrics {
    lcp?: number;
    fid?: number;
    cls?: number;
    fcp?: number;
    ttfb?: number;
    pageLoadTime?: number;
    apiResponseTime?: number;
    renderTime?: number;
}
declare class PerformanceMonitor {
    private metrics;
    private observers;
    constructor();
    private init;
    private trackLCP;
    private trackFID;
    private trackCLS;
    private trackFCP;
    private trackTTFB;
    private trackPageLoad;
    /**
     * Track API response time
     */
    trackAPIResponse(url: string, startTime: number, endTime: number): void;
    /**
     * Track component render time
     */
    trackRender(componentName: string, startTime: number, endTime: number): void;
    /**
     * Report metric to analytics/monitoring service
     */
    private reportMetric;
    /**
     * Get current metrics
     */
    getMetrics(): PerformanceMetrics;
    /**
     * Cleanup observers
     */
    destroy(): void;
}
export declare const performanceMonitor: PerformanceMonitor | null;
export default performanceMonitor;
