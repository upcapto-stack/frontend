'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Package,
  Target,
  Activity,
  Award,
  ArrowUp,
  RefreshCw,
  Download,
  Filter,
  Calendar,
  Eye
} from 'lucide-react'

export default function AnalyticsDashboard() {
  const router = useRouter()
  const [timeRange, setTimeRange] = useState('monthly')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp className="h-7 w-7 text-blue-600" />
                📈 Analytics Dashboard
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Key Metrics & Performance Analytics
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border rounded-lg text-sm"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button size="sm" onClick={() => router.push('/reports')}>
                Back to Reports
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">KEY METRICS</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Revenue</span>
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">₹5,000,000</div>
              <div className="flex items-center text-xs text-green-600 mt-2">
                <ArrowUp className="h-3 w-3 mr-1" />
                +15% from last month
              </div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Customers</span>
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">2,500</div>
              <div className="flex items-center text-xs text-green-600 mt-2">
                <ArrowUp className="h-3 w-3 mr-1" />
                +10% from last month
              </div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Orders</span>
                <Package className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">1,200</div>
              <div className="flex items-center text-xs text-green-600 mt-2">
                <ArrowUp className="h-3 w-3 mr-1" />
                +8% from last month
              </div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Products</span>
                <Package className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">500</div>
              <div className="flex items-center text-xs text-green-600 mt-2">
                <ArrowUp className="h-3 w-3 mr-1" />
                +5% from last month
              </div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Growth Rate</span>
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">+15% Monthly</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Conversion Rate</span>
                <Target className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">25%</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Average Order</span>
                <DollarSign className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">₹2,500</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Customer Satisfaction</span>
                <Award className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">4.8/5 Stars</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">REVENUE CHART</h2>
          
          <div className="mb-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">📈 Revenue Trend Chart</h3>
            
            {/* Chart Visualization */}
            <div className="border rounded-lg p-6 bg-gray-50">
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Revenue Trend Over Time</h4>
              </div>
              
              {/* Simple ASCII-style Chart Representation */}
              <div className="space-y-2 font-mono text-xs">
                <div className="flex items-center">
                  <span className="w-24 text-right mr-4">₹6,000,000</span>
                  <div className="flex-1 h-1 bg-gray-200"></div>
                </div>
                <div className="flex items-center">
                  <span className="w-24 text-right mr-4">₹5,000,000</span>
                  <div className="flex-1 flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                    <span className="text-blue-600">Total Revenue</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="w-24 text-right mr-4">₹4,000,000</span>
                  <div className="flex-1 flex items-center">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                    <span className="text-green-600">Monthly Revenue</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="w-24 text-right mr-4">₹3,000,000</span>
                  <div className="flex-1 flex items-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-2"></div>
                    <span className="text-purple-600">Quarterly Revenue</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="w-24 text-right mr-4"></span>
                  <div className="flex-1 flex justify-between text-xs text-gray-600">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                    <span>Jul</span>
                    <span>Aug</span>
                    <span>Sep</span>
                    <span>Oct</span>
                    <span>Nov</span>
                    <span>Dec</span>
                  </div>
                </div>
              </div>

              {/* Chart Legend */}
              <div className="mt-6 flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-600">Total Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-gray-600">Monthly Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Quarterly Revenue</span>
                </div>
              </div>

              {/* Note about chart visualization */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Note:</strong> Integrate with a charting library like Chart.js, Recharts, or Victory to display interactive revenue trend charts with real data visualization.
                </p>
              </div>
            </div>
          </div>

          {/* Additional Insights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="border rounded-lg p-4 bg-green-50">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="text-sm font-semibold text-green-900">Highest Month</span>
              </div>
              <div className="text-lg font-bold text-green-900">December</div>
              <div className="text-sm text-green-700">₹550,000</div>
            </div>

            <div className="border rounded-lg p-4 bg-blue-50">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-semibold text-blue-900">Average Monthly</span>
              </div>
              <div className="text-lg font-bold text-blue-900">₹416,667</div>
              <div className="text-sm text-blue-700">Across 12 months</div>
            </div>

            <div className="border rounded-lg p-4 bg-purple-50">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <span className="text-sm font-semibold text-purple-900">YTD Growth</span>
              </div>
              <div className="text-lg font-bold text-purple-900">+18.5%</div>
              <div className="text-sm text-purple-700">Year to Date</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">QUICK ACTIONS</h2>
          
          <div className="flex flex-wrap gap-4">
            <Button onClick={() => router.push('/reports/custom')}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Create Custom Report
            </Button>
            <Button variant="outline" onClick={() => router.push('/reports/performance')}>
              <Activity className="h-4 w-4 mr-2" />
              View Metrics
            </Button>
            <Button variant="outline" onClick={() => router.push('/reports/export')}>
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter Analytics
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

