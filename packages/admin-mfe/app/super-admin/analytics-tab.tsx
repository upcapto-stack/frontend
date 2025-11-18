'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BarChart3, PieChart, LineChart, TrendingUp } from 'lucide-react'

export default function AnalyticsTab() {
  return (
    <div className="space-y-6">
      <div className="text-center py-12">
        <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Platform Analytics & Insights
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          Advanced analytics dashboard with real-time metrics, revenue tracking, and business intelligence.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-blue-500 to-purple-600">
            <BarChart3 className="h-6 w-6" />
            <span className="text-sm">Revenue Analytics</span>
          </Button>
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-green-500 to-emerald-600">
            <PieChart className="h-6 w-6" />
            <span className="text-sm">Usage Reports</span>
          </Button>
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-orange-500 to-red-600">
            <LineChart className="h-6 w-6" />
            <span className="text-sm">Performance Metrics</span>
          </Button>
          <Button className="h-24 flex-col space-y-2 bg-gradient-to-r from-purple-500 to-pink-600">
            <TrendingUp className="h-6 w-6" />
            <span className="text-sm">Growth Trends</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
