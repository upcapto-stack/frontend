/**
 * Safe API utility functions to handle JSON parsing errors
 * Updated to use environment variables for API URLs
 */

import { HRMS_API_URL, API_BASE_URL, API_TIMEOUT, USE_MOCK_API } from './api-config'
import { getHrmsAppBasePath } from '@etelios/shared/lib/auth/hrmsAppBasePath'

export interface ApiResponse<T = any> {
  success: boolean
  data?: T | null
  error?: string | null
  message?: string | null
  /** HTTP status when response came from fetch (safeFetch). */
  httpStatus?: number
  /** Machine-readable code from JSON body (`code`, `errorCode`, …). */
  errorCode?: string | null
  /** Present on some list endpoints (benefits, leaves, etc.). */
  pagination?: unknown
  _debug?: Record<string, unknown>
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
        message: 'API endpoint may not be available',
        httpStatus: response.status,
      }
    }

    const data = JSON.parse(text) as Record<string, unknown>
    const nestedErr =
      data.error && typeof data.error === 'object'
        ? (data.error as Record<string, unknown>)
        : null
    const codeRaw = data.code ?? data.errorCode ?? nestedErr?.code
    const errorCode = typeof codeRaw === 'string' ? codeRaw : undefined
    const msg =
      (typeof data.message === 'string' ? data.message : undefined) ??
      (typeof data.error === 'string' ? data.error : undefined)

    const payload = (data.data !== undefined ? data.data : data) as T

    return {
      success: response.ok,
      data: response.ok ? payload : (payload as T),
      error: response.ok ? undefined : msg || errorCode || 'Request failed',
      message: typeof data.message === 'string' ? data.message : msg ?? null,
      httpStatus: response.status,
      errorCode: response.ok ? undefined : errorCode ?? null,
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to parse JSON response',
      message: error instanceof Error ? error.message : 'Unknown parsing error',
      httpStatus: response.status,
    }
  }
}

/**
 * Get auth token from Zustand store (replaces localStorage reads)
 * Uses centralized auth store as single source of truth
 * PERFORMANCE: Waits for store to be ready if needed
 */
function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  
  try {
    // Import dynamically to avoid circular dependencies
    const { useAuthStore } = require('@etelios/shared/stores')
    const store = useAuthStore.getState()
    
    // PERFORMANCE: If store is ready and has token, return immediately
    if (store.isReady && store.token) {
      return store.token
    }
    
    // If store not ready but token exists (from sync bootstrap), use it
    if (store.token) {
      return store.token
    }
    
    const { getAccessToken } = require('@etelios/shared/lib/auth/tokenManager')
    return getAccessToken()
  } catch (error) {
    console.warn('[api-utils] Failed to get token from store, falling back to tokenManager:', error)
    try {
      const { getAccessToken } = require('@etelios/shared/lib/auth/tokenManager')
      return getAccessToken()
    } catch {
      return null
    }
  }
}

/** Auth routes must not require X-Tenant-Id (gateway still gets Bearer where applicable). */
function isAuthExemptUrl(url: string): boolean {
  return /\/auth\/(login|register|refresh|logout|forgot-password|reset-password)(\/|$|\?)/i.test(url)
}

/**
 * Tenant for browser safeFetch: persisted user first, then JWT claims (matches @etelios/shared api-client).
 */
function getTenantIdForBrowserRequest(accessTokenOverride?: string | null): string | null {
  if (typeof window === 'undefined') return null
  const token = accessTokenOverride ?? getAuthToken()
  try {
    const { useAuthStore } = require('@etelios/shared/stores')
    const user = useAuthStore.getState().user
    if (user?.tenantId && String(user.tenantId).trim()) {
      return String(user.tenantId).trim()
    }
  } catch {
    /* ignore */
  }
  if (token) {
    try {
      const { resolveTenantSafe } = require('@etelios/shared/lib/tenant-resolver')
      const t = resolveTenantSafe(token)
      if (t?.tenantId) return t.tenantId
    } catch {
      /* ignore */
    }
  }
  return null
}

/**
 * Normalize API URL to prevent double prefixes
 * Handles various URL formats and ensures correct /api/ prefix
 * IMPORTANT: In browser, always route through Next.js API proxy to avoid SSL errors
 */
function normalizeApiUrl(url: string): string {
  // In browser, never use direct backend URLs - always route through Next.js API proxy
  if (typeof window !== 'undefined') {
    // If it's an absolute URL pointing to backend, convert to relative API route
    if (url.startsWith('https://') || url.startsWith('http://')) {
      // Extract the path from the backend URL
      const urlObj = new URL(url)
      const path = urlObj.pathname
      
      // If path starts with /api/, use it directly
      if (path.startsWith('/api/')) {
        return path
      }
      
      // If path starts with /hr/, /auth/, etc., prepend /api
      if (path.match(/^\/(hr|auth|attendance|payroll|financial|payroll-workflow|jts|benefits|training|documents|employees|stores|departments|leaves|roster|compliance|statutory|letters|transfers|incentive|dashboard|settings|recruitment|time-tracking)\//)) {
        return `/api${path}`
      }
      
      // Otherwise, try to construct API path
      // Remove /api if already present in path
      const cleanPath = path.replace(/^\/api/, '')
      return `/api${cleanPath}`
    }
  }
  
  // Server-side: Allow absolute URLs (Next.js API routes can handle SSL)
  if (url.startsWith('http://') || url.startsWith('https://')) {
    // Only allow direct backend URLs on server-side
    if (typeof window === 'undefined') {
      return url
    }
    // Client-side: Should not reach here, but fallback to relative path
    const urlObj = new URL(url)
    const path = urlObj.pathname
    return path.startsWith('/api/') ? path : `/api${path}`
  }
  
  // Same-origin Next API routes: under basePath (/hrms) they must be /hrms/api/...
  if (url.startsWith('/api/')) {
    if (typeof window !== 'undefined') {
      const bp = getHrmsAppBasePath()
      if (bp && !url.startsWith(`${bp}/`)) return `${bp}${url}`
    }
    return url
  }
  
  // Starts with / but not /api/ - check if it's an API path
  if (url.startsWith('/')) {
    // If path looks like an API path (hr/, auth/, attendance/, etc.), prepend /api
    if (url.match(/^\/(hr|auth|attendance|payroll|financial|payroll-workflow|jts|benefits|training|documents|employees|stores|departments|leaves|roster|compliance|statutory|letters|transfers|incentive|dashboard|settings|recruitment|time-tracking)\//)) {
      return `/api${url}`
    }
    // Otherwise, assume it's a frontend route
    return url
  }
  
  // Relative path - prepend /api/hr
  return `/api/hr/${url}`
}

/**
 * @deprecated
 * safeFetch is legacy and should only be used in Next.js API routes (server-side).
 * 
 * For client-side requests, use apiClient from @etelios/shared/lib/api-client instead.
 * 
 * Migration example:
 * ❌ BEFORE: const result = await safeFetch('/api/hr/employees')
 * ✅ AFTER:  const response = await apiClient.get('/api/hr/employees')
 * 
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
  
  // Initialize fullUrl outside try block to ensure it's always defined in catch
  let fullUrl: string = url
  
  try {
    // Normalize URL to prevent double prefixes
    fullUrl = normalizeApiUrl(url)

    // Get auth token using centralized function
    const authToken = getAuthToken()

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT)

    const isFormData =
      typeof FormData !== 'undefined' && options?.body instanceof FormData

    const headerRecord: Record<string, string> = {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    }
    const optHeaders = options?.headers
    if (optHeaders) {
      if (optHeaders instanceof Headers) {
        optHeaders.forEach((v, k) => {
          headerRecord[k] = v
        })
      } else if (Array.isArray(optHeaders)) {
        for (const [k, v] of optHeaders) {
          headerRecord[k] = v
        }
      } else {
        Object.assign(headerRecord, optHeaders as Record<string, string>)
      }
    }

    if (typeof window !== 'undefined' && !isAuthExemptUrl(fullUrl)) {
      const tenantId =
        getTenantIdForBrowserRequest() ||
        headerRecord['X-Tenant-Id'] ||
        headerRecord['x-tenant-id']
      if (!tenantId) {
        clearTimeout(timeoutId)
        return {
          success: false,
          error: 'TENANT_REQUIRED',
          message:
            'Tenant context is required for this request. Log in again or ensure your account has a tenant.',
          data: null,
        }
      }
      headerRecord['X-Tenant-Id'] = tenantId
    }

    const headers: HeadersInit = headerRecord

    // Enhanced logging
    // Note: hasAuth: false is expected for HttpOnly cookies (can't be read by JavaScript)
    // Server-side API routes will read from cookies automatically
    console.log(`🌐 [safeFetch:${requestId}] Request:`, {
      url: fullUrl,
      method: options?.method || 'GET',
      hasAuth: !!authToken,
      authTokenPreview: authToken ? `${authToken.substring(0, 20)}...` : 'none',
      note: !authToken ? 'Token in HttpOnly cookie - server will read from cookies' : 'Token from localStorage',
      hasBody: !!options?.body,
      bodyPreview: options?.body ? (typeof options.body === 'string' ? options.body.substring(0, 200) : '[FormData/Blob]') : undefined
    })

    const response = await fetch(fullUrl, {
      ...options,
      signal: controller.signal,
      headers,
      credentials: 'include', // CRITICAL: Include cookies (access_token HttpOnly cookie)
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
    
    // Handle 401: single-flight refresh via shared refreshManager; logout only on invalid refresh
    if (response.status === 401) {
      const method = (options?.method || 'GET').toUpperCase()
      const isWrite = method === 'POST' || method === 'PUT' || method === 'PATCH'
      const isOnboardingOrEmployeeWrite =
        /auth\/register|hr\/employees|hr\/onboarding|documents\/upload/.test(fullUrl)
      const skipRedirectOn401 = isWrite && isOnboardingOrEmployeeWrite

      console.warn(`⚠️ [safeFetch:${requestId}] 401 detected – attempting token refresh (single-flight):`, {
        url: fullUrl,
        hasToken: !!authToken,
        skipRedirectOn401
      })

      if (typeof window !== 'undefined') {
        try {
          const {
            refreshAccessTokenSingleFlight,
            logoutTriggered,
          } = require('@etelios/shared/lib/auth/refreshManager')
          const { useAuthStore } = require('@etelios/shared/stores')
          const store = useAuthStore.getState()
          if (!store.isReady) {
            await store.waitForAuth()
          }

          const rr = await refreshAccessTokenSingleFlight()

          if (rr.ok && rr.accessToken) {
            console.log(`✅ [safeFetch:${requestId}] Token refreshed, retrying original request`)
            const retryHeaders: Record<string, string> = {
              ...(headers as Record<string, string>),
              Authorization: `Bearer ${rr.accessToken}`,
            }
            const tid = getTenantIdForBrowserRequest(rr.accessToken)
            if (tid) {
              retryHeaders['X-Tenant-Id'] = tid
            }
            const retryResponse = await fetch(fullUrl, {
              ...options,
              signal: controller.signal,
              headers: retryHeaders,
              credentials: 'include',
            })
            if (retryResponse.ok) {
              const retryData = await retryResponse.json()
              return {
                success: true,
                data: retryData.data || retryData,
                message: retryData.message,
              }
            }
          }

          if (!rr.ok && rr.reason === 'invalid_refresh') {
            logoutTriggered('safeFetch: invalid refresh (400/401)')
            console.error(`❌ [safeFetch:${requestId}] Refresh token rejected – clearing session`)
            if (!skipRedirectOn401) {
              useAuthStore.getState().logout?.()
              const { redirectToShellLogin } = require('@etelios/shared/lib/auth-redirect')
              redirectToShellLogin()
            }
          } else if (!rr.ok) {
            console.warn(`⚠️ [safeFetch:${requestId}] Refresh not completed (${rr.reason}) – preserving session / user_data`)
          }
        } catch (e) {
          console.error(`❌ [safeFetch:${requestId}] Error during refresh handling:`, e)
        }
      }

      return {
        success: false,
        error: 'Authentication required',
        message: 'Please login to access this resource. Your session may have expired.',
        data: null,
        httpStatus: 401,
        _debug: { requestId },
      }
    }
    
    // Handle 503 Service Unavailable - may be temporary, log for debugging
    if (response.status === 503) {
      console.error(`❌ [safeFetch:${requestId}] 503 Service Unavailable:`, {
        url: fullUrl,
        backendUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'Not configured',
        hasAuth: !!authToken
      })
      
      return {
        success: false,
        error: 'Backend service unavailable',
        message: 'The backend service is currently unavailable. Please try again later.',
        data: null,
        httpStatus: 503,
        _debug: { requestId },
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
      // Enhanced error logging for parse errors
      console.error(`❌ [safeFetch:${requestId}] Parse/Response Error:`, {
        url: fullUrl,
        status: response.status,
        statusText: response.statusText,
        error: parsedResult.error,
        message: parsedResult.message,
        contentType: response.headers.get('content-type'),
        note: parsedResult.error === 'Server returned HTML instead of JSON'
          ? 'Backend returned HTML instead of JSON - endpoint may not exist or server error page'
          : parsedResult.error === 'Failed to parse JSON response'
          ? 'Response may not be valid JSON - check backend response format'
          : 'Request failed - check error message above'
      })
    } else {
      console.log(`✅ [safeFetch:${requestId}] Success:`, {
        url: fullUrl,
        status: response.status,
        hasData: !!parsedResult.data
      })
    }

    return {
      ...parsedResult,
      httpStatus: parsedResult.httpStatus ?? response.status,
      _debug: {
        ...parsedResult._debug,
        requestId,
      },
    }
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
    
    // Check for SSL certificate errors
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    const isSSLError = errorMessage.includes('certificate') || 
                      errorMessage.includes('SSL') || 
                      errorMessage.includes('TLS') || 
                      errorMessage.includes('CERT') ||
                      errorMessage.includes('ERR_CERT_AUTHORITY_INVALID') ||
                      errorMessage.includes('ERR_CERT_COMMON_NAME_INVALID')
    
    if (isSSLError && typeof window !== 'undefined') {
      console.error(`❌ [safeFetch:${requestId}] SSL Certificate Error (Browser):`, {
        url: fullUrl,
        error: errorDetails,
        duration: `${duration}ms`,
        note: 'Browser cannot bypass SSL validation. Use Next.js API proxy instead of direct backend URLs.',
        suggestion: 'Use relative API paths (e.g. /api/hr/employees) instead of direct backend URLs'
      })
      
      return {
        success: false,
        error: 'SSL certificate error',
        message: 'Cannot connect to backend due to SSL certificate issue. Please use API proxy routes (e.g., /api/hr/...) instead of direct backend URLs.',
        _debug: {
          requestId,
          url: fullUrl,
          duration: `${duration}ms`,
          errorDetails,
          suggestion: 'Use relative API paths (e.g. /api/hr/employees) instead of direct backend URLs'
        }
      }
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
 * Get error message from API response (supports Axios 4xx/5xx response body)
 */
export function getErrorMessage(error: any): string {
  if (typeof error === 'string') return error
  if (error?.response?.data?.message) return error.response.data.message
  if (error?.response?.data?.error) return error.response.data.error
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
 * // Returns: {NEXT_PUBLIC_API_BASE_URL}/api/hr/departments (or relative path if unset)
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

