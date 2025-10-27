'use client'

import { useAuth } from '../../../hooks/useAuth'
import { useTheme } from '../../../hooks/useTheme'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Layout from '@/components/layout/Layout'
import { Users, Building, DollarSign, TrendingUp, Shield, Settings, BarChart3, Clock, FileText, AlertTriangle, CheckCircle, Activity, Globe, Database, Server, Zap, Target, Award, PieChart, LineChart, User, Check, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, PieChart as PieChartIcon, LineChart as LineChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Shield as ShieldIcon, Database as DatabaseIcon, Server as ServerIcon, Target as TargetIcon, Zap as ZapIcon, Award as AwardIcon, Globe as GlobeIcon, FileText as FileTextIcon, Check as CheckIcon } from 'lucide-react'

export default function SuperAdminDashboard() {
  const { user, isAuthenticated, logout, loading } = useAuth()
  const theme = useTheme()
  const router = useRouter()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsCheckingAuth(false)
      if (!isAuthenticated) {
        router.push('/login')
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [isAuthenticated, router])

  if (isCheckingAuth || loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: theme.background }}>
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: theme.primary }}></div>
            <p style={{ color: theme.textSecondary }}>Loading Super Admin Dashboard...</p>
          </div>
        </div>
      </Layout>
    )
  }

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: theme.background }}>
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: theme.primary }}></div>
            <p style={{ color: theme.textSecondary }}>Redirecting to login...</p>
          </div>
        </div>
      </Layout>
    )
  }

  // Super Admin specific metrics
  const systemMetrics = [
    {
      title: 'Total Organizations',
      value: '1,247',
      change: '+23%',
      changeType: 'positive',
      icon: Building,
      color: theme.primary,
      description: 'Active organizations'
    },
    {
      title: 'Total Users',
      value: '45,678',
      change: '+18%',
      changeType: 'positive',
      icon: Users,
      color: theme.success,
      description: 'Across all organizations'
    },
    {
      title: 'System Revenue',
      value: '₹2.4 Cr',
      change: '+35%',
      changeType: 'positive',
      icon: DollarSign,
      color: theme.warning,
      description: 'Monthly recurring revenue'
    },
    {
      title: 'System Uptime',
      value: '99.97%',
      change: '+0.02%',
      changeType: 'positive',
      icon: Activity,
      color: theme.info,
      description: 'Last 30 days'
    }
  ]

  const quickActions = [
    { title: 'System Settings', icon: Settings, path: '/settings/system', color: theme.primary },
    { title: 'User Management', icon: Users, path: '/admin/users', color: theme.success },
    { title: 'Organization Management', icon: Building, path: '/admin/organizations', color: theme.warning },
    { title: 'Security Center', icon: Shield, path: '/admin/security', color: theme.error },
    { title: 'Analytics Hub', icon: BarChart3, path: '/analytics', color: theme.info },
    { title: 'System Health', icon: Activity, path: '/admin/health', color: theme.secondary }
  ]

  const recentActivities = [
    { action: 'New organization registered', time: '2 minutes ago', type: 'success' },
    { action: 'System backup completed', time: '1 hour ago', type: 'info' },
    { action: 'Security alert resolved', time: '3 hours ago', type: 'warning' },
    { action: 'Database optimization', time: '6 hours ago', type: 'success' },
    { action: 'API rate limit exceeded', time: '1 day ago', type: 'error' }
  ]

  const systemHealth = [
    { service: 'API Gateway', status: 'healthy', uptime: '99.9%' },
    { service: 'Database', status: 'healthy', uptime: '99.8%' },
    { service: 'File Storage', status: 'healthy', uptime: '99.7%' },
    { service: 'Email Service', status: 'warning', uptime: '98.5%' },
    { service: 'SMS Gateway', status: 'healthy', uptime: '99.6%' }
  ]

  return (
    <Layout>
      <div className="min-h-screen p-6" style={{ backgroundColor: theme.background }}>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2" style={{ color: theme.textPrimary }}>
                  Super Admin Dashboard
                </h1>
                <p className="text-lg" style={{ color: theme.textSecondary }}>
                  System-wide overview and management
                </p>
                <div className="mt-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                        style={{
                          backgroundColor: theme.primary + '20',
                          color: theme.primary
                        }}>
                    👑 Super Administrator
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm" style={{ color: theme.textSecondary }}>System Status</p>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                    <span className="text-sm font-medium" style={{ color: theme.success }}>All Systems Operational</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* System Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {systemMetrics.map((metric, index) => (
              <div key={index} className="p-6 rounded-lg shadow-lg" style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}` }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: theme.textSecondary }}>{metric.title}</p>
                    <p className="text-2xl font-bold" style={{ color: metric.color }}>{metric.value}</p>
                    <p className="text-xs" style={{ color: theme.textMuted }}>{metric.description}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <metric.icon className="h-8 w-8 mb-2" style={{ color: metric.color }} />
                    <span className={`text-sm font-medium ${metric.changeType === 'positive' ? 'text-green-400' : 'text-red-400'}`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Quick Actions */}
            <div className="lg:col-span-1">
              <div className="p-6 rounded-lg shadow-lg" style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}` }}>
                <h3 className="text-lg font-semibold mb-4" style={{ color: theme.textPrimary }}>Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => router.push(action.path)}
                      className="p-4 rounded-lg text-left transition-all duration-200 hover:scale-105"
                      style={{ backgroundColor: action.color + '10', border: `1px solid ${action.color}20` }}
                    >
                      <action.icon className="h-6 w-6 mb-2" style={{ color: action.color }} />
                      <p className="text-sm font-medium" style={{ color: theme.textPrimary }}>{action.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* System Health */}
            <div className="lg:col-span-2">
              <div className="p-6 rounded-lg shadow-lg" style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}` }}>
                <h3 className="text-lg font-semibold mb-4" style={{ color: theme.textPrimary }}>System Health</h3>
                <div className="space-y-3">
                  {systemHealth.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: theme.surfaceHover }}>
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-3 ${
                          service.status === 'healthy' ? 'bg-green-400' : 
                          service.status === 'warning' ? 'bg-yellow-500' : 'bg-red-400'
                        }`}></div>
                        <span className="font-medium" style={{ color: theme.textPrimary }}>{service.service}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium" style={{ color: theme.textSecondary }}>{service.uptime}</span>
                        <p className="text-xs" style={{ color: theme.textMuted }}>{service.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity & Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div className="p-6 rounded-lg shadow-lg" style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}` }}>
              <h3 className="text-lg font-semibold mb-4" style={{ color: theme.textPrimary }}>Recent System Activity</h3>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center p-3 rounded-lg" style={{ backgroundColor: theme.surfaceHover }}>
                    <div className={`w-2 h-2 rounded-full mr-3 ${
                      activity.type === 'success' ? 'bg-green-400' :
                      activity.type === 'warning' ? 'bg-yellow-500' :
                      activity.type === 'error' ? 'bg-red-400' : 'bg-blue-400'
                    }`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium" style={{ color: theme.textPrimary }}>{activity.action}</p>
                      <p className="text-xs" style={{ color: theme.textMuted }}>{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Analytics */}
            <div className="p-6 rounded-lg shadow-lg" style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}` }}>
              <h3 className="text-lg font-semibold mb-4" style={{ color: theme.textPrimary }}>System Analytics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: theme.surfaceHover }}>
                  <div className="flex items-center">
                    <Database className="h-5 w-5 mr-3" style={{ color: theme.primary }} />
                    <span className="text-sm font-medium" style={{ color: theme.textPrimary }}>Database Performance</span>
                  </div>
                  <span className="text-sm font-medium" style={{ color: theme.success }}>Excellent</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: theme.surfaceHover }}>
                  <div className="flex items-center">
                    <Server className="h-5 w-5 mr-3" style={{ color: theme.primary }} />
                    <span className="text-sm font-medium" style={{ color: theme.textPrimary }}>Server Load</span>
                  </div>
                  <span className="text-sm font-medium" style={{ color: theme.success }}>45%</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: theme.surfaceHover }}>
                  <div className="flex items-center">
                    <Globe className="h-5 w-5 mr-3" style={{ color: theme.primary }} />
                    <span className="text-sm font-medium" style={{ color: theme.textPrimary }}>Global Reach</span>
                  </div>
                  <span className="text-sm font-medium" style={{ color: theme.info }}>127 Countries</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: theme.surfaceHover }}>
                  <div className="flex items-center">
                    <Zap className="h-5 w-5 mr-3" style={{ color: theme.primary }} />
                    <span className="text-sm font-medium" style={{ color: theme.textPrimary }}>Response Time</span>
                  </div>
                  <span className="text-sm font-medium" style={{ color: theme.success }}>120ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
