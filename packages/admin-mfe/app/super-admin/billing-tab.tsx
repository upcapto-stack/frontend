'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, CreditCard, FileText, TrendingUp, TrendingDown,
  RefreshCw, Loader2, AlertCircle, Download, Calendar
} from 'lucide-react'
import { useBilling } from '@/hooks/useApi'

export default function BillingTab() {
  const [timeRange, setTimeRange] = useState('30d')
  
  // Fetch billing data from API - NO MOCK DATA
  const { data: billingData, loading: billingLoading, error: billingError, refetch: refetchBilling } = useBilling({ timeRange })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  if (billingLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading billing data...</p>
        </div>
      </div>
    )
  }

  if (billingError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load billing data</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{billingError}</p>
          <Button onClick={() => refetchBilling()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Billing & Revenue Management</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Subscription management, payment processing, and revenue analytics
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {['7d', '30d', '90d', '1y'].map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range)}
            >
              {range}
            </Button>
          ))}
          <Button variant="outline" onClick={() => refetchBilling()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Billing Metrics */}
      {!billingData ? (
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardContent className="p-12">
            <div className="text-center">
              <DollarSign className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No Billing Data Available
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Billing data will appear here once available from the backend.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {billingData.totalRevenue !== undefined ? formatCurrency(billingData.totalRevenue) : 'N/A'}
              </div>
              {billingData.revenueChange && (
                <div className="flex items-center text-sm mt-2">
                  {billingData.revenueChange > 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={billingData.revenueChange > 0 ? 'text-green-600' : 'text-red-600'}>
                    {Math.abs(billingData.revenueChange).toFixed(1)}%
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Subscriptions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {billingData.activeSubscriptions !== undefined ? billingData.activeSubscriptions : 'N/A'}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Current subscriptions</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {billingData.pendingPayments !== undefined ? formatCurrency(billingData.pendingPayments) : 'N/A'}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Outstanding invoices</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">MRR</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {billingData.mrr !== undefined ? formatCurrency(billingData.mrr) : 'N/A'}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Monthly recurring revenue</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Recent Transactions */}
      {billingData && billingData.recentTransactions && billingData.recentTransactions.length > 0 && (
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest payment and billing activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {billingData.recentTransactions.slice(0, 10).map((transaction: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {transaction.tenantName || transaction.description || 'Transaction'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {transaction.timestamp ? new Date(transaction.timestamp).toLocaleString() : 'Unknown time'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {transaction.amount ? formatCurrency(transaction.amount) : 'N/A'}
                    </p>
                    <Badge variant={transaction.status === 'completed' ? 'default' : transaction.status === 'pending' ? 'secondary' : 'destructive'}>
                      {transaction.status || 'unknown'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
