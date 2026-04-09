/**
 * Optimized API utility functions with retry logic and better timeout handling
 */

import { HRMS_API_URL, API_BASE_URL, API_TIMEOUT, API_TIMEOUT_GET, API_TIMEOUT_POST, API_TIMEOUT_HEALTH, USE_MOCK_API } from './api-config'
import { getAuthHeaders } from './api-auth'

export interface ApiResponse<T = any> {
  success: boolean
  data?: T | null
  error?: string | null
  message?: string | null
}

interface RetryOptions {
  maxRetries?: number
  retryDelay?: number
  retryableStatuses?: number[]
}

/**
 * Get timeout based on request method
 */
function getTimeout(method: string = 'GET', isHealthCheck: boolean = false): number {
  if (isHealthCheck) return API_TIMEOUT_HEALTH
  if (method.toUpperCase() === 'GET') return API_TIMEOUT_GET
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method.toUpperCase())) return API_TIMEOUT_POST
  return API_TIMEOUT
}

/**
 * Sleep utility for retry delays
 */
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Optimized fetch with retry logic and exponential backoff
 */
export async function optimizedFetch<T = any>(
  url: string,
  options: RequestInit = {},
  retryOptions: RetryOptions = {}
): Promise<ApiResponse<T>> {
  const {
    maxRetries = 2, // Reduced retries for faster failure
    retryDelay = 500, // Initial delay 500ms
    retryableStatuses = [408, 429, 500, 502, 503, 504] // Retry on these statuses
  } = retryOptions

  const method = options.method || 'GET'
  const isHealthCheck = url.includes('/health') || url.includes('/status')
  const timeout = getTimeout(method, isHealthCheck)

  // Build full URL
  let fullUrl = url
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    if (url.startsWith('/api/')) {
      fullUrl = url
    } else if (url.startsWith('/')) {
      fullUrl = `${API_BASE_URL}${url}`
    } else {
      fullUrl = `${HRMS_API_URL}/${url}`
    }
  }

  let lastError: Error | null = null
  let lastResponse: Response | null = null

  // Retry loop
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), timeout)

      const isFormData = options?.body instanceof FormData
      const response = await fetch(fullUrl, {
        ...options,
        signal: controller.signal,
        headers: {
          ...(typeof window !== 'undefined' ? getAuthHeaders() : {}),
          ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
          ...(options?.headers as Record<string, string>),
        },
      })

      clearTimeout(timeoutId)
      lastResponse = response

      // Success
      if (response.ok) {
        const data = await safeJsonParse<T>(response)
        return data
      }

      // Check if we should retry
      if (attempt < maxRetries && retryableStatuses.includes(response.status)) {
        const delay = retryDelay * Math.pow(2, attempt) // Exponential backoff
        console.warn(`⚠️  Request failed with ${response.status}, retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries})`)
        await sleep(delay)
        continue
      }

      // Don't retry, return error
      return await safeJsonParse<T>(response)

    } catch (error: unknown) {
      lastError = error as Error

      // Check if it's a timeout or network error that we should retry
      if (attempt < maxRetries) {
        const isRetryable = 
          (error instanceof Error && error.name === 'AbortError') ||
          (error instanceof Error && error.message?.includes('Failed to fetch'))

        if (isRetryable) {
          const delay = retryDelay * Math.pow(2, attempt)
          console.warn(`⚠️  Network error, retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries})`)
          await sleep(delay)
          continue
        }
      }

      // Don't retry or max retries reached
      if (error instanceof Error && error.name === 'AbortError') {
        return {
          success: false,
          error: 'Request timeout',
          message: `Request exceeded timeout of ${timeout}ms`
        }
      }

      return {
        success: false,
        error: 'Network error',
        message: error instanceof Error ? error.message : 'Unknown network error'
      }
    }
  }

  // All retries exhausted
  return {
    success: false,
    error: 'Request failed',
    message: lastError?.message || `Request failed after ${maxRetries + 1} attempts`
  }
}

/**
 * Safely parse JSON response
 */
async function safeJsonParse<T = any>(response: Response): Promise<ApiResponse<T>> {
  try {
    const text = await response.text()
    
    // Check if response is HTML (error page)
    if (text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
      return {
        success: false,
        error: 'Server returned HTML instead of JSON',
        message: 'API endpoint may not be available'
      }
    }
    
    // Try to parse as JSON
    const data = JSON.parse(text)
    return {
      success: response.ok,
      data: data.data || data,
      error: response.ok ? undefined : data.message || 'Request failed',
      message: data.message
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to parse JSON response',
      message: error instanceof Error ? error.message : 'Unknown parsing error'
    }
  }
}

/**
 * Optimized safe fetch (backward compatible)
 */
export async function safeFetch<T = any>(
  url: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  return optimizedFetch<T>(url, options, {
    maxRetries: 1, // Single retry for backward compatibility
    retryDelay: 300
  })
}

