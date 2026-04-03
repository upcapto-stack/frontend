// API Client for Inventory Microservice
import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'

function toInternalConfig(config?: AxiosRequestConfig): InternalAxiosRequestConfig {
  return { ...config, headers: config?.headers ?? {} } as InternalAxiosRequestConfig
}

// API Configuration
// Note: Base URL should NOT include /api as it's added by endpoints
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const INVENTORY_API_URL = process.env.NEXT_PUBLIC_INVENTORY_API_URL || `${API_BASE_URL}/api/inventory`
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000', 10) // 30 seconds

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: INVENTORY_API_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Add request timestamp
    config.metadata = { startTime: new Date() }
    console.debug(`📤 ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    console.error('❌ API Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    const duration = new Date().getTime() - (response.config.metadata?.startTime?.getTime() ?? 0)
    console.debug(`✅ ${response.config.method?.toUpperCase()} ${response.config.url} (${duration}ms)`)
    return response
  },
  (error) => {
    const duration = error.config?.metadata?.startTime 
      ? new Date().getTime() - error.config.metadata.startTime.getTime()
      : 0
    
    console.error(`❌ API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url} (${duration}ms)`, error.response?.data || error.message)
    
    // Handle common errors
    if (error.response?.status === 401) {
      // Unauthorized - redirect to Shell login
      const { redirectToShellLogin } = require('@etelios/shared/lib/auth-redirect')
      redirectToShellLogin()
    } else if (error.response?.status === 403) {
      // Forbidden
      console.error('Access forbidden')
    } else if (error.response?.status === 404) {
      // Not found
      console.error('Resource not found')
    } else if (error.response?.status >= 500) {
      // Server error
      console.error('Server error occurred')
    }
    
    return Promise.reject(error)
  }
)

// API wrapper with common methods
export const api = {
  // GET request
  get: <T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.get(url, config)
  },

  // POST request
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.post(url, data, config)
  },

  // PUT request
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.put(url, data, config)
  },

  // PATCH request
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.patch(url, data, config)
  },

  // DELETE request
  delete: <T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.delete(url, config)
  },

  // Upload file
  upload: <T = any>(url: string, formData: FormData, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return apiClient.post(url, formData, {
      ...config,
      headers: {
        'Content-Type': 'multipart/form-data',
        ...config?.headers,
      },
    })
  },

  // Download file
  download: (url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<Blob>> => {
    return apiClient.get(url, {
      ...config,
      responseType: 'blob',
    })
  },
}

// Mock API for development/testing
export const mockApi = {
  get: <T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {} as T,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: toInternalConfig(config),
        })
      }, 1000) // Simulate network delay
    })
  },

  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: { id: 'mock-id', ...data } as T,
          status: 201,
          statusText: 'Created',
          headers: {},
          config: toInternalConfig(config),
        })
      }, 1000)
    })
  },

  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: data as T,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: toInternalConfig(config),
        })
      }, 1000)
    })
  },

  delete: <T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {} as T,
          status: 204,
          statusText: 'No Content',
          headers: {},
          config: toInternalConfig(config),
        })
      }, 1000)
    })
  },
}

// Use mock API in development if needed
export const useApi = process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_USE_MOCK_API === 'true' 
  ? mockApi 
  : api

export default api
