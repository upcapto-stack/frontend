'use client'

import React from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, TrendingUp, DollarSign, BarChart3, Download } from 'lucide-react'

export default function FinancialReportsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📊 Financial Reports</h1>
          <p className="text-gray-600 dark:text-gray-400">Generate and view financial reports</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <FileText className="h-8 w-8 text-blue-600" />
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Income Statement</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Revenue and expense report</p>
              <Button className="w-full">Generate Report</Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Balance Sheet</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Assets, liabilities, and equity</p>
              <Button className="w-full">Generate Report</Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <BarChart3 className="h-8 w-8 text-purple-600" />
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Cash Flow Statement</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Cash inflows and outflows</p>
              <Button className="w-full">Generate Report</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}