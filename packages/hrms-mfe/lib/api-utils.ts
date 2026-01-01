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
 * Uses Next.js API routes as proxy to avoid CORS issues
 * 
 * Flow: Browser → Next.js API Route (server-side) → Backend → Response
 * This avoids CORS because browser only talks to same-origin (localhost:3002)
 */
export async function safeFetch<T = any>(
  url: string, 
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const requestId = `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const startTime = Date.now()
  
  try {
    // Use relative URLs to go through Next.js API routes (avoids CORS)
    // Next.js API routes run server-side and proxy to backend
    let fullUrl = url
    
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      // If starts with /api/, use as-is (Next.js API route will proxy to backend)
      if (url.startsWith('/api/')) {
        // Use relative URL - Next.js will handle proxying to backend
        // Example: /api/hr/employees → Next.js route → https://98.70.245.87/api/hr/employees
        fullUrl = url
      } else if (url.startsWith('/')) {
        // Absolute path starting with / but not /api/ - prepend /api
        fullUrl = `/api${url}`
      } else {
        // Relative path - prepend /api/hr
        fullUrl = `/api/hr/${url}`
      }
    }

    // Get auth token from localStorage (client-side only)
    let authToken: string | null = null
    if (typeof window !== 'undefined') {
      authToken = localStorage.getItem('access_token') || localStorage.getItem('accessToken')
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT)

    // Build headers with auth token
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {}),
      ...options?.headers
    }

    // Enhanced logging
    console.log(`🌐 [safeFetch:${requestId}] Request:`, {
      url: fullUrl,
      method: options?.method || 'GET',
      hasAuth: !!authToken,
      authTokenPreview: authToken ? `${authToken.substring(0, 20)}...` : 'none',
      hasBody: !!options?.body,
      bodyPreview: options?.body ? (typeof options.body === 'string' ? options.body.substring(0, 200) : '[FormData/Blob]') : undefined
    })

    const response = await fetch(fullUrl, {
      ...options,
      signal: controller.signal,
      headers
    })
    
    clearTimeout(timeoutId)
    const duration = Date.now() - startTime
    
    // Log response details
    console.log(`🌐 [safeFetch:${requestId}] Response:`, {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
      duration: `${duration}ms`,
      headers: Object.fromEntries(response.headers.entries()),
      url: response.url
    })
    
    // Handle 401 Unauthorized - redirect to login or show message
    if (response.status === 401) {
      console.error(`❌ [safeFetch:${requestId}] 401 Unauthorized:`, {
        url: fullUrl,
        hasToken: !!authToken,
        tokenPreview: authToken ? `${authToken.substring(0, 20)}...` : 'none'
      })
      
      // Clear invalid token
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token')
        localStorage.removeItem('accessToken')
      }
      
      return {
        success: false,
        error: 'Authentication required',
        message: 'Please login to access this resource. Your session may have expired.',
        data: null
      }
    }
    
    // Handle 503 Service Unavailable
    if (response.status === 503) {
      console.error(`❌ [safeFetch:${requestId}] 503 Service Unavailable:`, {
        url: fullUrl,
        backendUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'Not configured'
      })
      
      return {
        success: false,
        error: 'Backend service unavailable',
        message: 'The backend service is currently unavailable. Please try again later.',
        data: null
      }
    }
    
    // Handle 500 Internal Server Error
    if (response.status === 500) {
      console.error(`❌ [safeFetch:${requestId}] 500 Internal Server Error:`, {
        url: fullUrl,
        method: options?.method || 'GET'
      })
    }
    
    const parsedResult = await safeJsonParse<T>(response)
    
    if (!parsedResult.success) {
      console.error(`❌ [safeFetch:${requestId}] Parse/Response Error:`, {
        url: fullUrl,
        status: response.status,
        error: parsedResult.error,
        message: parsedResult.message
      })
    } else {
      console.log(`✅ [safeFetch:${requestId}] Success:`, {
        url: fullUrl,
        status: response.status,
        hasData: !!parsedResult.data
      })
    }
    
    return parsedResult
  } catch (error: unknown) {
    const duration = Date.now() - startTime
    
    if (error && typeof error === 'object' && 'name' in error && error.name === 'AbortError') {
      console.error(`⏱️ [safeFetch:${requestId}] Timeout:`, {
        url: fullUrl,
        timeout: API_TIMEOUT,
        duration: `${duration}ms`
      })
      
      return {
        success: false,
        error: 'Request timeout',
        message: `Request exceeded timeout of ${API_TIMEOUT}ms. The server may be slow or unavailable.`
      }
    }
    
    const errorDetails = {
      message: error instanceof Error ? error.message : 'Unknown error',
      name: error instanceof Error ? error.name : 'Unknown',
      stack: error instanceof Error ? error.stack : undefined,
      cause: error instanceof Error && 'cause' in error ? error.cause : undefined
    }
    
    console.error(`❌ [safeFetch:${requestId}] Network Error:`, {
      url: fullUrl,
      error: errorDetails,
      duration: `${duration}ms`
    })
    
    return {
      success: false,
      error: 'Network error',
      message: error instanceof Error ? error.message : 'Unknown network error',
      _debug: {
        requestId,
        url: fullUrl,
        duration: `${duration}ms`,
        errorDetails
      }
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

/**
 * Helper function to construct full backend URL from relative path
 * Use this for direct fetch calls instead of relative URLs
 * 
 * @example
 * const url = getBackendUrl('/api/hr/departments')
 * // Returns: https://98.70.245.87/api/hr/departments
 */
export function getBackendUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path // Already a full URL
  }
  
  if (!API_BASE_URL || API_BASE_URL.trim() === '') {
    console.warn('⚠️ API_BASE_URL is not set, using relative URL:', path)
    return path
  }
  
  const baseUrl = API_BASE_URL.replace(/\/+$/, '') // Remove trailing slashes
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  
  return `${baseUrl}${cleanPath}`
}

