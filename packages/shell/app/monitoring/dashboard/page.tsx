'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Activity,
  Server,
  Database,
  Wifi,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Settings,
  Bell,
  Shield,
  Zap,
  X,
  Check} from 'lucide-react'

interface SystemHealth {
  overall: 'healthy' | 'warning' | 'critical'
  services: {
    auth: 'up' | 'down' | 'degraded'
    hr: 'up' | 'down' | 'degraded'
    crm: 'up' | 'down' | 'degraded'
    inventory: 'up' | 'down' | 'degraded'
    sales: 'up' | 'down' | 'degraded'
    financial: 'up' | 'down' | 'degraded'
    analytics: 'up' | 'down' | 'degraded'
    monitoring: 'up' | 'down' | 'degraded'
  }
  metrics: {
    cpu: number
    memory: number
    disk: number
    network: number
    responseTime: number
    uptime: number
  }
}

interface Alert {
  id: string
  type: 'error' | 'warning' | 'info'
  service: string
  message: string
  timestamp: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  status: 'active' | 'acknowledged' | 'resolved'
}

export default function MonitoringDashboard() {
  const [systemHealth, setSystemHealth] = useState<SystemHealth | null>(null)
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockSystemHealth: SystemHealth = {
      overall: 'healthy',
      services: {
        auth: 'up',
        hr: 'up',
        crm: 'up',
        inventory: 'up',
        sales: 'up',
        financial: 'up',
        analytics: 'up',
        monitoring: 'up'
      },
      metrics: {
        cpu: 45,
        memory: 67,
        disk: 23,
        network: 89,
        responseTime: 120,
        uptime: 99.9
      }
    }

    const mockAlerts: Alert[] = [
      {
        id: 'ALT001',
        type: 'warning',
        service: 'Database',
        message: 'High memory usage detected',
        timestamp: '2024-01-15T10:30:00Z',
        severity: 'medium',
        status: 'active'
      },
      {
        id: 'ALT002',
        type: 'info',
        service: 'HR Service',
        message: 'Scheduled maintenance completed',
        timestamp: '2024-01-15T09:15:00Z',
        severity: 'low',
        status: 'resolved'
      },
      {
        id: 'ALT003',
        type: 'error',
        service: 'Payment Gateway',
        message: 'Connection timeout to payment processor',
        timestamp: '2024-01-15T08:45:00Z',
        severity: 'high',
        status: 'acknowledged'
      }
    ]

    setTimeout(() => {
      setSystemHealth(mockSystemHealth)
      setAlerts(mockAlerts)
      setIsLoading(false)
    }, 1000)
  }, [])

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'up':
        return 'success'
      case 'warning':
      case 'degraded':
        return 'warning'
      case 'critical':
      case 'down':
        return 'error'
      default:
        return 'default'
    }
  }

  const getHealthIcon = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'up':
        return <CheckCircle className="h-4 w-4" />
      case 'warning':
      case 'degraded':
        return <AlertTriangle className="h-4 w-4" />
      case 'critical':
      case 'down':
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'error':
        return 'error'
      case 'warning':
        return 'warning'
      case 'info':
        return 'info'
      default:
        return 'default'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'error'
      case 'high':
        return 'warning'
      case 'medium':
        return 'info'
      case 'low':
        return 'default'
      default:
        return 'default'
    }
  }

  const formatUptime = (uptime: number) => {
    return `${uptime}%`
  }

  const formatResponseTime = (time: number) => {
    return `${time}ms`
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading system status...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Monitoring</h1>
          <p className="text-gray-600 dark:text-gray-400">Real-time system health and performance monitoring</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="flex items-center">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" className="flex items-center">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Overall System Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            System Overview
          </CardTitle>
          <CardDescription>
            Current system health and performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {formatUptime(systemHealth?.metrics.uptime || 0)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">System Uptime</div>
              <Badge variant={getHealthColor(systemHealth?.overall || 'unknown')} className="mt-2">
                {systemHealth?.overall || 'Unknown'}
              </Badge>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {formatResponseTime(systemHealth?.metrics.responseTime || 0)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Response Time</div>
              <div className="flex items-center justify-center mt-2">
                {systemHealth?.metrics.responseTime && systemHealth.metrics.responseTime < 200 ? (
                  <TrendingDown className="h-4 w-4 text-green-500" />
                ) : (
                  <TrendingUp className="h-4 w-4 text-red-500" />
                )}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {systemHealth?.metrics.cpu || 0}%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">CPU Usage</div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                <div 
                  className={`h-2 rounded-full ${
                    (systemHealth?.metrics.cpu || 0) > 80 ? 'bg-red-500' :
                    (systemHealth?.metrics.cpu || 0) > 60 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${systemHealth?.metrics.cpu || 0}%` }}
                ></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {systemHealth?.metrics.memory || 0}%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Memory Usage</div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                <div 
                  className={`h-2 rounded-full ${
                    (systemHealth?.metrics.memory || 0) > 80 ? 'bg-red-500' :
                    (systemHealth?.metrics.memory || 0) > 60 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${systemHealth?.metrics.memory || 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Service Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Server className="h-5 w-5 mr-2" />
            Service Status
          </CardTitle>
          <CardDescription>
            Individual service health and availability
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(systemHealth?.services || {}).map(([service, status]) => (
              <div key={service} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    status === 'up' ? 'bg-green-100 dark:bg-green-900/30' :
                    status === 'degraded' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                    'bg-red-100 dark:bg-red-900/30'
                  }`}>
                    {status === 'up' ? (
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                    ) : status === 'degraded' ? (
                      <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white capitalize">
                      {service.replace('_', ' ')}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {status === 'up' ? 'Operational' : status === 'degraded' ? 'Degraded' : 'Down'}
                    </div>
                  </div>
                </div>
                <Badge variant={getHealthColor(status)}>
                  {status.toUpperCase()}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="h-5 w-5 mr-2" />
              Database Performance
            </CardTitle>
            <CardDescription>
              Database connection and query performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Connection Pool</span>
                <span className="text-sm font-medium">45/100</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Query Time</span>
                <span className="text-sm font-medium">12ms avg</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '88%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Wifi className="h-5 w-5 mr-2" />
              Network Performance
            </CardTitle>
            <CardDescription>
              Network connectivity and bandwidth usage
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Bandwidth Usage</span>
                <span className="text-sm font-medium">{systemHealth?.metrics.network || 0}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    (systemHealth?.metrics.network || 0) > 80 ? 'bg-red-500' :
                    (systemHealth?.metrics.network || 0) > 60 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${systemHealth?.metrics.network || 0}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Latency</span>
                <span className="text-sm font-medium">8ms</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bell className="h-5 w-5 mr-2" />
            Active Alerts
          </CardTitle>
          <CardDescription>
            Current system alerts and notifications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${
                    alert.type === 'error' ? 'bg-red-100 dark:bg-red-900/30' :
                    alert.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                    'bg-blue-100 dark:bg-blue-900/30'
                  }`}>
                    {alert.type === 'error' ? (
                      <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                    ) : alert.type === 'warning' ? (
                      <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                    ) : (
                      <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      {alert.service}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {alert.message}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(alert.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={getSeverityColor(alert.severity)}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                  <Badge variant={getAlertColor(alert.type)}>
                    {alert.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">System Logs</CardTitle>
            <CardDescription>
              View detailed system logs and events
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline">
              View Logs
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Alert Settings</CardTitle>
            <CardDescription>
              Configure alert thresholds and notifications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline">
              Configure Alerts
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Performance Report</CardTitle>
            <CardDescription>
              Generate detailed performance reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline">
              Generate Report
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
