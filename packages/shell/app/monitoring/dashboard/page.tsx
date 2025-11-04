'use client'

import { useState, useEffect } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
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
    <AdminLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Monitoring</h1>
            <p className="text-gray-600 dark:text-gray-400">Real-time system health and performance monitoring</p>
          </div>
          <div className="flex space-x-2">
            <Button>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}