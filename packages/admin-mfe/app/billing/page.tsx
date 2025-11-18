'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  CreditCard, 
  TrendingUp, 
  Users, 
  Building2, 
  Calendar, 
  FileText, 
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Download,
  Eye,
  Edit,
  Plus,
  Filter,
  Search,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'

export default function BillingDashboard() {
  const router = useRouter()

  const billingStats = [
    {
      title: 'Total Revenue',
      value: '$125,430',
      change: '+12.5%',
      trend: 'up',
      icon: <DollarSign className="h-6 w-6 text-green-600" />
    },
    {
      title: 'Active Subscriptions',
      value: '1,247',
      change: '+8.2%',
      trend: 'up',
      icon: <Users className="h-6 w-6 text-blue-600" />
    },
    {
      title: 'Monthly Recurring Revenue',
      value: '$45,280',
      change: '+15.3%',
      trend: 'up',
      icon: <TrendingUp className="h-6 w-6 text-purple-600" />
    },
    {
      title: 'Overdue Payments',
      value: '$3,420',
      change: '-5.1%',
      trend: 'down',
      icon: <AlertCircle className="h-6 w-6 text-red-600" />
    }
  ]

  const recentInvoices = [
    {
      id: 'INV-001',
      tenant: 'Acme Corp',
      amount: '$2,500',
      status: 'paid',
      date: '2024-12-15',
      plan: 'Enterprise'
    },
    {
      id: 'INV-002',
      tenant: 'TechStart Inc',
      amount: '$1,200',
      status: 'pending',
      date: '2024-12-14',
      plan: 'Premium'
    },
    {
      id: 'INV-003',
      tenant: 'Global Solutions',
      amount: '$5,000',
      status: 'paid',
      date: '2024-12-13',
      plan: 'Enterprise'
    },
    {
      id: 'INV-004',
      tenant: 'StartUp Hub',
      amount: '$800',
      status: 'overdue',
      date: '2024-12-10',
      plan: 'Basic'
    }
  ]

  const billingModules = [
    {
      title: 'Invoice Management',
      description: 'Create, send, and track invoices',
      icon: <FileText className="h-6 w-6" />,
      path: '/billing/invoices',
      color: 'bg-blue-500'
    },
    {
      title: 'Subscription Plans',
      description: 'Manage subscription tiers and pricing',
      icon: <CreditCard className="h-6 w-6" />,
      path: '/billing/plans',
      color: 'bg-green-500'
    },
    {
      title: 'Payment Methods',
      description: 'Configure payment gateways and methods',
      icon: <DollarSign className="h-6 w-6" />,
      path: '/billing/payments',
      color: 'bg-purple-500'
    },
    {
      title: 'Revenue Analytics',
      description: 'Detailed revenue and billing analytics',
      icon: <BarChart3 className="h-6 w-6" />,
      path: '/billing/analytics',
      color: 'bg-orange-500'
    },
    {
      title: 'Billing Reports',
      description: 'Generate comprehensive billing reports',
      icon: <PieChart className="h-6 w-6" />,
      path: '/billing/reports',
      color: 'bg-red-500'
    },
    {
      title: 'Tax Management',
      description: 'Handle tax calculations and compliance',
      icon: <FileText className="h-6 w-6" />,
      path: '/billing/tax',
      color: 'bg-indigo-500'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800">Paid</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800">Overdue</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <DollarSign className="h-8 w-8 mr-3 text-green-600" />
              Billing Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Manage subscriptions, invoices, and revenue analytics
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={() => router.back()}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
              <span>Back to Dashboard</span>
            </Button>
            <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </div>
        </div>
      </div>

      {/* Billing Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {billingStats.map((stat, index) => (
          <Card key={index} className="bg-white/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} from last month
                  </p>
                </div>
                {stat.icon}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Invoices */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Invoices</span>
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View All
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInvoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{invoice.id}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{invoice.tenant}</p>
                    <p className="text-xs text-gray-500">{invoice.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">{invoice.amount}</p>
                    {getStatusBadge(invoice.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Billing Modules */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle>Billing Modules</CardTitle>
            <CardDescription>Access billing management tools</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {billingModules.slice(0, 4).map((module, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                  onClick={() => router.push(module.path)}
                >
                  <div className={`w-10 h-10 rounded-lg ${module.color} flex items-center justify-center text-white mb-3`}>
                    {module.icon}
                  </div>
                  <p className="font-semibold text-sm text-gray-900 dark:text-white">{module.title}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{module.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* All Billing Modules */}
      <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle>All Billing Features</CardTitle>
          <CardDescription>Complete billing management suite</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {billingModules.map((module, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all duration-200 cursor-pointer group"
                onClick={() => router.push(module.path)}
              >
                <div className={`w-12 h-12 rounded-xl ${module.color} flex items-center justify-center text-white shadow-lg mb-4`}>
                  {module.icon}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                  {module.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 mb-4">
                  {module.description}
                </p>
                <Button 
                  size="sm" 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  Access
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
