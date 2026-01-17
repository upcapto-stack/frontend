'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import AdminLayout from '@/components/layout/AdminLayout'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, ArrowLeft, DollarSign, CreditCard, Calendar, FileText, TrendingUp, Eye, BarChart3 } from 'lucide-react'
import Link from 'next/link'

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
  lifetimeValue: number
}

interface CompanyBillingPageProps {
  params: Promise<{ companyId: string }>
}

export default function CompanyBillingPage({ params }: CompanyBillingPageProps) {
  const router = useRouter()
  const resolvedParams = use(params)
  const [billing, setBilling] = useState<BillingData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBilling = async () => {
      setLoading(true)
      try {
        // TODO: Replace with actual API call using service layer
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const demoBilling: BillingData = {
          currentPlan: {
            name: 'Enterprise',
            price: 50000,
            currency: 'INR',
            billingCycle: 'monthly',
            nextBillingDate: '2025-02-15'
          },
          paymentMethod: {
            type: 'card',
            last4: '4242',
            expiryDate: '12/25'
          },
          invoices: [
            {
              id: 'INV-001',
              date: '2024-12-15',
              amount: 50000,
              status: 'paid',
              description: 'Monthly subscription - Enterprise Plan'
            },
            {
              id: 'INV-002',
              date: '2024-11-15',
              amount: 50000,
              status: 'paid',
              description: 'Monthly subscription - Enterprise Plan'
            },
            {
              id: 'INV-003',
              date: '2024-10-15',
              amount: 50000,
              status: 'paid',
              description: 'Monthly subscription - Enterprise Plan'
            }
          ],
          totalRevenue: 150000,
          lifetimeValue: 600000
        }
        
        setBilling(demoBilling)
      } catch (error) {
        console.error('Error fetching billing:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBilling()
  }, [resolvedParams.companyId])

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
            <p className="mt-4 text-gray-200">Loading billing data...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!billing) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <DollarSign className="mx-auto h-12 w-12 text-gray-200" />
            <h3 className="mt-2 text-sm font-medium text-white">Billing data not found</h3>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.push(`/platform/companies/${resolvedParams.companyId}/overview`)}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Overview</span>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Billing Overview
              </h1>
              <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50">
                READ-ONLY
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Link href={`/platform/companies/${resolvedParams.companyId}/overview`}>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Overview
                </Button>
              </Link>
              <Link href={`/platform/companies/${resolvedParams.companyId}/usage`}>
                <Button variant="outline" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Usage
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-gray-200 mt-2">
            Platform Admin - READ-ONLY Billing Overview. Billing management is tenant-operational.
          </p>
        </div>

        {/* Revenue Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white text-sm font-medium">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">
                ₹{billing.totalRevenue.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white text-sm font-medium">Lifetime Value</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-white">
                ₹{billing.lifetimeValue.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white text-sm font-medium">Current Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-white">{billing.currentPlan.name}</p>
              <p className="text-sm text-gray-300 mt-1">
                ₹{billing.currentPlan.price.toLocaleString()}/{billing.currentPlan.billingCycle === 'monthly' ? 'mo' : 'yr'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Current Plan Details */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Current Subscription</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-300 mb-1">Plan Name</p>
                <p className="text-lg font-semibold text-white">{billing.currentPlan.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-300 mb-1">Billing Cycle</p>
                <p className="text-lg font-semibold text-white capitalize">{billing.currentPlan.billingCycle}</p>
              </div>
              <div>
                <p className="text-sm text-gray-300 mb-1">Next Billing Date</p>
                <p className="text-lg font-semibold text-white">
                  {new Date(billing.currentPlan.nextBillingDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-300 mb-1">Payment Method</p>
                <p className="text-lg font-semibold text-white">
                  {billing.paymentMethod.type.toUpperCase()} •••• {billing.paymentMethod.last4}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Invoices */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Recent Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {billing.invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10"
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
