'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { BarChart3, TrendingUp, Users, Clock, Shield, AlertTriangle, CheckCircle, XCircle, Download, RefreshCw, Calendar, User, Smartphone, Mail, Globe, Database, Activity } from 'lucide-react'

export default function LoginAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d')
  const [isLoading, setIsLoading] = useState(false)

  const loginStats = {
    totalLogins: 1247,
    successfulLogins: 1189,
    failedLogins: 58,
    uniqueUsers: 156,
    averageSessionTime: '2h 34m',
    peakLoginTime: '9:00 AM',
    mostActiveDay: 'Monday'
  }

  const loginTrends = [
    { date: '2024-01-01', logins: 45, failures: 2 },
    { date: '2024-01-02', logins: 52, failures: 1 },
    { date: '2024-01-03', logins: 48, failures: 3 },
    { date: '2024-01-04', logins: 61, failures: 1 },
    { date: '2024-01-05', logins: 38, failures: 4 },
    { date: '2024-01-06', logins: 29, failures: 2 },
    { date: '2024-01-07', logins: 35, failures: 1 },
    { date: '2024-01-08', logins: 58, failures: 3 },
    { date: '2024-01-09', logins: 62, failures: 2 },
    { date: '2024-01-10', logins: 55, failures: 1 }
  ]

  const topUsers = [
    { name: 'John Doe', logins: 45, lastLogin: '2024-01-15 09:30', status: 'active' },
    { name: 'Jane Smith', logins: 38, lastLogin: '2024-01-15 08:45', status: 'active' },
    { name: 'Mike Johnson', logins: 32, lastLogin: '2024-01-14 17:20', status: 'inactive' },
    { name: 'Sarah Wilson', logins: 28, lastLogin: '2024-01-15 10:15', status: 'active' },
    { name: 'David Brown', logins: 25, lastLogin: '2024-01-14 16:30', status: 'inactive' }
  ]

  const loginMethods = [
    { method: 'Email/Password', count: 856, percentage: 68.7 },
    { method: '2FA', count: 234, percentage: 18.8 },
    { method: 'SSO', count: 98, percentage: 7.9 },
    { method: 'Mobile App', count: 59, percentage: 4.7 }
  ]

  const securityAlerts = [
    { type: 'Failed Login Attempts', count: 58, severity: 'medium', description: 'Multiple failed login attempts detected' },
    { type: 'Suspicious IP Addresses', count: 12, severity: 'high', description: 'Login attempts from suspicious IP addresses' },
    { type: 'Account Lockouts', count: 8, severity: 'high', description: 'Accounts locked due to security violations' },
    { type: 'Password Resets', count: 23, severity: 'low', description: 'Password reset requests processed' }
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'inactive':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
      <div className="w-full max-w-7xl mx-auto">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <BarChart3 className="h-16 w-16 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">📊 LOGIN ANALYTICS DASHBOARD</h1>
            <p className="text-blue-100 text-lg">ETELIOS HRMS SYSTEM</p>
          </div>

          {/* Content Section */}
          <div className="p-8">
            {/* Controls */}
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-4">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select time range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                    <SelectItem value="1y">Last year</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  onClick={() => setIsLoading(true)}
                  disabled={isLoading}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Logins</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.totalLogins}</p>
                    <Activity className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Successful Logins</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-green-600">{loginStats.successfulLogins}</p>
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Failed Logins</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-red-600">{loginStats.failedLogins}</p>
                    <XCircle className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Unique Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-purple-600">{loginStats.uniqueUsers}</p>
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Average Session Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{loginStats.averageSessionTime}</p>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Peak Login Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{loginStats.peakLoginTime}</p>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Most Active Day</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">{loginStats.mostActiveDay}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}