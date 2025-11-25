'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { apiCache, cachedFetch } from '../lib/api-cache';
import { performanceMonitor } from '../lib/performance-monitor';

interface UseOptimizedFetchOptions {
  enabled?: boolean;
  ttl?: number; // Cache TTL in milliseconds
  refetchInterval?: number; // Auto refetch interval
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
}

export function useOptimizedFetch<T = any>(
  url: string | null,
  options: RequestInit = {},
  fetchOptions: UseOptimizedFetchOptions = {}
) {
  const {
    enabled = true,
    ttl = 5 * 60 * 1000, // 5 minutes default
    refetchInterval,
    onSuccess,
    onError,
  } = fetchOptions;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchData = useCallback(async () => {
    if (!url || !enabled) return;

    setLoading(true);
    setError(null);

    const startTime = performance.now();

    try {
      const result = await cachedFetch<T>(url, options, ttl);
      setData(result);
      onSuccess?.(result);

      // Track performance
      if (performanceMonitor) {
        const endTime = performance.now();
        performanceMonitor.trackAPIResponse(url, startTime, endTime);
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      onError?.(error);
    } finally {
      setLoading(false);
    }
  }, [url, JSON.stringify(options), enabled, ttl, onSuccess, onError]);

  useEffect(() => {
    fetchData();

    // Set up auto-refetch interval
    if (refetchInterval) {
      intervalRef.current = setInterval(fetchData, refetchInterval);
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [fetchData, refetchInterval]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const invalidate = useCallback(() => {
    if (url) {
      const cacheKey = `api:${url}:${JSON.stringify(options)}`;
      apiCache.delete(cacheKey);
    }
  }, [url, JSON.stringify(options)]);

  const refetch = useCallback(() => {
    invalidate();
    fetchData();
  }, [invalidate, fetchData]);

  return {
    data,
    loading,
    error,
    refetch,
    invalidate,
  };
}

