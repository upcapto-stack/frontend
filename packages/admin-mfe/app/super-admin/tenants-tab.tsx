'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Building2, Users, Search, Plus, RefreshCw, Loader2, AlertTriangle, Eye,
  Pause, Play, Trash2, ChevronLeft, ChevronRight, CheckCircle, Clock, Ban, Activity,
} from 'lucide-react'
import { getTenants, suspendTenant, activateTenant, deleteTenant } from '@/lib/api/super-admin-api'
import type { Tenant, Pagination } from '@/lib/api/super-admin.types'

type StatusFilter = 'all' | 'active' | 'suspended' | 'trial' | 'churned'
type PlanFilter = 'all' | 'starter' | 'professional' | 'enterprise'

function statusBadge(status: Tenant['status']): { variant: 'default' | 'secondary' | 'destructive' | 'outline'; icon: typeof CheckCircle } {
  switch (status) {
    case 'active': return { variant: 'default', icon: CheckCircle }
    case 'trial': return { variant: 'secondary', icon: Clock }
    case 'suspended': return { variant: 'destructive', icon: Ban }
    case 'churned': return { variant: 'outline', icon: Activity }
  }
}

function planBadgeClass(plan: string | undefined): string {
  switch ((plan ?? '').toLowerCase()) {
    case 'starter': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
    case 'professional': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
    case 'enterprise': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400'
    case 'trial': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  }
}

function formatDate(iso: string | null): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
}

const PER_PAGE = 20

/**
 * Tenant IDs may come back as `_id` (Mongo), `tenantId` (registry service),
 * or `id` (some normalised responses) depending on which backend path served
 * the data. Falls back to `slug` so the [companyId] route segment always
 * gets a non-empty value — backend's /tenants/:id typically resolves by any
 * of these.
 */
function getTenantId(t: Tenant): string {
  // Backend `/api/tenants` ships `id` (Mongo ObjectId), no `_id` / `tenantId`
  // / `slug`. Other backend paths may ship `tenantId` or `_id`. Try in the
  // order most likely to be present today, falling back to legacy fields.
  return t.id || t.tenantId || t.slug || t._id || ''
}

export default function TenantsTab() {
  const router = useRouter()

  const [tenants, setTenants] = useState<Tenant[]>([])
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [planFilter, setPlanFilter] = useState<PlanFilter>('all')
  const [page, setPage] = useState(1)

  const [busyId, setBusyId] = useState<string | null>(null)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm), 300)
    return () => clearTimeout(t)
  }, [searchTerm])

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await getTenants({
        page,
        per_page: PER_PAGE,
        search: debouncedSearch || undefined,
        status: statusFilter === 'all' ? undefined : statusFilter,
        plan_type: planFilter === 'all' ? undefined : planFilter,
      })
      setTenants(Array.isArray(res?.data) ? res.data : [])
      setPagination(res?.pagination ?? null)
      // summary is computed client-side from `tenants` (see summaryCards below),
      // so we no longer read res.summary directly.
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load tenants')
    } finally {
      setLoading(false)
    }
  }, [page, debouncedSearch, statusFilter, planFilter])

  useEffect(() => { fetchData() }, [fetchData])

  useEffect(() => { setPage(1) }, [debouncedSearch, statusFilter, planFilter])

  const handleAdd = () => router.push('/platform/companies/new')
  const handleView = (t: Tenant) => {
    const id = getTenantId(t)
    if (!id) {
      window.alert(`Cannot open tenant detail — no identifier on "${t.name}"`)
      return
    }
    router.push(`/platform/companies/${encodeURIComponent(id)}/overview`)
  }

  const handleSuspend = async (t: Tenant) => {
    const reason = window.prompt(`Reason for suspending "${t.name}"?`)
    if (!reason) return
    const id = getTenantId(t)
    try {
      setBusyId(id)
      await suspendTenant(id, reason)
      await fetchData()
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      window.alert(e?.error?.message ?? 'Failed to suspend tenant')
    } finally {
      setBusyId(null)
    }
  }

  const handleActivate = async (t: Tenant) => {
    const id = getTenantId(t)
    try {
      setBusyId(id)
      await activateTenant(id)
      await fetchData()
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      window.alert(e?.error?.message ?? 'Failed to activate tenant')
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (t: Tenant) => {
    if (!window.confirm(`Delete tenant "${t.name}"? This cannot be undone.`)) return
    const id = getTenantId(t)
    try {
      setBusyId(id)
      await deleteTenant(id)
      await fetchData()
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      window.alert(e?.error?.message ?? 'Failed to delete tenant')
    } finally {
      setBusyId(null)
    }
  }

  // Stats computed client-side from the current tenants array.
  // Note: with pagination this only reflects the current page — the BFF
  // doesn't ship a `summary` field for full-result counts. When the
  // backend exposes a tenants/stats endpoint we can re-introduce server
  // counts; until then, paginated breakdowns are an acceptable tradeoff.
  const computedTotal = pagination?.total ?? tenants.length
  const computedActive = tenants.filter(t => t.status === 'active').length
  const computedTrial = tenants.filter(t => t.status === 'trial').length
  const computedSuspended = tenants.filter(t => t.status === 'suspended').length

  const summaryCards = [
    { label: 'Total Tenants', value: computedTotal, icon: Building2, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/20' },
    { label: 'Active', value: computedActive, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/20' },
    { label: 'Trial', value: computedTrial, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/20' },
    { label: 'Suspended', value: computedSuspended, icon: Ban, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/20' },
  ]

  return (
    <div className="space-y-6">

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((c, i) => {
          const Icon = c.icon
          return (
            <Card key={i} className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">{c.label}</CardTitle>
                <div className={`${c.bg} p-2 rounded-lg`}>
                  <Icon className={`h-4 w-4 ${c.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${c.color}`}>{c.value.toLocaleString('en-IN')}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Controls */}
      <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-sm"
              >
                <option value="all">All status</option>
                <option value="active">Active</option>
                <option value="trial">Trial</option>
                <option value="suspended">Suspended</option>
                <option value="churned">Churned</option>
              </select>
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value as PlanFilter)}
                className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-sm"
              >
                <option value="all">All plans</option>
                <option value="starter">Starter</option>
                <option value="professional">Professional</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={fetchData} disabled={loading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button onClick={handleAdd} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Tenant
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building2 className="h-5 w-5 mr-2 text-blue-500" />
            Tenants
          </CardTitle>
          <CardDescription>
            {pagination ? `Showing ${tenants.length} of ${pagination.total ?? 0}` : 'Loading…'}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {loading && tenants.length === 0 ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <AlertTriangle className="h-10 w-10 text-orange-500 mx-auto mb-3" />
                <p className="text-gray-900 dark:text-white font-semibold mb-1">Failed to load tenants</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error}</p>
                <Button variant="outline" size="sm" onClick={fetchData}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              </div>
            </div>
          ) : tenants.length === 0 ? (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-900 dark:text-white font-semibold mb-1">No tenants found</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {debouncedSearch || statusFilter !== 'all' || planFilter !== 'all'
                    ? 'Try adjusting your filters.'
                    : 'Create the first tenant to get started.'}
                </p>
                <Button onClick={handleAdd}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tenant
                </Button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Tenant</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Plan</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Users</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Stores</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Owner</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Last Active</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {tenants.map((t, idx) => {
                    const sb = statusBadge(t.status)
                    const StatusIcon = sb.icon
                    const tid = getTenantId(t)
                    const isBusy = busyId === tid
                    return (
                      <tr key={tid || `tenant-${idx}`} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                              {t.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-gray-900 dark:text-white truncate">{t.name}</div>
                              <div className="text-xs text-gray-500 truncate">{t.slug}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={sb.variant} className="capitalize">
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {t.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={`${planBadgeClass(t.plan_type ?? t.plan)} capitalize`}>
                            {t.plan_type ?? t.plan ?? '—'}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1 text-gray-900 dark:text-white">
                            <Users className="h-3 w-3 text-gray-400" />
                            {(t.user_count ?? t.users ?? 0).toLocaleString('en-IN')} / {(t.max_users ?? 0).toLocaleString('en-IN')}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-900 dark:text-white">
                          {(() => {
                            const tx = t as unknown as { active_store_count?: number; max_stores_allowed?: number }
                            if (typeof tx.active_store_count === 'number' && typeof tx.max_stores_allowed === 'number') {
                              return `${tx.active_store_count} / ${tx.max_stores_allowed}`
                            }
                            return '—'
                          })()}
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300 truncate max-w-[200px]">
                          {t.owner_email ?? t.contact_email ?? '—'}
                        </td>
                        <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                          {formatDate(t.last_active_at ?? t.lastActive ?? null)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1">
                            <Button size="sm" variant="outline" onClick={() => handleView(t)} disabled={isBusy} title="View details">
                              <Eye className="h-3 w-3" />
                            </Button>
                            {t.status === 'suspended' ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleActivate(t)}
                                disabled={isBusy}
                                title="Activate"
                                className="text-green-600 hover:text-green-700"
                              >
                                {isBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3" />}
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleSuspend(t)}
                                disabled={isBusy || t.status === 'churned'}
                                title="Suspend"
                                className="text-amber-600 hover:text-amber-700"
                              >
                                {isBusy ? <Loader2 className="h-3 w-3 animate-spin" /> : <Pause className="h-3 w-3" />}
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDelete(t)}
                              disabled={isBusy}
                              title="Delete"
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {pagination && pagination.total_pages > 1 && (
        <Card className="bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Page {pagination.page ?? 1} of {pagination.total_pages ?? 1} · {(pagination.total ?? 0).toLocaleString('en-IN')} total
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1 || loading}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(pagination.total_pages, p + 1))}
                  disabled={page >= pagination.total_pages || loading}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

    </div>
  )
}
