'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Shield, Lock, AlertTriangle, Eye, RefreshCw, Loader2,
  CheckCircle, AlertCircle, TrendingUp, TrendingDown
} from 'lucide-react'
import { useSecurityMetrics } from '@/hooks/useApi'

export default function SecurityTab() {
  const { data: securityMetrics, loading: securityLoading, error: securityError, refetch: refetchSecurity } = useSecurityMetrics()

  if (securityLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading security metrics...</p>
        </div>
      </div>
    )
  }

  if (securityError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load security metrics</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{securityError}</p>
          <Button onClick={() => refetchSecurity()}>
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
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Security & Compliance Center</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Threat monitoring, compliance tracking, and incident response
          </p>
        </div>
        <Button variant="outline" onClick={() => refetchSecurity()}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Security Metrics */}
      {!securityMetrics ? (
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardContent className="p-12">
            <div className="text-center">
              <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No Security Data Available
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Security metrics will appear here once available from the backend.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                Security Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {securityMetrics.securityScore !== undefined ? `${securityMetrics.securityScore}/100` : 'N/A'}
              </div>
              <Badge 
                variant={securityMetrics.securityScore && securityMetrics.securityScore >= 80 ? 'default' : securityMetrics.securityScore && securityMetrics.securityScore >= 60 ? 'secondary' : 'destructive'}
                className="mt-2"
              >
                {securityMetrics.securityScore && securityMetrics.securityScore >= 80 ? 'Good' : securityMetrics.securityScore && securityMetrics.securityScore >= 60 ? 'Fair' : 'Poor'}
              </Badge>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Active Threats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {securityMetrics.activeThreats !== undefined ? securityMetrics.activeThreats : securityMetrics.incidents || 0}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Security incidents</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                <Lock className="h-4 w-4 mr-2" />
                Failed Logins
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {securityMetrics.failedLogins !== undefined ? securityMetrics.failedLogins : 'N/A'}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Last 24 hours</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center">
                <Eye className="h-4 w-4 mr-2" />
                Audit Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {securityMetrics.auditEvents !== undefined ? securityMetrics.auditEvents : 'N/A'}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Today</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Security Incidents */}
      {securityMetrics && securityMetrics.recentIncidents && securityMetrics.recentIncidents.length > 0 && (
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle>Recent Security Incidents</CardTitle>
            <CardDescription>Latest security events and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {securityMetrics.recentIncidents.slice(0, 5).map((incident: any, index: number) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                  <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{incident.title || incident.type}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{incident.description || incident.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {incident.timestamp ? new Date(incident.timestamp).toLocaleString() : 'Unknown time'}
                    </p>
                  </div>
                  <Badge variant={incident.severity === 'high' ? 'destructive' : incident.severity === 'medium' ? 'secondary' : 'default'}>
                    {incident.severity || 'low'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
