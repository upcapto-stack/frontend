'use client'
export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Building2, Users, Shield, BarChart3, FileText, Calendar, Brain, Zap, Target, Sun, Moon, Monitor, ArrowRight, DollarSign, ShoppingCart, Package, Cpu, TrendingUp, Activity, Clock, CheckCircle, AlertTriangle, ArrowUpRight, ArrowDownRight, Bell, Settings, Search, Bell as BellIcon, FileText as FileTextIcon, UserPlus, Store, Warehouse, Truck, CreditCard, Receipt, PieChart, LineChart } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useAuthClient as useAuth } from '@etelios/shared'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getHRMSUrl, getFinancialUrl, getShellUrl } from '@/lib/microservice-urls'

export default function Home() {
  const { theme, setTheme } = useTheme()
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [showDashboard, setShowDashboard] = useState(false)
  // Track whether we've mounted on the client to avoid SSR/CSR markup mismatch
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Set a maximum timeout to prevent infinite loading
    const maxTimeout = setTimeout(() => {
      setIsCheckingAuth(false)
    }, 2000) // Increased to 2 seconds max

    // Also set a shorter timeout for better UX
    const quickTimeout = setTimeout(() => {
      setIsCheckingAuth(false)
    }, 500) // Show content after 500ms if auth is ready

    // Check if user wants to see dashboard
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search)
      const dashboardParam = urlParams.get('dashboard') === 'true'
      const sessionFlag = sessionStorage.getItem('showDashboard') === 'true'
      setShowDashboard(dashboardParam || sessionFlag)
    }

    return () => {
      clearTimeout(maxTimeout)
      clearTimeout(quickTimeout)
    }
  }, [])

  // Mark component as mounted to allow client-only UI like spinners
  useEffect(() => {
    setMounted(true)
  }, [])

  // Also stop showing loading once auth check is complete
  useEffect(() => {
    if (!loading) {
      setIsCheckingAuth(false)
    }
  }, [loading])

  // Route to appropriate dashboard based on user role (only for authenticated users)
  // Only redirect if user explicitly navigates (not on initial landing page load)
  useEffect(() => {
    // Check if user wants to skip landing page (via query param or session flag)
    if (typeof window === 'undefined') return
    const skipLanding = new URLSearchParams(window.location.search).get('skipLanding') === 'true'
    const hasSeenLanding = sessionStorage.getItem('hasSeenLanding') === 'true'
    
    // Only auto-redirect if user has seen landing page or explicitly wants to skip
    if (user?.role && isAuthenticated && (skipLanding || hasSeenLanding)) {
      const role = user.role.toLowerCase()
      
      // Super-admin → Dedicated super-admin route (which redirects to Admin MFE)
      if (role === 'super-admin' || role === 'superadmin') {
        router.push('/super-admin')
        return
      }
      // Admin/Tenant-admin → Unified dashboard (consistent with login redirect)
      else if (role === 'admin' || role === 'tenant-admin') {
        router.push('/dashboard')
        return
      }
      // All other employees → Unified /dashboard with dynamic widgets
      else {
        router.push('/dashboard')
        return
      }
    }
  }, [user?.role, isAuthenticated, router])

  const features = [
    {
      name: 'HRMS Module',
      tagline: 'Your People, Your Power',
      description: 'Transform your workforce into your competitive advantage. From recruitment to retirement, manage every employee journey with AI-driven insights that predict performance, reduce turnover, and boost productivity.',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      tags: ['AI-Powered', 'Real-Time Analytics', 'Employee Lifecycle']
    },
    {
      name: 'Finance Module',
      tagline: 'Money That Moves Mountains',
      description: 'Stop chasing numbers, start making decisions. Automated accounting, intelligent forecasting, and real-time financial dashboards that turn your books into a strategic weapon for growth.',
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      tags: ['Auto-Reconciliation', 'Smart Forecasting', 'Multi-Currency']
    },
    {
      name: 'CRM Module',
      tagline: 'Customers Who Stay Forever',
      description: 'Turn every interaction into a relationship. AI-powered lead scoring, automated follow-ups, and predictive sales analytics that help you close deals faster and keep customers longer.',
      icon: ShoppingCart,
      color: 'from-purple-500 to-purple-600',
      tags: ['Lead Scoring', 'Sales Automation', '360° View']
    },
    {
      name: 'Inventory Management',
      tagline: 'Stock That Never Sleeps',
      description: 'Never run out, never overstock. Real-time tracking, automated reordering, and predictive analytics that optimize your inventory levels while reducing costs by up to 30%.',
      icon: Package,
      color: 'from-orange-500 to-orange-600',
      tags: ['Smart Reordering', 'Real-Time Tracking', 'Cost Optimization']
    },
    {
      name: 'Etelios Core',
      tagline: 'The Foundation That Scales',
      description: 'Built for growth, designed for scale. Multi-tenant architecture, enterprise-grade security, and role-based access that adapts as your business evolves from startup to enterprise.',
      icon: Building2,
      color: 'from-teal-500 to-teal-600',
      tags: ['Multi-Tenant', 'Enterprise Security', 'Unlimited Scale']
    },
    {
      name: 'Future Predictive AI Brain',
      tagline: 'See Tomorrow, Today',
      description: 'Your business crystal ball. Advanced AI algorithms analyze patterns, predict trends, and recommend actions that help you stay ahead of the competition and make decisions with confidence.',
      icon: Brain,
      color: 'from-pink-500 to-pink-600',
      tags: ['Predictive Analytics', 'Trend Forecasting', 'Smart Recommendations']
    }
  ]

  // If authenticated AND user explicitly wants dashboard, show dashboard content wrapped in Layout
  if (isAuthenticated && !loading && showDashboard) {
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
                    onClick={async () => {
                      const HRMS_URL = getHRMSUrl()
                      if (HRMS_URL) {
                        try {
                          // USE NAVIGATION SDK FOR PROPER CONTEXT PASSING
                          const { ShellNavigationCoordinator } = await import('@etelios/shared/lib/navigation-sdk')
                          
                          // Get user role for context
                          let userRole = 'employee'
                          try {
                            const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
                            if (userStr) {
                              const user = JSON.parse(userStr)
                              userRole = user.role || 'employee'
                            } else {
                              userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'employee'
                            }
                          } catch {}
                          
                          // Navigate using SDK - this preserves ACTUAL source URL
                          await ShellNavigationCoordinator.navigateToMFE(
                            'hrms',
                            '/',
                            {
                              userRole,
                              metadata: {
                                source: 'home_page_quick_access_button',
                                buttonType: 'hrms_quick_access',
                              },
                            }
                          )
                        } catch (error) {
                          console.error('❌ Navigation SDK failed, falling back:', error)
                          // Fallback to direct navigation
                          window.location.href = HRMS_URL
                        }
                      } else {
                        console.error('❌ HRMS URL not configured properly')
                      }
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
                      onClick={async () => {
                        if (feature.name === 'HRMS Module') {
                          const HRMS_URL = getHRMSUrl()
                          if (HRMS_URL) {
                            try {
                              // USE NAVIGATION SDK FOR PROPER CONTEXT PASSING
                              const { ShellNavigationCoordinator } = await import('@etelios/shared/lib/navigation-sdk')
                              
                              // Get user role for context
                              let userRole = 'employee'
                              try {
                                const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
                                if (userStr) {
                                  const user = JSON.parse(userStr)
                                  userRole = user.role || 'employee'
                                } else {
                                  userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'employee'
                                }
                              } catch {}
                              
                              // Navigate using SDK - this preserves ACTUAL source URL
                              await ShellNavigationCoordinator.navigateToMFE(
                                'hrms',
                                '/',
                                {
                                  userRole,
                                  metadata: {
                                    source: 'home_page_feature_card',
                                    featureName: feature.name,
                                  },
                                }
                              )
                            } catch (error) {
                              console.error('❌ Navigation SDK failed, falling back:', error)
                              // Fallback to direct navigation
                              window.location.href = HRMS_URL
                            }
                          } else {
                            console.error('❌ HRMS URL not configured properly')
                          }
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

  // If checking auth, show loading (but with timeout to prevent infinite loading)
  // Only show loading if we're actually checking AND auth is still loading
  // The timeout will ensure we don't show loading forever
  // Only render the client loading spinner after we've mounted so server and
  // client HTML remain consistent during hydration.
  if (mounted && isCheckingAuth && loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }
  
  // If loading is stuck, show landing page anyway after timeout
  // This prevents infinite loading if auth check fails

  // Landing page for non-authenticated users
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 dark:from-blue-950 dark:via-blue-900 dark:to-indigo-950">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="relative bg-blue-900/80 dark:bg-blue-950/80 backdrop-blur-md border-b border-blue-700/50 dark:border-blue-800/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              {/* Etelios Logo - Using image from public folder */}
              <div 
                className="flex items-center justify-center cursor-pointer hover:scale-105 transition-transform py-2"
                onClick={() => router.push('/')}
              >
                <img
                  src="/Etelios.png"
                  alt="Etelios"
                  className="h-12 sm:h-14 md:h-16 object-contain"
                  style={{
                    maxHeight: '64px',
                  }}
                  onError={(e) => {
                    console.error('Logo image failed to load:', e);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <div className="flex items-center bg-blue-800/50 dark:bg-blue-900/50 rounded-lg p-1">
                <button
                  onClick={() => setTheme('light')}
                  className={`p-2 rounded-md transition-all ${
                    theme === 'light' 
                      ? 'bg-white shadow-md text-blue-600' 
                      : 'text-white/70 hover:text-white'
                  }`}
                  title="Light Mode"
                >
                  <Sun className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`p-2 rounded-md transition-all ${
                    theme === 'dark' 
                      ? 'bg-white shadow-md text-blue-600' 
                      : 'text-white/70 hover:text-white'
                  }`}
                  title="Dark Mode"
                >
                  <Moon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setTheme('system')}
                  className={`p-2 rounded-md transition-all ${
                    theme === 'system' 
                      ? 'bg-white shadow-md text-blue-600' 
                      : 'text-white/70 hover:text-white'
                  }`}
                  title="System Theme"
                >
                  <Monitor className="h-4 w-4" />
                </button>
              </div>
              <button 
                onClick={() => router.push('/auth/login')}
                className="px-8 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-700 dark:hover:bg-blue-600 transition-all shadow-lg hover:shadow-2xl transform hover:scale-105 flex items-center gap-2"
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
                <span className="text-white dark:text-gray-100 mb-2 block">Welcome to</span>
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 dark:from-blue-300 dark:via-purple-300 dark:to-pink-300 bg-clip-text text-transparent animate-gradient">
                  Etelios
                </span>
              </h1>
              <p className="text-3xl md:text-4xl font-bold text-white dark:text-gray-100 mb-4">
                Your Business Buddy
              </p>
              <p className="text-xl md:text-2xl text-white/90 dark:text-gray-200 max-w-4xl mx-auto leading-relaxed mb-2">
                An AI-powered co-founder that works while you sleep
              </p>
              <p className="text-xl md:text-2xl text-white/90 dark:text-gray-200 max-w-4xl mx-auto leading-relaxed">
                Your Business Has a Brain Now
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button 
                onClick={() => {
                  if (isAuthenticated) {
                    // If already logged in, set flag and redirect to dashboard
                    sessionStorage.setItem('showDashboard', 'true')
                    sessionStorage.setItem('hasSeenLanding', 'true')
                    if (user?.role) {
                      const role = user.role.toLowerCase()
                      // Super-admin → Admin MFE (separate dashboard)
                      if (role === 'super-admin' || role === 'superadmin') {
                        const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
                        if (adminMfeUrl) {
                          window.location.href = `${adminMfeUrl}/super-admin`
                        } else {
                          router.push('/dashboard')
                        }
                      }
                      // Admin/Tenant-admin → Unified dashboard (consistent with login redirect)
                      else if (role === 'admin' || role === 'tenant-admin') {
                        router.push('/dashboard')
                      }
                      // All other employees → Unified /dashboard
                      else {
                        router.push('/dashboard')
                      }
                    } else {
                      router.push('/dashboard')
                    }
                  } else {
                    router.push('/auth/login')
                  }
                }}
                className="group px-10 py-4 bg-blue-600 dark:bg-blue-500 text-white rounded-xl font-bold text-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-all shadow-2xl hover:shadow-3xl transform hover:scale-110 flex items-center gap-3"
              >
                <span>Get Started</span>
              </button>
              <button 
                onClick={() => router.push('/auth/login')}
                className="px-10 py-4 bg-transparent text-white dark:text-gray-100 rounded-xl font-bold text-lg border-2 border-blue-400 dark:border-blue-300 hover:bg-blue-500/20 dark:hover:bg-blue-400/20 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                View All Modules
              </button>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center space-x-2 bg-white/20 dark:bg-gray-800/20 backdrop-blur-md px-6 py-3 rounded-full border-2 border-white/30 dark:border-gray-300/30 shadow-lg">
                <Brain className="h-5 w-5 text-white dark:text-gray-100" />
                <span className="text-sm font-bold text-white dark:text-gray-100">AI-Powered Intelligence</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 dark:bg-gray-800/20 backdrop-blur-md px-6 py-3 rounded-full border-2 border-white/30 dark:border-gray-300/30 shadow-lg">
                <TrendingUp className="h-5 w-5 text-white dark:text-gray-100" />
                <span className="text-sm font-bold text-white dark:text-gray-100">Predictive Analytics</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
            Your Business Arsenal
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Six powerful modules, one unified platform. Everything you need to run, grow, and dominate your market.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
              style={{
                perspective: '1000px'
              }}
            >
              {/* 3D Card Container */}
              <div
                className="relative h-full bg-white/10 dark:bg-gray-800/10 backdrop-blur-md rounded-2xl border border-white/20 dark:border-gray-700/30 overflow-hidden transition-all duration-500 transform-gpu hover:scale-105 hover:-translate-y-2"
                style={{
                  transformStyle: 'preserve-3d',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1) inset',
                }}
              >
                {/* Gradient Header with 3D Effect */}
                <div className={`relative h-40 bg-gradient-to-br ${feature.color} flex items-center justify-center overflow-hidden`}>
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
                  </div>
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  
                  {/* Icon with 3D Transform */}
                  <div className="relative z-10 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <div className="absolute inset-0 bg-white/20 blur-xl rounded-full"></div>
                    <feature.icon className="h-20 w-20 text-white relative z-10 drop-shadow-2xl" />
                  </div>
                  
                  {/* Floating Particles */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
                  <div className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-white/30 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                </div>
                
                {/* Content Section */}
                <div className="p-6 relative z-10">
                  {/* Module Name */}
                  <h3 className="text-2xl font-extrabold mb-2 text-white group-hover:text-blue-300 transition-colors">
                    {feature.name}
                  </h3>
                  
                  {/* Tagline */}
                  <p className="text-sm font-bold text-blue-300 dark:text-blue-400 mb-4 italic">
                    {feature.tagline}
                  </p>
                  
                  {/* Description */}
                  <p className="text-sm text-white/90 dark:text-gray-200 leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {feature.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 text-xs font-semibold bg-white/20 dark:bg-gray-700/30 backdrop-blur-sm text-white rounded-full border border-white/30 dark:border-gray-600/30 hover:bg-white/30 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Hover Arrow Indicator */}
                  <div className="mt-4 flex items-center text-blue-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-semibold mr-2">Explore Module</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
                
                {/* 3D Shadow Effect */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.3), transparent 70%)',
                    transform: 'translateZ(-50px) scale(1.2)',
                  }}
                ></div>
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
