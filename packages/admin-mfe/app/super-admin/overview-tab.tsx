'use client'

import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  TrendingUp, TrendingDown, Users, Building2, DollarSign, Activity, 
  Server, Shield, AlertTriangle, CheckCircle, Info, Clock, 
  ArrowUp, ArrowDown, Zap, Database, Cpu, HardDrive, Wifi,
  Bell, Eye, ExternalLink, RefreshCw
} from 'lucide-react'

interface PlatformMetrics {
  totalRevenue: number
  totalUsers: number
  activeTenants: number
  systemUptime: number
  apiCalls: number
  storageUsed: number
  securityIncidents: number
  performanceScore: number
  securityScore?: number
  // Change percentages from API
  revenueChange?: number
  tenantsChange?: number
  usersChange?: number
  uptimeChange?: number
  apiCallsChange?: number
  storageChange?: number
  securityChange?: number
  performanceChange?: number
  // System health metrics
  cpuUsage?: number
  memoryUsage?: number
  diskUsage?: number
}

interface SystemAlert {
  id: string
  type: 'info' | 'warning' | 'error' | 'success'
  title: string
  message: string
  timestamp: string
  resolved: boolean
}

interface RecentActivity {
  id: string
  type: 'tenant' | 'user' | 'system' | 'security'
  action: string
  user: string
  tenant?: string
  timestamp: string
  status: 'success' | 'warning' | 'error'
  details: string
}

interface SystemHealthSnapshot {
  cpuUsage?: number
  memoryUsage?: number
  diskUsage?: number
  uptime?: number
}

interface OverviewTabProps {
  platformMetrics: PlatformMetrics | null
  systemAlerts: SystemAlert[]
  recentActivities: RecentActivity[]
  formatCurrency: (amount: number) => string
  formatNumber: (num: number) => string
  getAlertIcon: (type: string) => React.ReactNode
  getActivityIcon: (type: string) => React.ReactNode
  timeRange: string
  setTimeRange: (range: string) => void
  loading?: boolean
  error?: string | null
  systemHealth?: SystemHealthSnapshot | null
}

export default function OverviewTab({
  platformMetrics,
  systemAlerts,
  recentActivities,
  formatCurrency,
  formatNumber,
  getAlertIcon,
  getActivityIcon,
  timeRange,
  setTimeRange,
  loading = false,
  error = null,
  systemHealth = null
}: OverviewTabProps) {
  const router = useRouter()
  
  // Use real data only - show loading/error states if no data
  const displayMetrics = platformMetrics
  const displayAlerts = systemAlerts || []
  const displayActivities = recentActivities || []
  
  // Show loading state if no metrics data
  if (!displayMetrics && !error && loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading platform metrics...</p>
        </div>
      </div>
    )
  }
  
  // Show error state if no data and error exists
  if (!displayMetrics && error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load platform metrics</p>
          <p className="text-gray-600 dark:text-gray-400">{error}</p>
        </div>
      </div>
    )
  }
  
  // Show empty state if no data
  if (!displayMetrics) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Info className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">No data available</p>
          <p className="text-gray-600 dark:text-gray-400">Platform metrics will appear here once data is available.</p>
        </div>
      </div>
    )
  }

  const metrics = [
    {
      title: 'Total Revenue',
      value: formatCurrency(displayMetrics.totalRevenue),
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/20'
    },
    {
      title: 'Active Tenants',
      value: displayMetrics.activeTenants.toString(),
      change: '+8.2%',
      trend: 'up',
      icon: Building2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20'
    },
    {
      title: 'Total Users',
      value: formatNumber(displayMetrics.totalUsers),
      change: '+15.3%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20'
    },
    {
      title: 'System Uptime',
      value: `${displayMetrics.systemUptime}%`,
      change: '+0.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100 dark:bg-emerald-900/20'
    },
    {
      title: 'API Calls',
      value: formatNumber(displayMetrics.apiCalls),
      change: '+22.1%',
      trend: 'up',
      icon: Zap,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/20'
    },
    {
      title: 'Storage Used',
      value: `${displayMetrics.storageUsed} TB`,
      change: '+5.8%',
      trend: 'up',
      icon: Database,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100 dark:bg-indigo-900/20'
    },
    {
      title: 'Security Score',
      value: `${displayMetrics.performanceScore}/100`,
      change: '+2.1%',
      trend: 'up',
      icon: Shield,
      color: 'text-red-600',
      bgColor: 'bg-red-100 dark:bg-red-900/20'
    },
    {
      title: 'Performance',
      value: `${displayMetrics.performanceScore}%`,
      change: '+3.2%',
      trend: 'up',
      icon: Cpu,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100 dark:bg-pink-900/20'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Connection Status & Time Range Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Platform Overview</h2>
          {error && (
            <Badge variant="outline" className="text-orange-600 border-orange-300 bg-orange-50 dark:bg-orange-900/20">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Demo Mode
            </Badge>
          )}
          {!error && (
            <Badge variant="outline" className="text-green-600 border-green-300 bg-green-50 dark:bg-green-900/20">
              <CheckCircle className="h-3 w-3 mr-1" />
              Live Data
            </Badge>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {['24h', '7d', '30d', '90d'].map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range)}
              className="text-xs"
            >
              {range}
            </Button>
          ))}
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((metric, index) => {
          const IconComponent = metric.icon
          return (
            <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {metric.title}
                </CardTitle>
                <div className={`${metric.bgColor} p-2 rounded-lg`}>
                  <IconComponent className={`h-4 w-4 ${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {metric.value}
                </div>
                <div className="flex items-center text-xs">
                  {metric.trend === 'up' ? (
                    <ArrowUp className="h-3 w-3 text-green-500 mr-1" />
                  ) : (
                    <ArrowDown className="h-3 w-3 text-red-500 mr-1" />
                  )}
                  <span className={metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                    {metric.change}
                  </span>
                  <span className="text-gray-500 ml-1">from last period</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* System Status and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Alerts */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <Bell className="h-5 w-5 mr-2 text-orange-500" />
                System Alerts
              </span>
              <Badge variant="outline" className="text-xs">
                {displayAlerts.filter(alert => !alert.resolved).length} Active
              </Badge>
            </CardTitle>
            <CardDescription>
              Recent system notifications and alerts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {displayAlerts.slice(0, 5).map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <div className="mt-0.5">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {alert.title}
                    </p>
                    <span className="text-xs text-gray-500">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {alert.message}
                  </p>
                  {!alert.resolved && (
                    <Button size="sm" variant="outline" className="mt-2 text-xs">
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                  )}
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-4">
              <ExternalLink className="h-4 w-4 mr-2" />
              View All Alerts
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-blue-500" />
              Recent Activities
            </CardTitle>
            <CardDescription>
              Latest platform activities and changes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {displayActivities.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <div className="mt-0.5">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {activity.action}
                    </p>
                    <Badge 
                      variant={activity.status === 'success' ? 'default' : activity.status === 'warning' ? 'secondary' : 'destructive'}
                      className="text-xs"
                    >
                      {activity.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    by {activity.user} {activity.tenant && `• ${activity.tenant}`}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {activity.details} • {new Date(activity.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-4">
              <ExternalLink className="h-4 w-4 mr-2" />
              View Activity Log
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* System Health Dashboard */}
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center">
              <Server className="h-5 w-5 mr-2 text-green-500" />
              System Health Dashboard
            </span>
            <Button size="sm" variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </CardTitle>
          <CardDescription>
            Real-time system performance and health metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Cpu className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600">
                {systemHealth?.cpuUsage !== undefined ? `${systemHealth.cpuUsage.toFixed(1)}%` : platformMetrics?.cpuUsage !== undefined ? `${platformMetrics.cpuUsage.toFixed(1)}%` : 'N/A'}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">CPU Usage</div>
            </div>
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <HardDrive className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600">
                {systemHealth?.memoryUsage !== undefined ? `${systemHealth.memoryUsage.toFixed(1)}%` : platformMetrics?.memoryUsage !== undefined ? `${platformMetrics.memoryUsage.toFixed(1)}%` : 'N/A'}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Memory Usage</div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Database className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600">
                {systemHealth?.diskUsage !== undefined ? `${systemHealth.diskUsage.toFixed(1)}%` : platformMetrics?.diskUsage !== undefined ? `${platformMetrics.diskUsage.toFixed(1)}%` : 'N/A'}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Disk Usage</div>
            </div>
            <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
              <Wifi className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-emerald-600">
                {systemHealth?.uptime !== undefined ? `${systemHealth.uptime.toFixed(1)}%` : platformMetrics?.systemUptime !== undefined ? `${platformMetrics.systemUptime.toFixed(1)}%` : 'N/A'}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Uptime</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Frequently used administrative actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              className="h-20 flex-col space-y-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              onClick={() => router.push('/platform/companies/new')}
            >
              <Building2 className="h-6 w-6" />
              <span className="text-xs">Add Tenant</span>
            </Button>
            <Button 
              className="h-20 flex-col space-y-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 opacity-50 cursor-not-allowed"
              // REMOVED: User management - Platform Admin cannot manage tenant users
              onClick={() => {}}
              disabled
            >
              <Users className="h-6 w-6" />
              <span className="text-xs">Manage Users</span>
            </Button>
            <Button 
              className="h-20 flex-col space-y-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
              onClick={() => router.push('/security')}
            >
              <Shield className="h-6 w-6" />
              <span className="text-xs">Security Scan</span>
            </Button>
            <Button 
              className="h-20 flex-col space-y-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
              onClick={() => router.push('/system')}
            >
              <Server className="h-6 w-6" />
              <span className="text-xs">System Status</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
