/**
 * Centralized Microservice Registry
 * Single source of truth for all microservice URLs
 * Automatically handles service discovery and URL resolution
 */

export interface MicroserviceConfig {
  name: string
  basePath: string
  url: string
  port: number
  status: 'online' | 'offline' | 'unknown'
  isWebSocket: boolean
  fallbackUrl?: string
}

export interface ServiceRegistry {
  gateway: string
  services: Record<string, MicroserviceConfig>
}

/**
 * Get API base URL from environment variables
 */
function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
}

/**
 * Get service URL - constructs from base URL + service path
 * All services use the same base URL (NEXT_PUBLIC_API_BASE_URL)
 * Format: {BASE_URL}/api/{service}
 */
function getServiceUrlFromBase(servicePath: string): string {
  const baseUrl = getApiBaseUrl()
  if (!baseUrl) {
    return ''
  }
  
  // If baseUrl already includes /api, use it directly
  if (baseUrl.includes('/api')) {
    // If servicePath already starts with /api, use baseUrl as is
    if (servicePath.startsWith('/api')) {
      // Remove /api from baseUrl if present, then add servicePath
      const cleanBase = baseUrl.replace(/\/api\/?$/, '')
      return `${cleanBase}${servicePath}`
    }
    // If servicePath doesn't start with /api, append to baseUrl
    return `${baseUrl}${servicePath.startsWith('/') ? servicePath : '/' + servicePath}`
  }
  
  // If baseUrl doesn't have /api, add it
  return `${baseUrl}${servicePath.startsWith('/') ? servicePath : '/' + servicePath}`
}

/**
 * Default service registry - will be updated from backend
 */
const DEFAULT_REGISTRY: ServiceRegistry = {
  gateway: getApiBaseUrl().replace(/\/api\/?$/, '') || '',
  services: {
    auth: {
      name: 'auth-service',
      basePath: '/api/auth',
      url: getServiceUrlFromBase('/api/auth') || 'http://localhost:3001',
      port: 3001,
      status: 'online',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/auth')
    },
    hr: {
      name: 'hr-service',
      basePath: '/api/hr',
      url: getServiceUrlFromBase('/api/hr') || 'http://localhost:3002',
      port: 3002,
      status: 'online',
      isWebSocket: false
    },
    transfers: {
      name: 'hr-service',
      basePath: '/api/transfers',
      url: getServiceUrlFromBase('/api/transfers') || 'http://localhost:3002',
      port: 3002,
      status: 'online',
      isWebSocket: false
    },
    'hr-letters': {
      name: 'hr-service',
      basePath: '/api/hr-letter',
      url: getServiceUrlFromBase('/api/hr-letter') || 'http://localhost:3002',
      port: 3002,
      status: 'online',
      isWebSocket: false
    },
    attendance: {
      name: 'attendance-service',
      basePath: '/api/attendance',
      url: getServiceUrlFromBase('/api/attendance') || 'http://localhost:3003',
      port: 3003,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/attendance')
    },
    payroll: {
      name: 'payroll-service',
      basePath: '/api/payroll',
      url: getServiceUrlFromBase('/api/payroll') || 'http://localhost:3004',
      port: 3004,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/payroll')
    },
    crm: {
      name: 'crm-service',
      basePath: '/api/crm',
      url: getServiceUrlFromBase('/api/crm') || 'http://localhost:3005',
      port: 3005,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/crm')
    },
    inventory: {
      name: 'inventory-service',
      basePath: '/api/inventory',
      url: getServiceUrlFromBase('/api/inventory') || 'http://localhost:3006',
      port: 3006,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/inventory')
    },
    sales: {
      name: 'sales-service',
      basePath: '/api/sales',
      url: getServiceUrlFromBase('/api/sales') || 'http://localhost:3007',
      port: 3007,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/sales')
    },
    financial: {
      name: 'financial-service',
      basePath: '/api/financial',
      url: getServiceUrlFromBase('/api/financial') || 'http://localhost:3009',
      port: 3009,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: getServiceUrlFromBase('/api/financial')
    },
    realtime: {
      name: 'realtime-service',
      basePath: '/ws',
      url: process.env.NEXT_PUBLIC_WS_URL || process.env.NEXT_PUBLIC_WS_SERVER_URL || getServiceUrlFromBase('/ws') || 'http://localhost:3021',
      port: 3021,
      status: 'unknown',
      isWebSocket: true,
      fallbackUrl: getApiBaseUrl().replace(/\/api\/?$/, '') || ''
    }
  }
}

/**
 * Current service registry - updated from backend
 */
let currentRegistry: ServiceRegistry = { ...DEFAULT_REGISTRY }

/**
 * Microservice Registry Class
 */
export class MicroserviceRegistry {
  private static instance: MicroserviceRegistry
  private registry: ServiceRegistry
  private lastUpdated: Date | null = null
  private updatePromise: Promise<void> | null = null

  private constructor() {
    this.registry = { ...DEFAULT_REGISTRY }
  }

  public static getInstance(): MicroserviceRegistry {
    if (!MicroserviceRegistry.instance) {
      MicroserviceRegistry.instance = new MicroserviceRegistry()
    }
    return MicroserviceRegistry.instance
  }

  /**
   * Update registry from backend gateway
   */
  public async updateFromBackend(): Promise<void> {
    // Prevent multiple simultaneous updates
    if (this.updatePromise) {
      return this.updatePromise
    }

    this.updatePromise = this._fetchRegistryFromBackend()
    try {
      await this.updatePromise
    } finally {
      this.updatePromise = null
    }
  }

  private async _fetchRegistryFromBackend(): Promise<void> {
    try {
      // Check if gateway URL is available
      if (!this.registry.gateway || this.registry.gateway === '') {
        // Silently skip if gateway is not set - use default registry
        return
      }

      // In browser/client-side, skip registry fetch if SSL certificate issues are expected
      // Browser blocks requests with invalid certificates before they reach JavaScript
      if (typeof window !== 'undefined') {
        // Client-side: Check if we're using HTTPS with potentially invalid certificate
        const gatewayUrl = this.registry.gateway.replace(/\/+$/, '')
        if (gatewayUrl.startsWith('https://') && process.env.NODE_ENV === 'development') {
          // In development, skip registry fetch to avoid SSL certificate errors in browser
          // Default registry will be used - this is fine for development
          console.debug('ℹ️ [Registry] Skipping backend registry fetch in development (SSL certificate issues)')
          return
        }
      }

      // Construct the registry endpoint URL
      // Try multiple possible endpoints
      const gatewayUrl = this.registry.gateway.replace(/\/+$/, '') // Remove trailing slashes
      const possibleEndpoints = [
        `${gatewayUrl}/api/registry`,
        `${gatewayUrl}/api/services`,
        `${gatewayUrl}/registry`
      ]
      
      let response: Response | null = null
      let lastError: Error | null = null
      
      // Try each endpoint until one works
      for (const endpoint of possibleEndpoints) {
        try {
          response = await fetch(endpoint, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            },
            cache: 'no-cache',
            signal: AbortSignal.timeout(5000), // 5 second timeout
            // Note: SSL certificate errors cannot be bypassed in browser
            // For development with self-signed certificates, use HTTP or fix backend SSL
          })
          
          if (response.ok) {
            break // Success, use this response
          }
        } catch (error: any) {
          lastError = error as Error
          
          // Check if it's an SSL certificate error
          const isSSLError = error?.message?.includes('CERT_AUTHORITY_INVALID') ||
                            error?.message?.includes('certificate') ||
                            error?.message?.includes('SSL') ||
                            error?.name === 'TypeError' && error?.message?.includes('Failed to fetch')
          
          if (isSSLError && process.env.NODE_ENV === 'development') {
            // In development, SSL errors are expected with self-signed certificates
            // Silently skip - default registry will be used
            console.debug('⚠️ [Registry] SSL certificate error (expected in dev):', endpoint)
          } else {
            console.warn('⚠️ [Registry] Failed to fetch from:', endpoint, error?.message)
          }
          
          continue // Try next endpoint
        }
      }
      
      // If no endpoint worked, silently use default registry
      if (!response || !response.ok) {
        // Check if it was an SSL error
        if (lastError && (
          lastError.message?.includes('CERT_AUTHORITY_INVALID') ||
          lastError.message?.includes('certificate') ||
          lastError.message?.includes('SSL')
        )) {
          // SSL errors are expected in development with self-signed certificates
          // Default registry will be used - this is fine
          if (process.env.NODE_ENV === 'development') {
            console.debug('ℹ️ [Registry] Using default registry due to SSL certificate issues (expected in dev)')
          }
        }
        return
      }

      if (response.ok) {
        const data = await response.json()
        
        if (data.services) {
          // Update registry with backend data
          Object.keys(data.services).forEach(serviceKey => {
            const serviceData = data.services[serviceKey]
            if (this.registry.services[serviceKey]) {
              this.registry.services[serviceKey] = {
                ...this.registry.services[serviceKey],
                ...serviceData,
                status: serviceData.status || 'unknown'
              }
            }
          })
          
          this.lastUpdated = new Date()
          if (process.env.NODE_ENV === 'development') {
            console.log('✅ Microservice registry updated from backend')
          }
        }
      } else {
        // Non-200 response - silently use default registry
        // Don't log in production to avoid console spam
        if (process.env.NODE_ENV === 'development') {
          console.debug(`Registry endpoint returned ${response.status}, using default registry`)
        }
      }
    } catch (error: any) {
      // Suppress fetch errors - backend registry endpoint might not be available
      // This is expected in many setups, so we silently use the default registry
      if (process.env.NODE_ENV === 'development') {
        // Only log in development for debugging
        if (error?.name !== 'AbortError') {
          console.debug('⚠️ Registry endpoint not available, using default registry:', error?.message || 'Unknown error')
        }
      }
      // Continue with default registry - this is not an error condition
    }
  }

  /**
   * Get service URL by service name
   */
  public getServiceUrl(serviceName: string): string {
    const service = this.registry.services[serviceName]
    
    if (!service) {
      console.warn(`⚠️ Service '${serviceName}' not found in registry`)
      return this.registry.gateway || ''
    }

    // If service is offline and has fallback, use fallback
    if (service.status === 'offline' && service.fallbackUrl) {
      console.log(`🔄 Using fallback URL for offline service: ${serviceName}`)
      return service.fallbackUrl
    }

    // If service is online, use direct URL
    if (service.status === 'online') {
      return service.url
    }

    // Default: use gateway with service path
    if (this.registry.gateway) {
      return `${this.registry.gateway}${service.basePath}`
    }
    
    return service.url || ''
  }

  /**
   * Get full endpoint URL
   */
  public getEndpointUrl(endpoint: string): string {
    // Parse endpoint to determine service
    const serviceName = this.parseServiceFromEndpoint(endpoint)
    const serviceUrl = this.getServiceUrl(serviceName)
    
    // Remove /api suffix from serviceUrl to avoid double /api
    const baseServiceUrl = serviceUrl.replace(/\/api$/, '')
    
    // If endpoint already starts with /api/, use it directly
    if (endpoint.startsWith('/api/')) {
      return `${baseServiceUrl}${endpoint}`
    }
    
    // Otherwise, construct full URL with service base path
    const service = this.registry.services[serviceName]
    if (service) {
      return `${baseServiceUrl}${service.basePath}${endpoint.startsWith('/') ? endpoint : '/' + endpoint}`
    }
    
    return `${baseServiceUrl}/api${endpoint.startsWith('/') ? endpoint : '/' + endpoint}`
  }

  /**
   * Parse service name from endpoint
   */
  private parseServiceFromEndpoint(endpoint: string): string {
    if (endpoint.startsWith('/api/auth')) return 'auth'
    if (endpoint.startsWith('/api/hr/')) return 'hr'
    if (endpoint.startsWith('/api/transfers')) return 'transfers'
    if (endpoint.startsWith('/api/hr-letter')) return 'hr-letters'
    if (endpoint.startsWith('/api/attendance')) return 'attendance'
    if (endpoint.startsWith('/api/payroll')) return 'payroll'
    if (endpoint.startsWith('/api/crm')) return 'crm'
    if (endpoint.startsWith('/api/inventory')) return 'inventory'
    if (endpoint.startsWith('/api/sales')) return 'sales'
    if (endpoint.startsWith('/api/financial')) return 'financial'
    if (endpoint.startsWith('/ws')) return 'realtime'
    
    // Default to hr service for unknown endpoints
    return 'hr'
  }

  /**
   * Get WebSocket URL
   */
  public getWebSocketUrl(): string {
    return this.getServiceUrl('realtime')
  }

  /**
   * Get service status
   */
  public getServiceStatus(serviceName: string): 'online' | 'offline' | 'unknown' {
    const service = this.registry.services[serviceName]
    return service?.status || 'unknown'
  }

  /**
   * Get all services
   */
  public getAllServices(): Record<string, MicroserviceConfig> {
    return { ...this.registry.services }
  }

  /**
   * Check if registry needs update (older than 5 minutes)
   */
  public needsUpdate(): boolean {
    if (!this.lastUpdated) return true
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000)
    return this.lastUpdated < fiveMinutesAgo
  }

  /**
   * Force refresh registry
   */
  public async refresh(): Promise<void> {
    this.lastUpdated = null
    await this.updateFromBackend()
  }
}

/**
 * Convenience functions for easy access
 */
export const serviceRegistry = MicroserviceRegistry.getInstance()

/**
 * Get service URL
 */
export function getServiceUrl(serviceName: string): string {
  return serviceRegistry.getServiceUrl(serviceName)
}

/**
 * Get endpoint URL with automatic service resolution
 */
export function getEndpointUrl(endpoint: string): string {
  return serviceRegistry.getEndpointUrl(endpoint)
}

/**
 * Get WebSocket URL
 */
export function getWebSocketUrl(): string {
  return serviceRegistry.getWebSocketUrl()
}

/**
 * Initialize registry (call this on app startup)
 */
export async function initializeRegistry(): Promise<void> {
  try {
    if (serviceRegistry.needsUpdate()) {
      await serviceRegistry.updateFromBackend()
    }
  } catch (error) {
    // Silently handle initialization errors - default registry will be used
    // This is expected if backend registry endpoint is not available
    if (process.env.NODE_ENV === 'development') {
      console.debug('Registry initialization skipped, using default registry')
    }
  }
}

/**
 * Auto-update registry periodically
 */
if (typeof window !== 'undefined') {
  // Update registry every 5 minutes
  setInterval(() => {
    if (serviceRegistry.needsUpdate()) {
      serviceRegistry.updateFromBackend().catch(console.warn)
    }
  }, 5 * 60 * 1000)
}
