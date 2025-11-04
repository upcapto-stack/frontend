'use client'

import { useState } from 'react'
import { useAuth } from '../../../hooks/useAuth'
import AdminLayout from '../../../components/layout/AdminLayout'
import ModuleAnalytics from '../../../components/analytics/ModuleAnalytics'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Users, Target, TrendingUp, BarChart3, Activity, DollarSign, CheckCircle, AlertTriangle, Plus, Download, Filter, Calendar, Clock, Award, Briefcase, User, Check, Plus as PlusIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Calendar as CalendarIcon, Target as TargetIcon, Award as AwardIcon, Check as CheckIcon } from 'lucide-react'

export default function ManagerDashboard() {
  const { user } = useAuth()
  
  const [activeTab, setActiveTab] = useState('overview')

  // Manager-specific stats
  const managerStats = {
    teamSize: 12,
    activeProjects: 8,
    completedTasks: 45,
    pendingTasks: 7,
    teamPerformance: 87,
    budgetUtilization: 73,
    deadlinesMet: 92,
    teamSatisfaction: 4.2
  }

  // Recent team activities
  const teamActivities = [
    { id: 1, action: 'Project milestone completed', member: 'Sarah Johnson', time: '1 hour ago', type: 'success' },
    { id: 2, action: 'Task assigned', member: 'Mike Chen', time: '3 hours ago', type: 'info' },
    { id: 3, action: 'Performance review scheduled', member: 'Emily Davis', time: '5 hours ago', type: 'info' },
    { id: 4, action: 'Team meeting completed', member: 'All Team', time: '6 hours ago', type: 'success' }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Briefcase className="w-8 h-8 mr-3 text-blue-400" />
                Manager Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Manage your team, projects, and performance analytics
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Project
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-500 py-8">
          <p>Manager Dashboard content coming soon...</p>
        </div>
      </div>
    </AdminLayout>
  )
}