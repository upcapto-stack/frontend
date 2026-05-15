'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import {
  Search,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Eye,
  MessageSquare,
  RefreshCw,
  AlertCircle,
  User,
  Building2,
  Clock,
  ArrowLeft,
  Loader2
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { fetchHrLeavesList } from '@/core/api'


interface PendingApplication {
  id: string
  employee: string
  employeeId: string
  department: string
  store?: string
  type: string
  dates: string
  days: number
  appliedDate: string
  priority: 'urgent' | 'normal' | 'low'
}

function mapLeaveToApplication(raw: any): PendingApplication {
  const applied = raw.submittedAt || raw.appliedDate || raw.createdAt || raw.appliedOn
  const appliedDate = applied ? new Date(applied).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : 'N/A'
  const start = raw.startDate || raw.fromDate
  const end = raw.endDate || raw.toDate
  const dates = start && end
    ? `${new Date(start).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' })} - ${new Date(end).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}`
    : 'N/A'
  const daysPending = applied ? Math.floor((Date.now() - new Date(applied).getTime()) / (1000 * 60 * 60 * 24)) : 0
  const priority: 'urgent' | 'normal' | 'low' = daysPending > 2 ? 'urgent' : daysPending > 1 ? 'normal' : 'low'
  return {
    id: raw.request_id || raw.id || raw._id || '',
    employee: raw.employeeName || raw.employee?.name || raw.employee?.fullName || raw.employeeId || 'Unknown',
    employeeId: raw.employeeId || raw.employee_id || '',
    department: toDeptValue(raw.department) || toDeptValue(raw.departmentName) || '—',
    store: raw.store || raw.storeName,
    type: raw.leaveType || raw.type || raw.leave_type || '—',
    dates,
    days: raw.totalDays ?? raw.days ?? 0,
    appliedDate,
    priority
  }
}

export default function HRPendingApprovalsPage() {
  const router = useRouter()
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [applications, setApplications] = useState<PendingApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPending = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const params: Record<string, string | number> = { status: 'Pending', limit: 100, page: 1 }
      if (typeFilter !== 'all') params.leaveType = typeFilter
      const res = { data: await fetchHrLeavesList(params as any) } as any
      const data = res?.data ?? res
      const list = Array.isArray(data) ? data : (data?.data ?? [])
      setApplications(list.map(mapLeaveToApplication))
    } catch (e: any) {
      setError(e?.message ?? 'Failed to load pending requests')
      setApplications([])
    } finally {
      setLoading(false)
    }
  }, [typeFilter])

  useEffect(() => {
    fetchPending()
  }, [fetchPending])

  const toggleRow = (id: string) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    )
  }

  const toggleAll = () => {
    if (selectedRows.length === applications.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(applications.map(a => a.id))
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch(priority) {
      case 'urgent':
        return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: '🔴', label: 'Urgent' }
      case 'normal':
        return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: '🟡', label: 'Normal' }
      case 'low':
        return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: '🟢', label: 'Low' }
      default:
        return { bg: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200', icon: '', label: priority }
    }
  }

  return (
    <Layout title="Pending Approvals" subtitle="Review and approve leave applications">
      <div className="space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Pending Approvals</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => fetchPending()} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <RefreshCw className="h-4 w-4 mr-2" />}
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            {selectedRows.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => router.push('/hr/leave/bulk-approve')}>
                Bulk Actions ({selectedRows.length})
              </Button>
            )}
          </div>
        </div>

        {/* Filters */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters & Search
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by employee name, ID, department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Department</Label>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Leave Type</Label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="EL">Earned Leave</SelectItem>
                    <SelectItem value="CL">Casual Leave</SelectItem>
                    <SelectItem value="SL">Sick Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Store</Label>
                <Select value="all">
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Stores</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Priority</Label>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
              <Button variant="ghost" size="sm" onClick={() => {
                setSearchTerm('')
                setDepartmentFilter('all')
                setTypeFilter('all')
                setPriorityFilter('all')
              }}>
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {error && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0" />
            <span className="text-sm text-red-700 dark:text-red-300">{error}</span>
            <Button variant="outline" size="sm" onClick={() => fetchPending()} className="ml-auto">Retry</Button>
          </div>
        )}

        {/* Applications Table */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Pending Applications ({applications.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-12 text-gray-600 dark:text-gray-400">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span>Loading pending requests...</span>
              </div>
            ) : (
            <>
            {selectedRows.length > 0 && (
              <div className="px-6 py-4 bg-blue-50 dark:bg-blue-900/20 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <span className="text-sm text-blue-900 dark:text-blue-100">
                  {selectedRows.length} application(s) selected
                </span>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve Selected
                  </Button>
                  <Button size="sm" variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject Selected
                  </Button>
                </div>
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="px-6 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={selectedRows.length === applications.length}
                        onChange={toggleAll}
                        className="rounded border-gray-300"
                      />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Employee</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Dates</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Days</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Applied</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Priority</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {!loading && applications.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                        No pending leave requests.
                      </td>
                    </tr>
                  ) : (
                  applications.map((app) => {
                    const priority = getPriorityBadge(app.priority)
                    return (
                      <tr key={app.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedRows.includes(app.id)}
                            onChange={() => toggleRow(app.id)}
                            className="rounded border-gray-300"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                              <User className="h-5 w-5 text-white" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">{app.employee}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{app.employeeId}</div>
                              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                                <Building2 className="h-3 w-3 mr-1" />
                                {toDeptValue(app.department)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{app.type}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{app.dates}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-600 dark:text-blue-400">{app.days}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{app.appliedDate}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge className={`${priority.bg} border-0`}>
                            {priority.icon} {priority.label}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-green-600 hover:text-green-700"
                              onClick={() => router.push(`/hr/leave/approve/${app.id}`)}
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                            >
                              <XCircle className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/hr/leave/approve/${app.id}`)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400">
              Showing 1-{applications.length} of {applications.length} pending applications
            </div>
            </>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

