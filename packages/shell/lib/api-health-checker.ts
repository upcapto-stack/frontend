/**
 * API Health Check System
 * Comprehensive testing of all backend APIs
 */

import { checkAPIHealth } from '@/lib/api-client'
import { getHRMSUrl, getCRMUrl, getInventoryUrl, getFinancialUrl, getSalesUrl, getAdminUrl, getShellUrl } from './microservice-urls'
import { getAllMicroserviceConfigs, getMicroserviceDisplayName } from './microservice-config'

interface APIStatus {
  service: string
  url: string
  status: 'healthy' | 'unhealthy' | 'unknown'
  responseTime?: number
  error?: string
  lastChecked: string
}

interface HealthCheckResult {
  overall: 'healthy' | 'unhealthy' | 'partial'
  services: APIStatus[]
  summary: {
    total: number
    healthy: number
    unhealthy: number
    unknown: number
  }
}

class APIHealthChecker {
  private getServices() {
    // Get all microservice configs and map to service objects
    const microserviceConfigs = getAllMicroserviceConfigs()
    
    // Map microservice configs to service objects with URLs
    const microservices = microserviceConfigs.map(config => {
      let url: string
      switch (config.name) {
        case 'shell':
          url = getShellUrl()
          break
        case 'crm':
          url = getCRMUrl()
          break
        case 'hrms':
          url = getHRMSUrl()
          break
        case 'inventory':
          url = getInventoryUrl()
          break
        case 'financial':
          url = getFinancialUrl()
          break
        case 'sales':
          url = getSalesUrl()
          break
        case 'admin':
          url = getAdminUrl()
          break
        default:
          url = `http://localhost:${config.defaultPort}`
      }
      
      return {
        name: config.displayName,
        url,
        healthEndpoint: '/api/health',
        config
      }
    })
    
    // Add Backend API
    // Check if base URL already includes /api, if so use /health, otherwise use /api/health
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api'
    const healthEndpoint = apiBaseUrl.endsWith('/api') ? '/health' : '/api/health'
    
    return [
      ...microservices,
      {
        name: 'Backend API',
        url: apiBaseUrl,
        healthEndpoint: healthEndpoint
      }
    ]
  }

  async checkServiceHealth(service: any): Promise<APIStatus> {
    const startTime = Date.now()
    
    try {
      const response = await fetch(`${service.url}${service.healthEndpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(10000) // 10 second timeout
      })

      const responseTime = Date.now() - startTime

      if (response.ok) {
        const data = await response.json()
        return {
          service: service.name,
          url: service.url,
          status: 'healthy',
          responseTime,
          lastChecked: new Date().toISOString()
        }
      } else {
        return {
          service: service.name,
          url: service.url,
          status: 'unhealthy',
          responseTime,
          error: `HTTP ${response.status}: ${response.statusText}`,
          lastChecked: new Date().toISOString()
        }
      }
    } catch (error: any) {
      const responseTime = Date.now() - startTime
      return {
        service: service.name,
        url: service.url,
        status: 'unhealthy',
        responseTime,
        error: error.message || 'Connection failed',
        lastChecked: new Date().toISOString()
      }
    }
  }

  async checkAllServices(): Promise<HealthCheckResult> {
    const servicesList = this.getServices()
    const results = await Promise.allSettled(
      servicesList.map(service => this.checkServiceHealth(service))
    )

    const services: APIStatus[] = results.map((result, index) => {
      if (result.status === 'fulfilled') {
        return result.value
      } else {
        return {
          service: servicesList[index].name,
          url: servicesList[index].url,
          status: 'unhealthy',
          error: result.reason?.message || 'Unknown error',
          lastChecked: new Date().toISOString()
        }
      }
    })

    const summary = {
      total: services.length,
      healthy: services.filter(s => s.status === 'healthy').length,
      unhealthy: services.filter(s => s.status === 'unhealthy').length,
      unknown: services.filter(s => s.status === 'unknown').length
    }

    let overall: 'healthy' | 'unhealthy' | 'partial'
    if (summary.healthy === summary.total) {
      overall = 'healthy'
    } else if (summary.healthy === 0) {
      overall = 'unhealthy'
    } else {
      overall = 'partial'
    }

    return {
      overall,
      services,
      summary
    }
  }

  async checkBackendAPIs(): Promise<APIStatus[]> {
    // Get base URL and determine if it already includes /api
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api'
    const apiPrefix = apiBaseUrl.endsWith('/api') ? '' : '/api'
    
    const backendAPIs = [
      {
        name: 'Authentication API',
        url: `${apiBaseUrl}${apiPrefix}/auth/login`,
        method: 'POST'
      },
      {
        name: 'User Management API',
        url: `${apiBaseUrl}${apiPrefix}/users`,
        method: 'GET'
      },
      {
        name: 'Health Check API',
        url: `${apiBaseUrl}${apiPrefix}/health`,
        method: 'GET'
      }
    ]

    const results = await Promise.allSettled(
      backendAPIs.map(async (api) => {
        const startTime = Date.now()
        
        try {
          const response = await fetch(api.url, {
            method: api.method,
            headers: {
              'Content-Type': 'application/json',
            },
            signal: AbortSignal.timeout(5000)
          })

          const responseTime = Date.now() - startTime

          return {
            service: api.name,
            url: api.url,
            status: response.ok ? 'healthy' : 'unhealthy',
            responseTime,
            error: response.ok ? undefined : `HTTP ${response.status}`,
            lastChecked: new Date().toISOString()
          }
        } catch (error: any) {
          return {
            service: api.name,
            url: api.url,
            status: 'unhealthy',
            responseTime: Date.now() - startTime,
            error: error.message,
            lastChecked: new Date().toISOString()
          }
        }
      })
    )

    return results.map((result, index) => {
      if (result.status === 'fulfilled') {
        return result.value
      } else {
        return {
          service: backendAPIs[index].name,
          url: backendAPIs[index].url,
          status: 'unhealthy',
          error: result.reason?.message || 'Unknown error',
          lastChecked: new Date().toISOString()
        }
      }
    })
  }

  printResults(result: HealthCheckResult) {
    // Print health check results
    result.services.forEach(service => {
      const statusIcon = service.status === 'healthy' ? '✅' : '❌'
      const responseTime = service.responseTime ? `(${service.responseTime}ms)` : ''
      const error = service.error ? ` - ${service.error}` : ''
      
      })

    if (result.overall === 'unhealthy') {
      } else if (result.overall === 'partial') {
      } else {
      }
  }
}

// Export functions for use in components
export const apiHealthChecker = new APIHealthChecker()

export async function checkAllAPIs(): Promise<HealthCheckResult> {
  return await apiHealthChecker.checkAllServices()
}

export async function checkBackendAPIs(): Promise<APIStatus[]> {
  return await apiHealthChecker.checkBackendAPIs()
}

export async function runHealthCheck(): Promise<void> {
  try {
    const result = await checkAllAPIs()
    apiHealthChecker.printResults(result)
    
    // Also check backend APIs specifically
    const backendResults = await checkBackendAPIs()
    backendResults.forEach(api => {
      const statusIcon = api.status === 'healthy' ? '✅' : '❌'
      })
    
    return result
  } catch (error) {
    console.error('❌ Health check failed:', error)
    throw error
  }
}

// Auto-run health check if called directly
if (typeof window === 'undefined') {
  runHealthCheck().catch(console.error)
}
