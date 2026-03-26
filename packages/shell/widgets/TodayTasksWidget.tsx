/**
 * Today's Tasks Widget - Enhanced
 * JTS tasks list with better views, quick-accept, and quick-start timer
 */

'use client'

import { useState, useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Clock, Play, AlertCircle, ListTodo, CheckCircle2, Circle } from 'lucide-react'
import { useWorkforceSocket } from '@/hooks/useWorkforceSocket'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface TodayTasksWidgetProps {
  user: User
}

interface Task {
  id: string
  title: string
  description?: string
  status: 'assigned' | 'in_progress' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'critical'
  dueDate?: string
  projectName?: string
}

export default function TodayTasksWidget({ user }: TodayTasksWidgetProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const employeeKey = useMemo(
    () =>
      (user as { employeeId?: string; employee_id?: string }).employeeId ||
      (user as { employee_id?: string }).employee_id ||
      user.id,
    [user]
  )

  const { socket, isConnected } = useWorkforceSocket({
    events: ['task.assigned', 'task.started', 'task.completed']
  })

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const result = await workforceApi.getTasks(employeeKey)
        if (result.success && result.data) {
          setTasks(result.data)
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
          status: 'assigned',
          priority: data.priority || 'medium',
          dueDate: data.dueDate,
          projectName: data.projectName
        }])
      }
    }

    const handleCompleted = (data: any) => {
      setTasks(prev => prev.map(t => 
        t.id === data.taskId ? { ...t, status: 'completed' } : t
      ))
    }

    socket.on('task.assigned', handleAssigned)
    socket.on('task.completed', handleCompleted)

    return () => {
      socket.off('task.assigned', handleAssigned)
      socket.off('task.completed', handleCompleted)
    }
  }, [socket, isConnected, employeeKey, user.id])

  const handleAccept = async (taskId: string) => {
    try {
      const result = await workforceApi.acceptTask(taskId)
      if (result.success) {
        setTasks(prev => prev.map(t => 
          t.id === taskId ? { ...t, status: 'in_progress' } : t
        ))
      }
    } catch (error) {
      console.error('Error accepting task:', error)
    }
  }

  const handleStartTimer = async (taskId: string) => {
    try {
      const task = tasks.find(t => t.id === taskId)
      await workforceApi.startTimer(user.id, taskId, task?.projectName)
    } catch (error) {
      console.error('Error starting timer:', error)
    }
  }

  const completeTask = async (taskId: string) => {
    // This would need to be implemented in the API
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, status: 'completed' } : t
    ))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-300 dark:border-red-700'
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 border-orange-300 dark:border-orange-700'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-300 dark:border-yellow-700'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200 border-gray-300 dark:border-gray-700'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case 'in_progress': return <Circle className="h-4 w-4 text-blue-500 fill-blue-500" />
      default: return <Circle className="h-4 w-4 text-gray-400" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const activeTasks = tasks.filter(t => t.status !== 'completed')
  const completedTasks = tasks.filter(t => t.status === 'completed')
  const todayTasks = activeTasks.slice(0, 5)

  return (
    <div className="space-y-3">
      {/* Summary */}
      <div className="flex items-center justify-between p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-center gap-2">
          <ListTodo className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span className="text-xs font-semibold text-blue-900 dark:text-blue-100">
            My Tasks
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-blue-700 dark:text-blue-300">
            {activeTasks.length} Active
          </span>
          {completedTasks.length > 0 && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {completedTasks.length} Done
            </span>
          )}
        </div>
      </div>

      {/* Quick Add Task */}
      <div className="flex gap-2">
        <input
          id="newTaskInput"
          placeholder="Create quick task"
          className="flex-1 px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              const input = e.target as HTMLInputElement
              if (input.value.trim()) {
                // This would need to be implemented in the API
                console.log('Add task:', input.value)
                input.value = ''
              }
            }
          }}
        />
      </div>

      {todayTasks.length === 0 ? (
        <div className="text-center py-8">
          <CheckCircle className="h-12 w-12 text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No tasks for today</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">All caught up!</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {todayTasks.map(task => (
            <div 
              key={task.id} 
              className="flex justify-between items-center gap-3 p-3 rounded-lg bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-800/50 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {getStatusIcon(task.status)}
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1">
                    {task.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <span>{task.projectName || 'General'}</span>
                  <span>•</span>
                  <span className="capitalize">{task.priority}</span>
                  <span>•</span>
                  <span>0 min</span>
                </div>
              </div>
              
              <div className="flex gap-2 items-center flex-shrink-0">
                {task.status === 'assigned' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAccept(task.id)}
                    className="h-7 text-xs border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                  >
                    Accept
                  </Button>
                )}
                {task.status !== 'completed' && (
                  <Button
                    size="sm"
                    onClick={() => handleStartTimer(task.id)}
                    className="h-7 text-xs bg-blue-600 hover:bg-blue-700"
                  >
                    Start
                  </Button>
                )}
                {task.status !== 'completed' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => completeTask(task.id)}
                    className="h-7 text-xs"
                  >
                    Complete
                  </Button>
                )}
                {task.status === 'completed' && (
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs px-2 py-0.5">
                    Completed
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {isConnected && (
        <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live Updates</span>
        </div>
      )}
    </div>
  )
}
