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
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}