'use client'

import { useAuth } from '../../hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, DollarSign, Package, ShoppingCart, BarChart3, TrendingUp, Activity, Clock, CheckCircle, AlertTriangle, User, Check, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Check as CheckIcon } from 'lucide-react'
import { MockLoginButton } from '@/components/MockLoginButton'

export default function DashboardPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsCheckingAuth(false)
      if (!isAuthenticated) {
        router.push('/auth/login')
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [isAuthenticated, router])

  // Route to appropriate dashboard based on user role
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
          // Store referrer for back button navigation
          console.log('Dashboard - Setting hrms_referrer to:', window.location.href)
          sessionStorage.setItem('hrms_referrer', window.location.href)
          router.push('http://localhost:3002')
          break
        case 'accountant':
          router.push('http://localhost:3004')
          break
        case 'manager':
          router.push('/dashboard')
          break
        case 'employee':
        case 'user':
        default:
          router.push('/dashboard')
          break
      }
    }
  }, [user?.role, isAuthenticated, router])

  if (isCheckingAuth || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-200">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-200 mb-4">Redirecting to login...</p>
          <MockLoginButton role="manager" variant="default" size="default" />
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="responsive-p">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="responsive-text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome to Etelios ERP
          </h1>
          <p className="responsive-text-base text-gray-600 dark:text-gray-400">
            Complete enterprise resource planning system with 87+ modules and 600+ pages
          </p>
        </div>

        {/* Quick Stats */}
        <div className="responsive-grid-4 mb-8">
          <Card className="card-responsive">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Modules</CardTitle>
              <Package className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">87+</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Complete ERP modules
              </p>
            </CardContent>
          </Card>

          <Card className="card-responsive">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Pages</CardTitle>
              <BarChart3 className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">600+</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Responsive pages
              </p>
            </CardContent>
          </Card>

          <Card className="card-responsive">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">API Endpoints</CardTitle>
              <Activity className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">330+</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                RESTful APIs
              </p>
            </CardContent>
          </Card>

          <Card className="card-responsive">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Multi-Tenant</CardTitle>
              <Users className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">∞</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Unlimited tenants
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Access */}
        <div className="responsive-grid-2 gap-8">
          <Card className="card-responsive">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-white">Quick Access</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">Navigate to main modules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="responsive-grid-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col space-y-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-gray-200 dark:border-gray-700"
                  onClick={() => router.push('/crm')}
                >
                  <Users className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">CRM</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col space-y-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-gray-200 dark:border-gray-700"
                  onClick={() => router.push('/finance')}
                >
                  <DollarSign className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Financial</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col space-y-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-gray-200 dark:border-gray-700"
                  onClick={() => router.push('/inventory')}
                >
                  <Package className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Inventory</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col space-y-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-gray-200 dark:border-gray-700"
                  onClick={() => router.push('/sales')}
                >
                  <ShoppingCart className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Sales</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col space-y-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-gray-200 dark:border-gray-700"
                  onClick={() => {
                    // Set referrer for back navigation
                    sessionStorage.setItem('hrms_referrer', window.location.href)
                    window.location.href = 'http://localhost:3002'
                  }}
                >
                  <Users className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">HRMS</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col space-y-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-gray-200 dark:border-gray-700"
                  onClick={() => router.push('/analytics/dashboard')}
                >
                  <BarChart3 className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Analytics</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
              <CardDescription>Current system health and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-sm">All Systems Operational</span>
                  </div>
                  <span className="text-sm text-green-400 font-medium">100%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-blue-400" />
                    <span className="text-sm">API Response Time</span>
                  </div>
                  <span className="text-sm text-blue-400 font-medium">&lt; 200ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-purple-500" />
                    <span className="text-sm">Performance Score</span>
                  </div>
                  <span className="text-sm text-purple-400 font-medium">95+</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <span className="text-sm">Uptime</span>
                  </div>
                  <span className="text-sm text-orange-400 font-medium">99.9%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}