'use client'

export const dynamic = 'force-dynamic'

import { useCallback, useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  User as UserIcon,
  Mail,
  Phone,
  Building2,
  Shield,
  Calendar,
  Clock,
  Edit2,
  Loader2,
  AlertCircle,
  CheckCircle,
  UserX,
  UserCheck,
  ExternalLink,
} from 'lucide-react'

interface User {
  id: string
  _id?: string
  name: string
  email: string
  role: string
  status: 'active' | 'suspended' | 'inactive'
  createdAt: string
  lastLogin?: string
  department?: string
  phone?: string
}

function formatRelative(iso?: string): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '—'
  const diff = Date.now() - d.getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'Just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  const days = Math.floor(h / 24)
  if (days < 30) return `${days}d ago`
  return d.toLocaleDateString()
}

export default function UserDetailPage() {
  const router = useRouter()
  const params = useParams()
  const id = String(params?.id ?? '')

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [actionMsg, setActionMsg] = useState<{ kind: 'info' | 'error'; text: string } | null>(null)

  const fetchUser = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/tenant/users/${id}`, { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(
          body?.error?.message ?? body?.message ?? `Request failed (${res.status})`
        )
      }
      const payload = await res.json()
      const data = (payload?.data ?? payload) as User
      setUser(data)
    } catch (err: unknown) {
      const e = err as Error
      setError(e?.message ?? 'Failed to load user')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  const handleSuspend = async () => {
    if (!user) return
    if (!confirm(`Suspend ${user.name}? They will not be able to log in.`)) return
    setBusy(true)
    setActionMsg(null)
    try {
      const res = await fetch(`/api/tenant/users/${id}/suspend`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(
          body?.error?.message ?? body?.message ?? `Request failed (${res.status})`
        )
      }
      setActionMsg({ kind: 'info', text: 'User suspended' })
      await fetchUser()
    } catch (err: unknown) {
      const e = err as Error
      setActionMsg({ kind: 'error', text: e?.message ?? 'Failed to suspend user' })
    } finally {
      setBusy(false)
    }
  }

  const handleReactivate = async () => {
    if (!user) return
    setBusy(true)
    setActionMsg(null)
    try {
      const res = await fetch(`/api/tenant/users/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'active' }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(
          body?.error?.message ?? body?.message ?? `Request failed (${res.status})`
        )
      }
      setActionMsg({ kind: 'info', text: 'User reactivated' })
      await fetchUser()
    } catch (err: unknown) {
      const e = err as Error
      setActionMsg({ kind: 'error', text: e?.message ?? 'Failed to reactivate user' })
    } finally {
      setBusy(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
            Active
          </Badge>
        )
      case 'suspended':
        return (
          <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
            Suspended
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status || 'inactive'}</Badge>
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

  if (error || !user) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
          <div className="max-w-2xl mx-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 text-center">
            <AlertCircle className="h-10 w-10 text-orange-500 mx-auto mb-3" />
            <p className="font-semibold text-gray-900 dark:text-white mb-1">User unavailable</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{error ?? 'Not found'}</p>
            <div className="flex justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push('/tenant-admin/settings/users')}
              >
                Back to Users
              </Button>
              <Button variant="outline" size="sm" onClick={fetchUser}>
                Retry
              </Button>
            </div>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const isActive = user.status === 'active'

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push('/tenant-admin/settings/users')}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Users
        </Button>

        <div className="max-w-3xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex-shrink-0">
                <UserIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white truncate">
                  {user.name}
                </h1>
                <div className="mt-1">{getStatusBadge(user.status)}</div>
              </div>
            </div>
            <Button
              onClick={() => router.push(`/tenant-admin/settings/users/${id}/edit`)}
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
                  actionMsg.kind === 'info'
                    ? 'text-green-700 dark:text-green-300'
                    : 'text-red-700 dark:text-red-300'
                }`}
              >
                {actionMsg.text}
              </p>
            </div>
          )}

          {/* Details */}
          <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
            <h2 className="text-lg font-semibold mb-4">User Details</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                  <p className="text-gray-900 dark:text-white">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Role</p>
                  <Badge variant="outline" className="mt-0.5">
                    {user.role || 'n/a'}
                  </Badge>
                </div>
              </div>

              {user.department && (
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Department</p>
                    <p className="text-gray-900 dark:text-white">{user.department}</p>
                  </div>
                </div>
              )}

              {user.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                    <p className="text-gray-900 dark:text-white">{user.phone}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Member since</p>
                  <p className="text-gray-900 dark:text-white">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
                  </p>
                </div>
              </div>

              {user.lastLogin && (
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Last login</p>
                    <p className="text-gray-900 dark:text-white">{formatRelative(user.lastLogin)}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* HR link */}
          <div className="rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50/60 dark:bg-blue-900/10 p-6">
            <h2 className="text-base font-semibold text-blue-900 dark:text-blue-200 mb-2">
              Employment Details
            </h2>
            <p className="text-sm text-blue-700 dark:text-blue-300 mb-4">
              This is a system account. To view or edit employment details, visit HR Employee
              Management.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/employees')}
              className="border-blue-300 text-blue-700 hover:bg-blue-100 dark:border-blue-700 dark:text-blue-300 dark:hover:bg-blue-900/30"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View in HR
            </Button>
          </div>

          {/* Access control */}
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
                  <UserX className="h-5 w-5 mr-2" />
                  Suspend Access
                </>
              ) : (
                <>
                  <UserCheck className="h-5 w-5 mr-2" />
                  Reactivate Access
                </>
              )}
            </h2>
            {isActive ? (
              <>
                <p className="text-sm text-red-700 dark:text-red-300 mb-4">
                  Suspending {user.name} will block their ability to log in.
                </p>
                <Button
                  variant="outline"
                  onClick={handleSuspend}
                  disabled={busy}
                  className="text-red-600 border-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  {busy ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <UserX className="h-4 w-4 mr-2" />
                  )}
                  Suspend Access
                </Button>
              </>
            ) : (
              <>
                <p className="text-sm text-green-700 dark:text-green-300 mb-4">
                  Restore login access for {user.name}.
                </p>
                <Button
                  variant="outline"
                  onClick={handleReactivate}
                  disabled={busy}
                  className="text-green-600 border-green-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                >
                  {busy ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <UserCheck className="h-4 w-4 mr-2" />
                  )}
                  Reactivate Access
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
