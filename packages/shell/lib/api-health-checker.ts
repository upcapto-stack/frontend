/**
 * API Health Check System
 * Comprehensive testing of all backend APIs
 */

import { checkAPIHealth } from '@/lib/api-client'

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
  private services = [
    {
      name: 'Shell Frontend',
      url: process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000',
      healthEndpoint: '/api/health'
    },
    {
      name: 'CRM Microservice',
      url: process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001',
      healthEndpoint: '/api/health'
    },
    {
      name: 'HRMS Microservice',
      url: process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002',
      healthEndpoint: '/api/health'
    },
    {
      name: 'Inventory Microservice',
      url: process.env.NEXT_PUBLIC_INVENTORY_URL || 'http://localhost:3003',
      healthEndpoint: '/api/health'
    },
    {
      name: 'Financial Microservice',
      url: process.env.NEXT_PUBLIC_FINANCE_URL || 'http://localhost:3004',
      healthEndpoint: '/api/health'
    },
    {
      name: 'Sales Microservice',
      url: process.env.NEXT_PUBLIC_SALES_URL || 'http://localhost:3005',
      healthEndpoint: '/api/health'
    },
    {
      name: 'Admin Microservice',
      url: process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3006',
      healthEndpoint: '/api/health'
    },
    {
      name: 'Backend API',
      url: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000',
      healthEndpoint: '/api/health'
    }
  ]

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
    console.log('🔍 Starting comprehensive API health check...')
    
    const results = await Promise.allSettled(
      this.services.map(service => this.checkServiceHealth(service))
    )

    const services: APIStatus[] = results.map((result, index) => {
      if (result.status === 'fulfilled') {
        return result.value
      } else {
        return {
          service: this.services[index].name,
          url: this.services[index].url,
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
    console.log('🔍 Checking backend API endpoints...')
    
    const backendAPIs = [
      {
        name: 'Authentication API',
        url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/login`,
        method: 'POST'
      },
      {
        name: 'User Management API',
        url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users`,
        method: 'GET'
      },
      {
        name: 'Health Check API',
        url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/health`,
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
    console.log('\n📊 API HEALTH CHECK RESULTS')
    console.log('=' .repeat(50))
    
    console.log(`\n🎯 Overall Status: ${result.overall.toUpperCase()}`)
    console.log(`📈 Summary: ${result.summary.healthy}/${result.summary.total} services healthy`)
    
    console.log('\n📋 Service Details:')
    result.services.forEach(service => {
      const statusIcon = service.status === 'healthy' ? '✅' : '❌'
      const responseTime = service.responseTime ? `(${service.responseTime}ms)` : ''
      const error = service.error ? ` - ${service.error}` : ''
      
      console.log(`${statusIcon} ${service.service}: ${service.status} ${responseTime}${error}`)
      console.log(`   URL: ${service.url}`)
    })

    if (result.overall === 'unhealthy') {
      console.log('\n🚨 All services are down! Check your backend and microservices.')
    } else if (result.overall === 'partial') {
      console.log('\n⚠️  Some services are down. Check the unhealthy services above.')
    } else {
      console.log('\n🎉 All services are healthy!')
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
    console.log('\n🔍 Backend API Check:')
    const backendResults = await checkBackendAPIs()
    backendResults.forEach(api => {
      const statusIcon = api.status === 'healthy' ? '✅' : '❌'
      console.log(`${statusIcon} ${api.service}: ${api.status}`)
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
