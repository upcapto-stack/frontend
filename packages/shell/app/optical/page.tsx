'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Eye, Plus, Calendar, TrendingUp, Users, FileText, ActivitySquare, ArrowRight, Eye as EyeIcon, UserCircle, AlertCircle } from 'lucide-react'

export default function OpticalDashboard() {
  const router = useRouter()
  const [loading] = useState(false)

  const modules = [
    {
      id: 'rx-capture',
      title: 'RX Capture',
      description: 'Digital prescription entry system',
      icon: Eye,
      path: '/optical/rx-capture',
      color: 'bg-indigo-500',
      stats: { total: 850, today: 23, pending: 12 }
    },
    {
      id: 'lens-wizard',
      title: 'Lens Wizard',
      description: 'Smart lens selection and configuration',
      icon: Eye,
      path: '/optical/lens-wizard',
      color: 'bg-violet-500',
      stats: { total: 320, today: 5, recommendations: 45 }
    },
    {
      id: 'lims-integration',
      title: 'LIMS Integration',
      description: 'Laboratory Information Management System',
      icon: ActivitySquare,
      path: '/optical/lims',
      color: 'bg-pink-500',
      stats: { total: 250, active: 12, pending: 8 }
    }
  ]

  const [recentOrders] = useState([
    {
      id: '1',
      patientName: 'Ramesh Kumar',
      orderNumber: 'ORD-2024-001',
      date: '2024-01-15',
      status: 'completed',
      amount: 4500,
      type: 'Eyeglasses'
    },
    {
      id: '2',
      patientName: 'Priya Sharma',
      orderNumber: 'ORD-2024-002',
      date: '2024-01-20',
      status: 'in-process',
      amount: 3200,
      type: 'Contact Lenses'
    },
    {
      id: '3',
      patientName: 'Amit Patel',
      orderNumber: 'ORD-2024-003',
      date: '2024-01-22',
      status: 'pending',
      amount: 6800,
      type: 'Eyeglasses'
    },
    {
      id: '4',
      patientName: 'Sneha Reddy',
      orderNumber: 'ORD-2024-004',
      date: '2024-01-18',
      status: 'completed',
      amount: 5200,
      type: 'Eyeglasses'
    }
  ])

  const stats = {
    totalOrders: 450,
    todayOrders: 15,
    pendingOrders: 25,
    totalRevenue: 1250000,
    avgOrderValue: 2800,
    prescriptions: 850
  }

  return (
    <AdminLayout>
      <div className="p-3 sm:p-4 md:p-6 lg:p-8 min-h-screen w-full">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Eye className="h-6 w-6 sm:h-8 sm:w-8 text-cyan-600 dark:text-cyan-400" />
                Optical Dashboard
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1 sm:mt-2">
                Overview of optical operations and prescriptions
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => router.push('/optical/rx-capture')}
                variant="outline"
              >
                <Eye className="h-4 w-4 mr-2" />
                RX Capture
              </Button>
              <Button
                onClick={() => router.push('/optical/lens-wizard')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Order
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
          <Card className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-800/20 border-cyan-200 dark:border-cyan-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-cyan-600 dark:text-cyan-400">Total Orders</p>
                  <p className="text-2xl sm:text-3xl font-bold text-cyan-900 dark:text-cyan-100 mt-2">{stats.totalOrders}</p>
                </div>
                <Eye className="h-8 w-8 sm:h-10 sm:w-10 text-cyan-500 dark:text-cyan-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">Today&apos;s Orders</p>
                  <p className="text-2xl sm:text-3xl font-bold text-blue-900 dark:text-blue-100 mt-2">{stats.todayOrders}</p>
                </div>
                <Calendar className="h-8 w-8 sm:h-10 sm:w-10 text-blue-500 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-purple-600 dark:text-purple-400">Total Revenue</p>
                  <p className="text-xl sm:text-2xl font-bold text-purple-900 dark:text-purple-100 mt-2">
                    ₹{(stats.totalRevenue / 1000).toFixed(0)}K
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 sm:h-10 sm:w-10 text-purple-500 dark:text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-green-600 dark:text-green-400">Total Prescriptions</p>
                  <p className="text-2xl sm:text-3xl font-bold text-green-900 dark:text-green-100 mt-2">{stats.prescriptions}</p>
                </div>
                <FileText className="h-8 w-8 sm:h-10 sm:w-10 text-green-500 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {/* Modules */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl font-semibold">Optical Modules</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {modules.map((module) => {
                    const IconComponent = module.icon
                    return (
                      <Card
                        key={module.id}
                        className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-200 dark:border-gray-700 hover:border-cyan-300 dark:hover:border-cyan-700"
                        onClick={() => router.push(module.path)}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <div className={`p-3 rounded-lg ${module.color} bg-opacity-10 dark:bg-opacity-20 group-hover:scale-110 transition-transform`}>
                              <IconComponent className={`h-6 w-6 ${module.color.replace('bg-', 'text-')}`} />
                            </div>
                            <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors" />
                          </div>
                          <CardTitle className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mt-3">
                            {module.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-4">
                            {module.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {Object.entries(module.stats).map(([key, value]) => (
                              <Badge key={key} variant="outline" className="text-xs">
                                {key}: {value}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl font-semibold">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Pending Orders</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.pendingOrders}</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-yellow-500" />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Avg Order Value</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{stats.avgOrderValue}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg sm:text-xl font-semibold">Recent Orders</CardTitle>
              <Button variant="outline" size="sm" onClick={() => router.push('/orders')}>
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => router.push(`/orders/${order.id}`)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-semibold text-gray-900 dark:text-white">{order.orderNumber}</p>
                      <Badge
                        variant={
                          order.status === 'completed' ? 'default' :
                          order.status === 'in-process' ? 'secondary' : 'outline'
                        }
                        className={
                          order.status === 'completed' ? 'bg-green-500' :
                          order.status === 'in-process' ? 'bg-blue-500' : ''
                        }
                      >
                        {order.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{order.patientName}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                      <span>{new Date(order.date).toLocaleDateString()}</span>
                      <span>{order.type}</span>
                      <span className="font-semibold text-gray-900 dark:text-white">₹{order.amount.toLocaleString()}</span>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}


