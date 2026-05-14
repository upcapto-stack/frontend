'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import AdminLayout from '@/components/layout/AdminLayout'
import { 
  Building2, Users, Settings, Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye, 
  BarChart3, Globe, Shield, Activity, TrendingUp, CheckCircle, Clock,
  DollarSign, User, Star, Check, Crown, Database, Server, Zap, RefreshCw, Bell,
  ArrowUp, ArrowDown, Minus, PieChart, LineChart, Calendar, Download, Upload,
  Lock, Unlock, HelpCircle, ExternalLink, Copy, Mail,
  Phone, MapPin, CreditCard, Package, ShoppingCart, Briefcase, FileText,
  Monitor, Cpu, HardDrive, Wifi, CloudUpload, CloudDownload, Layers
} from 'lucide-react'

// Import API hooks
import { getOverview } from '@/lib/api/super-admin-api'
import type { OverviewResponse } from '@/lib/api/super-admin.types'

// Import tab components
import OverviewTab from './overview-tab'
import TenantsTab from './tenants-tab'
import StoreApprovalsTab from './store-approvals-tab'
import StoresTab from './stores-tab'
// REMOVED: UsersTab - Platform Admin should NOT manage tenant users
import AnalyticsTab from './analytics-tab'
import SystemTab from './system-tab'
import SecurityTab from './security-tab'
import BillingTab from './billing-tab'
import SettingsTab from './settings-tab'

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

const VALID_TABS = ['overview', 'tenants', 'store-approvals', 'stores', 'analytics', 'system', 'security', 'billing', 'settings'] as const

export default function SuperAdminDashboard() {
  // Sync cookie → localStorage BEFORE any hooks run, so TenantProvider re-renders
  // with the token visible. The inline script in layout.tsx already does this
  // pre-hydration, but this is a defense-in-depth fallback for cases where
  // hydration ordering is unexpected (e.g. soft navigations within admin-mfe).
  if (typeof window !== 'undefined') {
    const cookieMatch = document.cookie.match(/(?:^|;\s*)access_token=([^;]+)/)
    if (cookieMatch) {
      const cookieToken = decodeURIComponent(cookieMatch[1])
      if (!localStorage.getItem('access_token') && cookieToken.length > 20 && !cookieToken.startsWith('mock')) {
        localStorage.setItem('access_token', cookieToken)
        localStorage.setItem('auth-token', cookieToken)
      }
    }
  }

  const router = useRouter()
  const searchParams = useSearchParams()
  const [authChecked, setAuthChecked] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // Deep-link support: read ?tab= on mount and switch to that tab if valid.
  useEffect(() => {
    const requested = searchParams?.get('tab')
    if (requested && (VALID_TABS as readonly string[]).includes(requested)) {
      setActiveTab(requested)
    }
  }, [searchParams])

  // Overview data from real API (replaces 4 mock hooks)
  const [overview, setOverview] = useState<OverviewResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Pending store approval count — drives badge on the Store Approvals tab
  const [pendingApprovalCount, setPendingApprovalCount] = useState(0)

  const fetchOverview = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getOverview()
      setOverview(data)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load overview')
    } finally {
      setLoading(false)
    }
  }, [])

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

  // Fetch overview once authentication is confirmed
  useEffect(() => {
    if (authChecked) fetchOverview()
  }, [authChecked, fetchOverview])

  // Fetch pending store approval count for the tab badge
  useEffect(() => {
    if (!authChecked) return
    fetch('/api/super-admin/store-approvals', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return
        const raw = d?.data
        let count = 0
        if (Array.isArray(raw)) count = raw.length
        else if (raw && typeof raw === 'object') {
          const inner = (raw as { data?: unknown; items?: unknown }).data ?? (raw as { items?: unknown }).items
          if (Array.isArray(inner)) count = inner.length
        }
        setPendingApprovalCount(count)
      })
      .catch(() => {
        // Silent fail — badge just won't show
      })
  }, [authChecked])

  // Refresh overview (tenants tab manages its own refresh)
  const handleRefresh = async () => {
    try {
      await fetchOverview()
    } catch (error) {
      console.error('Error refreshing data:', error)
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
            <TabsList className="grid w-full grid-cols-5 lg:grid-cols-9 bg-gradient-to-r from-slate-800/90 via-slate-700/90 to-slate-800/90 backdrop-blur-sm border border-slate-600/50 shadow-xl rounded-2xl p-2">
              <TabsTrigger value="overview" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <BarChart3 className="h-4 w-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="tenants" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-blue-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <Building2 className="h-4 w-4" />
                <span className="hidden sm:inline">Tenants</span>
              </TabsTrigger>
              <TabsTrigger value="store-approvals" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-orange-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <CheckCircle className="h-4 w-4" />
                <span className="hidden sm:inline">Store Approvals</span>
                {pendingApprovalCount > 0 && (
                  <span className="ml-1 bg-amber-500 text-white text-xs rounded-full px-1.5 py-0.5">
                    {pendingApprovalCount > 99 ? '99+' : pendingApprovalCount}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="stores" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-200 rounded-xl">
                <Package className="h-4 w-4" />
                <span className="hidden sm:inline">All Stores</span>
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
                overview={overview}
                loading={loading}
                error={error}
                onRefresh={fetchOverview}
              />
            </TabsContent>

            <TabsContent value="tenants" className="space-y-6">
              <TenantsTab />
            </TabsContent>

            <TabsContent value="store-approvals" className="space-y-6">
              <StoreApprovalsTab />
            </TabsContent>

            <TabsContent value="stores" className="space-y-6">
              <StoresTab />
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