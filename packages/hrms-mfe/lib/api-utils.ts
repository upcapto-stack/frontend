/**
 * Safe API utility functions to handle JSON parsing errors
 * Updated to use environment variables for API URLs
 */

import { HRMS_API_URL, API_BASE_URL, API_TIMEOUT, USE_MOCK_API } from './api-config'

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

/**
 * Safely parse JSON response, handling HTML error pages
 */
export async function safeJsonParse<T = any>(response: Response): Promise<ApiResponse<T>> {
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
 * Safe fetch wrapper that handles JSON parsing errors and uses environment variables
 * Automatically uses backend API URL from environment variables
 */
export async function safeFetch<T = any>(
  url: string, 
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    // Build full URL - if relative, use HRMS_API_URL, otherwise use as is
    let fullUrl = url
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      // If starts with /api/, it's a local Next.js API route
      if (url.startsWith('/api/')) {
        fullUrl = url
      } else if (url.startsWith('/')) {
        // Absolute path - prepend API base
        fullUrl = `${API_BASE_URL}${url}`
      } else {
        // Relative path - prepend HRMS API URL
        fullUrl = `${HRMS_API_URL}/${url}`
      }
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT)

    const response = await fetch(fullUrl, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers
      }
    })
    
    clearTimeout(timeoutId)
    return await safeJsonParse<T>(response)
  } catch (error: unknown) {
    if (error.name === 'AbortError') {
      return {
        success: false,
        error: 'Request timeout',
        message: `Request exceeded timeout of ${API_TIMEOUT}ms`
      }
    }
    return {
      success: false,
      error: 'Network error',
      message: error instanceof Error ? error.message : 'Unknown network error'
    }
  }
}

/**
 * Fetch from HRMS API endpoint
 * Convenience function that automatically uses HRMS_API_URL
 */
export async function fetchHRMSApi<T = any>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const url = endpoint.startsWith('http') ? endpoint : `${HRMS_API_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`
  return safeFetch<T>(url, options)
}

/**
 * Check if response is JSON
 */
export function isJsonResponse(response: Response): boolean {
  const contentType = response.headers.get('content-type')
  return contentType?.includes('application/json') ?? false
}

/**
 * Get error message from API response
 */
export function getErrorMessage(error: any): string {
  if (typeof error === 'string') return error
  if (error?.message) return error.message
  if (error?.error) return error.error
  return 'An unknown error occurred'
}

/**
 * Check if we should use mock API (fallback when backend is unavailable)
 * DISABLED: Always return false to force real-time data
 */
export function shouldUseMock(): boolean {
  return false // Always use real backend APIs, no mock data
}
