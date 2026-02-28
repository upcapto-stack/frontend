'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  RefreshCw, 
  Server, 
  Clock, 
  Activity,
  ExternalLink,
  Zap,
  ListChecks
} from 'lucide-react'
import { checkAllAPIs, checkBackendAPIs } from '@/lib/api-health-checker'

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

export default function APIHealthCheckPage() {
  const [healthResult, setHealthResult] = useState<HealthCheckResult | null>(null)
  const [backendAPIs, setBackendAPIs] = useState<APIStatus[]>([])
  const [loading, setLoading] = useState(false)
  const [lastChecked, setLastChecked] = useState<string | null>(null)

  const runHealthCheck = async () => {
    setLoading(true)
    try {
      // Check all microservices
      const result = await checkAllAPIs()
      setHealthResult(result)
      
      // Check backend APIs specifically
      const backendResults = await checkBackendAPIs()
      setBackendAPIs(backendResults)
      
      setLastChecked(new Date().toISOString())
      } catch (error) {
      console.error('❌ Health check failed:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    runHealthCheck()
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'unhealthy':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'healthy':
        return <Badge className="bg-green-100 text-green-800">Healthy</Badge>
      case 'unhealthy':
        return <Badge className="bg-red-100 text-red-800">Unhealthy</Badge>
      default:
        return <Badge className="bg-yellow-100 text-yellow-800">Unknown</Badge>
    }
  }

  const getOverallStatusColor = (overall: string) => {
    switch (overall) {
      case 'healthy':
        return 'text-green-600'
      case 'unhealthy':
        return 'text-red-600'
      default:
        return 'text-yellow-600'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Server className="h-8 w-8" />
                API Health Check
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Monitor the health of all microservices and backend APIs
              </p>
            </div>
            <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
              <Link href="/api-tester" className="flex items-center gap-2">
                <ListChecks className="h-4 w-4" />
                API Tester (kaunsi API galat)
              </Link>
            </Button>
            <Button 
              onClick={runHealthCheck} 
              disabled={loading}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Checking...' : 'Refresh'}
            </Button>
          </div>
          </div>
          
          {lastChecked && (
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              Last checked: {new Date(lastChecked).toLocaleString()}
            </div>
          )}
        </div>

        {/* Overall Status */}
        {healthResult && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Overall System Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`text-2xl font-bold ${getOverallStatusColor(healthResult.overall)}`}>
                    {healthResult.overall.toUpperCase()}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">
                    {healthResult.summary.healthy} of {healthResult.summary.total} services healthy
                  </div>
                </div>
                <div className="flex gap-2">
                  {getStatusBadge(healthResult.overall)}
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-4">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${(healthResult.summary.healthy / healthResult.summary.total) * 100}%` 
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Microservices Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Microservices Status
              </CardTitle>
              <CardDescription>
                Health status of all frontend microservices
              </CardDescription>
            </CardHeader>
            <CardContent>
              {healthResult ? (
                <div className="space-y-4">
                  {healthResult.services.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(service.status)}
                        <div>
                          <div className="font-medium">{service.service}</div>
                          <div className="text-sm text-gray-500">{service.url}</div>
                          {service.error && (
                            <div className="text-sm text-red-500 mt-1">{service.error}</div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {service.responseTime && (
                          <span className="text-sm text-gray-500">
                            {service.responseTime}ms
                          </span>
                        )}
                        {getStatusBadge(service.status)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-2 text-gray-500">Loading health status...</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Backend APIs Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                Backend APIs Status
              </CardTitle>
              <CardDescription>
                Health status of backend API endpoints
              </CardDescription>
            </CardHeader>
            <CardContent>
              {backendAPIs.length > 0 ? (
                <div className="space-y-4">
                  {backendAPIs.map((api, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(api.status)}
                        <div>
                          <div className="font-medium">{api.service}</div>
                          <div className="text-sm text-gray-500">{api.url}</div>
                          {api.error && (
                            <div className="text-sm text-red-500 mt-1">{api.error}</div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {api.responseTime && (
                          <span className="text-sm text-gray-500">
                            {api.responseTime}ms
                          </span>
                        )}
                        {getStatusBadge(api.status)}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(api.url, '_blank')}
                        >
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-2 text-gray-500">Loading backend API status...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Environment Information */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Environment Configuration</CardTitle>
            <CardDescription>
              Current API endpoints and configuration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong>Backend API:</strong>
                <br />
                <code className="text-blue-600">
                  {process.env.NEXT_PUBLIC_API_BASE_URL || 'Not set'}
                </code>
              </div>
              <div>
                <strong>Environment:</strong>
                <br />
                <code className="text-green-600">
                  {process.env.NODE_ENV || 'development'}
                </code>
              </div>
              <div>
                <strong>Shell URL:</strong>
                <br />
                <code className="text-purple-600">
                  {process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'}
                </code>
              </div>
              <div>
                <strong>HRMS URL:</strong>
                <br />
                <code className="text-orange-600">
                  {process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'}
                </code>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
