'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TaskTable, StatusBadge, SLAChip } from '@etelios/shared/components/jts'
import { Plus, Filter, Search, List, Grid, ArrowLeft, Target } from 'lucide-react'
import { handleBackToShell } from '@/lib/navigation-helpers'
import { getWorkflowRisks } from '@/lib/jts-lifecycle'
import { JtsHubNav } from '@/components/jts/JtsHubNav'
import { useAuthStore } from '@etelios/shared'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'
import { TaskSummaryCards } from '@/features/tasks/components/TaskSummaryCards'
import { useTasksList } from '@/features/tasks/hooks/useTasksList'

function MyTasksPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const authUser = useAuthStore((s) => s.user)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [sourceFilter, setSourceFilter] = useState<string>('all')
  const [dueFrom, setDueFrom] = useState('')
  const [dueTo, setDueTo] = useState('')
  const [layout, setLayout] = useState<'table' | 'cards'>('table')
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
  const scopeParam = searchParams?.get('scope')
  const [taskListScope, setTaskListScope] = useState<'my' | 'self' | 'assigned_by_me'>(() =>
    scopeParam === 'self' ? 'self' : scopeParam === 'assigned_by_me' ? 'assigned_by_me' : 'my'
  )

  useEffect(() => {
    const s = searchParams?.get('scope')
    if (s === 'self') setTaskListScope('self')
    if (s === 'assigned_by_me') setTaskListScope('assigned_by_me')
    if (s === 'my') setTaskListScope('my')
  }, [searchParams])

  /** Minimal chrome (no AppLayout): employee + manager tiers; HR/admin keep full shell. */
  const navTier = authUser ? getNavTierForUser(authUser) : null
  const useMinimalTaskShell =
    viewParam === 'employee' || navTier === 'employee' || navTier === 'manager'

  useEffect(() => {
    setMounted(true)
  }, [])

  const { isLoading, effectiveSummary, filteredTasks } = useTasksList({
    taskListScope,
    searchTerm,
    statusFilter,
    priorityFilter,
    dueFrom,
    dueTo,
  })

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900" aria-busy aria-label="Loading" />
    )
  }

  if (useMinimalTaskShell) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBackToShell()}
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
                    {taskListScope === 'self'
                      ? 'Self tasks you created (approval workflow)'
                      : taskListScope === 'assigned_by_me'
                        ? 'All tasks assigned by you across tenant users'
                        : 'Manage and track your assigned tasks'}
                  </p>
                </div>
              </div>
              <Button size="sm" asChild>
                <a href="/tasks/self?view=employee">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Self-Task
                </a>
              </Button>
            </div>
          </div>

          <TaskSummaryCards summary={effectiveSummary} />

          <JtsHubNav tier={navTier ?? 'employee'} />

          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="space-y-4">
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

                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 w-full sm:w-auto">
                    List
                  </span>
                  {[
                    { value: 'my' as const, label: 'Assigned to me' },
                    { value: 'assigned_by_me' as const, label: 'Assigned by me (all users)' },
                    { value: 'self' as const, label: 'Self tasks' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setTaskListScope(opt.value)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                        taskListScope === opt.value
                          ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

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
                    <div>
                      <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                        Due from
                      </label>
                      <input
                        type="date"
                        value={dueFrom}
                        onChange={(e) => setDueFrom(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                        Due to
                      </label>
                      <input
                        type="date"
                        value={dueTo}
                        onChange={(e) => setDueTo(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                      />
                    </div>
                  </div>
                )}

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

          {layout === 'table' ? (
            <TaskTable
              data={filteredTasks}
              isLoading={isLoading}
              onRowClick={(id) => router.push(`/tasks/${id}${useMinimalTaskShell ? '?view=employee' : ''}`)}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTasks.map((task) => (
                <Card
                  key={task.id}
                  className="cursor-pointer transition-shadow hover:shadow-md"
                  onClick={() => router.push(`/tasks/${task.id}${useMinimalTaskShell ? '?view=employee' : ''}`)}
                >
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-2">
                        {task.title}
                      </h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <StatusBadge status={task.status} size="sm" />
                        <SLAChip status={task.slaStatus} size="sm" />
                        {getWorkflowRisks(task as any).map((risk) => (
                          <Badge key={risk} variant="outline" className="text-[10px]">
                            {risk}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!isLoading && filteredTasks.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-2">No tasks found</p>
                <Button variant="outline" size="sm" asChild>
                  <a href="/tasks/self?view=employee">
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

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900 dark:text-white mb-2">
                My Tasks
              </h1>
              <p className="text-sm md:text-base text-gray-700 dark:text-gray-400">
                {taskListScope === 'self'
                  ? 'Self tasks you created (approval workflow)'
                  : taskListScope === 'assigned_by_me'
                    ? 'All tasks assigned by you across tenant users'
                    : 'Manage and track your assigned tasks'}
              </p>
            </div>
            <Button size="sm" asChild>
              <a href="/tasks/self">
                <Plus className="h-4 w-4 mr-2" />
                Create Self-Task
              </a>
            </Button>
          </div>
        </div>

        <TaskSummaryCards summary={effectiveSummary} />

        <JtsHubNav tier={navTier ?? 'employee'} />

        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="space-y-4">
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

              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 w-full sm:w-auto">
                  List
                </span>
                {[
                  { value: 'my' as const, label: 'Assigned to me' },
                  { value: 'assigned_by_me' as const, label: 'Assigned by me (all users)' },
                  { value: 'self' as const, label: 'Self tasks' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTaskListScope(opt.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                      taskListScope === opt.value
                        ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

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
                  <div>
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Due from
                    </label>
                    <input
                      type="date"
                      value={dueFrom}
                      onChange={(e) => setDueFrom(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Due to
                    </label>
                    <input
                      type="date"
                      value={dueTo}
                      onChange={(e) => setDueTo(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                    />
                  </div>
                </div>
              )}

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

        {layout === 'table' ? (
          <TaskTable
            data={filteredTasks}
            isLoading={isLoading}
            onRowClick={(id) => router.push(`/tasks/${id}${useMinimalTaskShell ? '?view=employee' : ''}`)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <Card
                key={task.id}
                className="cursor-pointer transition-shadow hover:shadow-md"
                onClick={() => router.push(`/tasks/${task.id}${useMinimalTaskShell ? '?view=employee' : ''}`)}
              >
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white line-clamp-2">
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={task.status} size="sm" />
                      <SLAChip status={task.slaStatus} size="sm" />
                      {getWorkflowRisks(task as any).map((risk) => (
                        <Badge key={risk} variant="outline" className="text-[10px]">
                          {risk}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && filteredTasks.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-2">No tasks found</p>
              <Button variant="outline" size="sm" asChild>
                <a href="/tasks/self">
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
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      }
    >
      <MyTasksPageContent />
    </Suspense>
  )
}
