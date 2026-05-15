/**
 * Leaves Widget - Comprehensive leave management
 * Shows applied leaves, approved leaves, earned leaves, and request leave button
 */

'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Plus, CheckCircle2, Clock, XCircle, Plane, AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useWorkforceSocket } from '@/hooks/useWorkforceSocket'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface LeavesWidgetProps {
  user: User
}

interface LeaveApplication {
  id: string
  leaveType: string
  startDate: string
  endDate: string
  status: 'pending' | 'approved' | 'rejected'
  days: number
  reason?: string
  appliedAt?: string
  approvedAt?: string
}

interface LeaveBalance {
  earnedLeave?: { total: number; used: number; available: number }
  casualLeave?: { total: number; used: number; available: number }
  sickLeave?: { total: number; used: number; available: number }
}

export default function LeavesWidget({ user }: LeavesWidgetProps) {
  const router = useRouter()
  const [applications, setApplications] = useState<LeaveApplication[]>([])
  const [balance, setBalance] = useState<LeaveBalance | null>(null)
  const [loading, setLoading] = useState(true)

  const { socket, isConnected } = useWorkforceSocket({
    events: ['leave.application_status_changed', 'leave.balance_updated']
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('LeavesWidget - Loading data for user:', user.id)
        // Load leave balance
        const balanceResult = await workforceApi.getLeaveBalance(user.id)
        console.log('LeavesWidget - Balance result:', balanceResult)
        if (balanceResult.success) {
          setBalance(balanceResult.data)
        }

        // Load leave applications
        const applicationsResult = await workforceApi.getLeaveApplications(user.id)
        console.log('LeavesWidget - Applications result:', applicationsResult)
        if (applicationsResult.success && applicationsResult.data) {
          setApplications(applicationsResult.data)
        }
      } catch (error) {
        console.error('LeavesWidget - Error loading leave data:', error)
      } finally {
        console.log('LeavesWidget - Setting loading to false')
        setLoading(false)
      }
    }

    loadData()
  }, [user.id])

  // Listen to WebSocket events
  useEffect(() => {
    if (!socket || !isConnected) return

    const handleStatusChange = (data: any) => {
      if (data.employeeId === user.id) {
        setApplications(prev => prev.map(app => 
          app.id === data.applicationId 
            ? { ...app, status: data.status, approvedAt: data.approvedAt }
            : app
        ))
      }
    }

    socket.on('leave.application_status_changed', handleStatusChange)

    return () => {
      socket.off('leave.application_status_changed', handleStatusChange)
    }
  }, [socket, isConnected, user.id])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Loading leaves...</span>
      </div>
    )
  }

  const appliedLeaves = applications.filter(app => app.status === 'pending')
  const approvedLeaves = applications.filter(app => app.status === 'approved')
  const earnedLeave = balance?.earnedLeave || { total: 0, used: 0, available: 0 }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 py-0.5 whitespace-nowrap">Approved</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 py-0.5 whitespace-nowrap">Pending</Badge>
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 py-0.5 whitespace-nowrap">Rejected</Badge>
      default:
        return null
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="space-y-3 h-full flex flex-col">
      {/* Earned Leave Balance */}
      <div className="p-2 sm:p-2.5 md:p-3 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200 dark:border-blue-800 flex-shrink-0">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Plane className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
            <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-blue-900 dark:text-blue-100">Earned Leaves</p>
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-900 dark:text-blue-100">{earnedLeave.available}</p>
          <p className="text-[10px] sm:text-xs text-blue-600 dark:text-blue-400">/ {earnedLeave.total} days</p>
        </div>
        <div className="mt-1.5 sm:mt-2">
          <div className="w-full bg-blue-200 dark:bg-blue-800 rounded-full h-1.5 sm:h-2 overflow-hidden">
            <div
              className="h-full bg-blue-600 dark:bg-blue-400 rounded-full transition-all"
              style={{ width: `${earnedLeave.total > 0 ? (earnedLeave.available / earnedLeave.total) * 100 : 0}%` }}
            />
          </div>
          <p className="text-[9px] sm:text-[10px] text-blue-600 dark:text-blue-400 mt-1">{earnedLeave.used} days used</p>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-1.5 sm:gap-2 flex-shrink-0">
        <div className="p-1.5 sm:p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800 text-center min-w-0">
          <p className="text-[9px] sm:text-[10px] md:text-xs text-yellow-600 dark:text-yellow-400 mb-0.5 truncate">Applied</p>
          <p className="text-base sm:text-lg md:text-xl font-bold text-yellow-900 dark:text-yellow-100">{appliedLeaves.length}</p>
        </div>
        <div className="p-1.5 sm:p-2 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 text-center min-w-0">
          <p className="text-[9px] sm:text-[10px] md:text-xs text-green-600 dark:text-green-400 mb-0.5 truncate">Approved</p>
          <p className="text-base sm:text-lg md:text-xl font-bold text-green-900 dark:text-green-100">{approvedLeaves.length}</p>
        </div>
      </div>

      {/* Request Leave Button */}
      <Button
        onClick={() => router.push('/leaves/apply')}
        className="w-full h-8 sm:h-9 md:h-10 text-[10px] sm:text-xs md:text-sm bg-blue-600 hover:bg-blue-700 text-white flex-shrink-0"
      >
        <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 mr-1.5 sm:mr-2" />
        Request Leave
      </Button>

      {/* Applied Leaves */}
      {appliedLeaves.length > 0 && (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-1.5 sm:mb-2 flex-shrink-0">
            <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-1.5 sm:gap-2">
              <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 flex-shrink-0" />
              <span>Applied Leaves</span>
            </p>
          </div>
          <div className="space-y-1.5 sm:space-y-2 flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent min-h-0">
            {appliedLeaves.map((leave) => (
              <div
                key={leave.id}
                className="p-2 sm:p-2.5 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800"
              >
                <div className="flex items-start justify-between gap-1.5 sm:gap-2 mb-1">
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-gray-900 dark:text-white truncate mb-0.5">
                      {leave.leaveType}
                    </p>
                    <div className="flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-400">
                      <Calendar className="h-2.5 w-2.5 sm:h-3 sm:w-3 flex-shrink-0" />
                      <span className="truncate">
                        {formatDate(leave.startDate)} - {formatDate(leave.endDate)}
                      </span>
                    </div>
                    <p className="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-500 mt-0.5">
                      {leave.days} {leave.days === 1 ? 'day' : 'days'}
                    </p>
                  </div>
                  {getStatusBadge(leave.status)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Approved Leaves */}
      {approvedLeaves.length > 0 && (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-1.5 sm:mb-2 flex-shrink-0">
            <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-1.5 sm:gap-2">
              <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 flex-shrink-0" />
              <span>Approved Leaves</span>
            </p>
          </div>
          <div className="space-y-1.5 sm:space-y-2 flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent min-h-0">
            {approvedLeaves.slice(0, 5).map((leave) => (
              <div
                key={leave.id}
                className="p-2 sm:p-2.5 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
              >
                <div className="flex items-start justify-between gap-1.5 sm:gap-2 mb-1">
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-gray-900 dark:text-white truncate mb-0.5">
                      {leave.leaveType}
                    </p>
                    <div className="flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-400">
                      <Calendar className="h-2.5 w-2.5 sm:h-3 sm:w-3 flex-shrink-0" />
                      <span className="truncate">
                        {formatDate(leave.startDate)} - {formatDate(leave.endDate)}
                      </span>
                    </div>
                    <p className="text-[9px] sm:text-[10px] text-gray-500 dark:text-gray-500 mt-0.5">
                      {leave.days} {leave.days === 1 ? 'day' : 'days'}
                    </p>
                  </div>
                  {getStatusBadge(leave.status)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {appliedLeaves.length === 0 && approvedLeaves.length === 0 && (
        <div className="text-center py-6 sm:py-8 flex-1 flex flex-col items-center justify-center">
          <Calendar className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-1">No leave applications</p>
          <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500">Click &quot;Request Leave&quot; to apply</p>
        </div>
      )}

      {/* Live Updates Indicator */}
      {isConnected && (
        <div className="flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] md:text-xs text-green-600 dark:text-green-400 pt-1.5 sm:pt-2 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live Updates</span>
        </div>
      )}
    </div>
  )
}

