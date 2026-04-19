'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@etelios/shared'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { 
  Settings,
  Save,
  Download,
  Plus,
  Edit,
  Eye,
  Plane,
  Heart,
  AlertCircle,
  Gift,
  Trash2,
  ArrowLeft
} from 'lucide-react'

const ICON_MAP: Record<string, any> = {
  plane: Plane,
  heart: Heart,
  alert: AlertCircle,
  gift: Gift,
  default: Plane
}

interface LeaveType {
  id: string
  code: string
  name: string
  icon: any
  annualAllocation: number
  accrual: string
  carryForward: number
  maxContinuous: number
  active: boolean
}

function mapBackendToLeaveType(t: Record<string, unknown>): LeaveType {
  const code = (t.code ?? t.leave_code ?? '') as string
  const iconKey = (t.icon ?? code?.toLowerCase()?.slice(0, 1) ?? 'default') as string
  return {
    id: String(t.id ?? t._id ?? ''),
    code: (code || (t.leave_code as string)) ?? '',
    name: (t.name ?? t.leave_name ?? t.leaveType ?? '') as string,
    icon: ICON_MAP[iconKey] ?? Plane,
    annualAllocation: Number(t.annualAllocation ?? t.annual_allocation ?? 0),
    accrual: (t.accrual as string) ?? 'Annual Fixed',
    carryForward: Number(t.carryForward ?? t.carry_forward ?? 0),
    maxContinuous: Number(t.maxContinuous ?? t.max_continuous ?? 0),
    active: t.active !== false
  }
}

export default function LeavePoliciesPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('types')
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [debugResponse, setDebugResponse] = useState<unknown>(null)

  useEffect(() => {
    let cancelled = false
    setError(null)
    setDebugResponse(null)
    apiClient
      .get('/api/hr/policies/leave')
      .then((res) => {
        if (cancelled) return
        const body = (res as { data?: unknown }).data
        const data = (body && typeof body === 'object' && (body as Record<string, unknown>).data != null)
          ? (body as Record<string, unknown>).data
          : body
        if (process.env.NODE_ENV === 'development' && data !== undefined) {
          setDebugResponse(data)
        }
        const raw = data as Record<string, unknown> | unknown[] | null | undefined
        let types: unknown[] | undefined
        if (Array.isArray(raw)) {
          types = raw
        } else if (raw && typeof raw === 'object') {
          types = (raw.leaveTypes ?? raw.leave_types) as unknown[] | undefined
        }
        if (Array.isArray(types)) {
          setLeaveTypes(types.map((t) => mapBackendToLeaveType((t as Record<string, unknown>) ?? {})))
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err?.message ?? 'Failed to load leave policies from backend.')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  return (
    <Layout title="Leave Policy Settings" subtitle="Configure leave types and policies">
      <div className="space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Settings className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">⚙️ Leave Policy Settings</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Policy
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="p-0">
            <div className="flex border-b border-gray-200 dark:border-gray-700">
              {['types', 'workflow', 'blackout', 'holidays', 'notifications'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                  }`}
                >
                  {tab === 'types' && 'Leave Types'}
                  {tab === 'workflow' && 'Workflow'}
                  {tab === 'blackout' && 'Blackout Dates'}
                  {tab === 'holidays' && 'Holiday Calendar'}
                  {tab === 'notifications' && 'Notifications'}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Leave Types */}
        {activeTab === 'types' && (
          <div className="space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">LEAVE TYPES LIST</CardTitle>
                  <Button size="sm" onClick={() => router.push('/hr/leave/policies/types/new/edit')}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Leave Type
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  {loading ? (
                    <div className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                      Loading leave policies from backend…
                    </div>
                  ) : error ? (
                    <div className="px-6 py-12 text-center">
                      <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Ensure backend is running and /api/hr/policies/leave returns leave types.</p>
                    </div>
                  ) : (
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-900/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Type</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Code</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Annual Alloc</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Accrual</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Carry Forward</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Max Continuous</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {leaveTypes.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-8 text-center">
                            <p className="text-gray-500 dark:text-gray-400 mb-2">
                              No leave types from backend. Add types via &quot;Add New Leave Type&quot; or configure the backend to return <code className="text-xs bg-gray-100 dark:bg-gray-700 px-1 rounded">leaveTypes</code> from GET /api/hr/policies/leave.
                            </p>
                            {process.env.NODE_ENV === 'development' && debugResponse !== null && (
                              <details className="mt-4 text-left max-w-2xl mx-auto">
                                <summary className="text-sm font-medium text-blue-600 dark:text-blue-400 cursor-pointer">
                                  Backend response (debug) — click to see what API returned
                                </summary>
                                <pre className="mt-2 p-3 bg-gray-100 dark:bg-gray-900 rounded text-xs overflow-auto max-h-48">
                                  {JSON.stringify(debugResponse, null, 2)}
                                </pre>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                  Backend should return <code>leaveTypes</code> or <code>leave_types</code> array, or the route proxy may be failing (check terminal logs).
                                </p>
                              </details>
                            )}
                          </td>
                        </tr>
                      ) : (
                        leaveTypes.map((type) => {
                          const Icon = type.icon
                          return (
                            <tr key={type.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                  <Icon className="h-5 w-5 text-blue-600" />
                                  <span className="text-sm font-medium text-gray-900 dark:text-white">{type.name}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{type.code}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{type.annualAllocation} days</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{type.accrual}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{type.carryForward} days</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{type.maxContinuous} days</td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <div className="flex items-center justify-end gap-2">
                                  <Button variant="ghost" size="sm" onClick={() => router.push(`/hr/leave/policies/types/${type.id}/edit`)}>
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          )
                        })
                      )}
                    </tbody>
                  </table>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* General Settings */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">GENERAL SETTINGS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="min-notice" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="min-notice" className="text-gray-700 dark:text-gray-300">Require minimum notice period</Label>
                  <Input type="number" defaultValue={3} className="w-20 ml-4" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">days</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="half-day" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="half-day" className="text-gray-700 dark:text-gray-300">Allow half-day leaves</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="negative-balance" className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="negative-balance" className="text-gray-700 dark:text-gray-300">Allow negative balance</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="attachment-sick" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="attachment-sick" className="text-gray-700 dark:text-gray-300">Require attachment for sick leave &gt; 3 days</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="auto-approve" className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="auto-approve" className="text-gray-700 dark:text-gray-300">Auto-approve leave &lt; 2 days</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="allow-cancel" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="allow-cancel" className="text-gray-700 dark:text-gray-300">Allow leave cancellation after approval</Label>
                  <Input type="number" defaultValue={1} className="w-20 ml-4" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">day before start date</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="enable-encashment" className="h-4 w-4 text-blue-600 rounded" />
                  <Label htmlFor="enable-encashment" className="text-gray-700 dark:text-gray-300">Enable leave encashment</Label>
                  <Input type="number" defaultValue={10} className="w-20 ml-4" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">days per year</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Workflow Tab Placeholder */}
        {activeTab === 'workflow' && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Button onClick={() => router.push('/hr/leave/workflow')}>
                Configure Approval Workflow
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Holidays Tab Placeholder */}
        {activeTab === 'holidays' && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Button onClick={() => router.push('/hr/leave/holidays')}>
                Manage Holiday Calendar
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Notifications Tab Placeholder */}
        {activeTab === 'notifications' && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="pt-6">
              <Button onClick={() => router.push('/hr/leave/notifications')}>
                Configure Notifications
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  )
}

