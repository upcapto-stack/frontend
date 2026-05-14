'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Shield, AlertTriangle, CheckCircle, RefreshCw,
  Loader2, Lock, Activity, Eye, XCircle
} from 'lucide-react'
import { getSecurityAlerts, getAuditLog, getSessions, revokeSession } from '@/lib/api/super-admin-api'
import type { SecurityAlert, AuditLogEntry, SecuritySession } from '@/lib/api/super-admin.types'

function severityColor(severity: string): string {
  switch (severity) {
    case 'critical': return 'text-red-600 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
    case 'error': return 'text-red-600 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
    case 'warning': return 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'
    default: return 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
  }
}

function severityBadge(severity: string): 'default' | 'secondary' | 'destructive' {
  switch (severity) {
    case 'critical':
    case 'error': return 'destructive'
    case 'warning': return 'secondary'
    default: return 'default'
  }
}

export default function SecurityTab() {
  const [alerts, setAlerts] = useState<SecurityAlert[]>([])
  const [auditTotal, setAuditTotal] = useState<number>(0)
  const [recentAudit, setRecentAudit] = useState<AuditLogEntry[]>([])
  const [sessions, setSessions] = useState<SecuritySession[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [revokingSession, setRevokingSession] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const [alertsRes, auditRes, sessionsRes] = await Promise.all([
        getSecurityAlerts(),
        getAuditLog({ per_page: 10 }),
        getSessions(),
      ])
      setAlerts(Array.isArray(alertsRes?.data) ? alertsRes.data : [])
      setAuditTotal(auditRes?.pagination?.total ?? 0)
      setRecentAudit(Array.isArray(auditRes?.data) ? auditRes.data : [])
      setSessions(Array.isArray(sessionsRes?.data) ? sessionsRes.data : [])
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load security data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const handleRevokeSession = async (sessionId: string) => {
    try {
      setRevokingSession(sessionId)
      await revokeSession(sessionId)
      setSessions(prev => prev.filter(s => s.sessionId !== sessionId))
    } catch {
      // session may already be expired — refresh data
      fetchData()
    } finally {
      setRevokingSession(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-3" />
          <p className="text-gray-600 dark:text-gray-400">Loading security data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load security data</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <Button onClick={fetchData} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try again
          </Button>
        </div>
      </div>
    )
  }

  const openAlerts = alerts.filter(a => !a.resolved)
  const criticalAlerts = openAlerts.filter(a => a.severity === 'critical' || a.severity === 'error')

  const cards = [
    {
      label: 'Open Alerts',
      value: openAlerts.length,
      sub: `${criticalAlerts.length} critical`,
      icon: AlertTriangle,
      color: openAlerts.length === 0 ? 'text-green-600' : 'text-red-600',
      bg: openAlerts.length === 0 ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20',
    },
    {
      label: 'Active Sessions',
      value: sessions.length,
      sub: 'Across all tenants',
      icon: Lock,
      color: 'text-blue-600',
      bg: 'bg-blue-100 dark:bg-blue-900/20',
    },
    {
      label: 'Audit Events',
      value: auditTotal.toLocaleString(),
      sub: 'Total logged events',
      icon: Activity,
      color: 'text-purple-600',
      bg: 'bg-purple-100 dark:bg-purple-900/20',
    },
    {
      label: 'Platform Status',
      value: openAlerts.length === 0 ? 'Secure' : 'Attention needed',
      sub: openAlerts.length === 0 ? 'No open alerts' : `${openAlerts.length} alerts need review`,
      icon: Shield,
      color: openAlerts.length === 0 ? 'text-green-600' : 'text-amber-600',
      bg: openAlerts.length === 0 ? 'bg-green-100 dark:bg-green-900/20' : 'bg-amber-100 dark:bg-amber-900/20',
    },
  ]

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Security Center</h2>
        <Button onClick={fetchData} variant="outline" size="sm" disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => {
          const Icon = c.icon
          return (
            <Card key={i} className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">{c.label}</CardTitle>
                <div className={`${c.bg} p-2 rounded-lg`}>
                  <Icon className={`h-4 w-4 ${c.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold mb-1 ${c.color}`}>{c.value}</div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{c.sub}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Open alerts */}
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-red-500" />
                Security Alerts
              </span>
              <Badge variant={openAlerts.length > 0 ? 'destructive' : 'default'}>
                {openAlerts.length} open
              </Badge>
            </CardTitle>
            <CardDescription>Active threats and suspicious activity</CardDescription>
          </CardHeader>
          <CardContent>
            {openAlerts.length === 0 ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-center">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">No open security alerts</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {openAlerts.slice(0, 5).map((alert) => (
                  <div key={alert._id} className={`p-3 rounded-lg border ${severityColor(alert.severity)}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant={severityBadge(alert.severity)} className="text-xs">
                            {alert.severity}
                          </Badge>
                          <span className="text-sm font-medium truncate">{alert.tenant_name}</span>
                        </div>
                        <p className="text-sm">{alert.description}</p>
                        {alert.ip_address && (
                          <p className="text-xs mt-1 opacity-70">IP: {alert.ip_address}</p>
                        )}
                        <p className="text-xs mt-1 opacity-70">
                          {new Date(alert.createdAt).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Active sessions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <Eye className="h-5 w-5 mr-2 text-blue-500" />
                Active Sessions
              </span>
              <Badge variant="outline">{sessions.length}</Badge>
            </CardTitle>
            <CardDescription>Currently logged-in users across all tenants</CardDescription>
          </CardHeader>
          <CardContent>
            {sessions.length === 0 ? (
              <div className="text-center py-8">
                <Lock className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 dark:text-gray-400">No active sessions</p>
              </div>
            ) : (
              <div className="space-y-3">
                {sessions.slice(0, 6).map((session) => (
                  <div key={session.sessionId} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {session.userId}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {session.role} · {session.ip} · {new Date(session.createdAt).toLocaleTimeString('en-IN')}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="ml-3 flex-shrink-0 text-red-600 border-red-200 hover:bg-red-50"
                      disabled={revokingSession === session.sessionId}
                      onClick={() => handleRevokeSession(session.sessionId)}
                    >
                      {revokingSession === session.sessionId ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <XCircle className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

      </div>

      {/* Recent audit log */}
      <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-purple-500" />
              Recent Audit Events
            </span>
            <Badge variant="outline">{auditTotal.toLocaleString()} total</Badge>
          </CardTitle>
          <CardDescription>Last 10 security-relevant events across all tenants</CardDescription>
        </CardHeader>
        <CardContent>
          {recentAudit.length === 0 ? (
            <div className="text-center py-8">
              <Activity className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">No audit events yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {recentAudit.map((entry) => (
                <div key={entry._id} className="flex items-start justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <Badge variant={severityBadge(entry.severity)} className="text-xs">{entry.severity}</Badge>
                      <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {entry.tenant_name}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{entry.event_type}</p>
                    {entry.ip_address && (
                      <p className="text-xs text-gray-500 mt-0.5">IP: {entry.ip_address}</p>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 ml-3 flex-shrink-0">
                    {new Date(entry.createdAt).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  )
}
