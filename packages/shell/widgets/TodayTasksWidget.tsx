/**
 * Today's Tasks Widget - Enhanced
 * JTS tasks list with better views, quick-accept, and quick-start timer
 */

'use client'

import { useEffect, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, ListTodo, CheckCircle2, Circle } from 'lucide-react'
import { shellQueryKeys } from '@/core/api/queryKeys'
import type { ShellWorkforceTask } from '@/core/api/shellWorkforceTasksReadsApi'
import { useShellWorkforceTasksQuery } from '@/hooks/useShellWorkforceTasksQuery'
import { useWorkforceSocket } from '@/hooks/useWorkforceSocket'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface TodayTasksWidgetProps {
  user: User
}

type Task = ShellWorkforceTask

function readSocketRecord(data: unknown): Record<string, unknown> | null {
  if (data === null || typeof data !== 'object') return null
  return data as Record<string, unknown>
}

export default function TodayTasksWidget({ user }: TodayTasksWidgetProps) {
  const queryClient = useQueryClient()

  const employeeKey = useMemo(
    () =>
      (user as { employeeId?: string; employee_id?: string }).employeeId ||
      (user as { employee_id?: string }).employee_id ||
      user.id,
    [user]
  )

  const tasksQueryKey = useMemo(
    () => shellQueryKeys.workforceTasks(String(employeeKey).trim() || 'none'),
    [employeeKey]
  )
  const tasksQuery = useShellWorkforceTasksQuery(String(employeeKey))
  const tasks = tasksQuery.data ?? []
  const loading = tasksQuery.isLoading

  const { socket, isConnected } = useWorkforceSocket({
    events: ['task.assigned', 'task.started', 'task.completed']
  })

  // Listen to WebSocket events — refresh list (same source as initial load)
  useEffect(() => {
    if (!socket || !isConnected) return

    const invalidateIfRelevant = (data: unknown) => {
      const d = readSocketRecord(data)
      if (!d) return
      const emp = d.employeeId
      if (emp !== employeeKey && emp !== user.id) return
      void queryClient.invalidateQueries({ queryKey: tasksQueryKey })
    }

    socket.on('task.assigned', invalidateIfRelevant)
    socket.on('task.completed', invalidateIfRelevant)

    return () => {
      socket.off('task.assigned', invalidateIfRelevant)
      socket.off('task.completed', invalidateIfRelevant)
    }
  }, [socket, isConnected, employeeKey, user.id, queryClient, tasksQueryKey])

  const handleAccept = async (taskId: string) => {
    try {
      const result = await workforceApi.acceptTask(taskId)
      if (result.success) {
        await queryClient.invalidateQueries({ queryKey: tasksQueryKey })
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

  const completeTask = (taskId: string) => {
    queryClient.setQueryData<Task[]>(tasksQueryKey, (prev) => {
      const list = Array.isArray(prev) ? prev : []
      return list.map((t) => (t.id === taskId ? { ...t, status: 'completed' as const } : t))
    })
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
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 flex-wrap">
                  <span>{task.projectName || 'General'}</span>
                  <span>•</span>
                  <Badge variant="outline" className={`text-[10px] px-1.5 py-0 font-normal capitalize ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </Badge>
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
