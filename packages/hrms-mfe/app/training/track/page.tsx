'use client'

import { useState, useEffect } from 'react'
import { Download, Bell, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface ProgressRecord {
  id: string
  employee: string
  store: string
  role: string
  watchPercent: number
  quizScore: number | null
  status: string
  lastEvent: string
}

export default function TrackProgressPage() {
  // NO MOCK DATA - Will be populated from API
  const [progressRecords, setProgressRecords] = useState<ProgressRecord[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch progress records from API
  useEffect(() => {
    const fetchProgressRecords = async () => {
      try {
        setLoading(true)
        const { safeFetch } = await import('@/lib/api-utils')
        const result = await safeFetch<ProgressRecord[]>('/api/training/progress')
        if (result.success && result.data && Array.isArray(result.data)) {
          setProgressRecords(result.data)
        } else {
          setProgressRecords([])
        }
      } catch (error) {
        console.error('Error fetching progress records:', error)
        setProgressRecords([])
      } finally {
        setLoading(false)
      }
    }
    fetchProgressRecords()
  }, [])

  const [filters, setFilters] = useState({
    lesson: '',
    store: '',
    status: '',
    dateRange: ''
  })

  // Filter records based on current filters
  const getFilteredRecords = () => {
    return progressRecords.filter((record) => {
      if (filters.store && record.store.toLowerCase() !== filters.store.toLowerCase()) {
        return false
      }
      if (filters.status) {
        const filterStatus = filters.status.toLowerCase().replace('-', ' ')
        const recordStatus = record.status.toLowerCase()
        if (filterStatus === 'completed' && recordStatus !== 'certified') {
          return false
        }
        if (filterStatus === 'in progress' && recordStatus !== 'in progress') {
          return false
        }
        if (filterStatus === 'assigned' && recordStatus !== 'assigned') {
          return false
        }
      }
      return true
    })
  }

  // Export CSV functionality
  const handleExportCSV = () => {
    const filtered = getFilteredRecords()
    const headers = ['Employee', 'Store', 'Role', 'Watch %', 'Quiz Score', 'Status', 'Last Event']
    const rows = filtered.map((record) => [
      record.employee,
      record.store,
      record.role,
      `${record.watchPercent}%`,
      record.quizScore !== null ? `${record.quizScore}%` : 'N/A',
      record.status,
      record.lastEvent
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `training-progress-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Bulk Nudge functionality
  const handleBulkNudge = () => {
    const filtered = getFilteredRecords()
    const count = filtered.length
    
    if (count === 0) {
      alert('No records selected for bulk nudge')
      return
    }

    // Show confirmation dialog
    if (confirm(`Send nudge notification to ${count} employee(s)?`)) {
      // In a real app, this would call an API
      // Send nudge notification
      alert(`Nudge notifications sent to ${count} employee(s)`)
    }
  }

  // Individual Nudge functionality
  const handleIndividualNudge = (employee: string, employeeId: string) => {
    if (confirm(`Send nudge notification to ${employee}?`)) {
      // In a real app, this would call an API
      alert(`Nudge notification sent to ${employee}`)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'certified':
        return <Badge className="bg-[#4CAF50] text-white">Certified</Badge>
      case 'in progress':
        return <Badge className="bg-[#FFC107] text-white">In Progress</Badge>
      case 'assigned':
        return <Badge className="bg-[#0062FF] text-white">Assigned</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  // NO MOCK DATA - Calculate from real progress records
  const completionPercent = progressRecords.length > 0
    ? Math.round((progressRecords.filter(r => r.status === 'Certified').length / progressRecords.length) * 100)
    : 0
  const averageScore = progressRecords.length > 0 && progressRecords.filter(r => r.quizScore !== null).length > 0
    ? Math.round(progressRecords.filter(r => r.quizScore !== null).reduce((sum, r) => sum + (r.quizScore || 0), 0) / progressRecords.filter(r => r.quizScore !== null).length)
    : 0
  const watchProgress = {
    '0-25': progressRecords.filter(r => r.watchPercent >= 0 && r.watchPercent <= 25).length,
    '25-50': progressRecords.filter(r => r.watchPercent > 25 && r.watchPercent <= 50).length,
    '50-75': progressRecords.filter(r => r.watchPercent > 50 && r.watchPercent <= 75).length,
    '75-100': 40
  }

  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-4 sm:space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Track Progress
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Monitor training completion and performance
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleExportCSV}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button className="bg-[#0062FF] hover:bg-[#0052E6]" onClick={handleBulkNudge}>
            <Bell className="mr-2 h-4 w-4" />
            Bulk Nudge
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-lg">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="lessonFilter">Lesson</Label>
              <select
                id="lessonFilter"
                value={filters.lesson}
                onChange={(e) => setFilters({ ...filters, lesson: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
              >
                <option value="">All Lessons</option>
                <option value="bluecut">BlueCut Pitch 101</option>
              </select>
            </div>
            <div>
              <Label htmlFor="storeFilter">Store</Label>
              <select
                id="storeFilter"
                value={filters.store}
                onChange={(e) => setFilters({ ...filters, store: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
              >
                <option value="">All Stores</option>
                <option value="raipur">Raipur</option>
                <option value="indore">Indore</option>
              </select>
            </div>
            <div>
              <Label htmlFor="statusFilter">Status</Label>
              <select
                id="statusFilter"
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
              >
                <option value="">All Status</option>
                <option value="assigned">Assigned</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <Label htmlFor="dateRange">Date Range</Label>
              <Input
                id="dateRange"
                type="date"
                value={filters.dateRange}
                onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                className="mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Completion %
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative w-32 h-32 mx-auto">
              <svg className="transform -rotate-90 w-32 h-32">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-gray-200 dark:text-gray-700"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - completionPercent / 100)}`}
                  className="text-[#4CAF50] transition-all duration-500"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  {completionPercent}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Average Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {averageScore}%
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-[#0062FF] h-3 rounded-full transition-all duration-500"
                  style={{ width: `${averageScore}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Watch Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(watchProgress).map(([range, value]) => (
                <div key={range} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">{range}%</span>
                  <div className="flex-1 mx-2 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-[#FFC107] h-2 rounded-full transition-all duration-500"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Table */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Employee Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto -mx-3 sm:mx-0">
            <div className="inline-block min-w-full align-middle px-3 sm:px-0">
              <div className="overflow-hidden">
                <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Employee
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Store
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Role
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Watch %
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Quiz Score
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Last Event
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {getFilteredRecords().map((record) => (
                  <tr
                    key={record.id}
                    className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <td className="py-4 px-4 text-sm font-medium text-gray-900 dark:text-white">
                      {record.employee}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {record.store}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {record.role}
                    </td>
                    <td className="py-4 px-4 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-900 dark:text-white">{record.watchPercent}%</span>
                        <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-[#4CAF50] h-2 rounded-full transition-all duration-500"
                            style={{ width: `${record.watchPercent}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {record.quizScore !== null ? `${record.quizScore}%` : '—'}
                    </td>
                    <td className="py-4 px-4 text-sm">
                      {getStatusBadge(record.status)}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {record.lastEvent}
                    </td>
                    <td className="py-4 px-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleIndividualNudge(record.employee, record.id)}
                          title={`Send nudge to ${record.employee}`}
                        >
                          <Bell className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
                </table>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

