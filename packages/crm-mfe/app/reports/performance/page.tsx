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
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}