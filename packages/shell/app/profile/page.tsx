'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  IdCard,
  Loader2,
  Mail,
  Phone,
  Shield,
  User,
} from 'lucide-react'
import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

type AnyRecord = Record<string, unknown>

function pickString(...values: unknown[]): string {
  for (const v of values) {
    if (typeof v === 'string' && v.trim()) return v.trim()
  }
  return ''
}

function formatDate(value: unknown): string {
  if (!value) return '—'
  const raw = typeof value === 'string' ? value : String(value)
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return raw
  return d.toLocaleDateString()
}

function toDeptLabel(value: unknown): string {
  if (!value) return ''
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'object') {
    const v = value as AnyRecord
    return pickString(v.name, v.departmentName, v.label, v.code)
  }
  return ''
}

export default function UserProfilePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [profile, setProfile] = useState<AnyRecord | null>(null)

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('/api/auth/me', {
          credentials: 'include',
          headers: { ...getBrowserApiHeaders() },
        })
        const body = (await res.json().catch(() => ({}))) as AnyRecord
        if (!res.ok) {
          throw new Error(pickString(body.message, body.error) || 'Failed to load profile')
        }
        const user = (body.data as AnyRecord) || body
        if (!cancelled) setProfile(user)
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load profile')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [])

  const info = useMemo(() => {
    const u = profile || {}
    const department = toDeptLabel(u.department) || toDeptLabel(u.departmentRef) || pickString(u.departmentName, u.dept)
    const storeValue = u.store
    const storeName =
      toDeptLabel(storeValue) ||
      (typeof storeValue === 'object' && storeValue
        ? pickString((storeValue as AnyRecord).name, (storeValue as AnyRecord).storeName)
        : '') ||
      pickString(u.storeName)

    return {
      fullName: pickString(u.name, u.fullName, u.employeeName, u.username) || '—',
      email: pickString(u.email) || '—',
      phone: pickString(u.phone, u.mobile, u.mobileNumber, u.contactNumber) || '—',
      role: pickString(u.role, u.userRole) || 'employee',
      employeeId: pickString(u.employeeId, u.employee_id) || '—',
      userId: pickString(u.id, u.userId, u._id, u.authUserId) || '—',
      designation: pickString(u.designation, u.jobTitle, u.title) || '—',
      department: department || '—',
      store: storeName || '—',
      joiningDate: formatDate((u.joiningDate as unknown) || (u.joining_date as unknown) || (u.createdAt as unknown)),
      manager: pickString(
        (u.manager as AnyRecord | undefined)?.name,
        u.reportingManagerName,
        u.managerName
      ) || '—',
    }
  }, [profile])

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-6 p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-slate-100">Employee Profile</h1>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Your account, employment and organization details.
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <Card>
            <CardContent className="py-10 flex items-center justify-center gap-2 text-gray-600 dark:text-slate-300">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading profile...
            </CardContent>
          </Card>
        ) : null}

        {error ? (
          <Card>
            <CardContent className="py-8 text-red-600 dark:text-red-400">{error}</CardContent>
          </Card>
        ) : null}

        {!loading && !error ? (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
                <CardDescription>Basic identity and contact details.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Full name</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100">{info.fullName}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Email</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100 flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {info.email}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Phone</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100 flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    {info.phone}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Role</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100 flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    {info.role}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <IdCard className="h-5 w-5" />
                  Employment Details
                </CardTitle>
                <CardDescription>Employee and reporting details.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Employee ID</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100">{info.employeeId}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">User ID</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100">{info.userId}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Designation</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100">{info.designation}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Reporting manager</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100">{info.manager}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Joining date</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100 flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    {info.joiningDate}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Organization Details
                </CardTitle>
                <CardDescription>Department and location mapping.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Department</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100">{info.department}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">Store / Branch</p>
                  <p className="font-medium text-gray-900 dark:text-slate-100">{info.store}</p>
                </div>
              </CardContent>
            </Card>
          </>
        ) : null}
      </div>
    </Layout>
  )
}
