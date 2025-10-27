'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRouter } from 'next/navigation'
import { Package, TrendingUp, DollarSign, Users, ShoppingCart, BarChart3, Activity, CheckCircle, AlertCircle, Building2, User, Check, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function ERPDashboard() {
  const router = useRouter()

  const handleNavigation = (path: string) => {
    router.push(path)
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black dark:text-white">ERP Dashboard</h1>
            <p className="text-black dark:text-white">Enterprise resource planning overview</p>
          </div>
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
              onClick={() => handleNavigation('/inventory/warehouse')}
            >
              <Package className="w-4 h-4 mr-2" />
              Manage Inventory
            </Button>
            <Button 
              className="bg-orange-400 hover:bg-orange-600 text-white"
              onClick={() => handleNavigation('/sales/orders')}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              New Order
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">$125,430</div>
              <p className="text-xs text-black dark:text-white">
                <span className="text-green-400">+12.5%</span> from last month
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">1,234</div>
              <p className="text-xs text-black dark:text-white">
                <span className="text-blue-400">+8.2%</span> from last month
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Inventory Items</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">5,678</div>
              <p className="text-xs text-black dark:text-white">
                <span className="text-purple-400">+15.3%</span> items in stock
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">89</div>
              <p className="text-xs text-black dark:text-white">
                <span className="text-green-400">+5</span> this week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-black dark:text-white">Revenue Trend</CardTitle>
              <CardDescription className="text-black dark:text-white">Monthly revenue analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-black dark:text-white">Chart will be implemented here</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-black dark:text-white">Order Status</CardTitle>
              <CardDescription className="text-black dark:text-white">Current order distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-black dark:text-white">Chart will be implemented here</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Recent Activity</CardTitle>
            <CardDescription className="text-black dark:text-white">Latest system activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <ShoppingCart className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-black dark:text-white">New order received</p>
                  <p className="text-xs text-black dark:text-white">Order #12345 for $1,250</p>
                </div>
                <Badge variant="secondary">New</Badge>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-black dark:text-white">Inventory updated</p>
                  <p className="text-xs text-black dark:text-white">50 new items added to stock</p>
                </div>
                <Badge variant="outline">Completed</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
