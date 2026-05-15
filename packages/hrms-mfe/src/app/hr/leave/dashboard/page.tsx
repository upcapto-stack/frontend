'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { LeaveStats, UrgentApproval } from '@/core/api'
import { useHrLeaveDashboardQuery } from '@/core/hooks'
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Calendar,
  FileText,
  Users,
  AlertTriangle,
  TrendingUp,
  Settings,
  Download,
  BarChart3,
  Bell,
  Search,
  Filter,
  FolderTree,
  Workflow,
  Gavel,
  Edit,
  Loader2
} from 'lucide-react'

const defaultStats: LeaveStats = {
  pendingApprovals: 0,
  approvedToday: 0,
  rejectedToday: 0,
  thisMonthApplications: 0,
  totalApplications: 0,
  onLeaveCurrently: 0,
  expiringBalance: 0,
  avgDaysPerEmployee: 0,
}

export default function HRLeaveDashboard() {
  const router = useRouter()
  const { data, isPending: loading, refetch } = useHrLeaveDashboardQuery()
  const stats = useMemo(() => data?.stats ?? defaultStats, [data?.stats])
  const urgentApprovals = useMemo(() => data?.urgentApprovals ?? [], [data?.urgentApprovals])

  return (
    <Layout title="HR Leave Management" subtitle="Manage all employee leave requests and approvals">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">HR Leave Management</h1>
            {loading && <Loader2 className="h-5 w-5 animate-spin text-gray-400" />}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => router.push('/hr/leave/policies')}>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button variant="outline" onClick={() => router.push('/hr/leave/reports')}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
            </Button>
            <Button variant="outline" onClick={() => router.push('/hr/leave/reports')}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" onClick={() => void refetch()} disabled={loading}>
              {loading ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Search className="h-4 w-4 mr-2" />
              )}
              Refresh
            </Button>
          </div>
        </div>

        {/* Overview Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">⏳ Pending Approvals</p>
                  <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100 mt-1">{stats.pendingApprovals}</p>
                </div>
                <Clock className="h-10 w-10 text-yellow-600 dark:text-yellow-400 opacity-50" />
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => router.push('/hr/leave/pending')}>View All</Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600 dark:text-green-400">✅ Approved Today</p>
                  <p className="text-3xl font-bold text-green-900 dark:text-green-100 mt-1">{stats.approvedToday}</p>
                </div>
                <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400 opacity-50" />
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => router.push('/hr/leave/reports')}>View All</Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600 dark:text-red-400">❌ Rejected Today</p>
                  <p className="text-3xl font-bold text-red-900 dark:text-red-100 mt-1">{stats.rejectedToday}</p>
                </div>
                <XCircle className="h-10 w-10 text-red-600 dark:text-red-400 opacity-50" />
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => router.push('/hr/leave/reports')}>View All</Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">📅 This Month</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-1">{stats.thisMonthApplications}</p>
                </div>
                <Calendar className="h-10 w-10 text-blue-600 dark:text-blue-400 opacity-50" />
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => router.push('/hr/leave/pending')}>View All</Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">📊 Total Applications</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.totalApplications}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">This Month</p>
                </div>
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => router.push('/hr/leave/reports')}>View Details</Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">On Leave Currently</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.onLeaveCurrently}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Active now</p>
                </div>
                <Users className="h-8 w-8 text-gray-400" />
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => router.push('/hr/leave/pending')}>View List</Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">⚠️ Expiring Balance</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.expiringBalance}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">(30 days)</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-yellow-500" />
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => router.push('/hr/leave/reports')}>View Details</Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">📈 Avg Days</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.avgDaysPerEmployee}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Per Employee</p>
                </div>
                <TrendingUp className="h-8 w-8 text-gray-400" />
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full" onClick={() => router.push('/hr/leave/reports')}>Analytics</Button>
            </CardContent>
          </Card>
        </div>

        {/* Urgent Approvals */}
        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-red-900 dark:text-red-100 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              ⚠️ URGENT APPROVALS REQUIRED ({urgentApprovals.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Loading urgent approvals...</span>
              </div>
            ) : urgentApprovals.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600 dark:text-gray-400">No urgent approvals pending</p>
              </div>
            ) : (
              <div className="space-y-3">
                {urgentApprovals.map((approval) => (
                  <div key={approval.id} className="bg-white dark:bg-gray-800 border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400">🔴 URGENT</Badge>
                          <span className="text-base font-semibold text-gray-900 dark:text-white">{approval.employee}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                          Leave Type: {approval.leaveType} | Dates: {approval.dates} ({approval.days} days)
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          Applied: {approval.appliedDate} | Days Pending: {approval.daysPending} {approval.daysPending === 1 ? 'day' : 'days'}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => router.push(`/hr/leave/approve/${approval.id}`)}
                        >
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-red-300 text-red-600 hover:bg-red-50"
                          onClick={() => router.push(`/hr/leave/approve/${approval.id}`)}
                        >
                          Reject
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => router.push(`/hr/leave/approve/${approval.id}`)}>
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">QUICK ACTIONS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4" onClick={() => router.push('/hr/leave/pending')}>
                <Search className="h-5 w-5" />
                <span className="text-xs">Search Applications</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4" onClick={() => router.push('/hr/leave/bulk-approve')}>
                <FileText className="h-5 w-5" />
                <span className="text-xs">Bulk Actions</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4" onClick={() => router.push('/hr/leave/reports')}>
                <BarChart3 className="h-5 w-5" />
                <span className="text-xs">Analytics</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4" onClick={() => router.push('/hr/leave/pending')}>
                <Calendar className="h-5 w-5" />
                <span className="text-xs">Calendar View</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* All Pages Navigation */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">📋 ALL LEAVE MANAGEMENT PAGES</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Pending Leave Requests */}
              <Button 
                variant="outline" 
                className="flex items-center justify-start gap-3 h-auto py-3 px-4" 
                onClick={() => router.push('/hr/leave/pending')}
              >
                <Clock className="h-5 w-5 text-yellow-600" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">Pending Requests</span>
                  <span className="text-xs text-gray-500">Approval queue</span>
                </div>
              </Button>

              {/* Bulk Approve */}
              <Button 
                variant="outline" 
                className="flex items-center justify-start gap-3 h-auto py-3 px-4" 
                onClick={() => router.push('/hr/leave/bulk-approve')}
              >
                <FileText className="h-5 w-5 text-blue-600" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">Bulk Approve</span>
                  <span className="text-xs text-gray-500">Multiple leaves</span>
                </div>
              </Button>

              {/* Leave Policies */}
              <Button 
                variant="outline" 
                className="flex items-center justify-start gap-3 h-auto py-3 px-4" 
                onClick={() => router.push('/hr/leave/policies')}
              >
                <Gavel className="h-5 w-5 text-purple-600" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">Leave Policies</span>
                  <span className="text-xs text-gray-500">Policy management</span>
                </div>
              </Button>

              {/* Holidays */}
              <Button 
                variant="outline" 
                className="flex items-center justify-start gap-3 h-auto py-3 px-4" 
                onClick={() => router.push('/hr/leave/holidays')}
              >
                <Calendar className="h-5 w-5 text-green-600" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">Holidays</span>
                  <span className="text-xs text-gray-500">Holiday calendar</span>
                </div>
              </Button>

              {/* Workflow */}
              <Button 
                variant="outline" 
                className="flex items-center justify-start gap-3 h-auto py-3 px-4" 
                onClick={() => router.push('/hr/leave/workflow')}
              >
                <Workflow className="h-5 w-5 text-indigo-600" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">Workflow</span>
                  <span className="text-xs text-gray-500">Configuration</span>
                </div>
              </Button>

              {/* Reports */}
              <Button 
                variant="outline" 
                className="flex items-center justify-start gap-3 h-auto py-3 px-4" 
                onClick={() => router.push('/hr/leave/reports')}
              >
                <BarChart3 className="h-5 w-5 text-teal-600" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">Reports & Analytics</span>
                  <span className="text-xs text-gray-500">Statistics & insights</span>
                </div>
              </Button>

              {/* Notifications */}
              <Button 
                variant="outline" 
                className="flex items-center justify-start gap-3 h-auto py-3 px-4" 
                onClick={() => router.push('/hr/leave/notifications')}
              >
                <Bell className="h-5 w-5 text-orange-600" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">Notifications</span>
                  <span className="text-xs text-gray-500">Notification settings</span>
                </div>
              </Button>

              {/* Settings */}
              <Button 
                variant="outline" 
                className="flex items-center justify-start gap-3 h-auto py-3 px-4" 
                onClick={() => router.push('/hr/leave/policies')}
              >
                <Settings className="h-5 w-5 text-gray-600" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">Settings</span>
                  <span className="text-xs text-gray-500">Leave settings</span>
                </div>
              </Button>

              {/* Dashboard (Current Page) */}
              <Button 
                variant="outline" 
                className="flex items-center justify-start gap-3 h-auto py-3 px-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800" 
                disabled
              >
                <FolderTree className="h-5 w-5 text-blue-600" />
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">Dashboard</span>
                  <span className="text-xs text-gray-500">Current page</span>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

