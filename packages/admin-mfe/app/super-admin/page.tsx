'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import AdminLayout from '@/components/layout/AdminLayout'
import { 
  Building2, Users, Settings, Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye, 
  BarChart3, Globe, Shield, Activity, TrendingUp, AlertCircle, CheckCircle, Clock, 
  DollarSign, User, Star, Check, Crown, Database, Server, Zap, RefreshCw, Bell,
  ArrowUp, ArrowDown, Minus, PieChart, LineChart, Calendar, Download, Upload,
  Lock, Unlock, AlertTriangle, Info, HelpCircle, ExternalLink, Copy, Mail,
  Phone, MapPin, CreditCard, Package, ShoppingCart, Briefcase, FileText,
  Monitor, Cpu, HardDrive, Wifi, CloudUpload, CloudDownload, Layers
} from 'lucide-react'

// Import API hooks
import {
  usePlatformMetrics,
  useSystemAlerts,
  useRecentActivities,
  useSystemHealth,
} from '@/hooks/useAdminReads'
import { useTenants } from '@/hooks/useTenants'

// Import tab components
import OverviewTab from './overview-tab'
import TenantsTab from './tenants-tab'
// REMOVED: UsersTab - Platform Admin should NOT manage tenant users
import AnalyticsTab from './analytics-tab'
import SystemTab from './system-tab'
import SecurityTab from './security-tab'
import BillingTab from './billing-tab'
import SettingsTab from './settings-tab'

interface Tenant {
  id: string
  name: string
  domain: string
  /** Legacy field from some APIs; prefer `domain` for routing */
  subdomain?: string
  status: 'active' | 'inactive' | 'suspended'
  plan: 'basic' | 'premium' | 'enterprise'
  users: number
  createdAt: string
  lastActive: string
  revenue: number
  logo?: string
  primaryColor: string
  secondaryColor: string
  email: string
  phone: string
  address: string
  city: string
  country: string
  storageUsed: number
  storageLimit: number
  apiCalls: number
  modules: string[]
}

interface PlatformMetrics {
  totalRevenue: number
  totalUsers: number
  activeTenants: number
  systemUptime: number
  apiCalls: number
  storageUsed: number
  securityIncidents: number
  performanceScore: number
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

export default function SuperAdminDashboard() {
  const router = useRouter()
  const [authChecked, setAuthChecked] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [activeTab, setActiveTab] = useState('overview')
  const [timeRange, setTimeRange] = useState('7d')

  // API Hooks for real data - NO MOCK DATA
  const { data: platformMetrics, loading: metricsLoading, error: metricsError, refetch: refetchMetrics } = usePlatformMetrics()
  const { data: tenantsData, loading: tenantsLoading, error: tenantsError, refetch: refetchTenants } = useTenants({ 
    search: searchTerm, 
    status: filterStatus 
  })
  const { data: systemAlerts, loading: alertsLoading, refetch: refetchAlerts } = useSystemAlerts()
  const { data: recentActivities, loading: activitiesLoading, refetch: refetchActivities } = useRecentActivities(10)
  const { data: systemHealth, loading: healthLoading, refetch: refetchHealth } = useSystemHealth()

  // Extract tenants from API response (API returns loosely typed payload)
  const tenants = (tenantsData?.data ?? []) as Tenant[]
  const totalTenants = tenantsData?.total || 0
  
  // Overall loading state - don't block UI for individual API failures
  const loading = false // Let individual components handle their own loading

  // Sync token from cookie to localStorage (middleware sets cookie on _auth_code redirect; client checks localStorage)
  const syncTokenFromCookie = (): string | null => {
    if (typeof window === 'undefined') return null
    const fromStorage = localStorage.getItem('auth-token') || localStorage.getItem('access_token')
    if (fromStorage) return fromStorage
    const match = document.cookie.match(/access_token=([^;]+)/)
    const token = match ? decodeURIComponent(match[1]) : null
    if (token && token.length > 20 && !token.includes('mock')) {
      localStorage.setItem('access_token', token)
      return token
    }
    return null
  }

  // Auth: JWT often has no permission[] — use /auth/profile like middleware (identity codes or super-admin role).
  useEffect(() => {
    void (async () => {
      const token = syncTokenFromCookie()
      if (!token || token.length < 20) {
        const shell = (process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000').replace(/\/+$/, '')
        window.location.href = `${shell}/auth/login?returnUrl=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`
        setAuthChecked(true)
        return
      }
      try {
        const base = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/+$/, '')
        const prefix = base.endsWith('/api') ? base : `${base}/api`
        const r = await fetch(`${prefix}/auth/profile`, {
          headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
        })
        const payload = r.ok ? await r.json() : null
        const user = payload?.data ?? payload?.user ?? payload
        const { hasAnyPermission, PLATFORM_SUPER_ADMIN_IDENTITY_CODES } = await import('@etelios/shared')
        const role = String(user?.role ?? '').toLowerCase().replace(/[_\s]/g, '-')
        const allowed =
          r.ok &&
          (role === 'super-admin' ||
            role === 'superadmin' ||
            (Array.isArray(user?.permissions) &&
              hasAnyPermission(
                { permissions: user.permissions as string[] },
                [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES]
              )))
        if (!allowed) {
          const shell = (process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000').replace(/\/+$/, '')
          window.location.href = `${shell}/auth/login`
          setAuthChecked(true)
          return
        }
      } catch (e) {
        console.error('Admin MFE super-admin profile check:', e)
      }
      setAuthChecked(true)
    })()
  }, [])

  // Refresh all data
  const handleRefresh = async () => {
    try {
      await Promise.all([
        refetchMetrics(),
        refetchTenants(),
        refetchAlerts(),
        refetchActivities(),
        refetchHealth()
      ])
    } catch (error) {
      console.error('Error refreshing data:', error)
    }
  }

  // Navigation handlers with proper routing
  const handleAddTenant = () => {
    router.push('/platform/companies/new')
  }

  const handleViewTenant = (tenant: Tenant) => {
    // CRITICAL: Use domain (tenantId) for routing, not MongoDB _id
    const tenantId = tenant.domain || tenant.subdomain || tenant.id
    console.log('🔍 [Super Admin] Navigating to tenant:', tenantId, '(domain:', tenant.domain, ', id:', tenant.id, ')')
    router.push(`/platform/companies/${tenantId}/overview`)
  }

  const handleEditTenant = (tenant: Tenant) => {
    // REMOVED: Platform Admin cannot edit tenant details
    // Tenant details editing is tenant-operational
    const tenantId = tenant.domain || tenant.subdomain || tenant.id
    router.push(`/platform/companies/${tenantId}/overview`)
  }

  const handleDeleteTenant = async (tenant: Tenant) => {
    if (confirm(`Are you sure you want to delete tenant "${tenant.name}"?`)) {
      try {
        // API call will be handled by the tenant management component
        await refetchTenants()
      } catch (error) {
        console.error('Error deleting tenant:', error)
      }
    }
  }

  // Navigation handlers for other sections
  const handleManageUsers = () => {
    router.push('/platform/companies')
  }

  const handleViewAnalytics = () => {
    router.push('/analytics')
  }

  const handleSystemSettings = () => {
    router.push('/system')
  }

  const handleSecurityCenter = () => {
    router.push('/security')
  }

  const handleBillingDashboard = () => {
    router.push('/billing')
  }

  const handlePlatformSettings = () => {
    router.push('/settings')
  }

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num)
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'warning': return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />
      default: return <Info className="h-4 w-4 text-blue-500" />
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'tenant': return <Building2 className="h-4 w-4 text-blue-500" />
      case 'user': return <Users className="h-4 w-4 text-green-500" />
      case 'security': return <Shield className="h-4 w-4 text-red-500" />
      case 'system': return <Server className="h-4 w-4 text-purple-500" />
      default: return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  if (!authChecked || loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">
              {!authChecked ? 'Verifying authentication...' : 'Loading Super Admin Dashboard...'}
            </p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Enhanced Header */}
        <div className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 backdrop-blur-sm border-b border-purple-500/20 sticky top-0 z-50 shadow-2xl">
          <div className="px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-2xl ring-4 ring-yellow-400/20">
                  <Crown className="h-7 w-7 text-white drop-shadow-lg" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center">
                    Super Admin Dashboard
                    <Badge className="ml-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold shadow-lg">
                      God Mode
                    </Badge>
                  </h1>
                  <p className="text-slate-300 mt-1 font-medium">
                    Complete platform control and management
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefresh}
                  disabled={loading}
                  className="border-slate-600 bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-slate-500 backdrop-blur-sm"
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
                <Button
                  onClick={() => setActiveTab('tenants')}
                  className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 font-semibold"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tenant
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-6 lg:px-8 py-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 lg:grid-cols-7 bg-gradient-to-r from-slate-800/90 via-slate-700/90 to-slate-800/90 backdrop-blur-sm border border-slate-600/50 shadow-xl rounded-2xl p-2">
              <TabsTrigger value="overview" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <BarChart3 className="h-4 w-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="tenants" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-blue-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <Building2 className="h-4 w-4" />
                <span className="hidden sm:inline">Tenants</span>
              </TabsTrigger>
              {/* REMOVED: Users tab - Platform Admin should NOT manage tenant users */}
              <TabsTrigger value="analytics" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <PieChart className="h-4 w-4" />
                <span className="hidden sm:inline">Analytics</span>
              </TabsTrigger>
              <TabsTrigger value="system" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <Server className="h-4 w-4" />
                <span className="hidden sm:inline">System</span>
              </TabsTrigger>
              <TabsTrigger value="security" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-pink-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Security</span>
              </TabsTrigger>
              <TabsTrigger value="billing" className="flex items-center space-x-2 hidden lg:flex data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <DollarSign className="h-4 w-4" />
                <span className="hidden sm:inline">Billing</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center space-x-2 hidden lg:flex data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">Settings</span>
              </TabsTrigger>
            </TabsList>

            {/* Tab Contents */}
            <TabsContent value="overview" className="space-y-6">
              <OverviewTab
                platformMetrics={platformMetrics}
                systemAlerts={systemAlerts || []}
                recentActivities={recentActivities || []}
                formatCurrency={formatCurrency}
                formatNumber={formatNumber}
                getAlertIcon={getAlertIcon}
                getActivityIcon={getActivityIcon}
                timeRange={timeRange}
                setTimeRange={setTimeRange}
                loading={loading}
                error={metricsError}
                systemHealth={systemHealth}
              />
            </TabsContent>

            <TabsContent value="tenants" className="space-y-6">
              <TenantsTab
                tenants={tenants}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                handleAddTenant={handleAddTenant}
                handleViewTenant={handleViewTenant}
                handleEditTenant={handleEditTenant}
                handleDeleteTenant={handleDeleteTenant}
                formatCurrency={formatCurrency}
                formatNumber={formatNumber}
                loading={tenantsLoading}
                error={tenantsError}
                totalTenants={totalTenants}
              />
            </TabsContent>

            {/* REMOVED: Users tab content - Platform Admin should NOT manage tenant users */}

            <TabsContent value="analytics" className="space-y-6">
              <AnalyticsTab />
            </TabsContent>

            <TabsContent value="system" className="space-y-6">
              <SystemTab />
            </TabsContent>

            <TabsContent value="security" className="space-y-6">
              <SecurityTab />
            </TabsContent>

            <TabsContent value="billing" className="space-y-6">
              <BillingTab />
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <SettingsTab />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AdminLayout>
  )
}