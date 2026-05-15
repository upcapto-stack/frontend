'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { POS_ROUTES } from '@/lib/pos-routes'
import {
  ShoppingCart,
  Users,
  Package,
  FileText,
  RotateCcw,
  BarChart3,
  Settings,
  ArrowRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  Glasses,
} from 'lucide-react'

function shellReportsHubHref(): string {
  const env = process.env.NEXT_PUBLIC_SHELL_URL?.replace(/\/$/, '')
  if (env && env.startsWith('http')) return `${env}/reports`
  if (typeof window !== 'undefined') {
    try {
      const u = new URL(window.location.href)
      if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') {
        u.port = '3000'
        u.pathname = '/reports'
        u.search = ''
        u.hash = ''
        return u.toString()
      }
    } catch {
      /* ignore */
    }
  }
  return 'http://localhost:3000/reports'
}

export default function POSDashboardPage() {
  const router = useRouter()
  const [registerStatus, setRegisterStatus] = useState<'OPEN' | 'CLOSED'>('OPEN')
  
  // Store name - can be replaced with actual store data from context/API
  const storeName = 'Downtown Store' // TODO: Get from store context/API
  
  // Mock data
  const stats = {
    todaySales: 45230,
    transactions: 42,
    avgTicket: 1077,
    cashCollected: 20000,
    pendingOrders: 3,
    salesGrowth: 15,
  }

  const recentTransactions = [
    {
      id: 'INV0012',
      time: '14:30',
      customer: 'Walk-in',
      amount: 2450,
      status: 'Paid',
    },
    {
      id: 'INV0011',
      time: '14:15',
      customer: 'Raj K.',
      amount: 5230,
      status: 'Paid',
    },
    {
      id: 'INV0010',
      time: '13:45',
      customer: 'Priya S.',
      amount: 1890,
      status: 'Paid',
    },
  ]

  const quickActions = [
    {
      icon: ShoppingCart,
      title: 'New Sale',
      subtitle: 'Start Here',
      route: '/pos/billing',
      isExternal: false,
      color: 'bg-blue-500',
    },
    {
      icon: Users,
      title: 'Customers',
      subtitle: 'Management',
      route: '/pos/customers',
      isExternal: false, // Internal POS page linked to CRM
      color: 'bg-green-500',
    },
    {
      icon: Package,
      title: 'Products',
      subtitle: 'Catalog',
      route: '/pos/products',
      isExternal: false, // Internal POS page linked to Inventory
      color: 'bg-purple-500',
    },
    {
      icon: FileText,
      title: 'Returns',
      subtitle: '& Exchanges',
      route: '/pos/returns',
      isExternal: false,
      color: 'bg-orange-500',
    },
    {
      icon: RotateCcw,
      title: 'Lab Jobs',
      subtitle: 'Management',
      route: '/pos/lab-jobs',
      isExternal: false,
      color: 'bg-indigo-500',
    },
    {
      icon: BarChart3,
      title: 'Reports',
      subtitle: '& Analytics',
      route: '/pos/reports',
      isExternal: false,
      color: 'bg-pink-500',
    },
  ]

  // Get microservice URLs from environment variables
  const getMicroserviceUrl = (path: string): string | null => {
    const CRM_URL = process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001'
    const INVENTORY_URL = process.env.NEXT_PUBLIC_INVENTORY_URL || 'http://localhost:3004'
    
    // CRM routes
    if (path.startsWith('/crm')) {
      return `${CRM_URL}${path}`
    }
    
    // Catalog/Inventory routes
    if (path.startsWith('/catalog')) {
      return `${INVENTORY_URL}${path}`
    }
    
    return null // Internal route, use router.push
  }

  const handleActionClick = (action: typeof quickActions[0]) => {
    if (action.isExternal) {
      const microserviceUrl = getMicroserviceUrl(action.route)
      if (microserviceUrl) {
        window.location.href = microserviceUrl
      } else {
        router.push(action.route)
      }
    } else {
      router.push(action.route)
    }
  }

  const handleNewSale = () => {
    router.push('/pos/billing')
  }

  return (
    <Layout>
      {/* POS Header Bar - Height: 72px */}
      <div className="bg-gray-800 dark:bg-gray-900 text-white h-[72px] px-6 py-4">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold">{storeName}</span>
            <span className="text-sm">👤 John Doe</span>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-gray-700"
              onClick={() => router.push('/pos/register')}
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-gray-700"
              onClick={() => router.push(POS_ROUTES.optical.orders)}
            >
              <Glasses className="h-4 w-4 mr-2" />
              Optical
            </Button>
            <Button asChild variant="ghost" size="sm" className="text-white hover:bg-gray-700">
              <a href={shellReportsHubHref()} target="_blank" rel="noreferrer">
                <BarChart3 className="h-4 w-4 mr-2" />
                All reports hub
              </a>
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <Badge
              className={
                registerStatus === 'OPEN'
                  ? 'bg-green-500 text-white text-xs font-semibold'
                  : 'bg-red-500 text-white text-xs font-semibold'
              }
            >
              Register Status: {registerStatus}
            </Badge>
            <span className="text-sm font-medium">Cash: ₹5,000</span>
            <span className="text-sm font-medium">Shift: 09:00 AM -</span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Dashboard Stats - Height: 120px */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md h-[120px] flex flex-col">
            <CardHeader className="pb-2 flex-shrink-0">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Today&apos;s Sales
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between relative">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{stats.todaySales.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-green-600 text-xs mt-1">
                <TrendingUp className="h-3 w-3" />
                +{stats.salesGrowth}% 📈
              </div>
              <div className="absolute top-2 right-2 opacity-30">
                <ShoppingCart className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md h-[120px] flex flex-col">
            <CardHeader className="pb-2 flex-shrink-0">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Transactions
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between relative">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.transactions}
              </div>
              <div className="absolute top-2 right-2 opacity-30">
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md h-[120px] flex flex-col">
            <CardHeader className="pb-2 flex-shrink-0">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Avg Ticket
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between relative">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{stats.avgTicket}
              </div>
              <div className="absolute top-2 right-2 opacity-30">
                <BarChart3 className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md h-[120px] flex flex-col">
            <CardHeader className="pb-2 flex-shrink-0">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Cash Collected
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between relative">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{stats.cashCollected.toLocaleString()}
              </div>
              <div className="absolute top-2 right-2 opacity-30">
                <Clock className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md h-[120px] flex flex-col">
            <CardHeader className="pb-2 flex-shrink-0">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Pending Orders
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between relative">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.pendingOrders}
              </div>
              <div className="absolute top-2 right-2 opacity-30">
                <Clock className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions Grid - 2x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon
            return (
              <Card
                key={index}
                className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer transform hover:scale-[1.02] h-[140px]"
                onClick={() => handleActionClick(action)}
              >
                <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                  <div className={`${action.color} rounded-full p-4 mb-4 w-16 h-16 flex items-center justify-center`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {action.subtitle}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Recent Transactions - Height: 300px */}
        <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Transactions
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/pos/transactions')}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              View All
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto max-h-[300px]">
              <table className="w-full">
                <thead className="sticky top-0 bg-white dark:bg-gray-800">
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Time
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Invoice
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Customer
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Amount
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map((txn) => (
                    <tr
                      key={txn.id}
                      className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                      onClick={() => router.push(`/pos/invoice/${txn.id}`)}
                    >
                      <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                        {txn.time}
                      </td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">
                        #{txn.id}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                        {txn.customer}
                      </td>
                      <td className="py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">
                        ₹{txn.amount.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-0">
                          <CheckCircle2 className="h-3 w-3 mr-1 inline" />
                          Paid ✓
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

