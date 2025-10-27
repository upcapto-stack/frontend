/**
 * Etelios API Client
 * Centralized API communication layer with error handling, retries, and offline support
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios'
import { Key, Database, X, X as XIcon, Key as KeyIcon, Database as DatabaseIcon } from 'lucide-react'


// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'
const API_TIMEOUT = 30000 // 30 seconds

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Add tenant context
    const tenantId = typeof window !== 'undefined' ? localStorage.getItem('tenant_id') : null
    if (tenantId) {
      config.headers['X-Tenant-Id'] = tenantId
    }

    // Add idempotency key for POST/PUT/PATCH
    if (['POST', 'PUT', 'PATCH'].includes(config.method?.toUpperCase() || '')) {
      config.headers['Idempotency-Key'] = generateIdempotencyKey()
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor - Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean }

    // Handle 401 Unauthorized - Refresh token or redirect to login
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      
      try {
        // Attempt to refresh token
        const refreshToken = localStorage.getItem('refresh_token')
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken
          })
          
          const { token } = response.data
          localStorage.setItem('auth_token', token)
          
          // Retry original request
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${token}`
          }
          return apiClient(originalRequest)
        }
      } catch (refreshError) {
        // Refresh failed - redirect to login
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token')
          localStorage.removeItem('refresh_token')
          window.location.href = '/login'
        }
        return Promise.reject(refreshError)
      }
    }

    // Handle 429 Too Many Requests - Retry with exponential backoff
    if (error.response?.status === 429 && !originalRequest._retry) {
      originalRequest._retry = true
      
      const retryAfter = error.response.headers['retry-after']
      const delay = retryAfter ? parseInt(retryAfter) * 1000 : 2000
      
      await new Promise(resolve => setTimeout(resolve, delay))
      return apiClient(originalRequest)
    }

    // Store failed request for offline sync if network error
    if (!error.response && typeof window !== 'undefined') {
      await storeFailedRequest(originalRequest)
    }

    return Promise.reject(error)
  }
)

// Helper functions
function generateIdempotencyKey(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

async function storeFailedRequest(request: AxiosRequestConfig): Promise<void> {
  if ('indexedDB' in window) {
    const db = await openDB()
    const transaction = db.transaction(['offline_requests'], 'readwrite')
    const store = transaction.objectStore('offline_requests')
    
    await store.add({
      url: request.url,
      method: request.method,
      data: request.data,
      headers: request.headers,
      timestamp: Date.now()
    })
  }
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('EteliosOfflineDB', 1)
    
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
    
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result
      if (!db.objectStoreNames.contains('offline_requests')) {
        db.createObjectStore('offline_requests', { keyPath: 'id', autoIncrement: true })
      }
    }
  })
}

// API Methods
export const api = {
  // Generic methods
  get: <T = any>(url: string, config?: AxiosRequestConfig) => 
    apiClient.get<T>(url, config).then(res => res.data),
  
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => 
    apiClient.post<T>(url, data, config).then(res => res.data),
  
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => 
    apiClient.put<T>(url, data, config).then(res => res.data),
  
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => 
    apiClient.patch<T>(url, data, config).then(res => res.data),
  
  delete: <T = any>(url: string, config?: AxiosRequestConfig) => 
    apiClient.delete<T>(url, config).then(res => res.data),

  // Module-specific endpoints
  catalog: {
    getProducts: (params?: any) => api.get('/catalog/products', { params }),
    getProduct: (id: string) => api.get(`/catalog/products/${id}`),
    createProduct: (data: any) => api.post('/catalog/products', data),
    updateProduct: (id: string, data: any) => api.put(`/catalog/products/${id}`, data),
    deleteProduct: (id: string) => api.delete(`/catalog/products/${id}`),
  },

  orders: {
    getOrders: (params?: any) => api.get('/orders', { params }),
    getOrder: (id: string) => api.get(`/orders/${id}`),
    createOrder: (data: any) => api.post('/orders', data),
    updateOrder: (id: string, data: any) => api.put(`/orders/${id}`, data),
    cancelOrder: (id: string) => api.post(`/orders/${id}/cancel`),
  },

  inventory: {
    getStock: (params?: any) => api.get('/inventory/stock', { params }),
    updateStock: (id: string, data: any) => api.put(`/inventory/stock/${id}`, data),
    transferStock: (data: any) => api.post('/inventory/transfer', data),
    adjustStock: (data: any) => api.post('/inventory/adjust', data),
  },

  customers: {
    getCustomers: (params?: any) => api.get('/crm/customers', { params }),
    getCustomer: (id: string) => api.get(`/crm/customers/${id}`),
    createCustomer: (data: any) => api.post('/crm/customers', data),
    updateCustomer: (id: string, data: any) => api.put(`/crm/customers/${id}`, data),
  },

  loyalty: {
    getPoints: (customerId: string) => api.get(`/loyalty/points/${customerId}`),
    earnPoints: (data: any) => api.post('/loyalty/earn', data),
    redeemPoints: (data: any) => api.post('/loyalty/redeem', data),
    getTiers: () => api.get('/loyalty/tiers'),
  },

  finance: {
    getInvoices: (params?: any) => api.get('/finance/invoices', { params }),
    getInvoice: (id: string) => api.get(`/finance/invoices/${id}`),
    generateEInvoice: (id: string) => api.post(`/finance/invoices/${id}/e-invoice`),
    getGSTR1: (params?: any) => api.get('/finance/gst/gstr1', { params }),
  },

  hr: {
    getAttendance: (params?: any) => api.get('/hr/attendance', { params }),
    markAttendance: (data: any) => api.post('/hr/attendance', data),
    getLeaves: (params?: any) => api.get('/hr/leaves', { params }),
  },

  procurement: {
    getPOs: (params?: any) => api.get('/procurement/purchase-orders', { params }),
    createPO: (data: any) => api.post('/procurement/purchase-orders', data),
    approvePO: (id: string) => api.post(`/procurement/purchase-orders/${id}/approve`),
    getVendors: () => api.get('/procurement/vendors'),
  },

  optical: {
    savePrescription: (data: any) => api.post('/optical/prescriptions', data),
    createLabOrder: (data: any) => api.post('/optical/lab-orders', data),
    getLabOrders: (params?: any) => api.get('/optical/lab-orders', { params }),
  },

  auth: {
    login: (credentials: any) => api.post('/auth/login', credentials),
    logout: () => api.post('/auth/logout'),
    register: (data: any) => api.post('/auth/register', data),
    refreshToken: (refreshToken: string) => api.post('/auth/refresh', { refreshToken }),
  }
}

// Offline sync utility
export async function syncOfflineRequests(): Promise<void> {
  if (!('indexedDB' in window)) return

  const db = await openDB()
  const transaction = db.transaction(['offline_requests'], 'readonly')
  const store = transaction.objectStore('offline_requests')
  const requests = await new Promise<any[]>((resolve, reject) => {
    const req = store.getAll()
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })

  for (const request of requests) {
    try {
      await apiClient({
        url: request.url,
        method: request.method,
        data: request.data,
        headers: request.headers
      })
      
      // Delete successful request
      const delTransaction = db.transaction(['offline_requests'], 'readwrite')
      const delStore = delTransaction.objectStore('offline_requests')
      await delStore.delete(request.id)
    } catch (error) {
      console.error('Failed to sync request:', request, error)
    }
  }
}

// Export default
export default api
