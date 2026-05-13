'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Building2,
  MapPin,
  Phone,
  Mail,
  Edit2,
  Loader2,
  AlertCircle,
  CheckCircle,
  Calendar,
  AlertTriangle,
} from 'lucide-react'

interface Branch {
  id: string
  _id?: string
  name: string
  address: string
  city: string
  state: string
  country: string
  phone?: string
  email?: string
  status: 'active' | 'inactive'
  createdAt: string
}

export default function BranchDetailPage() {
  const router = useRouter()
  const params = useParams()
  const id = String(params?.id ?? '')

  const [branch, setBranch] = useState<Branch | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [busy, setBusy] = useState(false)
  const [actionMsg, setActionMsg] = useState<{ kind: 'info' | 'error'; text: string } | null>(null)

  const fetchBranch = useCallback(async () => {
    if (!id) return
    try {
      setLoading(true)
      setError(null)
      const res = await fetch(`/api/tenant/branches/${id}`, { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = await res.json()
      const data = (payload?.data ?? payload) as Branch
      setBranch(data)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setError(e?.error?.message ?? 'Failed to load branch')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => { fetchBranch() }, [fetchBranch])

  const handleDeactivate = async () => {
    if (!branch) return
    if (!confirm(`Are you sure? This will deactivate "${branch.name}".`)) return
    setBusy(true)
    setActionMsg(null)
    try {
      const res = await fetch(`/api/tenant/branches/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      router.push('/tenant-admin/settings/branches')
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setActionMsg({ kind: 'error', text: e?.error?.message ?? 'Failed to deactivate branch' })
    } finally {
      setBusy(false)
    }
  }

  const handleReactivate = async () => {
    if (!branch) return
    setBusy(true)
    setActionMsg(null)
    try {
      const res = await fetch(`/api/tenant/branches/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'active' }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      setActionMsg({ kind: 'info', text: 'Branch reactivated.' })
      await fetchBranch()
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setActionMsg({ kind: 'error', text: e?.error?.message ?? 'Failed to reactivate branch' })
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        </div>
      </AdminLayout>
    )
  }

  if (error || !branch) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          <div className="max-w-2xl mx-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 text-center">
            <AlertCircle className="h-10 w-10 text-orange-500 mx-auto mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">Branch unavailable</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error ?? 'Not found'}</p>
            <div className="flex justify-center gap-2">
              <Button variant="outline" size="sm" onClick={() => router.push('/tenant-admin/settings/branches')}>
                Back to Branches
              </Button>
              <Button variant="outline" size="sm" onClick={fetchBranch}>
                Retry
              </Button>
            </div>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const isActive = branch.status === 'active'

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push('/tenant-admin/settings/branches')}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Branches
        </Button>

        <div className="max-w-3xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg flex-shrink-0">
                <Building2 className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white truncate">{branch.name}</h1>
                <div className="mt-1">
                  <Badge
                    className={
                      isActive
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                    }
                  >
                    {isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
            </div>
            <Button
              onClick={() => router.push(`/tenant-admin/settings/branches/${id}/edit`)}
              className="flex-shrink-0"
            >
              <Edit2 className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </div>

          {actionMsg && (
            <div
              className={`flex items-start gap-2 p-3 rounded-md border ${
                actionMsg.kind === 'info'
                  ? 'border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800'
                  : 'border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800'
              }`}
            >
              {actionMsg.kind === 'info' ? (
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
              )}
              <p
                className={`text-sm ${
                  actionMsg.kind === 'info' ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'
                }`}
              >
                {actionMsg.text}
              </p>
            </div>
          )}

          {/* Details */}
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
            <h2 className="text-lg font-semibold mb-4">Branch Details</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Address</p>
                  <p className="text-gray-900 dark:text-white">{branch.address}</p>
                  <p className="text-gray-700 dark:text-gray-300">
                    {branch.city}, {branch.state}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{branch.country}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                  <p className="text-gray-900 dark:text-white">{branch.phone || '—'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                  <p className="text-gray-900 dark:text-white">{branch.email || '—'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Created</p>
                  <p className="text-gray-900 dark:text-white">
                    {branch.createdAt ? new Date(branch.createdAt).toLocaleDateString() : '—'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Danger zone */}
          <div
            className={`rounded-lg border ${
              isActive
                ? 'border-red-200 dark:border-red-800 bg-red-50/40 dark:bg-red-900/10'
                : 'border-green-200 dark:border-green-800 bg-green-50/40 dark:bg-green-900/10'
            } p-6`}
          >
            <h2
              className={`text-lg font-semibold flex items-center mb-3 ${
                isActive ? 'text-red-900 dark:text-red-200' : 'text-green-900 dark:text-green-200'
              }`}
            >
              {isActive ? (
                <>
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Danger Zone
                </>
              ) : (
                <>
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Reactivate
                </>
              )}
            </h2>
            {isActive ? (
              <>
                <p className="text-sm text-red-700 dark:text-red-300 mb-4">
                  Deactivating this branch will hide it from active operations.
                </p>
                <Button
                  variant="outline"
                  onClick={handleDeactivate}
                  disabled={busy}
                  className="text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  {busy ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                  Deactivate Branch
                </Button>
              </>
            ) : (
              <>
                <p className="text-sm text-green-700 dark:text-green-300 mb-4">
                  Reactivate this branch to make it visible in active operations again.
                </p>
                <Button
                  variant="outline"
                  onClick={handleReactivate}
                  disabled={busy}
                  className="text-green-600 border-green-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                >
                  {busy ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                  Reactivate Branch
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
