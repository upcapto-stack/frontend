/**
 * Payroll Preview Widget - Enhanced
 * Real-time deductions preview with breakdown and charts
 */

'use client'

import { useState, useEffect } from 'react'
import { DollarSign, TrendingDown, AlertCircle, TrendingUp, Info } from 'lucide-react'
import { useWorkforceSocket } from '@/hooks/useWorkforceSocket'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface PayrollPreviewWidgetProps {
  user: User
}

export default function PayrollPreviewWidget({ user }: PayrollPreviewWidgetProps) {
  const [preview, setPreview] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const { socket, isConnected } = useWorkforceSocket({
    events: ['payroll.update', 'payroll.deduction_added']
  })

  useEffect(() => {
    const loadPreview = async () => {
      try {
        const result = await workforceApi.getPayrollPreview(user.id)
        if (result.success) {
          setPreview(result.data)
        }
      } catch (error) {
        console.error('Error loading payroll preview:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPreview()
  }, [user.id])

  useEffect(() => {
    if (!socket || !isConnected) return

    const handleUpdate = (data: any) => {
      if (data.employeeId === user.id) {
        setPreview(data)
      }
    }

    socket.on('payroll.update', handleUpdate)
    socket.on('payroll.deduction_added', handleUpdate)

    return () => {
      socket.off('payroll.update', handleUpdate)
      socket.off('payroll.deduction_added', handleUpdate)
    }
  }, [socket, isConnected, user.id])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!preview) {
    return (
      <div className="text-center py-8">
        <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-2" />
        <p className="text-sm text-gray-500 dark:text-gray-400">No payroll data available</p>
      </div>
    )
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const deductionPercentage = preview.grossSalary > 0 
    ? ((preview.deductions / preview.grossSalary) * 100).toFixed(1)
    : 0

  return (
    <div className="space-y-4">
      {/* Net Salary Card */}
      <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200 dark:border-green-800">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-xs text-green-700 dark:text-green-300 mb-1">Net Salary</p>
            <p className="text-2xl font-bold text-green-900 dark:text-green-100">
              {formatCurrency(preview.netSalary)}
            </p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">
              {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div className="p-3 bg-green-500 rounded-full">
            <DollarSign className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>

      {/* Gross and Deductions */}
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm text-gray-700 dark:text-gray-300">Gross Salary</span>
          </div>
          <span className="font-semibold text-blue-900 dark:text-blue-100">
            {formatCurrency(preview.grossSalary)}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
          <div className="flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-red-600 dark:text-red-400" />
            <span className="text-sm text-gray-700 dark:text-gray-300">Total Deductions</span>
          </div>
          <div className="text-right">
            <span className="font-semibold text-red-900 dark:text-red-100">
              -{formatCurrency(preview.deductions)}
            </span>
            <p className="text-xs text-red-600 dark:text-red-400">{deductionPercentage}%</p>
          </div>
        </div>
      </div>

      {/* Deduction Breakdown */}
      {preview.deductionBreakdown && preview.deductionBreakdown.length > 0 && (
        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
              <Info className="h-3 w-3" />
              Deduction Breakdown
            </p>
          </div>
          <div className="space-y-2">
            {preview.deductionBreakdown.map((ded: any, idx: number) => {
              const percentage = preview.grossSalary > 0 
                ? ((ded.amount / preview.grossSalary) * 100).toFixed(1)
                : 0
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600 dark:text-gray-400">{ded.type}</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatCurrency(ded.amount)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                    <div
                      className="bg-red-500 h-1.5 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Allowances */}
      {preview.allowances && preview.allowances.length > 0 && (
        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Allowances</p>
          <div className="space-y-1">
            {preview.allowances.map((allowance: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between text-xs p-2 bg-green-50 dark:bg-green-900/10 rounded">
                <span className="text-gray-600 dark:text-gray-400">{allowance.type}</span>
                <span className="font-medium text-green-700 dark:text-green-400">
                  +{formatCurrency(allowance.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Real-time Indicator */}
      {isConnected && (
        <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live Updates</span>
        </div>
      )}
    </div>
  )
}
