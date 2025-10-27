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
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export HR Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                Add Employee
              </Button>
            </div>
          </div>
        </div>

        {/* HR Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Total Employees</CardTitle>
              <Users className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{hrStats.totalEmployees}</div>
              <p className="text-xs text-gray-200 mt-1">
                {hrStats.activeEmployees} active employees
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">New Hires</CardTitle>
              <UserPlus className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{hrStats.newHires}</div>
              <p className="text-xs text-gray-200 mt-1">
                This month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Pending Approvals</CardTitle>
              <Clock className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{hrStats.pendingApprovals}</div>
              <p className="text-xs text-gray-200 mt-1">
                Require attention
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Performance Reviews</CardTitle>
              <TrendingUp className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{hrStats.performanceReviews}</div>
              <p className="text-xs text-gray-200 mt-1">
                Completed this quarter
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent HR Activities */}
              <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Recent HR Activities</CardTitle>
                  <CardDescription className="text-gray-200">Latest HR activities and updates</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {hrActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full shadow-md ${
                            activity.type === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                            activity.type === 'info' ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                            'bg-gradient-to-r from-yellow-500 to-yellow-600'
                          }`}></div>
                          <div>
                            <p className="font-bold text-sm text-white">{activity.action}</p>
                            <p className="text-xs text-gray-200">{activity.employee}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-300 dark:text-gray-300 font-medium">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick HR Actions */}
              <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardTitle className="text-xl font-bold text-white">Quick HR Actions</CardTitle>
                  <CardDescription className="text-gray-200">Common HR management tasks</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
                    >
                      <UserPlus className="w-8 h-8 mb-2 text-blue-400" />
                      <span className="font-medium text-blue-700 dark:text-blue-300">Add Employee</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
                    >
                      <Calendar className="w-8 h-8 mb-2 text-green-400" />
                      <span className="font-medium text-green-700 dark:text-green-300">Schedule Review</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 shadow-md hover:shadow-lg border-purple-200 dark:border-purple-700"
                    >
                      <TrendingUp className="w-8 h-8 mb-2 text-purple-400" />
                      <span className="font-medium text-purple-700 dark:text-purple-300">Performance</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 hover:from-orange-100 hover:to-orange-200 dark:hover:from-orange-800/30 dark:hover:to-orange-700/30 hover:border-orange-300 dark:hover:border-orange-600 transition-all duration-200 shadow-md hover:shadow-lg border-orange-200 dark:border-orange-700"
                    >
                      <BarChart3 className="w-8 h-8 mb-2 text-orange-400" />
                      <span className="font-medium text-orange-700 dark:text-orange-300">Analytics</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Employees Tab */}
          <TabsContent value="employees">
            <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-xl font-bold text-white">Employee Management</CardTitle>
                <CardDescription className="text-gray-200">Manage all employees in your organization</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <Users className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                  <h3 className="text-xl font-semibold text-white mb-2">Employee Management</h3>
                  <p className="text-gray-200">Manage {hrStats.totalEmployees} employees in your organization.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance">
            <Card className="bg-gradient-to-br from-white to-green-50/30 dark:from-gray-800 dark:to-green-900/10 shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
                <CardTitle className="text-xl font-bold text-white">Performance Management</CardTitle>
                <CardDescription className="text-gray-200">Track and manage employee performance</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <TrendingUp className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                  <h3 className="text-xl font-semibold text-white mb-2">Performance Dashboard</h3>
                  <p className="text-gray-200">Track performance reviews and employee development.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <ModuleAnalytics />
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card className="bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
                <CardTitle className="text-xl font-bold text-white">HR Reports</CardTitle>
                <CardDescription className="text-gray-200">Generate comprehensive HR reports</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                  <h3 className="text-xl font-semibold text-white mb-2">HR Reports Dashboard</h3>
                  <p className="text-gray-200">Generate detailed HR reports and analytics.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}