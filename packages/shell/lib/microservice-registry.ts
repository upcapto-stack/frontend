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
 * Default service registry - will be updated from backend
 */
const DEFAULT_REGISTRY: ServiceRegistry = {
  gateway: 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net',
  services: {
    auth: {
      name: 'auth-service',
      basePath: '/api/auth',
      url: 'https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net',
      port: 3001,
      status: 'online',
      isWebSocket: false,
      fallbackUrl: 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/auth'
    },
    hr: {
      name: 'hr-service',
      basePath: '/api/hr',
      url: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net',
      port: 3002,
      status: 'online',
      isWebSocket: false
    },
    transfers: {
      name: 'hr-service',
      basePath: '/api/transfers',
      url: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net',
      port: 3002,
      status: 'online',
      isWebSocket: false
    },
    'hr-letters': {
      name: 'hr-service',
      basePath: '/api/hr-letter',
      url: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net',
      port: 3002,
      status: 'online',
      isWebSocket: false
    },
    attendance: {
      name: 'attendance-service',
      basePath: '/api/attendance',
      url: 'http://localhost:3003',
      port: 3003,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/attendance'
    },
    payroll: {
      name: 'payroll-service',
      basePath: '/api/payroll',
      url: 'http://localhost:3004',
      port: 3004,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/payroll'
    },
    crm: {
      name: 'crm-service',
      basePath: '/api/crm',
      url: 'http://localhost:3005',
      port: 3005,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/crm'
    },
    inventory: {
      name: 'inventory-service',
      basePath: '/api/inventory',
      url: 'http://localhost:3006',
      port: 3006,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/inventory'
    },
    sales: {
      name: 'sales-service',
      basePath: '/api/sales',
      url: 'http://localhost:3007',
      port: 3007,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/sales'
    },
    financial: {
      name: 'financial-service',
      basePath: '/api/financial',
      url: 'http://localhost:3009',
      port: 3009,
      status: 'offline',
      isWebSocket: false,
      fallbackUrl: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/financial'
    },
    realtime: {
      name: 'realtime-service',
      basePath: '/ws',
      url: 'http://localhost:3021',
      port: 3021,
      status: 'unknown',
      isWebSocket: true,
      fallbackUrl: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net'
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
      const response = await fetch(`${this.registry.gateway}/api`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        cache: 'no-cache'
      })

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
          console.log('✅ Microservice registry updated from backend')
        }
      }
    } catch (error) {
      console.warn('⚠️ Failed to update registry from backend:', error)
      // Continue with default registry
    }
  }

  /**
   * Get service URL by service name
   */
  public getServiceUrl(serviceName: string): string {
    const service = this.registry.services[serviceName]
    
    if (!service) {
      console.warn(`⚠️ Service '${serviceName}' not found in registry`)
      return this.registry.gateway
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
    return `${this.registry.gateway}${service.basePath}`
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
  if (serviceRegistry.needsUpdate()) {
    await serviceRegistry.updateFromBackend()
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
