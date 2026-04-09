// API Configuration and Client
// All URLs are constructed from a single base URL: NEXT_PUBLIC_API_BASE_URL

import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
// Set this in your Azure App Service Configuration:
// - NEXT_PUBLIC_API_BASE_URL = https://your-api-url.com/api

// API Base URL - from environment variable
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''

function readAccessToken(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const { getAccessToken } = require('@etelios/shared/lib/auth/tokenManager')
    return getAccessToken()
  } catch {
    return localStorage.getItem('auth-token') || localStorage.getItem('access_token')
  }
}

/**
 * Construct service URL from base URL
 * All services use the same base URL
 */
const constructServiceUrl = (servicePath: string): string => {
  if (!API_BASE_URL) return ''
  
  // If base already includes /api, use it directly
  if (API_BASE_URL.includes('/api')) {
    // If servicePath already starts with /api, remove /api from base
    if (servicePath.startsWith('/api')) {
      const cleanBase = API_BASE_URL.replace(/\/api\/?$/, '')
      return `${cleanBase}${servicePath}`
    }
    // If servicePath doesn't start with /api, append to base
    return `${API_BASE_URL}${servicePath.startsWith('/') ? servicePath : '/' + servicePath}`
  }
  
  // If base doesn't have /api, add it
  return `${API_BASE_URL}${servicePath.startsWith('/') ? servicePath : '/' + servicePath}`
}

// Admin API URL - constructed from base URL
const ADMIN_API_URL = constructServiceUrl('/api/admin')

// HR Service URL - constructed from base URL
const HR_SERVICE_URL = constructServiceUrl('/api/hr')

// API Client with authentication
class ApiClient {
  private baseURL: string
  private adminURL: string

  constructor() {
    this.baseURL = API_BASE_URL
    this.adminURL = ADMIN_API_URL
  }

  private async request(url: string, options: RequestInit = {}, explicitTenantId?: string) {
    // CRITICAL: Check if running in browser (localStorage only available client-side)
    const token = readAccessToken()
    
    // If URL is already absolute (http/https), use as-is. If relative (starts with /), use as-is (Admin MFE's API routes).
    // Otherwise prepend adminURL for backend paths like "system/health".
    let fullUrl: string
    if (url.startsWith('http://') || url.startsWith('https://')) {
      fullUrl = url
    } else if (url.startsWith('/')) {
      fullUrl = url
    } else {
      fullUrl = `${this.adminURL}${url.startsWith('/') ? url : `/${url}`}`
    }
    
    const browserAuth = typeof window !== 'undefined' ? getBrowserApiHeaders() : {}
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...browserAuth,
      ...(options.headers as Record<string, string> | undefined),
    }
    if (!headers['Authorization']?.trim() && token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    if (!headers['Authorization']?.trim()) {
      delete headers['Authorization']
    }

    // Only add tenantId if explicitly provided (when viewing a specific company)
    // Platform Admin operates WITHOUT tenant context by default
    if (explicitTenantId) {
      headers['X-Tenant-Id'] = explicitTenantId
      headers['X-Company-Id'] = explicitTenantId
    }
    
    const config: RequestInit = {
      ...options,
      headers,
      credentials:
        options.credentials !== undefined
          ? options.credentials
          : typeof window !== 'undefined'
            ? 'include'
            : undefined,
    }

    try {
      const response = await fetch(fullUrl, config)
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('API Request failed:', error)
      
      // In development, provide helpful error messages
      if (process.env.NODE_ENV === 'development') {
        console.warn('💡 API not available. Make sure your backend is running or update NEXT_PUBLIC_API_BASE_URL in .env.local')
      }
      
      throw error
    }
  }

  // Platform Metrics
  async getPlatformMetrics() {
    // Use Admin MFE's own API route which proxies to backend
    return this.request('/api/platform/metrics')
  }

  // Tenants
  async getTenants(params?: { search?: string; status?: string; page?: number; limit?: number }) {
    const queryParams = new URLSearchParams()
    if (params?.search) queryParams.append('search', params.search)
    if (params?.status && params.status !== 'all') queryParams.append('status', params.status)
    if (params?.page) queryParams.append('page', params.page.toString())
    if (params?.limit) queryParams.append('limit', params.limit.toString())

    // Use Admin MFE's own API route which proxies to backend
    return this.request(`/api/tenants?${queryParams.toString()}`)
  }

  async getTenant(id: string, explicitTenantId?: string) {
    // When viewing a specific company, pass explicitTenantId for READ-ONLY context
    return this.request(`${this.adminURL}/tenants/${id}`, {}, explicitTenantId)
  }

  async createTenant(data: object) {
    // Use Admin MFE's own API route which proxies to backend
    return this.request('/api/tenants', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  async updateTenant(id: string, data: Record<string, unknown>) {
    return this.request(`${this.adminURL}/tenants/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async deleteTenant(id: string) {
    return this.request(`${this.adminURL}/tenants/${id}`, {
      method: 'DELETE'
    })
  }

  async suspendTenant(id: string) {
    return this.request(`${this.adminURL}/tenants/${id}/suspend`, {
      method: 'POST'
    })
  }

  async activateTenant(id: string) {
    return this.request(`${this.adminURL}/tenants/${id}/activate`, {
      method: 'POST'
    })
  }

  // Users
  async getUsers(params?: { search?: string; role?: string; tenantId?: string; page?: number; limit?: number }) {
    const queryParams = new URLSearchParams()
    if (params?.search) queryParams.append('search', params.search)
    if (params?.role) queryParams.append('role', params.role)
    if (params?.tenantId) queryParams.append('tenantId', params.tenantId)
    if (params?.page) queryParams.append('page', params.page.toString())
    if (params?.limit) queryParams.append('limit', params.limit.toString())

    // Use Admin MFE's own API route which proxies to backend
    return this.request(`/api/users?${queryParams.toString()}`)
  }

  async getUser(id: string) {
    return this.request(`${this.adminURL}/users/${id}`)
  }

  async createUser(data: Record<string, unknown>) {
    return this.request(`${this.adminURL}/users`, {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  async updateUser(id: string, data: Record<string, unknown>) {
    return this.request(`${this.adminURL}/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async deleteUser(id: string) {
    return this.request(`${this.adminURL}/users/${id}`, {
      method: 'DELETE'
    })
  }

  // System Alerts
  async getSystemAlerts() {
    // Use Admin MFE's own API route which proxies to backend
    return this.request('/api/system/alerts')
  }

  async markAlertResolved(id: string) {
    return this.request(`${this.adminURL}/system/alerts/${id}/resolve`, {
      method: 'POST'
    })
  }

  // Activities
  async getRecentActivities(limit: number = 10) {
    // Use Admin MFE's own API route which proxies to backend
    return this.request(`/api/activities?limit=${limit}`)
  }

  // Analytics
  async getAnalytics(timeRange: string = '7d') {
    // Use Admin MFE's own API route which proxies to backend
    return this.request(`/api/analytics?timeRange=${timeRange}`)
  }

  // System Health (via Admin MFE proxy to avoid double-URL and CORS)
  async getSystemHealth() {
    return this.request('/api/system/health')
  }

  // Billing
  async getBillingData(params?: { tenantId?: string; timeRange?: string }) {
    const queryParams = new URLSearchParams()
    if (params?.tenantId) queryParams.append('tenantId', params.tenantId)
    if (params?.timeRange) queryParams.append('timeRange', params.timeRange)

    return this.request(`${this.adminURL}/billing?${queryParams.toString()}`)
  }

  // Security
  async getSecurityMetrics() {
    return this.request(`${this.adminURL}/security/metrics`)
  }

  async getSecurityIncidents() {
    return this.request(`${this.adminURL}/security/incidents`)
  }

  // Settings
  async getSettings() {
    return this.request(`${this.adminURL}/settings`)
  }

  async updateSettings(data: Record<string, unknown>) {
    return this.request(`${this.adminURL}/settings`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }
}

export const apiClient = new ApiClient()
export default apiClient
