'use client'

import React from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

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
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Income Statement</h3>
              <p className="text-gray-600 dark:text-gray-400">Revenue and expense report</p>
              <Button className="mt-4 w-full">Generate Report</Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Balance Sheet</h3>
              <p className="text-gray-600 dark:text-gray-400">Assets and liabilities report</p>
              <Button className="mt-4 w-full">Generate Report</Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Cash Flow</h3>
              <p className="text-gray-600 dark:text-gray-400">Cash flow statement</p>
              <Button className="mt-4 w-full">Generate Report</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
