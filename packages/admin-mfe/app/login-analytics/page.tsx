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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl">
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

  
  const handleDownloadclassNameh4w4mr2ExportReport = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
                Export Report clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
                Export Report functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl">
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
              <ButtonclassName="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white" onClick={handleDownloadclassNameh4w4mr2ExportReport}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Logins</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.totalLogins.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                      <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Successful Logins</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.successfulLogins.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                      <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Failed Logins</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.failedLogins}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                      <User className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Unique Users</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.uniqueUsers}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Login Trends Chart */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    LOGIN TRENDS
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Daily login activity over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                      <p className="text-slate-500 dark:text-slate-400">Login trends chart will be displayed here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Login Methods */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    LOGIN METHODS
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Distribution of authentication methods
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {loginMethods.map((method, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{method.method}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">{method.count}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{method.percentage}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Users and Security Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Top Users */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    TOP USERS
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Most active users by login count
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topUsers.map((user, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{index + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 dark:text-white">{user.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Last login: {user.lastLogin}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(user.status)}
                          <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{user.logins}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Security Alerts */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    SECURITY ALERTS
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Recent security events and alerts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {securityAlerts.map((alert, index) => (
                      <div key={index} className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-slate-900 dark:text-white">{alert.type}</span>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{alert.description}</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{alert.count} events</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Average Session Time</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.averageSessionTime}</p>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <Activity className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Peak Login Time</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.peakLoginTime}</p>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <Calendar className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Most Active Day</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.mostActiveDay}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Logins</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.totalLogins.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                      <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Successful Logins</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.successfulLogins.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                      <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Failed Logins</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.failedLogins}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                      <User className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Unique Users</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.uniqueUsers}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Login Trends Chart */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    LOGIN TRENDS
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Daily login activity over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                      <p className="text-slate-500 dark:text-slate-400">Login trends chart will be displayed here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Login Methods */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    LOGIN METHODS
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Distribution of authentication methods
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {loginMethods.map((method, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{method.method}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">{method.count}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{method.percentage}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Users and Security Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Top Users */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    TOP USERS
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Most active users by login count
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topUsers.map((user, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{index + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 dark:text-white">{user.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Last login: {user.lastLogin}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(user.status)}
                          <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{user.logins}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Security Alerts */}
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-800 dark:text-white flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    SECURITY ALERTS
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    Recent security events and alerts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {securityAlerts.map((alert, index) => (
                      <div key={index} className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-slate-900 dark:text-white">{alert.type}</span>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{alert.description}</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{alert.count} events</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Average Session Time</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.averageSessionTime}</p>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <Activity className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Peak Login Time</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.peakLoginTime}</p>
                </CardContent>
              </Card>

              <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <Calendar className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Most Active Day</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{loginStats.mostActiveDay}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
