'use client'

import { useState } from 'react'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { Label } from '@/components/ui/label'
import { 
  TrendingUp, 
  BarChart3, 
  Target, 
  Users, 
  Clock,
  CheckCircle,
  AlertCircle,
  Filter,
  Download,
  RefreshCw,
  Award,
  Activity
} from 'lucide-react'

export default function JTSPerformanceAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('6months')
  const [showFilter, setShowFilter] = useState(false)
  const [showExportModal, setShowExportModal] = useState(false)
  const [exportFormat, setExportFormat] = useState('excel')

  const handleFilter = () => {
    setShowFilter(true)
  }

  const handleRefresh = () => {
    window.location.reload()
  }

  const handleExport = () => {
    setShowExportModal(true)
  }

  const handleExportConfirm = () => {
    alert(`Exporting analytics data in ${exportFormat.toUpperCase()} format...`)
    setShowExportModal(false)
  }

  const analytics = {
    overall: {
      avgRating: 4.2,
      totalReviews: 45,
      completedTasks: 1200,
      pendingTasks: 150,
      onTimeCompletion: 87
    },
    byDepartment: [
      { name: 'Sales', avgRating: 4.5, tasksCompleted: 450, tasksPending: 45, onTime: 92 },
      { name: 'HR', avgRating: 4.3, tasksCompleted: 320, tasksPending: 38, onTime: 89 },
      { name: 'IT', avgRating: 4.0, tasksCompleted: 280, tasksPending: 42, onTime: 85 },
      { name: 'Finance', avgRating: 4.1, tasksCompleted: 150, tasksPending: 25, onTime: 88 }
    ],
    trends: {
      ratings: [4.0, 4.1, 4.2, 4.15, 4.2, 4.2],
      tasksCompleted: [180, 195, 210, 200, 215, 200],
      onTimeCompletion: [85, 86, 87, 86, 87, 87]
    }
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Performance Analytics
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Comprehensive performance analytics and insights for JTS
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="1year">Last Year</option>
              </select>
              <Button variant="outline" size="sm" onClick={handleFilter}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm" onClick={handleRefresh}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button size="sm" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Performance Rating</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {analytics.overall.avgRating}
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                    <TrendingUp className="h-3 w-3 inline" /> +0.2 from last period
                  </p>
                </div>
                <Award className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Reviews</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {analytics.overall.totalReviews}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Across all departments
                  </p>
                </div>
                <BarChart3 className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Tasks Completed</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {analytics.overall.completedTasks}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {analytics.overall.pendingTasks} pending
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">On-Time Completion</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {analytics.overall.onTimeCompletion}%
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                    Above target (85%)
                  </p>
                </div>
                <Clock className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Trends */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              Performance Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Rating Trend */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Average Rating Trend
                  </span>
                  <span className="text-xs text-green-600 dark:text-green-400">
                    ↗️ +0.2 improvement
                  </span>
                </div>
                <div className="flex items-end gap-2 h-32">
                  {analytics.trends.ratings.map((rating, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div 
                        className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                        style={{ height: `${(rating / 5) * 100}%` }}
                        title={`Month ${index + 1}: ${rating}`}
                      />
                      <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        M{index + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tasks Completed Trend */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Tasks Completed Trend
                  </span>
                  <span className="text-xs text-green-600 dark:text-green-400">
                    ↗️ +20 tasks
                  </span>
                </div>
                <div className="flex items-end gap-2 h-32">
                  {analytics.trends.tasksCompleted.map((count, index) => {
                    const maxCount = Math.max(...analytics.trends.tasksCompleted)
                    return (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        <div 
                          className="w-full bg-green-500 rounded-t hover:bg-green-600 transition-colors"
                          style={{ height: `${(count / maxCount) * 100}%` }}
                          title={`Month ${index + 1}: ${count} tasks`}
                        />
                        <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          M{index + 1}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Department Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-500" />
              Performance by Department
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.byDepartment.map((dept) => (
                <div key={dept.name} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{dept.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {dept.tasksCompleted} completed • {dept.tasksPending} pending
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Rating</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">
                          {dept.avgRating}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">On-Time</p>
                        <p className="text-xl font-bold text-green-600 dark:text-green-400">
                          {dept.onTime}%
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600 dark:text-gray-400">Task Completion</span>
                        <span className="text-xs font-medium text-gray-900 dark:text-white">
                          {Math.round((dept.tasksCompleted / (dept.tasksCompleted + dept.tasksPending)) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${(dept.tasksCompleted / (dept.tasksCompleted + dept.tasksPending)) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600 dark:text-gray-400">On-Time Rate</span>
                        <span className="text-xs font-medium text-gray-900 dark:text-white">
                          {dept.onTime}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${dept.onTime}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Filter Modal */}
        <Modal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          title="Filter Analytics"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Time Range</Label>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="1year">Last Year</option>
              </select>
            </div>
            <div>
              <Label>Department</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Departments</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
            <div>
              <Label>Metric Type</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Metrics</option>
                <option value="rating">Performance Rating</option>
                <option value="tasks">Task Completion</option>
                <option value="ontime">On-Time Completion</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowFilter(false)}>
                Close
              </Button>
              <Button onClick={() => setShowFilter(false)}>
                Apply Filters
              </Button>
            </div>
          </div>
        </Modal>

        {/* Export Modal */}
        <Modal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          title="Export Analytics Data"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Export Format</Label>
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="excel">Excel (.xlsx)</option>
                <option value="csv">CSV (.csv)</option>
                <option value="pdf">PDF (.pdf)</option>
              </select>
            </div>
            <div>
              <Label>Include Charts</Label>
              <div className="space-y-2 mt-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Performance Trends</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Department Comparison</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Summary Statistics</span>
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowExportModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleExportConfirm}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  )
}

