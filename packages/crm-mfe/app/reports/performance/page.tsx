'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Activity,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Target,
  Award,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
  Download,
  Filter,
  Plus,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  BarChart3,
  Clock
} from 'lucide-react'

export default function PerformanceMetrics() {
  const router = useRouter()
  const [timeRange, setTimeRange] = useState('monthly')

  const metrics = [
    { id: 'MET-001', name: 'Sales Revenue', type: 'Financial', value: '₹5,000,000', trend: '+15%', status: 'Active' },
    { id: 'MET-002', name: 'Customer Count', type: 'Customer', value: '2,500', trend: '+10%', status: 'Active' },
    { id: 'MET-003', name: 'Conversion Rate', type: 'Marketing', value: '25%', trend: '+5%', status: 'Active' },
    { id: 'MET-004', name: 'Average Order', type: 'Sales', value: '₹2,500', trend: '+8%', status: 'Active' },
    { id: 'MET-005', name: 'Customer Satisfaction', type: 'Service', value: '4.8/5', trend: '+0.2', status: 'Active' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Activity className="h-7 w-7 text-blue-600" />
                📈 Performance Metrics
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                KPI Tracking & Real-time Monitoring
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
              <Button variant="outline" size="sm" onClick={() => router.push('/reports')}>
                Back to Reports
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Metrics Overview */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">METRICS OVERVIEW</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Metrics</span>
                <BarChart3 className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">100</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View All]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Active Metrics</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">80</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Active]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Custom Metrics</span>
                <Edit className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">20</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Custom]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">System Metrics</span>
                <Activity className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">80</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View System]
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Metric Accuracy</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">99.5%</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Update Frequency</span>
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">Real-time</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Data Quality</span>
                <Award className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">98%</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">User Satisfaction</span>
                <Award className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">4.8/5 Stars</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>
          </div>
        </div>

        {/* Metrics List */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">METRICS LIST</h2>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Metric
            </Button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Metric ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Value</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Trend</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {metrics.map((metric) => (
                  <tr key={metric.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{metric.id}</td>
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{metric.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{metric.type}</td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-900">{metric.value}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center text-sm font-medium text-green-600">
                        <ArrowUp className="h-4 w-4 mr-1" />
                        {metric.trend}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        ✅ {metric.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Metrics Dashboard */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">📊 METRICS DASHBOARD</h2>
          
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-gray-900">Key Performance Indicators</h3>
            
            <div className="border rounded-lg p-6 bg-gray-50 space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Sales Revenue</div>
                    <div className="text-xl font-bold text-gray-900">₹5,000,000</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <ArrowUp className="h-5 w-5" />
                  <span className="text-lg font-semibold">+15%</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Customer Count</div>
                    <div className="text-xl font-bold text-gray-900">2,500</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <ArrowUp className="h-5 w-5" />
                  <span className="text-lg font-semibold">+10%</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Target className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Conversion Rate</div>
                    <div className="text-xl font-bold text-gray-900">25%</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <ArrowUp className="h-5 w-5" />
                  <span className="text-lg font-semibold">+5%</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Average Order</div>
                    <div className="text-xl font-bold text-gray-900">₹2,500</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <ArrowUp className="h-5 w-5" />
                  <span className="text-lg font-semibold">+8%</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Award className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Customer Satisfaction</div>
                    <div className="text-xl font-bold text-gray-900">4.8/5</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <ArrowUp className="h-5 w-5" />
                  <span className="text-lg font-semibold">+0.2</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">QUICK ACTIONS</h2>
          
          <div className="flex flex-wrap gap-4">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Metric
            </Button>
            <Button variant="outline" onClick={() => router.push('/reports/analytics')}>
              <BarChart3 className="h-4 w-4 mr-2" />
              View Analytics
            </Button>
            <Button variant="outline" onClick={() => router.push('/reports/export')}>
              <Download className="h-4 w-4 mr-2" />
              Export Metrics
            </Button>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter Metrics
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

