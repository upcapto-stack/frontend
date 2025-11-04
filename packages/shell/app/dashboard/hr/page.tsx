'use client'

import { useState } from 'react'
import { useAuth } from '../../../hooks/useAuth'
import AdminLayout from '../../../components/layout/AdminLayout'
import ModuleAnalytics from '../../../components/analytics/ModuleAnalytics'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Users, UserPlus, UserCheck, UserX, Calendar, Clock, TrendingUp, BarChart3, Activity, DollarSign, Shield, CheckCircle, AlertTriangle, Plus, Download, Filter, User, X, Check, X as XIcon, Plus as PlusIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Calendar as CalendarIcon, Shield as ShieldIcon, Check as CheckIcon } from 'lucide-react'

export default function HRDashboard() {
  const { user } = useAuth()
  
  const [activeTab, setActiveTab] = useState('overview')

  // HR-specific stats
  const hrStats = {
    totalEmployees: 156,
    activeEmployees: 142,
    newHires: 8,
    departures: 3,
    pendingApprovals: 12,
    leaveRequests: 5,
    performanceReviews: 23,
    trainingCompleted: 45
  }

  // Recent HR activities
  const hrActivities = [
    { id: 1, action: 'New employee onboarded', employee: 'John Smith', time: '2 hours ago', type: 'success' },
    { id: 2, action: 'Leave request approved', employee: 'Jane Doe', time: '4 hours ago', type: 'info' },
    { id: 3, action: 'Performance review completed', employee: 'Mike Johnson', time: '6 hours ago', type: 'success' },
    { id: 4, action: 'Training session scheduled', employee: 'Sarah Wilson', time: '8 hours ago', type: 'info' }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Users className="w-8 h-8 mr-3 text-blue-400" />
                HR Management Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage employees, performance, and HR analytics
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Employee
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-500 py-8">
          <p>HR Dashboard content coming soon...</p>
        </div>
      </div>
    </AdminLayout>
  )
}