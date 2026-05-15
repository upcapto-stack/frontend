'use client'

import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { shellQueryKeys } from '../core/api/queryKeys'
import type { ShellPayrollDeduction } from '../core/api/shellPayrollDeductionsModel'
import { useShellPayrollDeductionsQuery } from '../hooks/useShellPayrollDeductionsQuery'
import { getWebSocketUrl } from '../lib/microservice-registry'
import {
  DollarSign,
  Loader2,
  Calendar,
  RefreshCw,
  Wifi,
  WifiOff,
  TrendingDown
} from 'lucide-react'

interface RealTimeDeductionsProps {
  employeeCode?: string
  showHeader?: boolean
  hrmsUrl?: string
}

export default function RealTimeDeductions({
  employeeCode,
  showHeader = true,
}: RealTimeDeductionsProps) {
  const qc = useQueryClient()
  const deductionsQuery = useShellPayrollDeductionsQuery(employeeCode)
  const deductions: ShellPayrollDeduction[] = deductionsQuery.data ?? []
  const loading = deductionsQuery.isPending
  const lastUpdated =
    deductionsQuery.dataUpdatedAt > 0 ? new Date(deductionsQuery.dataUpdatedAt) : null

  const [isRealtimeConnected, setIsRealtimeConnected] = useState(false)

  useEffect(() => {
    const key = shellQueryKeys.payrollSalaryDeductions(employeeCode ?? '')

    const patchList = (fn: (prev: ShellPayrollDeduction[]) => ShellPayrollDeduction[]) => {
      qc.setQueryData<ShellPayrollDeduction[]>(key, (prev) => fn(prev ?? []))
    }

    if (typeof window === 'undefined') return

    type DeductionSocket = {
      on: (event: string, cb: (...args: unknown[]) => void) => void
      emit: (event: string, payload?: unknown) => void
      disconnect: () => void
    }

    const ioFactory = (window as unknown as { io?: (url: string, opts?: object) => DeductionSocket }).io
    if (!ioFactory) {
      setIsRealtimeConnected(false)
      return
    }

    try {
      const socket = ioFactory(getWebSocketUrl(), {
        transports: ['websocket', 'polling'],
        reconnection: true,
      })

      socket.on('connect', () => {
        setIsRealtimeConnected(true)
        if (employeeCode) {
          socket.emit('join:employee:deductions', { employeeCode })
        }
      })

      socket.on('disconnect', () => {
        setIsRealtimeConnected(false)
      })

      socket.on('deduction:created', (raw: unknown) => {
        const data = raw as ShellPayrollDeduction
        if (!employeeCode || data.employeeCode === employeeCode) {
          patchList((prev) => {
            if (prev.find((d) => d.id === data.id)) return prev
            return [data, ...prev]
          })
        }
      })

      socket.on('deduction:updated', (raw: unknown) => {
        const data = raw as ShellPayrollDeduction
        if (!employeeCode || data.employeeCode === employeeCode) {
          patchList((prev) => prev.map((d) => (d.id === data.id ? data : d)))
        }
      })

      socket.on('deduction:deleted', (raw: unknown) => {
        const data = raw as { id: string }
        patchList((prev) => prev.filter((d) => d.id !== data.id))
      })

      return () => {
        socket.disconnect()
      }
    } catch {
      setIsRealtimeConnected(false)
    }
    return undefined
  }, [employeeCode, qc])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'statutory':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs">Statutory</Badge>
      case 'voluntary':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs">Voluntary</Badge>
      case 'other':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 text-xs">Other</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200 text-xs">{category}</Badge>
    }
  }

  const activeDeductions = deductions.filter(d => d.isActive)
  const totalDeductions = activeDeductions.reduce((sum, d) => sum + d.amount, 0)

  return (
    <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
      {showHeader && (
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-red-500" />
              Current Deductions
            </CardTitle>
            <div className="flex items-center gap-2">
              {isRealtimeConnected ? (
                <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                  <Wifi className="h-3 w-3" />
                  <span>Live</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <WifiOff className="h-3 w-3" />
                  <span>Polling</span>
                </div>
              )}
              <button
                type="button"
                onClick={() => void deductionsQuery.refetch()}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                title="Refresh"
              >
                <RefreshCw className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
          </div>
          {lastUpdated ? (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          ) : null}
        </CardHeader>
      )}
      <CardContent>
        {loading ? (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-blue-600 mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-300">Loading deductions...</p>
          </div>
        ) : activeDeductions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <DollarSign className="h-10 w-10 text-gray-400 mb-2" />
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium mb-1">
              No active deductions
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              All deductions will appear here in real-time
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-red-800 dark:text-red-200">
                  Total Deductions This Month
                </span>
                <span className="text-lg font-bold text-red-600 dark:text-red-400">
                  {formatCurrency(totalDeductions)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {activeDeductions.map((deduction) => (
                <div
                  key={deduction.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:shadow-sm transition-shadow bg-white dark:bg-gray-800"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-sm text-gray-900 dark:text-white">
                          {deduction.type}
                        </h4>
                        {getCategoryBadge(deduction.category)}
                      </div>
                      {deduction.description && (
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                          {deduction.description}
                        </p>
                      )}
                      <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{formatDate(deduction.effectiveDate)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600 dark:text-red-400">
                        {formatCurrency(deduction.amount)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
