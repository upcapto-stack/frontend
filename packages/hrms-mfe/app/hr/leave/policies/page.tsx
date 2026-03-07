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

const DEFAULT_LEAVE_TYPES: LeaveType[] = [
  { id: '1', code: 'EL', name: 'Earned Leave', icon: Plane, annualAllocation: 20, accrual: 'Monthly 1.5/day', carryForward: 30, maxContinuous: 15, active: true },
  { id: '2', code: 'CL', name: 'Casual Leave', icon: Heart, annualAllocation: 10, accrual: 'Annual Fixed', carryForward: 0, maxContinuous: 5, active: true },
  { id: '3', code: 'SL', name: 'Sick Leave', icon: AlertCircle, annualAllocation: 10, accrual: 'Annual Fixed', carryForward: 0, maxContinuous: 3, active: true },
  { id: '4', code: 'CO', name: 'Comp Off', icon: Gift, annualAllocation: 5, accrual: 'Earned', carryForward: 0, maxContinuous: 2, active: true }
]

export default function LeavePoliciesPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('types')
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>(DEFAULT_LEAVE_TYPES)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    apiClient.get('/api/hr/policies/leave').then((res) => {
      if (cancelled) return
      const body = (res as { data?: unknown }).data
      const data = (body && typeof body === 'object' && (body as any).data != null) ? (body as any).data : body
      const types = (data as { leaveTypes?: LeaveType[]; leave_types?: unknown[] })?.leaveTypes ?? (data as any)?.leave_types
      if (Array.isArray(types) && types.length > 0) {
        setLeaveTypes(types.map((t: any) => ({
          id: t.id ?? t._id ?? '',
          code: t.code ?? t.leave_code ?? '',
          name: t.name ?? t.leave_name ?? t.leaveType ?? '',
          icon: Plane,
          annualAllocation: t.annualAllocation ?? t.annual_allocation ?? 0,
          accrual: t.accrual ?? 'Annual Fixed',
          carryForward: t.carryForward ?? t.carry_forward ?? 0,
          maxContinuous: t.maxContinuous ?? t.max_continuous ?? 0,
          active: t.active !== false
        })))
      }
    }).catch(() => {}).finally(() => { if (!cancelled) setLoading(false) })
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
                  <Button size="sm" onClick={() => router.push('/hr/leave/policies/types/new')}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Leave Type
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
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
                      {leaveTypes.map((type) => {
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
                      })}
                    </tbody>
                  </table>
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

