'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Server, Database, Monitor, Settings, Cpu, HardDrive, Wifi, 
  Activity, RefreshCw, Loader2, AlertCircle, CheckCircle, AlertTriangle
} from 'lucide-react'
import { useSystemHealth } from '@/hooks/useApi'

export default function SystemTab() {
  const { data: systemHealth, loading: healthLoading, error: healthError, refetch: refetchHealth } = useSystemHealth()

  if (healthLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading system health...</p>
        </div>
      </div>
    )
  }

  if (healthError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load system health</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{healthError}</p>
          <Button onClick={() => refetchHealth()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">System Management & Monitoring</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Real-time system health and performance metrics
          </p>
        </div>
        <Button variant="outline" onClick={() => refetchHealth()}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* System Health Metrics */}
      {!systemHealth ? (
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardContent className="p-12">
            <div className="text-center">
              <Server className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No System Health Data Available
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                System health data will appear here once available from the backend.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                <Cpu className="h-4 w-4 mr-2" />
                CPU Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {systemHealth.cpuUsage !== undefined ? `${systemHealth.cpuUsage.toFixed(1)}%` : 'N/A'}
              </div>
              <Badge 
                variant={systemHealth.cpuUsage && systemHealth.cpuUsage > 80 ? 'destructive' : systemHealth.cpuUsage && systemHealth.cpuUsage > 60 ? 'secondary' : 'default'}
                className="mt-2"
              >
                {systemHealth.cpuUsage && systemHealth.cpuUsage > 80 ? 'High' : systemHealth.cpuUsage && systemHealth.cpuUsage > 60 ? 'Moderate' : 'Normal'}
              </Badge>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                <HardDrive className="h-4 w-4 mr-2" />
                Memory Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {systemHealth.memoryUsage !== undefined ? `${systemHealth.memoryUsage.toFixed(1)}%` : 'N/A'}
              </div>
              <Badge 
                variant={systemHealth.memoryUsage && systemHealth.memoryUsage > 80 ? 'destructive' : systemHealth.memoryUsage && systemHealth.memoryUsage > 60 ? 'secondary' : 'default'}
                className="mt-2"
              >
                {systemHealth.memoryUsage && systemHealth.memoryUsage > 80 ? 'High' : systemHealth.memoryUsage && systemHealth.memoryUsage > 60 ? 'Moderate' : 'Normal'}
              </Badge>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                <Database className="h-4 w-4 mr-2" />
                Disk Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {systemHealth.diskUsage !== undefined ? `${systemHealth.diskUsage.toFixed(1)}%` : 'N/A'}
              </div>
              <Badge 
                variant={systemHealth.diskUsage && systemHealth.diskUsage > 80 ? 'destructive' : systemHealth.diskUsage && systemHealth.diskUsage > 60 ? 'secondary' : 'default'}
                className="mt-2"
              >
                {systemHealth.diskUsage && systemHealth.diskUsage > 80 ? 'High' : systemHealth.diskUsage && systemHealth.diskUsage > 60 ? 'Moderate' : 'Normal'}
              </Badge>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                <Activity className="h-4 w-4 mr-2" />
                System Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                {systemHealth.status === 'healthy' ? (
                  <>
                    <CheckCircle className="h-6 w-6 text-green-500" />
                    <span className="text-lg font-bold text-green-600">Healthy</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-6 w-6 text-red-500" />
                    <span className="text-lg font-bold text-red-600">Unhealthy</span>
                  </>
                )}
              </div>
              {systemHealth.uptime && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Uptime: {systemHealth.uptime.toFixed(1)}%
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* System Information */}
      {systemHealth && (
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle>System Information</CardTitle>
            <CardDescription>Detailed system metrics and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {systemHealth.version && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Version</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{systemHealth.version}</p>
                </div>
              )}
              {systemHealth.environment && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Environment</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{systemHealth.environment}</p>
                </div>
              )}
              {systemHealth.timestamp && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Last Updated</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {new Date(systemHealth.timestamp).toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
