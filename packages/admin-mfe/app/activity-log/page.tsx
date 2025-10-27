'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Activity, Search, Filter, Download, Calendar, User, Clock, Shield, AlertTriangle, CheckCircle, XCircle, Info } from 'lucide-react'

export default function ActivityLogPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterUser, setFilterUser] = useState('')
  const [filterAction, setFilterAction] = useState('')
  const [filterDate, setFilterDate] = useState('')

  const activityLogs = [
    {
      id: 1,
      user: 'John Doe',
      action: 'Login',
      description: 'User logged in successfully',
      timestamp: '2024-01-15 09:30:25',
      ipAddress: '192.168.1.100',
      status: 'success',
      location: 'Mumbai, India'
    },
    {
      id: 2,
      user: 'Jane Smith',
      action: 'Password Change',
      description: 'Password changed successfully',
      timestamp: '2024-01-15 09:15:10',
      ipAddress: '192.168.1.101',
      status: 'success',
      location: 'Delhi, India'
    },
    {
      id: 3,
      user: 'Mike Johnson',
      action: 'Failed Login',
      description: 'Invalid password attempt',
      timestamp: '2024-01-15 08:45:30',
      ipAddress: '192.168.1.102',
      status: 'error',
      location: 'Bangalore, India'
    },
    {
      id: 4,
      user: 'Sarah Wilson',
      action: 'Profile Update',
      description: 'Profile information updated',
      timestamp: '2024-01-15 08:30:15',
      ipAddress: '192.168.1.103',
      status: 'success',
      location: 'Pune, India'
    },
    {
      id: 5,
      user: 'David Brown',
      action: '2FA Setup',
      description: 'Two-factor authentication enabled',
      timestamp: '2024-01-15 08:15:45',
      ipAddress: '192.168.1.104',
      status: 'success',
      location: 'Chennai, India'
    },
    {
      id: 6,
      user: 'Lisa Davis',
      action: 'Logout',
      description: 'User logged out',
      timestamp: '2024-01-15 07:45:20',
      ipAddress: '192.168.1.105',
      status: 'info',
      location: 'Kolkata, India'
    },
    {
      id: 7,
      user: 'Tom Wilson',
      action: 'Permission Change',
      description: 'User permissions modified',
      timestamp: '2024-01-15 07:30:10',
      ipAddress: '192.168.1.106',
      status: 'warning',
      location: 'Hyderabad, India'
    },
    {
      id: 8,
      user: 'Emma Taylor',
      action: 'Account Locked',
      description: 'Account locked due to multiple failed attempts',
      timestamp: '2024-01-15 07:15:35',
      ipAddress: '192.168.1.107',
      status: 'error',
      location: 'Ahmedabad, India'
    }
  ]

  const users = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'David Brown', 'Lisa Davis', 'Tom Wilson', 'Emma Taylor']
  const actions = ['Login', 'Logout', 'Password Change', 'Profile Update', '2FA Setup', 'Permission Change', 'Failed Login', 'Account Locked']

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'info':
        return <Info className="h-4 w-4 text-blue-500" />
      default:
        return <Info className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Success</Badge>
      case 'error':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Error</Badge>
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>
      case 'info':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Info</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Unknown</Badge>
    }
  }

  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesUser = !filterUser || log.user === filterUser
    const matchesAction = !filterAction || log.action === filterAction
    const matchesDate = !filterDate || log.timestamp.includes(filterDate)

    return matchesSearch && matchesUser && matchesAction && matchesDate
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl">
        {/* Main Container */}
        <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <Activity className="h-16 w-16 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">📊 USER ACTIVITY LOG</h1>
            <p className="text-blue-100 text-lg">ETELIOS HRMS SYSTEM</p>
          </div>

          {/* Content Section */}
          <div className="p-8">
            {/* Search and Filters */}
            <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg mb-6">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-slate-800 dark:text-white">SEARCH & FILTERS</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Filter and search through user activity logs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <Label htmlFor="search" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Search
                    </Label>
                    <div className="relative mt-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        id="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by user, action, or description"
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="user-filter" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      User
                    </Label>
                    <Select value={filterUser} onValueChange={setFilterUser}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select user" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Users</SelectItem>
                        {users.map((user) => (
                          <SelectItem key={user} value={user}>
                            {user}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="action-filter" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Action
                    </Label>
                    <Select value={filterAction} onValueChange={setFilterAction}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select action" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Actions</SelectItem>
                        {actions.map((action) => (
                          <SelectItem key={action} value={action}>
                            {action}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="date-filter" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Date
                    </Label>
                    <div className="relative mt-1">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        id="date-filter"
                        type="date"
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end mt-4">
                  <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                    <Filter className="h-4 w-4 mr-2" />
                    Apply Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Activity Log Table */}
            <Card className="bg-white/50 dark:bg-slate-800/50 border-0 shadow-lg">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl font-bold text-slate-800 dark:text-white">ACTIVITY LOG</CardTitle>
                    <CardDescription className="text-slate-600 dark:text-slate-300">
                      {filteredLogs.length} activities found
                    </CardDescription>
                  </div>
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
                    <Download className="h-4 w-4 mr-2" />
                    Export Log
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">User</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Action</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Description</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Timestamp</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">IP Address</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Location</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLogs.map((log) => (
                        <tr key={log.id} className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(log.status)}
                              {getStatusBadge(log.status)}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4 text-slate-400" />
                              <span className="font-medium text-slate-700 dark:text-slate-300">{log.user}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="font-medium text-slate-700 dark:text-slate-300">{log.action}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-slate-600 dark:text-slate-400">{log.description}</span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4 text-slate-400" />
                              <span className="text-slate-600 dark:text-slate-400">{log.timestamp}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="font-mono text-sm text-slate-600 dark:text-slate-400">{log.ipAddress}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-slate-600 dark:text-slate-400">{log.location}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex justify-between items-center mt-6">
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Showing 1-{filteredLogs.length} of {filteredLogs.length} activities
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" disabled>
                      Previous
                    </Button>
                    <Button variant="outline" size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                      1
                    </Button>
                    <Button variant="outline" size="sm">
                      2
                    </Button>
                    <Button variant="outline" size="sm">
                      3
                    </Button>
                    <Button variant="outline" size="sm">
                      Next
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
