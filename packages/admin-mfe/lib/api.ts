// API Configuration and Client
// Production Backend Services:
// - Main API Gateway: https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net
// - HR Service: https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net
// - Auth Service: https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net
// API Base URL: https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api'
// Admin API URL - uses /api/admin prefix on base URL
// If not set, construct from API_BASE_URL
const ADMIN_API_URL = process.env.NEXT_PUBLIC_ADMIN_API_URL || (() => {
  // Remove /api from end if present, then add /api/admin
  const base = API_BASE_URL.replace(/\/api\/?$/, '')
  return `${base}/api/admin`
})()
// HR Service URL (for HR-specific admin operations if needed)
const HR_SERVICE_URL = process.env.NEXT_PUBLIC_HR_SERVICE_URL || 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net'

// API Client with authentication
class ApiClient {
  private baseURL: string
  private adminURL: string

  constructor() {
    this.baseURL = API_BASE_URL
    this.adminURL = ADMIN_API_URL
  }

  private async request(url: string, options: RequestInit = {}) {
    const token = localStorage.getItem('auth-token') || localStorage.getItem('access_token')
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        'X-Tenant-Id': localStorage.getItem('tenantId') || '',
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)
      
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
    return this.request(`${this.adminURL}/platform/metrics`)
  }

  // Tenants
  async getTenants(params?: { search?: string; status?: string; page?: number; limit?: number }) {
    const queryParams = new URLSearchParams()
    if (params?.search) queryParams.append('search', params.search)
    if (params?.status && params.status !== 'all') queryParams.append('status', params.status)
    if (params?.page) queryParams.append('page', params.page.toString())
    if (params?.limit) queryParams.append('limit', params.limit.toString())

    return this.request(`${this.adminURL}/tenants?${queryParams.toString()}`)
  }

  async getTenant(id: string) {
    return this.request(`${this.adminURL}/tenants/${id}`)
  }

  async createTenant(data: any) {
    return this.request(`${this.adminURL}/tenants`, {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  async updateTenant(id: string, data: any) {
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

    return this.request(`${this.adminURL}/users?${queryParams.toString()}`)
  }

  async getUser(id: string) {
    return this.request(`${this.adminURL}/users/${id}`)
  }

  async createUser(data: any) {
    return this.request(`${this.adminURL}/users`, {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  async updateUser(id: string, data: any) {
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
    return this.request(`${this.adminURL}/system/alerts`)
  }

  async markAlertResolved(id: string) {
    return this.request(`${this.adminURL}/system/alerts/${id}/resolve`, {
      method: 'POST'
    })
  }

  // Activities
  async getRecentActivities(limit: number = 10) {
    return this.request(`${this.adminURL}/activities?limit=${limit}`)
  }

  // Analytics
  async getAnalytics(timeRange: string = '7d') {
    return this.request(`${this.adminURL}/analytics?timeRange=${timeRange}`)
  }

  // System Health
  async getSystemHealth() {
    return this.request(`${this.adminURL}/system/health`)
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

  async updateSettings(data: any) {
    return this.request(`${this.adminURL}/settings`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }
}

export const apiClient = new ApiClient()
export default apiClient
