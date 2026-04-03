'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Plus, 
  Calendar, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  AlertCircle,
  Plane,
  Heart,
  Gift,
  Home,
  FileText,
  MessageSquare,
  Settings,
  Bell,
  Eye,
  ArrowRight
} from 'lucide-react'

interface LeaveBalance {
  type: string
  available: number
  total: number
  used: number
  icon: any
  color: string
}

interface LeaveApplication {
  id: string
  leaveType: string
  startDate: string
  endDate: string
  days: number
  status: string
  appliedOn: string
}

interface UpcomingLeave {
  id: string
  dates: string
  days: number
  type: string
  status: string
}

interface RecentActivity {
  id: string
  message: string
  time: string
  date: string
}

export default function LeaveDashboard() {
  const router = useRouter()
  
  const [leaveBalances] = useState<LeaveBalance[]>([
    { type: 'Earned Leave', available: 12, total: 20, used: 8, icon: Plane, color: 'bg-blue-500' },
    { type: 'Casual Leave', available: 8, total: 10, used: 2, icon: Heart, color: 'bg-green-500' },
    { type: 'Sick Leave', available: 5, total: 10, used: 5, icon: AlertCircle, color: 'bg-red-500' },
    { type: 'Comp Off', available: 2, total: 5, used: 3, icon: Gift, color: 'bg-purple-500' }
  ])

  const [myApplications] = useState<LeaveApplication[]>([
    {
      id: '1',
      leaveType: 'Earned Leave',
      startDate: '15-18 Dec 2023',
      endDate: '',
      days: 4,
      status: 'approved',
      appliedOn: '10 Dec 2023'
    },
    {
      id: '2',
      leaveType: 'Casual Leave',
      startDate: '25-28 Jan 2024',
      endDate: '',
      days: 4,
      status: 'pending',
      appliedOn: '20 Jan 2024'
    }
  ])

  const [upcomingLeaves] = useState<UpcomingLeave[]>([
    { id: '1', dates: '05-07 Jan (3 days)', days: 3, type: 'Casual Leave', status: 'approved' },
    { id: '2', dates: '12-12 Jan (1 day)', days: 1, type: 'Sick Leave', status: 'pending' },
    { id: '3', dates: '20-22 Jan (3 days)', days: 3, type: 'Earned Leave', status: 'pending' }
  ])

  const [recentActivities] = useState<RecentActivity[]>([
    { id: '1', date: 'Today', message: 'Leave application approved for 25-28 Jan (HR Manager)', time: '10:30 AM' },
    { id: '2', date: 'Today', message: 'Casual leave applied for 30 Jan', time: '9:15 AM' },
    { id: '3', date: 'Yesterday', message: 'Leave application rejected - Insufficient balance', time: '2:00 PM' },
    { id: '4', date: 'Yesterday', message: 'Earned leave balance updated: +1.5 days', time: '12:00 PM' }
  ])

  const getStatusBadge = (status: string) => {
    switch(status.toLowerCase()) {
      case 'approved':
        return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'pending':
        return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: Clock }
      case 'rejected':
        return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: AlertCircle }
      default:
        return { bg: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200', icon: Clock }
    }
  }

  return (
    <Layout title="Leave Dashboard" subtitle="Manage your leaves and track balances">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Plane className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🏖️ Leave Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => router.push('/leaves/apply')} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Apply Leave
            </Button>
            <Button variant="outline" onClick={() => router.push('/leaves/calendar')}>
              <Calendar className="h-4 w-4 mr-2" />
              Calendar
            </Button>
          </div>
        </div>

        {/* Leave Balance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leaveBalances.map((balance) => {
            const Icon = balance.icon
            const percentage = (balance.available / balance.total) * 100
            return (
              <Card key={balance.type} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 ${balance.color} rounded-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs text-blue-600 dark:text-blue-400">
                      View Detail
                    </Button>
                  </div>
                  <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{balance.type}</h3>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      {balance.available}/{balance.total}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Days</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-3">
                    <div 
                      className={`${balance.color} h-2 rounded-full transition-all`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {balance.used} days used
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Current Leave Status - 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Leave Applications */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                My Leave Applications
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Status Filters */}
              <div className="flex flex-wrap gap-2 mb-4">
                <Button variant="outline" size="sm" className="text-xs">All</Button>
                <Button variant="ghost" size="sm" className="text-xs">Pending</Button>
                <Button variant="ghost" size="sm" className="text-xs">Approved</Button>
                <Button variant="ghost" size="sm" className="text-xs">Rejected</Button>
                <Button variant="ghost" size="sm" className="text-xs">Cancelled</Button>
              </div>

              {/* Applications List */}
              <div className="space-y-3">
                {myApplications.map((app) => {
                  const StatusBadge = getStatusBadge(app.status)
                  const StatusIcon = StatusBadge.icon
                  return (
                    <div key={app.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={`${StatusBadge.bg} border-0`}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              <span className="capitalize">{app.status}</span>
                            </Badge>
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              {app.startDate} ({app.days} days)
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                            {app.leaveType}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            Applied: {app.appliedOn}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              <Button variant="ghost" className="w-full mt-4" onClick={() => router.push('/leaves/applications')}>
                View All Applications <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Leaves */}
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Upcoming Leaves
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <Calendar className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-400">January 2024</span>
              </div>

              <div className="space-y-3">
                {upcomingLeaves.map((leave) => {
                  const StatusBadge = getStatusBadge(leave.status)
                  const StatusIcon = StatusBadge.icon
                  return (
                    <div key={leave.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                            {leave.dates}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {leave.type}
                          </p>
                          <Badge className={`${StatusBadge.bg} border-0`}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            <span className="capitalize">{leave.status}</span>
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              <Button variant="ghost" className="w-full mt-4" onClick={() => router.push('/leaves/calendar')}>
                View Full Calendar <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions Bar */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4" onClick={() => router.push('/leaves/apply')}>
                <Plus className="h-5 w-5" />
                <span className="text-xs">Apply Leave</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4" onClick={() => router.push('/leaves/calendar')}>
                <Calendar className="h-5 w-5" />
                <span className="text-xs">View Calendar</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4" onClick={() => router.push('/leaves/history')}>
                <FileText className="h-5 w-5" />
                <span className="text-xs">Leave History</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4">
                <MessageSquare className="h-5 w-5" />
                <span className="text-xs">Leave Request</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4" onClick={() => router.push('/leaves/balance')}>
                <TrendingUp className="h-5 w-5" />
                <span className="text-xs">Check Balance</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4" onClick={() => router.push('/leaves/applications')}>
                <Eye className="h-5 w-5" />
                <span className="text-xs">My Applications</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4">
                <Bell className="h-5 w-5" />
                <span className="text-xs">Notifications</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center gap-2 h-auto py-4">
                <Settings className="h-5 w-5" />
                <span className="text-xs">Settings</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.reduce((acc: any[], activity, index) => {
                const prevDate = index > 0 ? recentActivities[index - 1].date : null
                if (activity.date !== prevDate) {
                  acc.push(
                    <div key={`date-${activity.date}`} className="flex items-center gap-2 mb-2 mt-4 first:mt-0">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{activity.date}</span>
                    </div>
                  )
                }
                acc.push(
                  <div key={activity.id} className="flex items-start gap-3 pl-6">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-white">{activity.message}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                )
                return acc
              }, [])}
            </div>
            <Button variant="ghost" className="w-full mt-4">
              View All Activity
            </Button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

