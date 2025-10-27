'use client'

import { useState } from 'react'
import { useAuth } from '../../../hooks/useAuth'
import AdminLayout from '../../../components/layout/AdminLayout'
import ModuleAnalytics from '../../../components/analytics/ModuleAnalytics'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { User, Clock, Calendar, CheckCircle, AlertCircle, TrendingUp, BarChart3, Activity, Award, Target, Plus, Download, Bell, Settings, FileText, Briefcase, Check, Settings as SettingsIcon, Plus as PlusIcon, Download as DownloadIcon, User as UserIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Calendar as CalendarIcon, Bell as BellIcon, Target as TargetIcon, Award as AwardIcon, FileText as FileTextIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function EmployeeDashboard() {
  const { user } = useAuth()
  
  const [activeTab, setActiveTab] = useState('overview')

  // Employee-specific stats
  const employeeStats = {
    tasksCompleted: 23,
    tasksPending: 5,
    hoursWorked: 168,
    leaveBalance: 12,
    performanceScore: 4.2,
    projectsAssigned: 3,
    trainingCompleted: 8,
    achievements: 2
  }

  // Recent employee activities
  const employeeActivities = [
    { id: 1, action: 'Task completed', task: 'Update project documentation', time: '2 hours ago', type: 'success' },
    { id: 2, action: 'Leave request submitted', task: 'Annual leave for next week', time: '4 hours ago', type: 'info' },
    { id: 3, action: 'Training completed', task: 'Advanced Excel Training', time: '1 day ago', type: 'success' },
    { id: 4, action: 'Performance review scheduled', task: 'Q3 Performance Review', time: '2 days ago', type: 'info' }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <User className="w-8 h-8 mr-3 text-blue-400" />
                Employee Dashboard
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Track your tasks, performance, and personal analytics
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200 shadow-md">
                <Download className="w-4 h-4 mr-2" />
                Export My Data
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                <Plus className="w-4 h-4 mr-2" />
                New Task
              </Button>
            </div>
          </div>
        </div>

        {/* Employee Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Tasks Completed</CardTitle>
              <CheckCircle className="h-5 w-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{employeeStats.tasksCompleted}</div>
              <p className="text-xs text-gray-200 mt-1">
                This month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Hours Worked</CardTitle>
              <Clock className="h-5 w-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{employeeStats.hoursWorked}</div>
              <p className="text-xs text-gray-200 mt-1">
                This month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Performance Score</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-400">{employeeStats.performanceScore}</div>
              <p className="text-xs text-gray-200 mt-1">
                Out of 5.0
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-200">Leave Balance</CardTitle>
              <Calendar className="h-5 w-5 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{employeeStats.leaveBalance}</div>
              <p className="text-xs text-gray-200 mt-1">
                Days remaining
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Employee Activities */}
              <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                  <CardTitle className="text-xl font-bold text-white">Recent Activities</CardTitle>
                  <CardDescription className="text-gray-200">Your latest activities and updates</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {employeeActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full shadow-md ${
                            activity.type === 'success' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                            activity.type === 'info' ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                            'bg-gradient-to-r from-yellow-500 to-yellow-600'
                          }`}></div>
                          <div>
                            <p className="font-bold text-sm text-white">{activity.action}</p>
                            <p className="text-xs text-gray-200">{activity.task}</p>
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

              {/* Quick Employee Actions */}
              <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardTitle className="text-xl font-bold text-white">Quick Actions</CardTitle>
                  <CardDescription className="text-gray-200">Common employee tasks</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 shadow-md hover:shadow-lg border-blue-200 dark:border-blue-700"
                    >
                      <CheckCircle className="w-8 h-8 mb-2 text-blue-400" />
                      <span className="font-medium text-blue-700 dark:text-blue-300">My Tasks</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 hover:border-green-300 dark:hover:border-green-600 transition-all duration-200 shadow-md hover:shadow-lg border-green-200 dark:border-green-700"
                    >
                      <Calendar className="w-8 h-8 mb-2 text-green-400" />
                      <span className="font-medium text-green-700 dark:text-green-300">Leave Request</span>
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

          {/* Tasks Tab */}
          <TabsContent value="tasks">
            <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-xl font-bold text-white">My Tasks</CardTitle>
                <CardDescription className="text-gray-200">Manage your assigned tasks and deadlines</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                  <h3 className="text-xl font-semibold text-white mb-2">Task Management</h3>
                  <p className="text-gray-200">Manage {employeeStats.tasksCompleted + employeeStats.tasksPending} tasks assigned to you.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance">
            <Card className="bg-gradient-to-br from-white to-green-50/30 dark:from-gray-800 dark:to-green-900/10 shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
                <CardTitle className="text-xl font-bold text-white">Performance Tracking</CardTitle>
                <CardDescription className="text-gray-200">Track your performance and achievements</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <TrendingUp className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                  <h3 className="text-xl font-semibold text-white mb-2">Performance Dashboard</h3>
                  <p className="text-gray-200">Track your performance score of {employeeStats.performanceScore}/5.0</p>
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
                <CardTitle className="text-xl font-bold text-white">Personal Reports</CardTitle>
                <CardDescription className="text-gray-200">Generate your personal performance reports</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                  <h3 className="text-xl font-semibold text-white mb-2">Personal Reports Dashboard</h3>
                  <p className="text-gray-200">Generate detailed personal performance reports.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}