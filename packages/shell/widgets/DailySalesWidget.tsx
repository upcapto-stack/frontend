/**
 * Daily Sales Widget – Today's sales summary and quick add entry
 */

'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, ShoppingBag, Loader2, Flag, X } from 'lucide-react'
import { workforceApi } from '@/lib/api/workforceApi'
import { SalesEntryForm } from '@/components/dashboard/SalesEntryForm'
import type { SalesEntryData } from '@/types/daily-sales'
import type { User } from '@/lib/rbac'
import { hasAnyPermission } from '@etelios/shared'

interface DailySalesWidgetProps {
  user: User
  onStateChange?: (widgetId: string, state: { expanded?: boolean; height?: number }) => void
  widgetId?: string
}

export default function DailySalesWidget({ user }: DailySalesWidgetProps) {
  const [showForm, setShowForm] = useState(false)
  const [salesError, setSalesError] = useState<string | null>(null)
  const [dayEnded, setDayEnded] = useState(false)
  const [endingDay, setEndingDay] = useState(false)

  const employeeId = (user as { employeeId?: string }).employeeId ?? user.id ?? ''
  const storeId = (user as { storeId?: string; store_id?: string }).storeId ?? (user as { storeId?: string; store_id?: string }).store_id ?? ''
  const SALES_API_PERMISSION_CODES = [
    'manage_sales',
    'view_sales_data',
    'view_sales_dashboard',
    'create_sales_orders',
    'update_sales_orders',
  ]
  const role = String((user as { role?: string } | null)?.role || '').toLowerCase()
  const canUseSalesApi =
    role.includes('sales') || hasAnyPermission(user as { permissions?: string[] }, SALES_API_PERMISSION_CODES)

  const { data: todayRes, isLoading, refetch } = useQuery({
    queryKey: ['today-sales', employeeId],
    queryFn: () => workforceApi.getTodaySales(),
    enabled: !!employeeId && canUseSalesApi,
    staleTime: 30 * 1000,
  })
  const todaySales = todayRes?.success ? todayRes.data : null

  const handleAddSales = async (data: SalesEntryData) => {
    setSalesError(null)
    const res = await workforceApi.addSalesEntry(data)
    if (!res.success) throw new Error(res.message ?? res.error ?? 'Failed to add sales entry')
    await refetch()
  }

  const handleEndDay = async () => {
    if (!todaySales || todaySales.totalSales === 0) return
    if (!confirm('End the day? Sales data will be pushed to the dashboard.')) return
    setSalesError(null)
    setEndingDay(true)
    try {
      const res = await workforceApi.endDay()
      if (res.success) {
        setDayEnded(true)
        await refetch()
      } else {
        setSalesError(res.message ?? res.error ?? 'Failed to end day')
      }
    } finally {
      setEndingDay(false)
    }
  }

  return (
    <>
      <Card className="border-gray-200 dark:border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <ShoppingBag className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-semibold text-gray-900 dark:text-slate-100">Daily Sales</h3>
          </div>
          {salesError && (
            <div className="mb-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-2 text-xs text-red-700 dark:text-red-300 flex items-center justify-between gap-2">
              <span>{salesError}</span>
              <button type="button" onClick={() => setSalesError(null)} aria-label="Dismiss">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          {!canUseSalesApi ? (
            <div className="text-xs text-gray-500 dark:text-slate-400 py-3">
              Daily sales is available for sales roles only.
            </div>
          ) : isLoading ? (
            <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400 py-4">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Loading...</span>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-gray-50 dark:bg-slate-700/50 p-2">
                  <div className="text-xs text-gray-500 dark:text-slate-400">Sales</div>
                  <div className="text-sm font-bold text-gray-900 dark:text-slate-100">
                    ₹{(todaySales?.totalSales ?? 0).toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="rounded-lg bg-gray-50 dark:bg-slate-700/50 p-2">
                  <div className="text-xs text-gray-500 dark:text-slate-400">Orders</div>
                  <div className="text-sm font-bold text-gray-900 dark:text-slate-100">{todaySales?.totalOrders ?? 0}</div>
                </div>
                <div className="rounded-lg bg-gray-50 dark:bg-slate-700/50 p-2">
                  <div className="text-xs text-gray-500 dark:text-slate-400">Items</div>
                  <div className="text-sm font-bold text-gray-900 dark:text-slate-100">{todaySales?.totalItems ?? 0}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-500" onClick={() => { setSalesError(null); setShowForm(true); }}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Entry
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={!todaySales || todaySales.totalSales === 0 || endingDay || dayEnded}
                  onClick={handleEndDay}
                >
                  {endingDay ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <Flag className="h-4 w-4 mr-1" />}
                  {endingDay ? 'Ending...' : 'End Day'}
                </Button>
              </div>
              {dayEnded && (
                <p className="text-xs text-emerald-600 dark:text-emerald-400">Day ended. You can clock out.</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <SalesEntryForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        storeId={storeId}
        error={salesError}
        clearError={() => setSalesError(null)}
        onSubmit={handleAddSales}
      />
    </>
  )
}
