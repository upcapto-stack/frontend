/**
 * Standardized API Client
 * Use this for ALL API calls across the application
 * 
 * Features:
 * - Centralized token retrieval (checks all possible keys)
 * - URL normalization (prevents double prefixes)
 * - Automatic retry on transient failures
 * - Proper error handling and status code mapping
 * - Timeout configuration
 */

import { getApiBaseUrl, getHrApiUrl } from './api-config-helper'

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  _debug?: any
}

interface ApiRequestOptions extends RequestInit {
  requireAuth?: boolean
  timeout?: number
  retries?: number
}

/**
 * Get auth token from all possible storage locations
 * Checks multiple keys to handle inconsistencies across codebase
 * 
 * Standardizes on 'access_token' but checks all variants for compatibility
 */
function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  
  // Check all possible token keys in order of preference
  const tokenKeys = [
    'access_token',      // Most common (standard)
    'accessToken',       // CamelCase variant
    'auth_token',        // Alternative
    'token',            // Generic
    'auth-token',       // Kebab-case
  ]
  
  // Check localStorage first
  for (const key of tokenKeys) {
    const token = localStorage.getItem(key)
    if (token && token.trim()) return token
  }
  
  // Also check sessionStorage as fallback
  for (const key of tokenKeys) {
    const token = sessionStorage.getItem(key)
    if (token && token.trim()) return token
  }
  
  return null
}

/**
 * Normalize API URL to prevent double prefixes
 * Handles various URL formats and ensures correct /api/ prefix
 */
function normalizeApiUrl(url: string): string {
  // Already absolute URL - use as-is
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }
  
  // Already starts with /api/ - use as-is (prevent double prefix)
  if (url.startsWith('/api/')) {
    return url
  }
  
  // Starts with / but not /api/ - check if it's an API path
  if (url.startsWith('/')) {
    // If path looks like an API path (hr/, auth/, attendance/, etc.), prepend /api
    if (url.match(/^\/(hr|auth|attendance|payroll|jts|benefits|training|documents|employees|stores|departments|leaves|roster|compliance|statutory|letters|transfers|incentive|dashboard|settings|recruitment|time-tracking)\//)) {
      return `/api${url}`
    }
    // Otherwise, assume it's a frontend route
    return url
  }
  
  // Relative path - prepend /api/hr
  return `/api/hr/${url}`
}

/**
 * Standardized API request function
 * 
 * @param endpoint - API endpoint (e.g., '/hr/employees' or '/api/hr/employees')
 * @param options - Fetch options + custom options
 * @returns Promise<ApiResponse>
 */
export async function apiRequest<T = any>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<ApiResponse<T>> {
  const {
    requireAuth = true,
    timeout = 30000,
    retries = 0,
    ...fetchOptions
  } = options
  
  // Normalize endpoint
  let url = normalizeApiUrl(endpoint)
  
  // Get auth token
  const token = getAuthToken()
  
  if (requireAuth && !token) {
    console.warn(`[apiRequest] No auth token found for endpoint: ${endpoint}`)
    // Don't fail - let backend decide
  }
  
  // Build headers
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...fetchOptions.headers,
  }
  
  // Make request with retry logic
  let lastError: Error | null = null
  
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), timeout)
      
      const response = await fetch(url, {
        ...fetchOptions,
        headers,
        signal: controller.signal,
      })
      
      clearTimeout(timeoutId)
      
      // Handle status codes
      if (response.status === 401) {
        const method = (fetchOptions?.method || 'GET').toUpperCase()
        const isWrite = method === 'POST' || method === 'PUT' || method === 'PATCH'
        const isOnboardingOrEmployeeWrite =
          /auth\/register|hr\/employees|hr\/onboarding|documents\/upload/.test(url)
        const skipRedirectOn401 = isWrite && isOnboardingOrEmployeeWrite

        console.warn(`⚠️ [apiRequest] 401 Unauthorized - attempting token refresh:`, {
          url,
          endpoint,
          skipRedirectOn401
        })
        
        // Try to refresh token before clearing
        if (typeof window !== 'undefined') {
          try {
            const { useAuthStore } = require('@etelios/shared/stores')
            const store = useAuthStore.getState()
            const refreshToken = store.refreshToken || localStorage.getItem('refresh_token')
            
            // Only attempt refresh if we have a refresh token and auth is ready
            if (refreshToken && store.isReady) {
              console.log('🔄 [apiRequest] Attempting token refresh...')
              
              // Use same-origin /api/auth/refresh (Shell/MFE proxy → backend) to avoid CORS
              const refreshEndpoint = '/api/auth/refresh'
              
              try {
                const refreshResponse = await fetch(refreshEndpoint, {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({ refreshToken }),
                  credentials: 'include',
                })
                
                if (refreshResponse.ok) {
                  const refreshData = await refreshResponse.json()
                  const newToken = refreshData.accessToken ?? refreshData.data?.accessToken ?? refreshData.data?.access_token
                  if (newToken) {
                    // Update tokens
                    localStorage.setItem('access_token', newToken)
                    if (store.setToken) {
                      store.setToken(newToken)
                    } else if (store.setAuth && store.user) {
                      store.setAuth(store.user, newToken, refreshToken)
                    }
                    console.log('✅ [apiRequest] Token refreshed successfully, retrying original request')
                    
                    // Retry original request with new token
                    const retryHeaders = {
                      ...headers,
                      'Authorization': `Bearer ${newToken}`
                    }
                    
                    const retryResponse = await fetch(url, {
                      ...fetchOptions,
                      headers: retryHeaders,
                      signal: controller.signal,
                    })
                    
                    clearTimeout(timeoutId)
                    
                    if (retryResponse.ok) {
                      const retryData = await retryResponse.json()
                      return {
                        success: true,
                        data: retryData.data || retryData,
                        message: retryData.message,
                      }
                    }
                  }
                }
              } catch (refreshError) {
                console.error('❌ [apiRequest] Token refresh failed:', refreshError)
              }
            }
          } catch (e) {
            console.error('❌ [apiRequest] Error during token refresh attempt:', e)
          }
          
          // Only clear tokens if refresh failed or no refresh token available
          console.error(`❌ [apiRequest] Token refresh failed or unavailable - clearing tokens${skipRedirectOn401 ? ' (skipping redirect for onboarding/employee write)' : ' and redirecting'}`)
          
          const tokenKeys = ['access_token', 'accessToken', 'auth_token', 'token', 'auth-token']
          tokenKeys.forEach(key => {
            localStorage.removeItem(key)
            sessionStorage.removeItem(key)
          })
          
          // Clear user data
          localStorage.removeItem('user_data')
          localStorage.removeItem('userData')
          localStorage.removeItem('refresh_token')
          
          // Clear Zustand auth store if available
          try {
            const { useAuthStore } = require('@etelios/shared/stores')
            const store = useAuthStore.getState()
            if (store.clearAuth) {
              store.clearAuth()
            } else if (store.setAuth) {
              store.setAuth(null, null, null)
            }
          } catch (e) {
            // Auth store not available, continue
          }
          
          // Do not redirect on 401 for onboarding/employee write – let UI show error
          if (!skipRedirectOn401) {
            const { redirectToShellLogin } = require('@etelios/shared/lib/auth-redirect')
            redirectToShellLogin()
          }
        }
        
        return {
          success: false,
          error: 'Authentication required',
          message: 'Please login to access this resource.',
        }
      }
      
      if (response.status === 503) {
        // Service Unavailable - may be temporary
        if (attempt < retries) {
          // Retry with exponential backoff
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000))
          continue
        }
        
        return {
          success: false,
          error: 'Service Unavailable',
          message: 'Backend service is temporarily unavailable. Please try again later.',
        }
      }
      
      // Parse JSON response
      const contentType = response.headers.get('content-type')
      if (!contentType?.includes('application/json')) {
        const text = await response.text()
        return {
          success: false,
          error: 'Invalid Response',
          message: `Server returned ${contentType || 'unknown content type'}`,
        }
      }
      
      const data = await response.json()
      
      return {
        success: response.ok,
        data: data.data || data,
        error: response.ok ? undefined : (data.error || data.message),
        message: data.message,
      }
    } catch (error: any) {
      lastError = error
      
      // Don't retry on abort (timeout)
      if (error.name === 'AbortError') {
        return {
          success: false,
          error: 'Request Timeout',
          message: `Request exceeded timeout of ${timeout}ms`,
        }
      }
      
      // Retry on network errors
      if (attempt < retries && (
        error.message?.includes('fetch') ||
        error.message?.includes('network') ||
        error.message?.includes('Failed to fetch')
      )) {
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000))
        continue
      }
      
      // Final attempt failed
      return {
        success: false,
        error: 'Network Error',
        message: error.message || 'Failed to connect to server',
      }
    }
  }
  
  // All retries exhausted
  return {
    success: false,
    error: 'Request Failed',
    message: lastError?.message || 'Request failed after all retries',
  }
}

// Export convenience functions
export const api = {
  get: <T = any>(endpoint: string, options?: ApiRequestOptions) => 
    apiRequest<T>(endpoint, { ...options, method: 'GET' }),
  
  post: <T = any>(endpoint: string, data?: any, options?: ApiRequestOptions) => 
    apiRequest<T>(endpoint, { ...options, method: 'POST', body: JSON.stringify(data) }),
  
  put: <T = any>(endpoint: string, data?: any, options?: ApiRequestOptions) => 
    apiRequest<T>(endpoint, { ...options, method: 'PUT', body: JSON.stringify(data) }),
  
  patch: <T = any>(endpoint: string, data?: any, options?: ApiRequestOptions) => 
    apiRequest<T>(endpoint, { ...options, method: 'PATCH', body: JSON.stringify(data) }),
  
  delete: <T = any>(endpoint: string, options?: ApiRequestOptions) => 
    apiRequest<T>(endpoint, { ...options, method: 'DELETE' }),
}

