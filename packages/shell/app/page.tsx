'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Building2, Users, Shield, BarChart3, FileText, Calendar, Brain, Zap, Target, Sun, Moon, Monitor, ArrowRight, DollarSign, ShoppingCart, Package, Cpu, TrendingUp, Activity, Clock, CheckCircle, AlertTriangle, ArrowUpRight, ArrowDownRight, Bell, Settings, Search, Bell as BellIcon, FileText as FileTextIcon, UserPlus, Store, Warehouse, Truck, CreditCard, Receipt, PieChart, LineChart } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useAuth } from '@/hooks/useAuth'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MockLoginButton } from '@/components/MockLoginButton'

export default function Home() {
  const { theme, setTheme } = useTheme()
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsCheckingAuth(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Route to appropriate dashboard based on user role (only for authenticated users)
  useEffect(() => {
    if (user?.role && isAuthenticated) {
      switch (user.role.toLowerCase()) {
        case 'super-admin':
        case 'superadmin':
          router.push('/admin/super-admin')
          break
        case 'admin':
        case 'tenant-admin':
          router.push('/tenant-admin')
          break
        case 'hr':
        case 'hr_manager':
          sessionStorage.setItem('hrms_referrer', window.location.href)
          router.push('http://localhost:3002')
          break
        case 'accountant':
          router.push('http://localhost:3004')
          break
      }
    }
  }, [user?.role, isAuthenticated, router])

  const features = [
    {
      name: 'HRMS Module',
      description: 'Complete human resource management system with employee lifecycle management',
      icon: Users,
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Finance Module',
      description: 'Comprehensive financial management and accounting system',
      icon: DollarSign,
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'CRM Module',
      description: 'Customer relationship management and sales automation',
      icon: ShoppingCart,
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Inventory Management',
      description: 'Advanced inventory tracking and warehouse management',
      icon: Package,
      color: 'from-orange-500 to-orange-600'
    },
    {
      name: 'Etelios Core',
      description: 'Multi-tenant SaaS platform with role-based access control',
      icon: Building2,
      color: 'from-teal-500 to-teal-600'
    },
    {
      name: 'Future Predictive AI Brain',
      description: 'AI-powered analytics and predictive insights for business intelligence',
      icon: Brain,
      color: 'from-pink-500 to-pink-600'
    }
  ]

  // If authenticated, show dashboard content wrapped in Layout
  if (isAuthenticated && !loading) {
    // Mock data for enhanced dashboard
    const recentActivities = [
      { id: 1, type: 'Order', title: 'New order #12345', description: 'Customer placed new order', time: '2 mins ago', icon: ShoppingCart, color: 'text-blue-500' },
      { id: 2, type: 'Invoice', title: 'Invoice generated', description: 'Invoice #INV-2024-001', time: '15 mins ago', icon: FileText, color: 'text-green-500' },
      { id: 3, type: 'User', title: 'New user registered', description: 'Rajesh Kumar joined the system', time: '1 hour ago', icon: UserPlus, color: 'text-purple-500' },
      { id: 4, type: 'Inventory', title: 'Low stock alert', description: 'Product XYZ running low', time: '2 hours ago', icon: AlertTriangle, color: 'text-orange-500' },
      { id: 5, type: 'Payment', title: 'Payment received', description: '₹25,000 payment received', time: '3 hours ago', icon: CreditCard, color: 'text-green-500' }
    ]

    return (
      <Layout>
        <div className="responsive-p">
          {/* Welcome Section with User Info */}
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="responsive-text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome back, {user?.name || 'User'}!
              </h1>
              <p className="responsive-text-base text-gray-600 dark:text-gray-400">
                Complete enterprise resource planning system with 87+ modules and 600+ pages
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => router.push('/settings')}>
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm" onClick={() => router.push('/notifications')}>
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </Button>
            </div>
          </div>

          {/* Enhanced Quick Stats */}
          <div className="responsive-grid-4 mb-6">
            <Card className="card-responsive border-l-4 border-l-blue-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Modules</CardTitle>
                <Package className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">87+</div>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight className="h-3 w-3 text-green-500" />
                  <p className="text-xs text-green-500">+12 this month</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-responsive border-l-4 border-l-green-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Pages</CardTitle>
                <BarChart3 className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">600+</div>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight className="h-3 w-3 text-green-500" />
                  <p className="text-xs text-green-500">All responsive</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-responsive border-l-4 border-l-purple-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">API Endpoints</CardTitle>
                <Activity className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">330+</div>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-purple-500" />
                  <p className="text-xs text-purple-500">99.9% uptime</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-responsive border-l-4 border-l-orange-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Multi-Tenant</CardTitle>
                <Users className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">∞</div>
                <div className="flex items-center gap-1 mt-1">
                  <CheckCircle className="h-3 w-3 text-green-500" />
                  <p className="text-xs text-green-500">Unlimited support</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Business Metrics Row */}
          <div className="responsive-grid-4 mb-6">
            <Card className="card-responsive">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2.4 Cr</div>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight className="h-3 w-3 text-green-500" />
                  <p className="text-xs text-green-500">+18.2% vs last month</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-responsive">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Active Users</CardTitle>
                <Users className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">1,234</div>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight className="h-3 w-3 text-green-500" />
                  <p className="text-xs text-green-500">+12.5% growth</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-responsive">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Orders Today</CardTitle>
                <ShoppingCart className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">245</div>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-purple-500" />
                  <p className="text-xs text-purple-500">+8.2% from yesterday</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-responsive">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Inventory Value</CardTitle>
                <Warehouse className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">₹45.2L</div>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowDownRight className="h-3 w-3 text-red-500" />
                  <p className="text-xs text-red-500">-2.3% from last week</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Quick Access - Takes 2 columns */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-gray-900 dark:text-white">Quick Access</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400">Navigate to main modules</CardDescription>
                  </div>
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col space-y-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-500 transition-all border-gray-200 dark:border-gray-700"
                    onClick={() => router.push('/crm')}
                  >
                    <Users className="w-6 h-6 text-blue-500" />
                    <span className="text-sm font-medium">CRM</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col space-y-2 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-500 transition-all border-gray-200 dark:border-gray-700"
                    onClick={() => router.push('/finance')}
                  >
                    <DollarSign className="w-6 h-6 text-green-500" />
                    <span className="text-sm font-medium">Financial</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col space-y-2 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-500 transition-all border-gray-200 dark:border-gray-700"
                    onClick={() => router.push('/inventory')}
                  >
                    <Package className="w-6 h-6 text-orange-500" />
                    <span className="text-sm font-medium">Inventory</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col space-y-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-500 transition-all border-gray-200 dark:border-gray-700"
                    onClick={() => router.push('/sales')}
                  >
                    <ShoppingCart className="w-6 h-6 text-purple-500" />
                    <span className="text-sm font-medium">Sales</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col space-y-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-500 transition-all border-gray-200 dark:border-gray-700"
                    onClick={() => {
                      sessionStorage.setItem('hrms_referrer', window.location.href)
                      window.location.href = 'http://localhost:3002'
                    }}
                  >
                    <Users className="w-6 h-6 text-blue-500" />
                    <span className="text-sm font-medium">HRMS</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col space-y-2 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:border-indigo-500 transition-all border-gray-200 dark:border-gray-700"
                    onClick={() => router.push('/analytics/dashboard')}
                  >
                    <BarChart3 className="w-6 h-6 text-indigo-500" />
                    <span className="text-sm font-medium">Analytics</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col space-y-2 hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:border-teal-500 transition-all border-gray-200 dark:border-gray-700"
                    onClick={() => router.push('/orders')}
                  >
                    <Receipt className="w-6 h-6 text-teal-500" />
                    <span className="text-sm font-medium">Orders</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col space-y-2 hover:bg-pink-50 dark:hover:bg-pink-900/20 hover:border-pink-500 transition-all border-gray-200 dark:border-gray-700"
                    onClick={() => router.push('/admin')}
                  >
                    <Shield className="w-6 h-6 text-pink-500" />
                    <span className="text-sm font-medium">Admin</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">System Status</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">Real-time health metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-green-50 dark:bg-green-900/20">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-medium">All Systems</span>
                    </div>
                    <span className="text-sm font-bold text-green-500">100%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                    <div className="flex items-center space-x-2">
                      <Activity className="w-5 h-5 text-blue-500" />
                      <span className="text-sm font-medium">API Response</span>
                    </div>
                    <span className="text-sm font-bold text-blue-500">&lt; 200ms</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-purple-500" />
                      <span className="text-sm font-medium">Performance</span>
                    </div>
                    <span className="text-sm font-bold text-purple-500">95+</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-orange-50 dark:bg-orange-900/20">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-orange-500" />
                      <span className="text-sm font-medium">Uptime</span>
                    </div>
                    <span className="text-sm font-bold text-orange-500">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-teal-50 dark:bg-teal-900/20">
                    <div className="flex items-center space-x-2">
                      <Zap className="w-5 h-5 text-teal-500" />
                      <span className="text-sm font-medium">Active Sessions</span>
                    </div>
                    <span className="text-sm font-bold text-teal-500">1,234</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activities & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Recent Activities */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Recent Activities</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">Latest system updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700 ${activity.color}`}>
                        <activity.icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activity.description}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={() => router.push('/notifications')}>
                  View All Activities
                </Button>
              </CardContent>
            </Card>

            {/* Microservices Modules */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Microservices Modules</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">Available ERP modules</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="group p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer"
                      onClick={() => {
                        if (feature.name === 'HRMS Module') {
                          sessionStorage.setItem('hrms_referrer', window.location.href)
                          window.location.href = 'http://localhost:3002'
                        } else if (feature.name === 'Finance Module') {
                          router.push('/finance')
                        } else if (feature.name === 'CRM Module') {
                          router.push('/crm')
                        } else if (feature.name === 'Inventory Management') {
                          router.push('/inventory')
                        }
                      }}
                    >
                      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-3`}>
                        <feature.icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {feature.name}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Layout>
    )
  }

  // If not authenticated or loading, show landing page
  if (isCheckingAuth || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-200">Loading...</p>
        </div>
      </div>
    )
  }

  // Landing page for non-authenticated users
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-blue-900 dark:via-indigo-900 dark:to-purple-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 rounded-xl flex items-center justify-center shadow-lg transform hover:rotate-6 transition-transform">
                  <span className="text-white font-bold text-xl">E</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center">
                    <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">Etelios</span>
                    <div className="w-2 h-2 bg-teal-500 dark:bg-teal-400 rounded-full ml-2 animate-pulse"></div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">Your Digital Co-founder</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <button
                  onClick={() => setTheme('light')}
                  className={`p-2 rounded-md transition-all ${
                    theme === 'light' 
                      ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                  title="Light Mode"
                >
                  <Sun className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`p-2 rounded-md transition-all ${
                    theme === 'dark' 
                      ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                  title="Dark Mode"
                >
                  <Moon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setTheme('system')}
                  className={`p-2 rounded-md transition-all ${
                    theme === 'system' 
                      ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                  title="System Theme"
                >
                  <Monitor className="h-4 w-4" />
                </button>
              </div>
              <button 
                onClick={() => router.push('/auth/login')}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 text-white rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 dark:hover:from-blue-600 dark:hover:to-purple-600 transition-all shadow-lg hover:shadow-2xl transform hover:scale-105 flex items-center gap-2"
              >
                <span>Login</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-20 pb-32">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Main Heading */}
            <div className="mb-8">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent animate-gradient">
                  Etelios ERP
                </span>
              </h1>
              <p className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                Your Complete Business Solution
              </p>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Comprehensive Enterprise Resource Planning Platform with <span className="font-bold text-blue-600 dark:text-blue-400">87+ Modules</span>, <span className="font-bold text-purple-600 dark:text-purple-400">600+ Pages</span>, and <span className="font-bold text-pink-600 dark:text-pink-400">AI-Powered Intelligence</span>
              </p>
            </div>

            {/* Software Brief */}
            <div className="max-w-4xl mx-auto mb-12">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-gray-200/50 dark:border-gray-700/50">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center justify-center gap-2">
                  <Brain className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  About Etelios ERP
                </h2>
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  <strong className="text-gray-900 dark:text-white">Etelios</strong> is a next-generation, multi-tenant SaaS platform designed to be your complete business management solution. Built with modern microservices architecture, it seamlessly integrates all aspects of your business operations into one unified platform.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">87+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Business Modules</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                    <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">600+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Feature Pages</div>
                  </div>
                  <div className="text-center p-4 bg-pink-50 dark:bg-pink-900/20 rounded-xl">
                    <div className="text-4xl font-bold text-pink-600 dark:text-pink-400 mb-2">AI</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Powered Analytics</div>
                  </div>
                </div>
                <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                  From Human Resources and Finance to CRM, Inventory, Sales, and beyond - Etelios provides everything you need to run your business efficiently. With role-based access control, real-time analytics, and predictive AI insights, make data-driven decisions that drive growth.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button 
                onClick={() => router.push('/auth/login')}
                className="group px-10 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 dark:hover:from-blue-600 dark:hover:via-purple-600 dark:hover:to-pink-600 transition-all shadow-2xl hover:shadow-3xl transform hover:scale-110 flex items-center gap-3"
              >
                <span>Get Started Now</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => router.push('/auth/login')}
                className="px-10 py-4 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-xl font-bold text-lg border-2 border-blue-600 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Login to Dashboard
              </button>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 px-6 py-3 rounded-full border-2 border-blue-300 dark:border-blue-700 shadow-lg">
                <Brain className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-bold text-blue-700 dark:text-blue-300">AI-Powered Intelligence</span>
              </div>
              <div className="flex items-center space-x-2 bg-gradient-to-r from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 px-6 py-3 rounded-full border-2 border-green-300 dark:border-green-700 shadow-lg">
                <Cpu className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span className="text-sm font-bold text-green-700 dark:text-green-300">Microservices Architecture</span>
              </div>
              <div className="flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 px-6 py-3 rounded-full border-2 border-purple-300 dark:border-purple-700 shadow-lg">
                <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                <span className="text-sm font-bold text-purple-700 dark:text-purple-300">Predictive Analytics</span>
              </div>
              <div className="flex items-center space-x-2 bg-gradient-to-r from-pink-100 to-pink-200 dark:from-pink-900/30 dark:to-pink-800/30 px-6 py-3 rounded-full border-2 border-pink-300 dark:border-pink-700 shadow-lg">
                <Shield className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                <span className="text-sm font-bold text-pink-700 dark:text-pink-300">Enterprise Security</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">Our Microservices Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 hover:shadow-2xl"
            >
              <div className={`h-32 bg-gradient-to-r ${feature.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 dark:bg-black/20"></div>
                <feature.icon className="h-16 w-16 text-white relative z-10 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-gray-900 dark:text-white">
                  {feature.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 text-center">
        <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
          <p className="text-sm text-gray-600 dark:text-gray-300">Built with ❤️ by upcapto</p>
          <p className="text-sm mt-2 text-gray-500 dark:text-gray-400">© 2025 Etelios. All rights reserved.</p>
          <div className="mt-4 flex items-center justify-center space-x-6 text-xs text-gray-500 dark:text-gray-400">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Support</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
