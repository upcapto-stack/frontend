/**
 * Production-Ready API Client
 * Centralized API communication with JWT authentication
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios'
import { authService } from './auth-service'
import { serviceRegistry, getEndpointUrl, initializeRegistry } from './microservice-registry'

// Initialize microservice registry
if (typeof window !== 'undefined') {
  initializeRegistry().catch(console.warn)
}

// API Configuration - Now uses centralized microservice registry
// The registry automatically handles all microservice URLs
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
if (!API_BASE_URL) {
  console.warn('⚠️ NEXT_PUBLIC_API_BASE_URL is not set. Please set it in your .env.local file')
} else {
  // Note: API_BASE_URL can be with or without /api suffix
  // The microservice registry and helper functions handle URL construction properly
  // This warning is informational only - the system works with both formats
}
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000') // 30 seconds
const API_RETRY_ATTEMPTS = parseInt(process.env.NEXT_PUBLIC_API_RETRY_ATTEMPTS || '3')

// Helper function to resolve endpoint URL using microservice registry
function resolveEndpointUrl(endpoint: string): string {
  try {
    // Check if this is a local dashboard route that should be handled by the shell app
    if (endpoint.startsWith('/dashboard/')) {
      // Local dashboard routes - use shell app's API routes
      if (endpoint.startsWith('/api/')) {
        return endpoint
      }
      return `/api${endpoint}`
    }
    
    // Use microservice registry to get the correct URL for other endpoints
    return getEndpointUrl(endpoint)
  } catch (error) {
    console.warn('Failed to resolve endpoint URL, using fallback:', error)
    
    // Fallback to old logic
    if (endpoint.startsWith('/api/')) {
      return endpoint
    }
    if (endpoint.startsWith('/')) {
      return `/api${endpoint}`
    }
    return `/api/${endpoint}`
  }
}

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - Add auth token and handle token refresh
apiClient.interceptors.request.use(
  async (config) => {
    // Resolve endpoint URL using microservice registry
    if (config.url && !config.url.startsWith('http')) {
      const resolvedUrl = resolveEndpointUrl(config.url)
      
      // If resolved URL is a full URL, use it directly
      if (resolvedUrl.startsWith('http')) {
        config.baseURL = ''
        config.url = resolvedUrl
      } else if (resolvedUrl.startsWith('/api/dashboard/')) {
        // Local dashboard routes - use current origin (shell app)
        config.baseURL = typeof window !== 'undefined' ? window.location.origin : ''
        config.url = resolvedUrl
      } else {
        config.url = resolvedUrl
      }
    }
    
    // Get access token
    const token = authService.getAccessToken()
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
      // Debug log in development
      if (process.env.NODE_ENV === 'development') {
        console.log('🔑 Adding auth token to request:', {
          endpoint: config.url,
          tokenPrefix: token.substring(0, 20) + '...',
          tokenLength: token.length
        })
      }
    } else {
      // Log warning if token is missing for protected endpoints
      if (process.env.NODE_ENV === 'development' && config.url && !config.url.includes('/auth/')) {
        console.warn('⚠️ No auth token found for request:', config.url)
      }
    }

    // Add tenant context (header required by gateway; derive from JWT if user object lacks it)
    const user = authService.getUser()
    let tenantHeader = user?.tenantId?.trim() || undefined
    if (!tenantHeader && token) {
      tenantHeader = tenantIdFromAccessToken(token) || undefined
    }
    if (tenantHeader) {
      config.headers['X-Tenant-Id'] = tenantHeader
    }

    // Add idempotency key for POST/PUT/PATCH
    if (['POST', 'PUT', 'PATCH'].includes(config.method?.toUpperCase() || '')) {
      config.headers['Idempotency-Key'] = generateIdempotencyKey()
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor - Handle token refresh and errors
apiClient.interceptors.response.use(
  (response) => {
    // Log successful requests in development
    if (process.env.NODE_ENV === 'development') {
      // Request successful
    }
    return response
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean; _retryCount?: number }

    // Handle 401 Unauthorized - Try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const newToken = await authService.refreshAccessToken()
        
        if (newToken) {
          originalRequest.headers = {
            ...originalRequest.headers,
            Authorization: `Bearer ${newToken}`,
          }
          return apiClient(originalRequest)
        } else {
          if (typeof window !== 'undefined') {
            window.location.href = '/auth/login'
          }
        }
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError)
        if (typeof window !== 'undefined') {
          window.location.href = '/auth/login'
        }
      }
    }

    // Retry for 5xx and network errors (idempotent methods only)
    const retryCount = (originalRequest._retryCount ?? 0) + 1
    const isRetryableStatus = error.response?.status != null && error.response.status >= 500 && error.response.status < 600
    const isNetworkError = !error.response && error.request
    const method = (originalRequest?.method ?? 'GET').toUpperCase()
    const isIdempotent = method === 'GET' || method === 'HEAD' || method === 'OPTIONS'
    if ((isRetryableStatus || isNetworkError) && isIdempotent && retryCount <= API_RETRY_ATTEMPTS) {
      (originalRequest as AxiosRequestConfig & { _retryCount: number })._retryCount = retryCount
      const delayMs = Math.min(1000 * Math.pow(2, retryCount - 1), 10000)
      await new Promise((r) => setTimeout(r, delayMs))
      return apiClient(originalRequest)
    }

    // Handle other errors
    if (error.response) {
      const status = error.response.status
      const responseData = error.response.data as any
      const endpoint = originalRequest?.url || 'unknown endpoint'
      
      // Extract error message with fallbacks
      const message = responseData?.message || responseData?.error || responseData?.detail || 'An error occurred'
      
      // Include additional error details if available
      const errorDetails = responseData?.errors ? JSON.stringify(responseData.errors) : null
      const fullMessage = errorDetails ? `${message} (Details: ${errorDetails})` : message

      switch (status) {
        case 400:
          console.error(`❌ Bad Request [${endpoint}]:`, fullMessage)
          break
        case 403:
          console.error(`❌ Forbidden [${endpoint}]:`, fullMessage)
          break
        case 404:
          console.error(`❌ Not Found [${endpoint}]:`, fullMessage)
          break
        case 500:
          console.error(`❌ Server Error [${endpoint}]:`, fullMessage)
          // Log additional server error details in development
          if (process.env.NODE_ENV === 'development') {
            console.error('Response data:', responseData)
            console.error('Request config:', {
              url: originalRequest?.url,
              method: originalRequest?.method,
              baseURL: originalRequest?.baseURL
            })
          }
          break
        default:
          console.error(`❌ API Error [${endpoint}] (${status}):`, fullMessage)
      }
    } else if (error.request) {
      const endpoint = originalRequest?.url || 'unknown endpoint'
      console.error(`❌ Network Error [${endpoint}]: No response received from server. Check if the backend is running and accessible.`)
    } else {
      const endpoint = originalRequest?.url || 'unknown endpoint'
      console.error(`❌ Request Error [${endpoint}]:`, error.message)
    }

    return Promise.reject(error)
  }
)

// Generate unique idempotency key
function generateIdempotencyKey(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/** Match gateway expectation: X-Tenant-Id from JWT claims (browser or Node). */
function tenantIdFromAccessToken(token: string | null | undefined): string | null {
  if (!token || typeof token !== 'string') return null
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const segment = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const json =
      typeof atob === 'function'
        ? atob(segment)
        : typeof Buffer !== 'undefined'
          ? Buffer.from(segment, 'base64').toString('utf8')
          : null
    if (json == null) return null
    const p = JSON.parse(json) as Record<string, unknown>
    const id =
      p.tenantId ??
      p.tenant_id ??
      p.organizationId ??
      p.organization_id ??
      p.companyId ??
      p.company_id
    return typeof id === 'string' && id.trim() ? id.trim() : null
  } catch {
    return null
  }
}

// Export configured client
export default apiClient

// Export utility functions
export const apiUtils = {
  /**
   * Make authenticated API request
   */
  async request<T>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response = await apiClient(config)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * GET request
   */
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.request<T>({ ...config, method: 'GET', url })
  },

  /**
   * POST request
   */
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return this.request<T>({ ...config, method: 'POST', url, data })
  },

  /**
   * PUT request
   */
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return this.request<T>({ ...config, method: 'PUT', url, data })
  },

  /**
   * PATCH request
   */
  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return this.request<T>({ ...config, method: 'PATCH', url, data })
  },

  /**
   * DELETE request
   */
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.request<T>({ ...config, method: 'DELETE', url })
  },
}

// Health check function
export async function checkAPIHealth(): Promise<boolean> {
  try {
    // Check if base URL already includes /api, if so use /health, otherwise use /api/health
    const baseUrl = API_BASE_URL || ''
    const healthEndpoint = baseUrl.endsWith('/api') ? '/health' : '/api/health'
    const response = await apiClient.get(healthEndpoint)
    return response.status === 200
  } catch (error) {
    console.error('API health check failed:', error)
    return false
  }
}

// Offline support functions
export const offlineUtils = {
  /**
   * Check if request should be queued for offline
   */
  shouldQueueRequest(config: AxiosRequestConfig): boolean {
    // Queue POST, PUT, PATCH, DELETE requests when offline
    const method = config.method?.toUpperCase()
    return ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method || '')
  },

  /**
   * Queue request for later execution
   */
  queueRequest(config: AxiosRequestConfig): void {
    if (typeof window === 'undefined') return

    try {
      const queuedRequests = JSON.parse(localStorage.getItem('offline_requests') || '[]')
      queuedRequests.push({
        ...config,
        timestamp: Date.now(),
        id: generateIdempotencyKey(),
      })
      localStorage.setItem('offline_requests', JSON.stringify(queuedRequests))
    } catch (error) {
      console.error('Failed to queue offline request:', error)
    }
  },

  /**
   * Process queued requests when back online
   */
  async syncOfflineRequests(): Promise<void> {
    if (typeof window === 'undefined') return

    try {
      const queuedRequests = JSON.parse(localStorage.getItem('offline_requests') || '[]')
      
      if (queuedRequests.length === 0) return

      for (const request of queuedRequests) {
        try {
          await apiClient(request)
          } catch (error) {
          console.error(`❌ Failed to sync request: ${request.method} ${request.url}`, error)
        }
      }

      // Clear queued requests after processing
      localStorage.removeItem('offline_requests')
      } catch (error) {
      console.error('Failed to sync offline requests:', error)
    }
  },
}