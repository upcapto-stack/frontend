'use client'

import { useState, useEffect, useCallback, use } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import AdminLayout from '@/components/layout/AdminLayout'
import {
  ArrowLeft, Users, DollarSign, Calendar, BarChart3, Activity,
  CheckCircle, AlertCircle, Clock, TrendingUp, Palette, Loader2,
  RefreshCw, AlertTriangle, Ban, Crown
} from 'lucide-react'
import { getTenant } from '@/lib/api/super-admin-api'
import type { TenantDetail } from '@/lib/api/super-admin.types'

interface CompanyOverviewPageProps {
  params: Promise<{ companyId: string }>
}

function statusBadgeClass(status: TenantDetail['status']): string {
  switch (status) {
    case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
    case 'trial': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
    case 'suspended': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
    case 'churned': return 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  }
}

function statusIcon(status: TenantDetail['status']) {
  switch (status) {
    case 'active': return <CheckCircle className="h-4 w-4" />
    case 'trial': return <Clock className="h-4 w-4" />
    case 'suspended': return <Ban className="h-4 w-4" />
    case 'churned': return <AlertCircle className="h-4 w-4" />
  }
}

function planBadgeClass(plan: TenantDetail['plan_type']): string {
  switch (plan) {
    case 'starter': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
    case 'professional': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
    case 'enterprise': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400'
  }
}

function formatDate(iso: string | null): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function CompanyOverviewPage({ params }: CompanyOverviewPageProps) {
  const router = useRouter()
  const resolvedParams = use(params)
  const [tenant, setTenant] = useState<TenantDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchTenant = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await getTenant(resolvedParams.companyId)
      setTenant(res.data)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load company')
    } finally {
      setLoading(false)
    }
  }, [resolvedParams.companyId])

  useEffect(() => { fetchTenant() }, [fetchTenant])

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto mb-3" />
            <p className="text-gray-700 dark:text-gray-300">Loading company details...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (error || !tenant) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <AlertTriangle className="mx-auto h-12 w-12 text-orange-500 mb-4" />
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
              {error ? 'Failed to load company' : 'Company not found'}
            </h3>
            {error && <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>}
            <div className="mt-6 flex gap-2 justify-center">
              <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go Back
              </Button>
              {error && (
                <Button onClick={fetchTenant}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              )}
            </div>
          </div>
        </div>
      </AdminLayout>
    )
  }

  // Spec F: use slug for routing (matches /platform/companies/:slug/* convention)
  const routeKey = tenant.slug

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.push('/platform/companies')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Companies</span>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                {tenant.name}
              </h1>
              <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/50 dark:text-yellow-300">
                READ-ONLY
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Link href={`/platform/companies/${routeKey}/branding`}>
                <Button variant="outline" size="sm">
                  <Palette className="h-4 w-4 mr-2" />
                  Branding
                </Button>
              </Link>
              <Link href={`/platform/companies/${routeKey}/usage`}>
                <Button variant="outline" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Usage
                </Button>
              </Link>
              <Link href={`/platform/companies/${routeKey}/limits`}>
                <Button variant="outline" size="sm">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Limits
                </Button>
              </Link>
              <Link href={`/platform/companies/${routeKey}/billing`}>
                <Button variant="outline" size="sm">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Billing
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Platform Admin — READ-ONLY overview. Company management is tenant-operational.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 lg:mb-8">

          {/* Users */}
          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 transition-colors hover:shadow-lg dark:hover:shadow-xl">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Users</p>
                <p className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
                  {tenant.user_count.toLocaleString('en-IN')}
                  <span className="text-sm text-gray-400 font-normal"> / {tenant.max_users.toLocaleString('en-IN')}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Plan */}
          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 transition-colors hover:shadow-lg dark:hover:shadow-xl">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Crown className="h-6 w-6 sm:h-8 sm:w-8 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Plan</p>
                <Badge className={`${planBadgeClass(tenant.plan_type)} capitalize mt-1`}>
                  {tenant.plan_type}
                </Badge>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 transition-colors hover:shadow-lg dark:hover:shadow-xl">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Activity className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Status</p>
                <Badge className={`${statusBadgeClass(tenant.status)} capitalize mt-1`}>
                  {statusIcon(tenant.status)}
                  <span className="ml-1">{tenant.status}</span>
                </Badge>
              </div>
            </div>
          </div>

          {/* Last Active */}
          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 transition-colors hover:shadow-lg dark:hover:shadow-xl">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Last Active</p>
                <p className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                  {formatDate(tenant.last_active_at)}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 lg:mb-8">

          {/* Basic Information */}
          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-6 transition-colors">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Basic Information
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Company Name</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{tenant.name}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Slug</Label>
                <p className="mt-1 text-sm font-mono text-gray-900 dark:text-gray-100">{tenant.slug}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Owner Email</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{tenant.owner_email}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Status</Label>
                <div className="mt-1">
                  <Badge className={`${statusBadgeClass(tenant.status)} capitalize`}>
                    {statusIcon(tenant.status)}
                    <span className="ml-1">{tenant.status}</span>
                  </Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Plan</Label>
                <div className="mt-1">
                  <Badge className={`${planBadgeClass(tenant.plan_type)} capitalize`}>
                    {tenant.plan_type}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Lifecycle */}
          <div className="bg-white dark:bg-white/10 backdrop-blur-sm rounded-lg shadow-md dark:shadow-lg border border-gray-200 dark:border-gray-700 p-6 transition-colors">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Lifecycle
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Created</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{formatDate(tenant.createdAt)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Last Active</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{formatDate(tenant.last_active_at)}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Plan Expires</Label>
                <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{formatDate(tenant.plan_expires_at)}</p>
              </div>
              {tenant.suspended_at && (
                <>
                  <div>
                    <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Suspended At</Label>
                    <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{formatDate(tenant.suspended_at)}</p>
                  </div>
                  {tenant.suspended_reason && (
                    <div>
                      <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">Suspension Reason</Label>
                      <p className="mt-1 text-sm text-gray-900 dark:text-gray-100">{tenant.suspended_reason}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

        </div>

      </div>
    </AdminLayout>
  )
}
