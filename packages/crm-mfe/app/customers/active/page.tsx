'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users,
  TrendingUp,
  DollarSign,
  Activity,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'

export default function ActiveCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock data
  const activeStats = {
    totalActive: 1180,
    highValue: 150,
    regularValue: 800,
    lowValue: 230,
    recentActivity: 95,
    purchaseRate: 78,
    engagement: 85,
    supportTickets: 12
  }

  const activeCustomers = [
    { id: 'CUST-001', name: 'Raj Kumar', email: 'raj@email.com', phone: '+91-9876543210', value: 50000, lastPurchase: '2024-01-15', activity: 'High' },
    { id: 'CUST-002', name: 'Priya Sharma', email: 'priya@email.com', phone: '+91-9876543211', value: 150000, lastPurchase: '2024-01-14', activity: 'High' },
    { id: 'CUST-003', name: 'Amit Singh', email: 'amit@email.com', phone: '+91-9876543212', value: 75000, lastPurchase: '2024-01-13', activity: 'Medium' },
    { id: 'CUST-004', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+91-9876543213', value: 25000, lastPurchase: '2024-01-12', activity: 'Low' },
    { id: 'CUST-005', name: 'Mike Wilson', email: 'mike@email.com', phone: '+91-9876543214', value: 100000, lastPurchase: '2024-01-11', activity: 'High' }
  ]

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                👥 Active Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Real-time active customer tracking and management
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Active Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Active Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Active</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{activeStats.totalActive.toLocaleString()}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
