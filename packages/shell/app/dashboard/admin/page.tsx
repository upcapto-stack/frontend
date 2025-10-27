'use client'

import { useState } from 'react'
import EnhancedLayout from '../../../components/layout/EnhancedLayout'
import CompleteModuleNavigation from '../../../components/navigation/CompleteModuleNavigation'
import CompleteAnalytics from '../../../components/analytics/CompleteAnalytics'
import { Users, Building, DollarSign, Clock, Settings, Target, TrendingUp, CheckCircle, AlertTriangle, Star, Zap, BarChart3, Shield, Crown, Eye, Package, ShoppingCart, User, Database, X, Check, X as XIcon, Settings as SettingsIcon, Eye as EyeIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Clock as ClockIcon, Shield as ShieldIcon, Database as DatabaseIcon, Crown as CrownIcon, Target as TargetIcon, Zap as ZapIcon, Star as StarIcon, Check as CheckIcon } from 'lucide-react'
import { cn } from '../../../utils/cn'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  // Enterprise admin metrics
  const adminMetrics = [
    {
      title: 'Total Employees',
      value: '1,234',
      change: '+12%',
      changeType: 'positive',
      icon: Users,
      color: 'text-blue-400',
      description: 'Active employees',
      trend: [1200, 1210, 1220, 1234]
    },
    {
      title: 'Departments',
      value: '15',
      change: '+2',
      changeType: 'positive',
      icon: Building,
      color: 'text-green-400',
      description: 'Active departments',
      trend: [13, 14, 14, 15]
    },
    {
      title: 'Monthly Revenue',
      value: '₹2.4 Cr',
      change: '+18%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-purple-400',
      description: 'This month',
      trend: [20000000, 21000000, 22000000, 24000000]
    },
    {
      title: 'System Health',
      value: '99.9%',
      change: '+0.1%',
      changeType: 'positive',
      icon: Shield,
      color: 'text-emerald-400',
      description: 'Uptime',
      trend: [99.5, 99.6, 99.8, 99.9]
    }
  ]

      // Quick actions with enterprise design
  const quickActions = [
    { 
      title: 'Employee Management', 
      icon: Users, 
      path: '/hr/employees', 
      color: 'from-blue-500 to-blue-600',
      description: 'Manage all employees'
    },
    { 
      title: 'System Settings', 
      icon: Settings, 
      path: '/settings', 
      color: 'from-purple-500 to-purple-600',
      description: 'Configure system'
    },
    { 
      title: 'Analytics', 
      icon: BarChart3, 
      path: '/analytics', 
      color: 'from-green-500 to-green-600',
      description: 'Business intelligence'
    },
    { 
      title: 'User Management', 
      icon: Shield, 
      path: '/admin/users', 
      color: 'from-orange-500 to-orange-600',
      description: 'Manage users & roles'
    },
    { 
      title: 'Tenant Management', 
      icon: Building, 
      path: '/admin/tenants', 
      color: 'from-cyan-500 to-cyan-600',
      description: 'Multi-tenant control'
    },
    { 
      title: 'Security', 
      icon: Shield, 
      path: '/admin/security', 
      color: 'from-red-500 to-red-600',
      description: 'Security & access'
    }
  ]

  // Recent activities with enhanced design
  const recentActivities = [
    { 
      action: 'New employee John Doe onboarded', 
      time: '2 minutes ago', 
      type: 'success',
      icon: Users,
      user: 'HR Team'
    },
    { 
      action: 'System backup completed successfully', 
      time: '1 hour ago', 
      type: 'success',
      icon: Shield,
      user: 'System'
    },
    { 
      action: 'Payroll processed for 1,234 employees', 
      time: '3 hours ago', 
      type: 'success',
      icon: DollarSign,
      user: 'Finance Team'
    },
    { 
      action: 'Security audit completed', 
      time: '6 hours ago', 
      type: 'info',
      icon: Shield,
      user: 'Security Team'
    },
    { 
      action: 'Performance review cycle started', 
      time: '1 day ago', 
      type: 'warning',
      icon: Target,
      user: 'HR Team'
    }
  ]

  // Department performance with enhanced metrics
  const departmentStats = [
    { 
      name: 'Sales', 
      employees: 45, 
      attendance: '96%', 
      performance: 'A+',
      revenue: '₹45L',
      color: 'bg-blue-400'
    },
    { 
      name: 'Marketing', 
      employees: 23, 
      attendance: '94%', 
      performance: 'A',
      revenue: '₹12L',
      color: 'bg-green-400'
    },
    { 
      name: 'HR', 
      employees: 12, 
      attendance: '98%', 
      performance: 'A+',
      revenue: '₹8L',
      color: 'bg-purple-500'
    },
    { 
      name: 'Finance', 
      employees: 18, 
      attendance: '95%', 
      performance: 'A',
      revenue: '₹25L',
      color: 'bg-orange-400'
    },
    { 
      name: 'Operations', 
      employees: 67, 
      attendance: '92%', 
      performance: 'B+',
      revenue: '₹35L',
      color: 'bg-cyan-500'
    }
  ]

  // System alerts
  const systemAlerts = [
    {
      id: 1,
      title: 'Database Optimization',
      message: 'Database performance is optimal',
      type: 'success',
      time: '2 minutes ago'
    },
    {
      id: 2,
      title: 'Security Update',
      message: 'Latest security patches applied',
      type: 'info',
      time: '1 hour ago'
    },
    {
      id: 3,
      title: 'Backup Completed',
      message: 'Daily backup completed successfully',
      type: 'success',
      time: '3 hours ago'
    }
  ]

  return (
         <EnhancedLayout 
           title="Admin Dashboard"
           description="Complete system control with enterprise-grade UX"
         >
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {adminMetrics.map((metric, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-white/5 group-hover:scale-110 transition-transform">
                  <metric.icon className={`h-6 w-6 ${metric.color}`} />
                </div>
                <div className="flex items-center space-x-1">
                  {metric.changeType === 'positive' ? (
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-red-400 rotate-180" />
                  )}
                  <span className={cn(
                    "text-sm font-medium",
                    metric.changeType === 'positive' ? "text-green-400" : "text-red-400"
                  )}>
                    {metric.change}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {metric.value}
                </h3>
                <p className="text-sm text-gray-200 mb-2">
                  {metric.title}
                </p>
                <p className="text-xs text-gray-300 dark:text-gray-300">
                  {metric.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="space-y-6">
               <div className="flex space-x-1 bg-white/10 p-1 rounded-lg w-fit">
                 {[
                   { id: 'overview', label: 'Overview', icon: BarChart3 },
                   { id: 'modules', label: 'All Modules', icon: Package },
                   { id: 'analytics', label: 'Analytics', icon: TrendingUp },
                   { id: 'departments', label: 'Departments', icon: Building },
                   { id: 'security', label: 'Security', icon: Shield }
                 ].map((tab) => {
              const IconComponent = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200",
                    activeTab === tab.id
                      ? "bg-white/10 backdrop-blur-sm shadow-sm text-white"
                      : "text-gray-200 hover:text-gray-900 dark:hover:text-white"
                  )}
                >
                  <IconComponent className="h-4 w-4" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
                  <Crown className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      className="p-4 rounded-lg text-left transition-all duration-200 hover:scale-105 group"
                      style={{ 
                        background: `linear-gradient(135deg, ${action.color.split(' ')[1]}, ${action.color.split(' ')[3]})`,
                        backgroundSize: '200% 200%',
                        animation: 'gradient 3s ease infinite'
                      }}
                    >
                      <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                        <action.icon className="h-6 w-6 text-white mb-2" />
                        <p className="text-sm font-medium text-white">{action.title}</p>
                        <p className="text-xs text-white/80">{action.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Activities */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Recent Activities</h3>
                  <Eye className="h-5 w-5 text-blue-400" />
                </div>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        activity.type === 'success' && "bg-green-100 dark:bg-green-900/20",
                        activity.type === 'info' && "bg-blue-100 dark:bg-blue-900/20",
                        activity.type === 'warning' && "bg-yellow-100 dark:bg-yellow-900/20"
                      )}>
                        <activity.icon className={cn(
                          "h-5 w-5",
                          activity.type === 'success' && "text-green-400",
                          activity.type === 'info' && "text-blue-400",
                          activity.type === 'warning' && "text-yellow-600"
                        )} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-white">{activity.action}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-sm text-gray-200">{activity.time}</span>
                          <span className="text-xs text-gray-300 dark:text-gray-300">•</span>
                          <span className="text-sm text-gray-200">{activity.user}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'departments' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Department Performance</h3>
                <Building className="h-5 w-5 text-blue-400" />
              </div>
              <div className="space-y-4">
                {departmentStats.map((dept, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${dept.color} text-white`}>
                        <Building className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{dept.name}</h4>
                        <p className="text-sm text-gray-200">{dept.employees} employees</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-sm font-medium text-white">{dept.attendance}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Attendance</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-white">{dept.performance}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Performance</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-white">{dept.revenue}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300">Revenue</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Security Dashboard</h3>
                <Shield className="h-5 w-5 text-green-400" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {systemAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center",
                        alert.type === 'success' && "bg-green-100 dark:bg-green-900/20",
                        alert.type === 'info' && "bg-blue-100 dark:bg-blue-900/20"
                      )}>
                        <Shield className={cn(
                          "h-4 w-4",
                          alert.type === 'success' && "text-green-400",
                          alert.type === 'info' && "text-blue-400"
                        )} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-white">{alert.title}</h4>
                        <p className="text-sm text-gray-200">{alert.message}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-300 mt-1">{alert.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

               {activeTab === 'modules' && (
                 <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
                   <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-semibold text-white">All Available Modules</h3>
                     <Package className="h-5 w-5 text-blue-400" />
                   </div>
                   <CompleteModuleNavigation />
                 </div>
               )}

               {activeTab === 'analytics' && (
                 <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
                   <CompleteAnalytics />
                 </div>
               )}
        </div>

        {/* System Status */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">System Status</h3>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
              <span className="text-sm">All Systems Operational</span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <Shield className="h-6 w-6 mb-2" />
              <p className="font-medium">Security</p>
              <p className="text-sm opacity-80">99.9% Secure</p>
            </div>
            <div className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <Clock className="h-6 w-6 mb-2" />
              <p className="font-medium">Uptime</p>
              <p className="text-sm opacity-80">99.9% Available</p>
            </div>
            <div className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <Users className="h-6 w-6 mb-2" />
              <p className="font-medium">Users</p>
              <p className="text-sm opacity-80">1,234 Active</p>
            </div>
            <div className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <Zap className="h-6 w-6 mb-2" />
              <p className="font-medium">Performance</p>
              <p className="text-sm opacity-80">Optimal</p>
            </div>
          </div>
        </div>
      </div>
    </EnhancedLayout>
  )
}
