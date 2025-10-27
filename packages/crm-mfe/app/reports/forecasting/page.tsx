'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  PieChart,
  TrendingUp,
  Activity,
  Eye,
  Edit,
  RefreshCw,
  Download,
  Plus,
  CheckCircle,
  Calendar,
  BarChart3,
  Target,
  ArrowUp,
  Brain
} from 'lucide-react'

export default function SalesForecasting() {
  const router = useRouter()
  const [forecastPeriod, setForecastPeriod] = useState('12months')

  const forecasts = [
    { id: 'FOR-001', name: 'Sales Forecast', type: 'Revenue', period: '12 months', accuracy: '85%', confidence: '90%', status: 'Active' },
    { id: 'FOR-002', name: 'Customer Forecast', type: 'Customer', period: '6 months', accuracy: '80%', confidence: '85%', status: 'Active' },
    { id: 'FOR-003', name: 'Inventory Forecast', type: 'Inventory', period: '3 months', accuracy: '90%', confidence: '95%', status: 'Active' },
    { id: 'FOR-004', name: 'Marketing Forecast', type: 'Marketing', period: '9 months', accuracy: '75%', confidence: '80%', status: 'Active' },
    { id: 'FOR-005', name: 'Performance Forecast', type: 'Performance', period: '12 months', accuracy: '88%', confidence: '92%', status: 'Active' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <PieChart className="h-7 w-7 text-blue-600" />
                📈 Sales Forecasting
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                AI-Powered Sales Predictions & Trend Analysis
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select 
                value={forecastPeriod}
                onChange={(e) => setForecastPeriod(e.target.value)}
                className="px-3 py-2 border rounded-lg text-sm"
              >
                <option value="3months">3 Months</option>
                <option value="6months">6 Months</option>
                <option value="12months">12 Months</option>
                <option value="24months">24 Months</option>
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
        {/* Forecasting Overview */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">FORECASTING OVERVIEW</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Forecasts</span>
                <PieChart className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">15</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View All]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Active Forecasts</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">10</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Active]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Forecast Accuracy</span>
                <Target className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">85%</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Forecast Confidence</span>
                <Brain className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">90%</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Forecast Period</span>
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">12 months</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Forecast Method</span>
                <Brain className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">Machine Learning</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Data Points</span>
                <BarChart3 className="h-5 w-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">1,000</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>

            <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Update Frequency</span>
                <RefreshCw className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">Daily</div>
              <Button variant="link" size="sm" className="text-xs p-0 h-auto mt-2">
                [View Details]
              </Button>
            </div>
          </div>
        </div>

        {/* Forecast List */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">FORECAST LIST</h2>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Create Forecast
            </Button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Forecast ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Period</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Accuracy</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Confidence</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {forecasts.map((forecast) => (
                  <tr key={forecast.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{forecast.id}</td>
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{forecast.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{forecast.type}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{forecast.period}</td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-900">{forecast.accuracy}</td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-900">{forecast.confidence}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {forecast.status}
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
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Forecast Chart */}
        <div className="bg-white rounded-lg border p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">📈 FORECAST CHART</h2>
          
          <div className="mb-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Sales Forecast Chart</h3>
            
            {/* Chart Visualization */}
            <div className="border rounded-lg p-6 bg-gray-50">
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Sales Forecast Over Time</h4>
              </div>
              
              {/* Simple Chart Representation */}
              <div className="space-y-2 font-mono text-xs">
                <div className="flex items-center">
                  <span className="w-24 text-right mr-4">₹6,000,000</span>
                  <div className="flex-1 h-1 bg-gray-200"></div>
                </div>
                <div className="flex items-center">
                  <span className="w-24 text-right mr-4">₹5,000,000</span>
                  <div className="flex-1 flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                    <span className="text-blue-600">Actual Sales</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="w-24 text-right mr-4">₹4,000,000</span>
                  <div className="flex-1 flex items-center">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                    <span className="text-green-600">Forecast Sales</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="w-24 text-right mr-4">₹3,000,000</span>
                  <div className="flex-1 flex items-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-2"></div>
                    <span className="text-purple-600">Confidence Interval</span>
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
                  <span className="text-gray-600">Actual Sales</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-gray-600">Forecast Sales</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Confidence Interval</span>
                </div>
              </div>

              {/* Note about AI forecasting */}
              <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-purple-900">
                  <strong>🤖 AI-Powered Forecasting:</strong> This forecast uses machine learning algorithms trained on historical sales data, market trends, and seasonal patterns to predict future sales with 85% accuracy and 90% confidence.
                </p>
              </div>
            </div>
          </div>

          {/* Forecast Insights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="border rounded-lg p-4 bg-green-50">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="text-sm font-semibold text-green-900">Projected Growth</span>
              </div>
              <div className="text-lg font-bold text-green-900">+22%</div>
              <div className="text-sm text-green-700">Next Quarter</div>
            </div>

            <div className="border rounded-lg p-4 bg-blue-50">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-semibold text-blue-900">Best Month</span>
              </div>
              <div className="text-lg font-bold text-blue-900">December</div>
              <div className="text-sm text-blue-700">₹650,000 projected</div>
            </div>

            <div className="border rounded-lg p-4 bg-purple-50">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-5 w-5 text-purple-600" />
                <span className="text-sm font-semibold text-purple-900">Confidence Level</span>
              </div>
              <div className="text-lg font-bold text-purple-900">90%</div>
              <div className="text-sm text-purple-700">Very High</div>
            </div>
          </div>
        </div>

        {/* AI Model Info */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200 p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Brain className="h-6 w-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-2">🤖 AI Forecasting Model</h3>
              <p className="text-sm text-gray-700 mb-4">
                Our advanced machine learning model analyzes historical sales data, customer behavior patterns, market trends, seasonal fluctuations, and external factors to generate highly accurate sales forecasts. The model is continuously trained and updated with new data to improve prediction accuracy.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-gray-600 mb-1">Model Type</div>
                  <div className="text-sm font-semibold text-gray-900">LSTM Neural Network</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Training Data</div>
                  <div className="text-sm font-semibold text-gray-900">3 Years Historical</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Last Updated</div>
                  <div className="text-sm font-semibold text-gray-900">Today, 6:00 AM</div>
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
              Create Forecast
            </Button>
            <Button variant="outline" onClick={() => router.push('/reports/analytics')}>
              <BarChart3 className="h-4 w-4 mr-2" />
              View Analytics
            </Button>
            <Button variant="outline" onClick={() => router.push('/reports/export')}>
              <Download className="h-4 w-4 mr-2" />
              Export Forecast
            </Button>
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retrain Model
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

