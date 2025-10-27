'use client'

import { useState } from 'react'
import { User, Clock, Calendar, Award, TrendingUp, CheckCircle, AlertCircle, Target, Star, Bell, Settings, Zap, Briefcase, DollarSign, BarChart3, Edit, Check, Settings as SettingsIcon, Edit as EditIcon, User as UserIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Clock as ClockIcon, Calendar as CalendarIcon, Bell as BellIcon, Target as TargetIcon, Zap as ZapIcon, Star as StarIcon, Award as AwardIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function EmployeeDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  // Employee-specific KPIs
  const employeeKPIs = [
    {
      title: 'Hours This Week',
      value: '42.5',
      change: '+2.5h',
      changeType: 'positive',
      icon: Clock,
      color: 'text-blue-400',
      description: 'vs last week'
    },
    {
      title: 'Tasks Completed',
      value: '18',
      change: '+3',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'text-green-400',
      description: 'this week'
    },
    {
      title: 'Performance Score',
      value: '4.2',
      change: '+0.3',
      changeType: 'positive',
      icon: Star,
      color: 'text-yellow-600',
      description: 'out of 5.0'
    },
    {
      title: 'Leave Balance',
      value: '12',
      change: '0',
      changeType: 'neutral',
      icon: Calendar,
      color: 'text-purple-400',
      description: 'days remaining'
    }
  ]

  // Recent activities
  const recentActivities = [
    {
      id: 1,
      action: 'Completed "Q3 Training" module',
      time: '2 hours ago',
      type: 'success',
      icon: CheckCircle
    },
    {
      id: 2,
      action: 'Submitted weekly report',
      time: '1 day ago',
      type: 'success',
      icon: Target
    },
    {
      id: 3,
      action: 'Performance review scheduled',
      time: '3 days ago',
      type: 'info',
      icon: Calendar
    },
    {
      id: 4,
      action: 'Team meeting at 2 PM',
      time: 'Today',
      type: 'info',
      icon: Clock
    },
    {
      id: 5,
      action: 'Leave request approved',
      time: '5 days ago',
      type: 'success',
      icon: Award
    }
  ]

  // Upcoming tasks
  const upcomingTasks = [
    {
      id: 1,
      task: 'Complete "Data Analysis" training',
      due: '2024-08-15',
      priority: 'high',
      status: 'in_progress'
    },
    {
      id: 2,
      task: 'Submit monthly report',
      due: '2024-08-20',
      priority: 'medium',
      status: 'pending'
    },
    {
      id: 3,
      task: 'Team collaboration meeting',
      due: '2024-08-17',
      priority: 'low',
      status: 'pending'
    },
    {
      id: 4,
      task: 'Performance review preparation',
      due: '2024-08-25',
      priority: 'high',
      status: 'pending'
    }
  ]

  // Performance metrics
  const performanceMetrics = [
    { category: 'Productivity', score: 85, target: 80, color: 'bg-green-400' },
    { category: 'Quality', score: 92, target: 85, color: 'bg-blue-400' },
    { category: 'Collaboration', score: 78, target: 75, color: 'bg-purple-500' },
    { category: 'Innovation', score: 82, target: 80, color: 'bg-orange-400' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-gray-900/10 dark:to-gray-800/10">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20 sticky top-0 z-30">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Section */}
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Employee Dashboard</h1>
                <p className="text-sm text-gray-200">Personal workspace and tasks</p>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-blue-400 text-white text-xs rounded-full flex items-center justify-center">
                  2
                </span>
              </button>
              <button className="p-2 text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-blue-400" />
                </div>
                <span className="text-sm font-medium text-white">John Employee</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {employeeKPIs.map((kpi, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-white/5">
                  <kpi.icon className={`h-6 w-6 ${kpi.color}`} />
                </div>
                <div className="flex items-center space-x-1">
                  {kpi.changeType === 'positive' ? (
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  ) : kpi.changeType === 'negative' ? (
                    <TrendingUp className="h-4 w-4 text-red-400 rotate-180" />
                  ) : (
                    <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                  )}
                  <span className={cn(
                    "text-sm font-medium",
                    kpi.changeType === 'positive' ? "text-green-400" : 
                    kpi.changeType === 'negative' ? "text-red-400" : "text-gray-200"
                  )}>
                    {kpi.change}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {kpi.value}
                </h3>
                <p className="text-sm text-gray-200 mb-2">
                  {kpi.title}
                </p>
                <p className="text-xs text-gray-300 dark:text-gray-300">
                  {kpi.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="space-y-6">
          <div className="flex space-x-1 bg-white/10 p-1 rounded-lg w-fit">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'tasks', label: 'My Tasks', icon: Target },
              { id: 'performance', label: 'Performance', icon: TrendingUp },
              { id: 'profile', label: 'Profile', icon: User }
            ].map((tab) => {
              const IconComponent = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200",
                    activeTab === tab.id
                      ? "bg-white/10 backdrop-blur-sm shadow-sm text-white"
                      : "text-gray-200 hover:text-gray-900 dark:hover:text-white"
                  )}
                >
                  <IconComponent className="h-4 w-4" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activities */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Recent Activities</h3>
                  <button className="text-sm text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        activity.type === 'success' && "bg-green-100 dark:bg-green-900/20",
                        activity.type === 'info' && "bg-blue-100 dark:bg-blue-900/20"
                      )}>
                        <activity.icon className={cn(
                          "h-5 w-5",
                          activity.type === 'success' && "text-green-400",
                          activity.type === 'info' && "text-blue-400"
                        )} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-white">{activity.action}</p>
                        <p className="text-sm text-gray-200">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Tasks */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Upcoming Tasks</h3>
                  <button className="text-sm text-blue-400 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {upcomingTasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={cn(
                          "w-3 h-3 rounded-full",
                          task.priority === 'high' ? "bg-red-400" :
                          task.priority === 'medium' ? "bg-yellow-500" : "bg-green-400"
                        )}></div>
                        <div>
                          <p className="font-medium text-white">{task.task}</p>
                          <p className="text-sm text-gray-200">Due: {task.due}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={cn(
                          "text-xs px-2 py-1 rounded-full",
                          task.status === 'in_progress' ? "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400" :
                          "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                        )}>
                          {task.status}
                        </span>
                        <span className={cn(
                          "text-xs px-2 py-1 rounded-full",
                          task.priority === 'high' ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400" :
                          task.priority === 'medium' ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400" :
                          "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                        )}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
              <div className="text-center py-12">
                <Target className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                <h3 className="text-xl font-semibold text-white mb-2">Task Management</h3>
                <p className="text-gray-200 mb-6">Manage your assigned tasks, deadlines, and priorities</p>
                <button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
                  <Target className="w-5 h-5 mr-2 inline" />
                  View All Tasks
                </button>
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-4">Performance Metrics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {performanceMetrics.map((metric, index) => (
                    <div key={index} className="p-4 bg-white/5 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-200">{metric.category}</span>
                        <span className="text-sm text-gray-200">{metric.score}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mb-1">
                        <div
                          className={`${metric.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${metric.score}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-200">
                        <span>Target: {metric.target}%</span>
                        <span className={metric.score >= metric.target ? "text-green-400" : "text-red-400"}>
                          {metric.score >= metric.target ? "✓" : "✗"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
              <div className="text-center py-12">
                <User className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                <h3 className="text-xl font-semibold text-white mb-2">Profile Management</h3>
                <p className="text-gray-200 mb-6">Update your personal information, preferences, and settings</p>
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl">
                  <User className="w-5 h-5 mr-2 inline" />
                  Edit Profile
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
            <Zap className="h-5 w-5" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <Target className="h-6 w-6 mb-2" />
              <p className="font-medium">My Tasks</p>
              <p className="text-sm opacity-80">View tasks</p>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <Calendar className="h-6 w-6 mb-2" />
              <p className="font-medium">Request Leave</p>
              <p className="text-sm opacity-80">Apply for leave</p>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <TrendingUp className="h-6 w-6 mb-2" />
              <p className="font-medium">Performance</p>
              <p className="text-sm opacity-80">View metrics</p>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
              <User className="h-6 w-6 mb-2" />
              <p className="font-medium">Profile</p>
              <p className="text-sm opacity-80">Update info</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
