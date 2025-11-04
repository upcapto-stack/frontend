'use client'

import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, TrendingUp, DollarSign, Calendar, BarChart3, Download, Printer } from 'lucide-react'

export default function ReportsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black dark:text-white">Sales Reports</h1>
            <p className="text-gray-600 dark:text-gray-400">Sales management and tracking</p>
          </div>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Report Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-green-600" />
                Revenue Report
              </CardTitle>
              <CardDescription>Daily, weekly, monthly revenue reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-2xl font-bold">₹2,45,000</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">This month</p>
                <Button variant="outline" className="w-full mt-4">
                  View Report
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                Sales Report
              </CardTitle>
              <CardDescription>Product and category sales analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-2xl font-bold">1,234</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total orders</p>
                <Button variant="outline" className="w-full mt-4">
                  View Report
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
                Performance Report
              </CardTitle>
              <CardDescription>Sales team and store performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-2xl font-bold">+15.2%</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Growth rate</p>
                <Button variant="outline" className="w-full mt-4">
                  View Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Report Generation</CardTitle>
            <CardDescription>Generate reports with custom filters</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" className="justify-start h-auto py-4">
                <Calendar className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Date Range Report</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Custom date selection</div>
                </div>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-4">
                <ShoppingCart className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Product Report</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">By product or category</div>
                </div>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-4">
                <Printer className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Print Report</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Print current view</div>
                </div>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-4">
                <Download className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Export Data</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">CSV, Excel, PDF</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}