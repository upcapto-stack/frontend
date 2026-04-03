/**
 * Tasks & Jobs Widget - Comprehensive JTS tasks view
 * Similar to JTS My Tasks page with stats, filters, and detailed task list
 */

'use client'

import { useState, useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  XCircle,
  Play,
  Pause,
  Target,
  Search,
  Calendar,
  User as UserIcon,
  Filter
} from 'lucide-react'
import { useWorkforceSocket } from '@/hooks/useWorkforceSocket'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface TasksJobsWidgetProps {
  user: User
}

interface Task {
  id: string
  title: string
  description?: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  status: 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'PENDING_APPROVAL'
  slaStatus?: 'ON_TRACK' | 'WARNING' | 'BREACHED'
  remainingTime?: string
  assignedBy?: string
  dueDate?: string
  createdAt?: string
  projectName?: string
}

export default function TasksJobsWidget({ user }: TasksJobsWidgetProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'in-progress' | 'assigned' | 'completed' | 'approval'>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const employeeKey = useMemo(
    () =>
      (user as { employeeId?: string; employee_id?: string }).employeeId ||
      (user as { employee_id?: string }).employee_id ||
      user.id,
    [user]
  )

  console.log('TasksJobsWidget mounted for user:', employeeKey)

  const { socket, isConnected } = useWorkforceSocket({
    events: ['task.assigned', 'task.started', 'task.completed', 'task.updated']
  })

  const calculateRemainingTime = (dueDate?: string): string => {
    if (!dueDate) return 'N/A'
    const due = new Date(dueDate)
    const now = new Date()
    const diff = due.getTime() - now.getTime()
    if (diff < 0) return 'Overdue'
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const employeeKey =
          (user as { employeeId?: string; employee_id?: string }).employeeId ||
          (user as { employee_id?: string }).employee_id ||
          user.id
        console.log('Loading tasks for user:', employeeKey)
        const result = await workforceApi.getTasks(employeeKey)
        console.log('Tasks API result:', result)
        if (result.success && result.data) {
          // Map API response to widget format
          const mappedTasks = result.data.map((task: any) => {
            // Normalize status: 'in_progress' -> 'IN_PROGRESS', 'assigned' -> 'ASSIGNED'
            let normalizedStatus = (task.status || 'assigned').toUpperCase()
            if (normalizedStatus.includes('-')) {
              normalizedStatus = normalizedStatus.replace(/-/g, '_')
            }
            
            return {
              id: task.id,
              title: task.title,
              description: task.description,
              priority: (task.priority || 'medium').toUpperCase() as Task['priority'],
              status: normalizedStatus as Task['status'],
              slaStatus: task.slaStatus || 'ON_TRACK',
              remainingTime:
                task.remainingTime || calculateRemainingTime(task.dueAt || task.dueDate),
              assignedBy: task.assignedBy || 'Manager',
              dueDate: task.dueAt || task.dueDate,
              createdAt: task.createdAt,
              projectName: task.projectName
            }
          })
          console.log('Mapped tasks:', mappedTasks)
          setTasks(mappedTasks)
        } else {
          console.warn('No tasks data returned:', result)
        }
      } catch (error) {
        console.error('Error loading tasks:', error)
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [employeeKey])

  // Listen to WebSocket events
  useEffect(() => {
    if (!socket || !isConnected) return

    const handleAssigned = (data: any) => {
      if (data.employeeId === employeeKey || data.employeeId === user.id) {
        setTasks(prev => [...prev, {
          id: data.taskId,
          title: data.title,
          description: data.description,
          priority: (data.priority || 'MEDIUM').toUpperCase() as Task['priority'],
          status: 'ASSIGNED',
          slaStatus: 'ON_TRACK',
          assignedBy: data.assignedBy || 'Manager',
          dueDate: data.dueDate,
          projectName: data.projectName
        }])
      }
    }

    const handleCompleted = (data: any) => {
      setTasks(prev => prev.map(t => 
        t.id === data.taskId ? { ...t, status: 'COMPLETED' } : t
      ))
    }

    const handleUpdated = (data: any) => {
      setTasks(prev => prev.map(t => 
        t.id === data.taskId ? { ...t, ...data.updates } : t
      ))
    }

    socket.on('task.assigned', handleAssigned)
    socket.on('task.completed', handleCompleted)
    socket.on('task.updated', handleUpdated)

    return () => {
      socket.off('task.assigned', handleAssigned)
      socket.off('task.completed', handleCompleted)
      socket.off('task.updated', handleUpdated)
    }
  }, [socket, isConnected, employeeKey, user.id])

  const handleStartTask = async (taskId: string) => {
    try {
      const result = await workforceApi.acceptTask(taskId)
      if (result.success) {
        setTasks(prev => prev.map(t => 
          t.id === taskId ? { ...t, status: 'IN_PROGRESS' } : t
        ))
        // Also start timer
        const task = tasks.find(t => t.id === taskId)
        await workforceApi.startTimer(user.id, taskId, task?.projectName)
      }
    } catch (error) {
      console.error('Error starting task:', error)
    }
  }

  const handlePauseTask = async (taskId: string) => {
    try {
      // This would need to be implemented in the API
      console.log('Pause task:', taskId)
    } catch (error) {
      console.error('Error pausing task:', error)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
      case 'HIGH': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      case 'LOW': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const getSLAColor = (status?: string) => {
    switch (status) {
      case 'BREACHED': return 'text-red-600 dark:text-red-400'
      case 'WARNING': return 'text-orange-600 dark:text-orange-400'
      case 'ON_TRACK': return 'text-green-600 dark:text-green-400'
      default: return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'ASSIGNED': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
      case 'PENDING_APPROVAL': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true
    if (filter === 'in-progress') return task.status === 'IN_PROGRESS'
    if (filter === 'assigned') return task.status === 'ASSIGNED'
    if (filter === 'completed') return task.status === 'COMPLETED'
    if (filter === 'approval') return task.status === 'PENDING_APPROVAL'
    return true
  }).filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'COMPLETED').length,
    inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length,
    pending: tasks.filter(t => t.status === 'ASSIGNED').length,
    slaBreached: tasks.filter(t => t.slaStatus === 'BREACHED').length,
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Loading tasks...</span>
      </div>
    )
  }

  console.log('TasksJobsWidget render - tasks:', tasks.length, 'filtered:', filteredTasks.length, 'stats:', stats)

  return (
    <div className="space-y-3 h-full flex flex-col">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2 flex-shrink-0">
        <div className="p-1.5 sm:p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 text-center min-w-0">
          <p className="text-[9px] sm:text-[10px] md:text-xs text-blue-600 dark:text-blue-400 mb-0.5 truncate">Total</p>
          <p className="text-sm sm:text-base md:text-lg font-bold text-blue-900 dark:text-blue-100">{stats.total}</p>
        </div>
        <div className="p-1.5 sm:p-2 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 text-center min-w-0">
          <p className="text-[9px] sm:text-[10px] md:text-xs text-green-600 dark:text-green-400 mb-0.5 truncate">Completed</p>
          <p className="text-sm sm:text-base md:text-lg font-bold text-green-900 dark:text-green-100">{stats.completed}</p>
        </div>
        <div className="p-1.5 sm:p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800 text-center min-w-0">
          <p className="text-[9px] sm:text-[10px] md:text-xs text-purple-600 dark:text-purple-400 mb-0.5 truncate">In Progress</p>
          <p className="text-sm sm:text-base md:text-lg font-bold text-purple-900 dark:text-purple-100">{stats.inProgress}</p>
        </div>
        <div className="p-1.5 sm:p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800 text-center min-w-0">
          <p className="text-[9px] sm:text-[10px] md:text-xs text-orange-600 dark:text-orange-400 mb-0.5 truncate">Pending</p>
          <p className="text-sm sm:text-base md:text-lg font-bold text-orange-900 dark:text-orange-100">{stats.pending}</p>
        </div>
        <div className="p-1.5 sm:p-2 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800 text-center col-span-2 sm:col-span-1 min-w-0">
          <p className="text-[9px] sm:text-[10px] md:text-xs text-red-600 dark:text-red-400 mb-0.5 truncate">SLA Breached</p>
          <p className="text-sm sm:text-base md:text-lg font-bold text-red-900 dark:text-red-100">{stats.slaBreached}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative flex-shrink-0">
        <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-7 sm:pl-8 md:pl-10 pr-2 sm:pr-3 md:pr-4 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs md:text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-1 sm:gap-1.5 md:gap-2 flex-wrap flex-shrink-0">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
          className="h-6 sm:h-7 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 md:px-3 whitespace-nowrap"
        >
          All
        </Button>
        <Button
          variant={filter === 'in-progress' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('in-progress')}
          className="h-6 sm:h-7 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 md:px-3 whitespace-nowrap"
        >
          In Progress
        </Button>
        <Button
          variant={filter === 'assigned' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('assigned')}
          className="h-6 sm:h-7 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 md:px-3 whitespace-nowrap"
        >
          Assigned
        </Button>
        <Button
          variant={filter === 'completed' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('completed')}
          className="h-6 sm:h-7 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 md:px-3 whitespace-nowrap"
        >
          Done
        </Button>
        <Button
          variant={filter === 'approval' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('approval')}
          className="h-6 sm:h-7 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 md:px-3 whitespace-nowrap"
        >
          Approval
        </Button>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent min-h-0">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-8">
            <Target className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-2" />
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              {tasks.length === 0 ? 'No tasks assigned yet' : 'No tasks match your filter'}
            </p>
            {tasks.length === 0 && (
              <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-500 mt-1">
                Tasks will appear here when assigned
              </p>
            )}
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div 
              key={task.id} 
              className="p-2 sm:p-2.5 md:p-3 rounded-lg bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-800/50 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
            >
              <div className="flex items-start gap-1.5 sm:gap-2 md:gap-3 mb-1.5 sm:mb-2">
                <div className="mt-0.5 flex-shrink-0">
                  {task.status === 'COMPLETED' ? (
                    <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 text-green-500" />
                  ) : task.status === 'IN_PROGRESS' ? (
                    <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 text-blue-500" />
                  ) : (
                    <Target className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 text-gray-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[11px] sm:text-xs md:text-sm font-semibold text-gray-900 dark:text-white mb-0.5 sm:mb-1 line-clamp-1 break-words">
                    {task.title}
                  </h4>
                  {task.description && (
                    <p className="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-400 mb-1.5 sm:mb-2 line-clamp-2 break-words">
                      {task.description}
                    </p>
                  )}
                  
                  {/* Badges */}
                  <div className="flex gap-1 sm:gap-1.5 md:gap-2 flex-wrap mb-1.5 sm:mb-2">
                    <Badge className={`${getPriorityColor(task.priority)} text-[8px] sm:text-[9px] md:text-[10px] px-1 sm:px-1.5 md:px-2 py-0 whitespace-nowrap`}>
                      {task.priority}
                    </Badge>
                    <Badge className={`${getStatusColor(task.status)} text-[8px] sm:text-[9px] md:text-[10px] px-1 sm:px-1.5 md:px-2 py-0 whitespace-nowrap`}>
                      {task.status.replace(/_/g, ' ')}
                    </Badge>
                    {task.assignedBy && (
                      <Badge variant="outline" className="text-[8px] sm:text-[9px] md:text-[10px] px-1 sm:px-1.5 md:px-2 py-0 flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                        <UserIcon className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3" />
                        <span className="truncate max-w-[60px] sm:max-w-none">{task.assignedBy}</span>
                      </Badge>
                    )}
                  </div>

                  {/* Date Info */}
                  <div className="flex items-center gap-1.5 sm:gap-2 md:gap-4 text-[8px] sm:text-[9px] md:text-xs text-gray-500 dark:text-gray-400 flex-wrap">
                    {task.dueDate && (
                      <div className="flex items-center gap-0.5 sm:gap-1 min-w-0">
                        <Calendar className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 flex-shrink-0" />
                        <span className="truncate">Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                      </div>
                    )}
                    {task.remainingTime && (
                      <div className={`flex items-center gap-0.5 sm:gap-1 ${getSLAColor(task.slaStatus)} min-w-0`}>
                        <Clock className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 flex-shrink-0" />
                        <span className="truncate">{task.remainingTime}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex gap-1 sm:gap-1.5 md:gap-2 mt-1.5 sm:mt-2 pt-1.5 sm:pt-2 border-t border-gray-200 dark:border-gray-700">
                {task.status === 'ASSIGNED' && (
                  <Button 
                    size="sm" 
                    onClick={() => handleStartTask(task.id)}
                    className="h-6 sm:h-7 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 md:px-3 flex-1 sm:flex-none whitespace-nowrap"
                  >
                    <Play className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 mr-0.5 sm:mr-1" />
                    Start
                  </Button>
                )}
                {task.status === 'IN_PROGRESS' && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handlePauseTask(task.id)}
                    className="h-6 sm:h-7 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 md:px-3 flex-1 sm:flex-none whitespace-nowrap"
                  >
                    <Pause className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 mr-0.5 sm:mr-1" />
                    Pause
                  </Button>
                )}
                {task.status === 'PENDING_APPROVAL' && (
                  <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300 text-[9px] sm:text-[10px] md:text-xs px-1.5 sm:px-2 py-0.5 whitespace-nowrap">
                    Awaiting Approval
                  </Badge>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Live Updates Indicator */}
      {isConnected && (
        <div className="flex items-center gap-2 text-[10px] sm:text-xs text-green-600 dark:text-green-400 pt-2 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live Updates</span>
        </div>
      )}
    </div>
  )
}

