'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useHomePath } from '@/hooks/useHomePath'
import {
  ArrowLeft,
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Activity,
  CheckCircle,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Briefcase,
  Loader2,
  AlertCircle,
  RefreshCw,
  Bell,
  Package,
  ShoppingCart,
  Shield,
  User,
} from 'lucide-react'

interface CompanyStat {
  title: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative'
  icon: React.ComponentType<{ className?: string }>
  color: string
  bgColor: string
}

interface StatsPayload {
  totalEmployees?: number
  activeEmployees?: number
  totalDepartments?: number
  departments?: number | Array<{ name?: string; employees?: number; revenue?: string; growth?: string }>
  monthlyRevenue?: number | string
  totalRevenue?: number | string
  growthRate?: number | string
  revenueChange?: string
  employeeChange?: string
  departmentsChange?: string
  growthChange?: string
}

interface CompanyPayload {
  name?: string
  industry?: string
  founded?: string | number
  locations?: number
  email?: string
  phone?: string
  address?: string
  website?: string
}

interface ActivityRow {
  id: string | number
  type?: string
  action?: string
  title?: string
  message?: string
  department?: string
  user?: string
  timestamp?: string
  createdAt?: string
}

interface ListResponse<T> {
  data?: T
  activities?: T
  items?: T
}

function activityIcon(type?: string) {
  switch (type) {
    case 'user': return User
    case 'system': return Building2
    case 'financial': case 'finance': case 'payment': return DollarSign
    case 'inventory': case 'stock': return Package
    case 'sales': case 'order': return ShoppingCart
    case 'notification': return Bell
    case 'security': case 'auth': return Shield
    case 'onboarding': case 'hr': return CheckCircle
    default: return Activity
  }
}

function formatTimeAgo(iso?: string): string {
  if (!iso) return ''
  try {
    const d = new Date(iso).getTime()
    const diff = Date.now() - d
    const minutes = Math.floor(diff / 60_000)
    const hours = Math.floor(diff / 3_600_000)
    const days = Math.floor(diff / 86_400_000)
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  } catch {
    return ''
  }
}

function fmt(v: unknown, fallback = '—'): string {
  if (v === null || v === undefined || v === '') return fallback
  if (typeof v === 'number') return v.toLocaleString()
  return String(v)
}

function fmtCurrency(v: unknown): string {
  if (v === null || v === undefined || v === '') return '—'
  const n = typeof v === 'number' ? v : Number(v)
  if (!isFinite(n)) return String(v)
  return `₹${n.toLocaleString()}`
}

function changeMeta(change?: string): { type: 'positive' | 'negative'; label: string } | null {
  if (!change) return null
  const trimmed = change.trim()
  if (!trimmed) return null
  const isNegative = trimmed.startsWith('-')
  return { type: isNegative ? 'negative' : 'positive', label: trimmed }
}

export default function CompanyOverviewPage() {
  const router = useRouter()
  const homePath = useHomePath()

  const handleBack = () => {
    if (homePath.startsWith('http')) {
      window.location.href = homePath
    } else {
      router.push(homePath)
    }
  }

  const [stats, setStats] = useState<StatsPayload | null>(null)
  const [statsLoading, setStatsLoading] = useState(true)
  const [statsError, setStatsError] = useState<string | null>(null)

  const [company, setCompany] = useState<CompanyPayload | null>(null)
  const [companyLoading, setCompanyLoading] = useState(true)
  const [companyError, setCompanyError] = useState<string | null>(null)

  const [activities, setActivities] = useState<ActivityRow[]>([])
  const [activitiesLoading, setActivitiesLoading] = useState(true)
  const [activitiesError, setActivitiesError] = useState<string | null>(null)

  const fetchJson = useCallback(async <T,>(url: string): Promise<T> => {
    const res = await fetch(url, { credentials: 'include' })
    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
    }
    return (await res.json()) as T
  }, [])

  const fetchStats = useCallback(async () => {
    try {
      setStatsLoading(true)
      setStatsError(null)
      const payload = await fetchJson<{ data?: StatsPayload } & StatsPayload>('/api/dashboard/stats')
      setStats(payload.data ?? payload)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setStatsError(e?.error?.message ?? 'Failed to load stats')
    } finally {
      setStatsLoading(false)
    }
  }, [fetchJson])

  const fetchCompany = useCallback(async () => {
    try {
      setCompanyLoading(true)
      setCompanyError(null)
      const payload = await fetchJson<{ data?: CompanyPayload } & CompanyPayload>('/api/tenant/company')
      setCompany(payload.data ?? payload)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setCompanyError(e?.error?.message ?? 'Failed to load company information')
    } finally {
      setCompanyLoading(false)
    }
  }, [fetchJson])

  const fetchActivities = useCallback(async () => {
    try {
      setActivitiesLoading(true)
      setActivitiesError(null)
      const payload = await fetchJson<ListResponse<ActivityRow[]> | ActivityRow[]>(
        '/api/dashboard/recent-activities',
      )
      const list = Array.isArray(payload)
        ? payload
        : payload.data ?? payload.activities ?? payload.items ?? []
      setActivities(list)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setActivitiesError(e?.error?.message ?? 'Failed to load recent activities')
    } finally {
      setActivitiesLoading(false)
    }
  }, [fetchJson])

  const refreshAll = useCallback(() => {
    fetchStats()
    fetchCompany()
    fetchActivities()
  }, [fetchStats, fetchCompany, fetchActivities])

  useEffect(() => { refreshAll() }, [refreshAll])

  const statCards: CompanyStat[] = [
    {
      title: 'Total Employees',
      value: fmt(stats?.totalEmployees),
      change: stats?.employeeChange,
      changeType: changeMeta(stats?.employeeChange)?.type ?? 'positive',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      title: 'Active Departments',
      value: typeof stats?.departments === 'number'
        ? fmt(stats.departments)
        : Array.isArray(stats?.departments)
          ? fmt(stats!.departments!.length)
          : fmt(stats?.totalDepartments),
      change: stats?.departmentsChange,
      changeType: changeMeta(stats?.departmentsChange)?.type ?? 'positive',
      icon: Building2,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      title: 'Monthly Revenue',
      value: fmtCurrency(stats?.monthlyRevenue ?? stats?.totalRevenue),
      change: stats?.revenueChange,
      changeType: changeMeta(stats?.revenueChange)?.type ?? 'positive',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      title: 'Growth Rate',
      value: stats?.growthRate != null ? `${stats.growthRate}${typeof stats.growthRate === 'number' ? '%' : ''}` : '—',
      change: stats?.growthChange,
      changeType: changeMeta(stats?.growthChange)?.type ?? 'positive',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    },
  ]

  const departmentList = Array.isArray(stats?.departments) ? stats!.departments! : []

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBack}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Company Overview</h1>
              <p className="text-gray-600 dark:text-gray-400">Company insights and performance metrics</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={refreshAll}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Company Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building2 className="h-5 w-5 mr-2" />
              Company Information
            </CardTitle>
            <CardDescription>Details and contact information</CardDescription>
          </CardHeader>
          <CardContent>
            {companyLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
              </div>
            ) : companyError ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <AlertCircle className="h-8 w-8 text-orange-500 mb-2" />
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Failed to load company info</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{companyError}</p>
                <Button variant="outline" size="sm" onClick={fetchCompany}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <CompanyField icon={Building2} label="Company Name" value={fmt(company?.name)} />
                  <CompanyField icon={Briefcase} label="Industry" value={fmt(company?.industry)} />
                  <CompanyField icon={Calendar} label="Founded" value={fmt(company?.founded)} />
                  <CompanyField icon={MapPin} label="Locations" value={company?.locations != null ? `${company.locations} Offices` : '—'} />
                  <CompanyField icon={Mail} label="Email" value={fmt(company?.email)} />
                  <CompanyField icon={Phone} label="Phone" value={fmt(company?.phone)} />
                </div>
                {company?.address && (
                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <MapPin className="h-4 w-4" />
                      <span>Address</span>
                    </div>
                    <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{company.address}</p>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Stats Grid */}
        {statsLoading ? (
          <Card>
            <CardContent className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
            </CardContent>
          </Card>
        ) : statsError ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <AlertCircle className="h-8 w-8 text-orange-500 mb-2" />
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Failed to load stats</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{statsError}</p>
              <Button variant="outline" size="sm" onClick={fetchStats}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Retry
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, index) => {
              const Icon = stat.icon
              const change = changeMeta(stat.change)
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-3 rounded-full ${stat.bgColor}`}>
                          <Icon className={`h-6 w-6 ${stat.color}`} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        </div>
                      </div>
                      {change && (
                        <div className={`text-xs font-medium flex items-center ${
                          change.type === 'positive' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {change.type === 'positive' ? (
                            <TrendingUp className="h-3 w-3 mr-1" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-1" />
                          )}
                          {change.label}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Department Performance — only rendered if backend supplies a department array */}
        {!statsLoading && !statsError && departmentList.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Department Performance
              </CardTitle>
              <CardDescription>Departments and their performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {departmentList.map((dept, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{fmt(dept.name)}</h3>
                    </div>
                    <div className="space-y-2">
                      {dept.employees != null && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Employees</span>
                          <span className="font-medium text-gray-900 dark:text-white">{fmt(dept.employees)}</span>
                        </div>
                      )}
                      {dept.revenue && dept.revenue !== 'N/A' && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Revenue</span>
                          <span className="font-medium text-gray-900 dark:text-white">{dept.revenue}</span>
                        </div>
                      )}
                      {dept.growth && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Growth</span>
                          <span className="font-medium text-green-600">{dept.growth}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2" />
              Recent Company Activities
            </CardTitle>
            <CardDescription>Latest updates and events</CardDescription>
          </CardHeader>
          <CardContent>
            {activitiesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
              </div>
            ) : activitiesError ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <AlertCircle className="h-8 w-8 text-orange-500 mb-2" />
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Failed to load activities</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{activitiesError}</p>
                <Button variant="outline" size="sm" onClick={fetchActivities}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              </div>
            ) : activities.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Activity className="h-10 w-10 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 dark:text-gray-400">No recent activities</p>
              </div>
            ) : (
              <div className="space-y-3">
                {activities.map((a) => {
                  const Icon = activityIcon(a.type)
                  const label = a.action ?? a.title ?? a.message ?? 'Activity'
                  const when = a.timestamp ?? a.createdAt
                  return (
                    <div
                      key={a.id}
                      className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                    >
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                        <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{label}</p>
                        <div className="flex items-center space-x-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
                          {a.department && <span>{a.department}</span>}
                          {a.department && when && <span>•</span>}
                          {when && <span>{formatTimeAgo(when)}</span>}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

function CompanyField({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </div>
      <p className="text-lg font-semibold text-gray-900 dark:text-white">{value}</p>
    </div>
  )
}
