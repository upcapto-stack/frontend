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

  const handleRefresh = () => {
    console.log('Refresh clicked')
    // TODO: Implement refresh functionality
  }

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
              <Button variant="outline" size="sm" onClick={handleRefresh}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Forecasts List */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Forecasts</h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Forecast
            </Button>
          </div>
          
          <div className="space-y-4">
            {forecasts.map((forecast) => (
              <div
                key={forecast.id}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{forecast.name}</h3>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        {forecast.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Type:</span> {forecast.type}
                      </div>
                      <div>
                        <span className="font-medium">Period:</span> {forecast.period}
                      </div>
                      <div>
                        <span className="font-medium">Accuracy:</span> {forecast.accuracy}
                      </div>
                      <div>
                        <span className="font-medium">Confidence:</span> {forecast.confidence}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
