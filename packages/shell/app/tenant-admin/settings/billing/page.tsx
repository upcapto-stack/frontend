'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, CreditCard, FileText, DollarSign, Calendar } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

interface BillingData {
  currentPlan: {
    name: string
    price: number
    currency: string
    billingCycle: 'monthly' | 'yearly'
    nextBillingDate: string
  }
  paymentMethod: {
    type: string
    last4: string
    expiryDate: string
  }
  invoices: Array<{
    id: string
    date: string
    amount: number
    status: 'paid' | 'pending' | 'overdue'
    description: string
  }>
  totalRevenue: number
}

export default function TenantBillingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [billing, setBilling] = useState<BillingData | null>(null)

  useEffect(() => {
    fetchBilling()
  }, [])

  const fetchBilling = async () => {
    try {
      setLoading(true)
      const response = await apiUtils.get<{ data: BillingData }>('/api/tenant/billing')
      if (response.data) {
        setBilling(response.data)
      }
    } catch (error) {
      console.error('Error fetching billing:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Paid</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">Pending</Badge>
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading billing data...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!billing) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8">
          <p className="text-gray-600 dark:text-gray-400">No billing data available</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        <div className="mb-6 flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/tenant-admin/settings')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Billing & Payments
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your subscription and billing information
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Current Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{billing.currentPlan.name}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                ₹{billing.currentPlan.price.toLocaleString()}/{billing.currentPlan.billingCycle === 'monthly' ? 'mo' : 'yr'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Next Billing Date</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {new Date(billing.currentPlan.nextBillingDate).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {billing.paymentMethod.type.toUpperCase()} •••• {billing.paymentMethod.last4}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Expires: {billing.paymentMethod.expiryDate}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {billing.invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <FileText className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-white font-medium">{invoice.id}</p>
                      <p className="text-sm text-gray-400">{invoice.description}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(invoice.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <p className="text-lg font-semibold text-white">
                      ₹{invoice.amount.toLocaleString()}
                    </p>
                    {getStatusBadge(invoice.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
