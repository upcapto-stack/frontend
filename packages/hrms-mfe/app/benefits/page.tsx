'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Gift, Users, DollarSign, TrendingUp, Plus, Search, BarChart3, Settings, Bell, AlertTriangle, CheckCircle, Clock, Eye, Edit, Trash2, Download, Mail, MessageSquare, Smartphone, Laptop } from 'lucide-react'

export default function BenefitsDashboardPage() {
  const [benefitsStats, setBenefitsStats] = useState({
    totalEmployees: 150,
    activeBenefits: 8,
    totalCost: 250000,
    utilizationRate: 85
  })
  const [loading, setLoading] = useState(true)
  const [recentActivity, setRecentActivity] = useState<Array<{ activity: string; time: string; type: string }>>([])
  const [pendingTasks, setPendingTasks] = useState<Array<{ task: string; priority: string; action: string }>>([])

  // Fetch benefits data from backend
  useEffect(() => {
    const fetchBenefitsData = async () => {
      try {
        setLoading(true)
        
        // Fetch benefits statistics
        try {
          const statsResponse = await fetch('/api/benefits/stats')
          if (statsResponse.ok) {
            const contentType = statsResponse.headers.get('content-type')
            if (contentType && contentType.includes('application/json')) {
              const statsData = await statsResponse.json()
              if (statsData.success) {
                setBenefitsStats(statsData.data)
              }
            }
          }
        } catch (error) {
          console.error('Error fetching benefits stats:', error)
        }

        // Fetch recent activity (optional - use mock data if API doesn't exist)
        try {
          const activityResponse = await fetch('/api/benefits/activity')
          if (activityResponse.ok) {
            const contentType = activityResponse.headers.get('content-type')
            if (contentType && contentType.includes('application/json')) {
              const activityData = await activityResponse.json()
              if (activityData.success) {
                setRecentActivity(activityData.data)
              }
            }
          }
        } catch (error) {
          // Use mock data if API doesn't exist
          setRecentActivity([
            { activity: '5 employees enrolled in Health Insurance', time: '2 hours ago', type: 'success' },
            { activity: 'Benefits cost updated for January 2024', time: '1 day ago', type: 'info' },
            { activity: 'New benefit "Gym Membership" added', time: '3 days ago', type: 'success' },
            { activity: 'Benefits utilization report generated', time: '1 week ago', type: 'info' }
          ])
        }

        // Fetch pending tasks (optional - use mock data if API doesn't exist)
        try {
          const tasksResponse = await fetch('/api/benefits/pending-tasks')
          if (tasksResponse.ok) {
            const contentType = tasksResponse.headers.get('content-type')
            if (contentType && contentType.includes('application/json')) {
              const tasksData = await tasksResponse.json()
              if (tasksData.success) {
                setPendingTasks(tasksData.data)
              }
            }
          }
        } catch (error) {
          // Use mock data if API doesn't exist
          setPendingTasks([
            { task: '12 employees pending benefits enrollment', priority: 'high', action: 'Review' },
            { task: '3 benefits expiring in 30 days', priority: 'medium', action: 'Renew' },
            { task: '5 benefit claims pending approval', priority: 'high', action: 'Approve' },
            { task: 'Benefits cost review due for Q1 2024', priority: 'medium', action: 'Start' }
          ])
        }
      } catch (error) {
        console.error('Error fetching benefits data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBenefitsData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to HR Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Gift className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">Benefits Management Center</span>
                <span className="sm:hidden">Benefits</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Link href="/benefits/list">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Manage Benefits</span>
                  <span className="sm:hidden">Manage</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Complete employee benefits management and administration system
          </p>
        </div>

        {/* Benefits Overview */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📊 Benefits Overview
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Key benefits metrics and performance indicators
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{benefitsStats.totalEmployees}</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  <Link href="/employees">
                    <Button variant="outline" size="sm" className="mt-2 text-blue-600 hover:text-blue-700 border-blue-300 hover:border-blue-400">
                      View All
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                <CardContent className="p-4 text-center">
                  <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{benefitsStats.activeBenefits}</h3>
                  <p className="text-sm text-green-700 dark:text-green-300">Active Benefits</p>
                  <Link href="/benefits/list">
                    <Button variant="outline" size="sm" className="mt-2 text-green-600 hover:text-green-700 border-green-300 hover:border-green-400">
                      View Active
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                <CardContent className="p-4 text-center">
                  <DollarSign className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{formatCurrency(benefitsStats.totalCost)}</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300">Total Cost</p>
                  <Link href="/benefits/analytics">
                    <Button variant="outline" size="sm" className="mt-2 text-purple-600 hover:text-purple-700 border-purple-300 hover:border-purple-400">
                      View Cost
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{benefitsStats.utilizationRate}%</h3>
                  <p className="text-sm text-orange-700 dark:text-orange-300">Utilization Rate</p>
                  <Link href="/benefits/analytics">
                    <Button variant="outline" size="sm" className="mt-2 text-orange-600 hover:text-orange-700 border-orange-300 hover:border-orange-400">
                      View Analytics
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              🚀 Quick Actions
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Quick access to common benefits operations
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Link href="/benefits/list">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Plus className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Manage Benefits
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      View and manage all benefits
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/benefits/enroll">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Enroll Employee
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Enroll employee in benefits
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/benefits/analytics">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      View Reports
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Benefits analytics
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/benefits/self-service">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Gift className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Self Service
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Employee self-service portal
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/benefits/list">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Search className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Search Benefits
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Find and search benefits
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/benefits/enroll">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Bell className="w-6 h-6 text-teal-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Enrollments
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Manage enrollments
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/benefits/analytics">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-6 h-6 text-pink-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Analytics
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Benefits analytics
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/benefits/analytics">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-6 h-6 text-red-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Cost Analysis
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Cost tracking & analysis
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📈 Recent Activity
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Latest benefits activities and updates
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {(recentActivity.length > 0 ? recentActivity : [
                { activity: '5 employees enrolled in Health Insurance', time: '2 hours ago', type: 'success' },
                { activity: 'Benefits cost updated for January 2024', time: '1 day ago', type: 'info' },
                { activity: 'New benefit "Gym Membership" added', time: '3 days ago', type: 'success' },
                { activity: 'Benefits utilization report generated', time: '1 week ago', type: 'info' }
              ]).map((item: any, index: number) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    item.type === 'success' ? 'bg-green-500' : 
                    item.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700 dark:text-gray-300">{item.activity}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              ⚠️ Pending Tasks
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Tasks requiring immediate attention
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {(pendingTasks.length > 0 ? pendingTasks : [
                { task: '12 employees pending benefits enrollment', priority: 'high', action: 'Review' },
                { task: '3 benefits expiring in 30 days', priority: 'medium', action: 'Renew' },
                { task: '5 benefit claims pending approval', priority: 'high', action: 'Approve' },
                { task: 'Benefits cost review due for Q1 2024', priority: 'medium', action: 'Start' }
              ]).map((item: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className={`w-5 h-5 ${
                      item.priority === 'high' ? 'text-red-500' : 'text-yellow-500'
                    }`} />
                    <div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{item.task}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Priority: {item.priority}
                      </p>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    className={`${
                      item.priority === 'high' ? 'bg-red-600 hover:bg-red-700' : 'bg-yellow-600 hover:bg-yellow-700'
                    } text-white`}
                  >
                    {item.action}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}