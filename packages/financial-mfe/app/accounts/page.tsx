'use client'

import React from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function FinancialAccountsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🏦 Financial Accounts</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage financial accounts and balances</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Bank Accounts</h3>
              <p className="text-gray-600 dark:text-gray-400">Manage bank account details</p>
              <Button className="mt-4 w-full">View Accounts</Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Credit Cards</h3>
              <p className="text-gray-600 dark:text-gray-400">Manage credit card accounts</p>
              <Button className="mt-4 w-full">View Cards</Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Investment</h3>
              <p className="text-gray-600 dark:text-gray-400">Investment account management</p>
              <Button className="mt-4 w-full">View Investments</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
