'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TaskTable, type TaskRow, StatusBadge, SLAChip } from '@etelios/shared/components/jts'
import { 
  Plus,
  Filter,
  Search,
  Calendar,
  List,
  Grid,
  ArrowLeft,
  Target
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { handleBackToShell } from '@/lib/back-navigation'

// Helper function to get user role
function getUserRole(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.role || null
    }
  } catch (e) {
    console.warn('Error getting user role:', e)
  }
  return null
}

// Helper function to get user ID
function getUserId(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.id || user.employeeId || null
    }
  } catch (e) {
    console.warn('Error getting user ID:', e)
  }
  return null
}
  
// Fetch tasks from API
const fetchTasks = async (filters: any) => {
  try {
    const { jtsClient } = await import('@/lib/api/jts-client')
    const userId = getUserId()
    
    const taskFilters = {
      assignedToEmployeeId: userId,
      status: filters.statusFilter !== 'all' ? filters.statusFilter : undefined,
      priority: filters.priorityFilter !== 'all' ? filters.priorityFilter : undefined,
      search: filters.searchTerm || undefined,
    }
    
    const response = await jtsClient.getTasks(taskFilters)
    const tasks = response.data || response.tasks || []
    
    // Map to TaskRow format
    return tasks.map((task: any) => ({
      id: task.id,
      title: task.title,
      priority: task.priority,
      status: task.status,
      dueAt: task.dueAt || task.dueDate,
      slaStatus: task.slaStatus || 'ON_TRACK',
    })) as TaskRow[]
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return [] as TaskRow[]
  }
}

function MyTasksPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const [userRole, setUserRole] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [sourceFilter, setSourceFilter] = useState<string>('all')
  const [layout, setLayout] = useState<'table' | 'cards'>('table')
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)

  // Force employee view if view=employee query parameter is present
  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  useEffect(() => {
    const role = getUserRole()
    setUserRole(role)
  }, [])

  // React Query for tasks
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['/tasks', { assigned_to_me: true, status: 'open', searchTerm, statusFilter, priorityFilter }],
    queryFn: () => fetchTasks({ searchTerm, statusFilter, priorityFilter }),
    staleTime: 10 * 1000,
  })

  const filteredTasks = tasks.filter((task) => {
    if (searchTerm && !task.title.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }
    if (statusFilter !== 'all' && task.status !== statusFilter) {
      return false
    }
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
      return false
    }
    return true
  })
  
  // Employee View - No AppLayout
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleBackToShell('hrms_referrer')}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Dashboard</span>
                </Button>
                <div>
                  <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900 dark:text-white mb-2">
                    My Tasks
                  </h1>
                  <p className="text-sm md:text-base text-gray-700 dark:text-gray-400">
                    Manage and track your assigned tasks
                  </p>
                </div>
              </div>
              <Button size="sm" asChild>
                <a href="/tasks/create">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Self-Task
                </a>
              </Button>
            </div>
          </div>

        {/* Filter Bar */}
        <Card className="mb-6">
            <CardContent className="p-4">
            <div className="space-y-4">
              {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-etelios-primary"
            />
          </div>

              {/* Quick Status Chips */}
              <div className="flex flex-wrap gap-2">
                {[
                  { value: 'all', label: 'All' },
                  { value: 'ASSIGNED', label: 'Assigned' },
                  { value: 'IN_PROGRESS', label: 'In Progress' },
                  { value: 'due-today', label: 'Due Today' },
                  { value: 'overdue', label: 'Overdue' },
                ].map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setStatusFilter(filter.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                      statusFilter === filter.value
                        ? 'bg-etelios-primary text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
                    </div>
                    
              {/* Advanced Filters */}
              {showAdvancedFilters && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <div>
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Priority
                    </label>
                    <select
                      value={priorityFilter}
                      onChange={(e) => setPriorityFilter(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    >
                      <option value="all">All Priorities</option>
                      <option value="CRITICAL">Critical</option>
                      <option value="HIGH">High</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="LOW">Low</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Type
                    </label>
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    >
                      <option value="all">All Types</option>
                      <option value="task">Task</option>
                      <option value="bug">Bug</option>
                      <option value="feature">Feature</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Source
                    </label>
                    <select
                      value={sourceFilter}
                      onChange={(e) => setSourceFilter(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    >
                      <option value="all">All Sources</option>
                      <option value="self">Self</option>
                      <option value="system">System</option>
                      <option value="manager">Manager</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Filter Toggle */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className="text-xs text-etelios-primary hover:underline flex items-center gap-1"
                >
                  <Filter className="h-3 w-3" />
                  {showAdvancedFilters ? 'Hide' : 'Show'} Advanced Filters
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLayout('table')}
                    className={`p-2 rounded-md ${layout === 'table' ? 'bg-etelios-primary text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setLayout('cards')}
                    className={`p-2 rounded-md ${layout === 'cards' ? 'bg-etelios-primary text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                </div>
                  </div>
                </div>
              </CardContent>
            </Card>

        {/* Task Table or Cards */}
        {layout === 'table' ? (
          <TaskTable
            data={filteredTasks}
            isLoading={isLoading}
            onRowClick={(id) => router.push(`/tasks/${id}${isEmployee ? '?view=employee' : ''}`)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <Card key={task.id} variant="interactive" onClick={() => router.push(`/tasks/${task.id}${isEmployee ? '?view=employee' : ''}`)}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-2">
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={task.status} size="sm" />
                      <SLAChip status={task.slaStatus} size="sm" />
                  </div>
                  </div>
                </CardContent>
              </Card>
            ))}
                </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredTasks.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-2">No tasks found</p>
              <Button variant="outline" size="sm" asChild>
                <a href="/tasks/create">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Self-Task
                </a>
              </Button>
              </CardContent>
            </Card>
        )}
        </div>
      </div>
    )
  }

  // Admin View - With AppLayout
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900 dark:text-white mb-2">
                My Tasks
              </h1>
              <p className="text-sm md:text-base text-gray-700 dark:text-gray-400">
                Manage and track your assigned tasks
              </p>
            </div>
              <Button size="sm" asChild>
              <a href="/tasks/create">
                  <Plus className="h-4 w-4 mr-2" />
                Create Self-Task
              </a>
              </Button>
          </div>
        </div>

        {/* Filter Bar */}
        <Card className="mb-6">
            <CardContent className="p-4">
            <div className="space-y-4">
              {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-etelios-primary"
            />
          </div>

              {/* Quick Status Chips */}
              <div className="flex flex-wrap gap-2">
                {[
                  { value: 'all', label: 'All' },
                  { value: 'ASSIGNED', label: 'Assigned' },
                  { value: 'IN_PROGRESS', label: 'In Progress' },
                  { value: 'due-today', label: 'Due Today' },
                  { value: 'overdue', label: 'Overdue' },
                ].map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setStatusFilter(filter.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                      statusFilter === filter.value
                        ? 'bg-etelios-primary text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
                    </div>
                    
              {/* Advanced Filters */}
              {showAdvancedFilters && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <div>
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Priority
                    </label>
                    <select
                      value={priorityFilter}
                      onChange={(e) => setPriorityFilter(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    >
                      <option value="all">All Priorities</option>
                      <option value="CRITICAL">Critical</option>
                      <option value="HIGH">High</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="LOW">Low</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Type
                    </label>
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    >
                      <option value="all">All Types</option>
                      <option value="task">Task</option>
                      <option value="bug">Bug</option>
                      <option value="feature">Feature</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Source
                    </label>
                    <select
                      value={sourceFilter}
                      onChange={(e) => setSourceFilter(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    >
                      <option value="all">All Sources</option>
                      <option value="self">Self</option>
                      <option value="system">System</option>
                      <option value="manager">Manager</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Filter Toggle */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className="text-xs text-etelios-primary hover:underline flex items-center gap-1"
                >
                  <Filter className="h-3 w-3" />
                  {showAdvancedFilters ? 'Hide' : 'Show'} Advanced Filters
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLayout('table')}
                    className={`p-2 rounded-md ${layout === 'table' ? 'bg-etelios-primary text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setLayout('cards')}
                    className={`p-2 rounded-md ${layout === 'cards' ? 'bg-etelios-primary text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                </div>
                  </div>
                </div>
              </CardContent>
            </Card>

        {/* Task Table or Cards */}
        {layout === 'table' ? (
          <TaskTable
            data={filteredTasks}
            isLoading={isLoading}
            onRowClick={(id) => router.push(`/tasks/${id}${isEmployee ? '?view=employee' : ''}`)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <Card key={task.id} variant="interactive" onClick={() => router.push(`/tasks/${task.id}${isEmployee ? '?view=employee' : ''}`)}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-2">
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={task.status} size="sm" />
                      <SLAChip status={task.slaStatus} size="sm" />
                  </div>
                  </div>
                </CardContent>
              </Card>
            ))}
                </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredTasks.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-2">No tasks found</p>
              <Button variant="outline" size="sm" asChild>
                <a href="/tasks/create">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Self-Task
                </a>
              </Button>
              </CardContent>
            </Card>
        )}
      </div>
    </AppLayout>
  )
}

export default function MyTasksPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <MyTasksPageContent />
    </Suspense>
  )
}
