'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, TrendingUp, DollarSign, Calendar, DollarSign as DollarIcon, Calendar as CalendarIcon } from 'lucide-react'

export default function CommissionsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black dark:text-white">Commissions</h1>
            <p className="text-gray-200">Sales management and tracking</p>
          </div>
        </div>

        {/* Commissions Content */}
        <Card>
          <CardHeader>
            <CardTitle>Commission Reports</CardTitle>
            <CardDescription>View and manage sales commissions</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400">Commissions content coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}