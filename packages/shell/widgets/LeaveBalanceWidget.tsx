/**
 * Leave Balance Widget - Enhanced (Mockup Style)
 * Leave balance display with visual progress bars
 */

'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Calendar, Plus, Plane, Heart, AlertCircle, Clock } from 'lucide-react'
import { useWorkforceSocket } from '@/hooks/useWorkforceSocket'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface LeaveBalanceWidgetProps {
  user: User
}

export default function LeaveBalanceWidget({ user }: LeaveBalanceWidgetProps) {
  const [balance, setBalance] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const { socket, isConnected } = useWorkforceSocket({
    events: ['leave.balance_updated', 'leave.application_status_changed']
  })

  useEffect(() => {
    const loadBalance = async () => {
      try {
        const result = await workforceApi.getLeaveBalance(user.id)
        if (result.success) {
          setBalance(result.data)
        }
      } catch (error) {
        console.error('Error loading leave balance:', error)
      } finally {
        setLoading(false)
      }
    }

    loadBalance()
  }, [user.id])

  useEffect(() => {
    if (!socket || !isConnected) return

    const handleBalanceUpdate = (data: any) => {
      if (data.employeeId === user.id) {
        setBalance((prev: any) => ({
          ...prev,
          [data.leaveType]: { ...prev[data.leaveType], available: data.newBalance }
        }))
      }
    }

    socket.on('leave.balance_updated', handleBalanceUpdate)

    return () => {
      socket.off('leave.balance_updated', handleBalanceUpdate)
    }
  }, [socket, isConnected, user.id])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!balance) {
    return (
      <div className="text-center py-8">
        <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-2" />
        <p className="text-sm text-gray-500 dark:text-gray-400">No leave data available</p>
      </div>
    )
  }

  const leaveTypes = [
    { key: 'earnedLeave', label: 'Earned Leave', icon: Plane, color: 'text-blue-600', bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
    { key: 'casualLeave', label: 'Casual Leave', icon: Heart, color: 'text-green-600', bgColor: 'bg-green-50 dark:bg-green-900/20' },
    { key: 'sickLeave', label: 'Sick Leave', icon: AlertCircle, color: 'text-red-600', bgColor: 'bg-red-50 dark:bg-red-900/20' }
  ]

  // Calculate total hours (assuming 8 hours per day)
  const totalHours = leaveTypes.reduce((sum, type) => {
    const leave = balance[type.key]
    return sum + (leave ? leave.available * 8 : 0)
  }, 0)

  return (
    <div className="space-y-4">
      {/* Total Balance */}
      <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-blue-600 dark:text-blue-400 mb-1">Leave Balance</p>
            <p className="text-xl font-bold text-blue-900 dark:text-blue-100">
              {totalHours} hrs
            </p>
          </div>
          <Clock className="h-8 w-8 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      {/* Leave Types */}
      <div className="space-y-2">
        {leaveTypes.map(({ key, label, icon: Icon, color, bgColor }) => {
          const leave = balance[key]
          if (!leave) return null

          const percentage = leave.total > 0 ? (leave.available / leave.total) * 100 : 0

          return (
            <div key={key} className={`p-3 ${bgColor} rounded-lg border border-gray-200 dark:border-gray-700`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${color}`} />
                  <div>
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{label}</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {leave.available} / {leave.total} days
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 dark:text-gray-400">{leave.used} used</p>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    percentage > 50 ? 'bg-green-500' : percentage > 25 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Action Button */}
      <Button
        variant="outline"
        size="sm"
        className="w-full border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20"
        onClick={() => window.location.href = '/leaves/apply'}
      >
        <Plus className="h-4 w-4 mr-2" />
        Request Leave
      </Button>

      {isConnected && (
        <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live</span>
        </div>
      )}
    </div>
  )
}
