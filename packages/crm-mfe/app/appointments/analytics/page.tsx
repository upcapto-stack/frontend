'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar,
  Clock,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Filter,
  Search,
  BarChart3,
  Settings,
  TrendingUp,
  TrendingDown,
  Star,
  DollarSign
} from 'lucide-react'

export default function AppointmentAnalytics() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Mock analytics data
  const analyticsStats = {
    totalAppointments: 150,
    completionRate: 85,
    noShowRate: 5,
    rescheduleRate: 10,
    averageDuration: 45,
    peakHours: '10 AM - 2 PM',
    clientSatisfaction: 4.8,
    revenueImpact: 2500000
  }

  const appointmentTrends = [
    { month: 'Jan', total: 45, completed: 38, cancelled: 7 },
    { month: 'Feb', total: 52, completed: 44, cancelled: 8 },
    { month: 'Mar', total: 48, completed: 41, cancelled: 7 },
    { month: 'Apr', total: 55, completed: 47, cancelled: 8 },
    { month: 'May', total: 62, completed: 53, cancelled: 9 },
    { month: 'Jun', total: 58, completed: 49, cancelled: 9 },
    { month: 'Jul', total: 65, completed: 55, cancelled: 10 },
    { month: 'Aug', total: 72, completed: 61, cancelled: 11 },
    { month: 'Sep', total: 68, completed: 58, cancelled: 10 },
    { month: 'Oct', total: 75, completed: 64, cancelled: 11 },
    { month: 'Nov', total: 82, completed: 70, cancelled: 12 },
    { month: 'Dec', total: 78, completed: 66, cancelled: 12 }
  ]

  const topClients = [
    { name: 'Raj Kumar', appointments: 15, revenue: 45000, satisfaction: 4.9 },
    { name: 'Priya Sharma', appointments: 12, revenue: 36000, satisfaction: 4.8 },
    { name: 'Amit Singh', appointments: 10, revenue: 30000, satisfaction: 4.7 },
    { name: 'Sarah Johnson', appointments: 8, revenue: 24000, satisfaction: 4.6 },
    { name: 'Mike Wilson', appointments: 7, revenue: 21000, satisfaction: 4.5 }
  ]

  const appointmentTypes = [
    { type: 'Sales Call', count: 45, percentage: 30 },
    { type: 'Demo', count: 35, percentage: 23 },
    { type: 'Consultation', count: 30, percentage: 20 },
    { type: 'Follow-up', count: 25, percentage: 17 },
    { type: 'Review', count: 15, percentage: 10 }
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
                📊 Appointment Analytics
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Detailed appointment performance metrics and insights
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
        {/* Analytics Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Analytics Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Appointments</h3>
                  <Calendar className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{analyticsStats.totalAppointments}</div>
              </div>
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Completion Rate</h3>
                  <CheckCircle className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{analyticsStats.completionRate}%</div>
              </div>
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>No Show Rate</h3>
                  <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{analyticsStats.noShowRate}%</div>
              </div>
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>Revenue Impact</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>₹{analyticsStats.revenueImpact.toLocaleString()}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
