'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { jtsClient } from '@/lib/api/jts-client'
import { safeFetch } from '@/lib/api-utils'
import type { CreateTaskDto } from '@/lib/types/task.types'
import { handleBackToShell } from '@/lib/back-navigation'
import { 
  Plus, 
  Filter, 
  Search, 
  MoreVertical,
  Clock,
  User,
  AlertCircle,
  CheckCircle2,
  Circle,
  XCircle,
  ArrowRight,
  Edit,
  Trash2,
  Move,
  Building2,
  Calendar,
  Target,
  Loader2,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'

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

interface Employee {
  id: string
  name: string
  employeeId: string
  department?: string
  designation?: string
}

function TaskBoardContent() {
  const searchParams = useSearchParams()
  const viewParam = searchParams?.get('view')
  const [userRole, setUserRole] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPriority, setFilterPriority] = useState('all')
  const [showFilter, setShowFilter] = useState(false)
  const [showNewTaskModal, setShowNewTaskModal] = useState(false)
  const [showTaskMenu, setShowTaskMenu] = useState<string | null>(null)
  const [showEditModal, setShowEditModal] = useState<string | null>(null)
  const [showMoveModal, setShowMoveModal] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [isMoving, setIsMoving] = useState(false)
  const [editTaskData, setEditTaskData] = useState<any>(null)
  const [moveTaskStatus, setMoveTaskStatus] = useState<string>('')
  const [employees, setEmployees] = useState<Employee[]>([])
  const [departments, setDepartments] = useState<string[]>([])
  const [loadingEmployees, setLoadingEmployees] = useState(false)

  // Force employee view if view=employee query parameter is present
  const isEmployee = viewParam === 'employee' || userRole?.toLowerCase() === 'employee'

  useEffect(() => {
    const role = getUserRole()
    setUserRole(role)
  }, [])
  const [newTask, setNewTask] = useState<CreateTaskDto & {
    assigneeName?: string
    department?: string
    estimatedHours?: string
    dueDate?: string
    dueTime?: string
  }>({
    title: '',
    description: '',
    priority: 'MEDIUM',
    assignedToEmployeeId: '',
    assigneeName: '',
    department: '',
    estimatedHours: '',
    dueDate: '',
    dueTime: '',
    source: 'MANAGER',
    requiresApproval: false
  })
  const menuRef = useRef<HTMLDivElement>(null)

  // Fetch employees and departments
  useEffect(() => {
    const fetchEmployees = async () => {
      setLoadingEmployees(true)
      try {
        // OPTIMIZED: Use pagination for employees list
        const result = await safeFetch<Employee[]>('/api/hr/employees?limit=200&page=1')
        if (result.success && result.data) {
          const empList = Array.isArray(result.data) 
            ? result.data 
            : (result.data as any)?.data || []
          setEmployees(empList.map((emp: any) => ({
            id: emp.id || emp.employeeId,
            name: emp.fullName || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || emp.name || 'Unknown',
            employeeId: emp.employeeId || emp.id,
            department: emp.department || emp.departmentName,
            designation: emp.designation || emp.position
          })))
          
          // Extract unique departments
          const deptSet = new Set<string>()
          empList.forEach((emp: any) => {
            if (emp.department || emp.departmentName) {
              deptSet.add(emp.department || emp.departmentName)
            }
          })
          setDepartments(Array.from(deptSet).sort())
        }
      } catch (error) {
        console.error('Error fetching employees:', error)
      } finally {
        setLoadingEmployees(false)
      }
    }

    if (showNewTaskModal) {
      fetchEmployees()
    }
  }, [showNewTaskModal])

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowTaskMenu(null)
      }
    }

    if (showTaskMenu) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showTaskMenu])

  const handleNewTask = () => {
    setShowNewTaskModal(true)
  }

  const handleSaveTask = async () => {
    if (!newTask.title || !newTask.description || !newTask.assignedToEmployeeId) {
      alert('Please fill in all required fields (Title, Description, and Assign To)')
      return
    }

    setIsCreating(true)
    try {
      // Build due date with time if provided
      let dueAt: string | undefined
      if (newTask.dueDate) {
        if (newTask.dueTime) {
          dueAt = `${newTask.dueDate}T${newTask.dueTime}:00`
        } else {
          dueAt = `${newTask.dueDate}T23:59:59`
        }
      }

      const taskData: CreateTaskDto = {
        title: newTask.title,
        description: newTask.description,
        priority: newTask.priority as 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL',
        assignedToEmployeeId: newTask.assignedToEmployeeId,
        estimatedHours: newTask.estimatedHours ? parseFloat(newTask.estimatedHours) : undefined,
        dueAt: dueAt,
        source: newTask.source || 'MANAGER',
        requiresApproval: newTask.requiresApproval || false
      }

      await jtsClient.createTask(taskData)
      
      alert('Task created successfully!')
      setShowNewTaskModal(false)
      setNewTask({
        title: '',
        description: '',
        priority: 'MEDIUM',
        assignedToEmployeeId: '',
        assigneeName: '',
        department: '',
        estimatedHours: '',
        dueDate: '',
        dueTime: '',
        source: 'MANAGER',
        requiresApproval: false
      })
      
      // Refresh the page to show new task
      window.location.reload()
    } catch (error: any) {
      console.error('Error creating task:', error)
      alert(`Failed to create task: ${error.message || 'Unknown error'}`)
    } finally {
      setIsCreating(false)
    }
  }

  const handleEmployeeSelect = (employeeId: string) => {
    const employee = employees.find(emp => emp.id === employeeId)
    setNewTask({
      ...newTask,
      assignedToEmployeeId: employeeId,
      assigneeName: employee?.name || '',
      department: employee?.department || ''
    })
  }

  const handleFilter = () => {
    setShowFilter(true)
  }

  const handleTaskMenu = (taskId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setShowTaskMenu(showTaskMenu === taskId ? null : taskId)
  }

  const handleEditTask = (taskId: string) => {
    setShowTaskMenu(null)
    const allTasks = [...tasks.todo, ...tasks.inProgress, ...tasks.review, ...tasks.done]
    const selectedTask = allTasks.find(t => t.id === taskId)
    if (selectedTask) {
      setEditTaskData({
        id: selectedTask.id,
        title: selectedTask.title,
        description: selectedTask.description,
        priority: selectedTask.priority,
        dueDate: selectedTask.dueDate,
        assignee: selectedTask.assignee
      })
      setShowEditModal(taskId)
    }
  }

  const handleSaveEdit = async () => {
    if (!editTaskData || !editTaskData.title || !editTaskData.description) {
      alert('Please fill in all required fields')
      return
    }

    setIsUpdating(true)
    try {
      // Find employee ID from assignee name
      const employee = employees.find(emp => emp.name === editTaskData.assignee)
      
      const updateData: any = {
        title: editTaskData.title,
        description: editTaskData.description,
        priority: editTaskData.priority
      }
      
      if (editTaskData.dueDate) {
        updateData.dueAt = `${editTaskData.dueDate}T23:59:59`
      }
      
      if (employee) {
        updateData.assignedToEmployeeId = employee.id
      }

      await jtsClient.updateTask(editTaskData.id, updateData)
      
      // Refresh tasks
      window.location.reload()
    } catch (error: any) {
      console.error('Error updating task:', error)
      alert(`Failed to update task: ${error.message || 'Unknown error'}`)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleMoveTask = (taskId: string) => {
    setShowTaskMenu(null)
    setMoveTaskStatus('')
    setShowMoveModal(taskId)
  }

  const handleSaveMove = async () => {
    if (!showMoveModal || !moveTaskStatus) {
      alert('Please select a status')
      return
    }

    setIsMoving(true)
    try {
      // Map UI status to API status
      const statusMap: Record<string, string> = {
        'todo': 'ASSIGNED',
        'inProgress': 'IN_PROGRESS',
        'review': 'PENDING_APPROVAL',
        'done': 'COMPLETED'
      }
      
      const apiStatus = statusMap[moveTaskStatus] || moveTaskStatus.toUpperCase()
      
      await jtsClient.updateTask(showMoveModal, { status: apiStatus })
      
      // Refresh tasks
      window.location.reload()
    } catch (error: any) {
      console.error('Error moving task:', error)
      alert(`Failed to move task: ${error.message || 'Unknown error'}`)
    } finally {
      setIsMoving(false)
    }
  }

  const [tasks, setTasks] = useState<{
    todo: any[]
    inProgress: any[]
    review: any[]
    done: any[]
  }>({
    todo: [],
    inProgress: [],
    review: [],
    done: []
  })
  const [loadingTasks, setLoadingTasks] = useState(true)

  // Fetch tasks from API
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoadingTasks(true)
        const taskFilters: any = {}
        if (filterPriority !== 'all') {
          taskFilters.priority = filterPriority
        }
        if (searchTerm) {
          taskFilters.search = searchTerm
        }
        
        const response = await jtsClient.getTasks(taskFilters)
        const allTasks = response.data || response.tasks || []
        
        // Group tasks by status
        const grouped = {
          todo: allTasks.filter((t: any) => t.status === 'ASSIGNED' || t.status === 'TODO'),
          inProgress: allTasks.filter((t: any) => t.status === 'IN_PROGRESS'),
          review: allTasks.filter((t: any) => t.status === 'PENDING_APPROVAL' || t.status === 'REVIEW'),
          done: allTasks.filter((t: any) => t.status === 'COMPLETED' || t.status === 'DONE')
        }
        
        setTasks(grouped)
      } catch (error) {
        console.error('Error loading tasks:', error)
        setTasks({ todo: [], inProgress: [], review: [], done: [] })
      } finally {
        setLoadingTasks(false)
      }
    }
    
    loadTasks()
  }, [filterPriority, searchTerm])

  const handleDeleteTask = async (taskId: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await jtsClient.deleteTask(taskId)
        // Remove task from state
        setTasks(prev => ({
          todo: prev.todo.filter(t => t.id !== taskId),
          inProgress: prev.inProgress.filter(t => t.id !== taskId),
          review: prev.review.filter(t => t.id !== taskId),
          done: prev.done.filter(t => t.id !== taskId)
        }))
        alert('Task deleted successfully!')
        setShowTaskMenu(null)
      } catch (error: any) {
        console.error('Error deleting task:', error)
        alert(`Failed to delete task: ${error.message || 'Unknown error'}`)
      }
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
      case 'HIGH':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const getSLAStatusIcon = (status: string) => {
    switch (status) {
      case 'ON_TRACK':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case 'WARNING':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'BREACHED':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const TaskCard = ({ task }: { task: any }) => {
    const handleTaskClick = () => {
      window.location.href = `/tasks/${task.id}`
    }

    return (
      <div className="relative">
        <Card className="mb-3 hover:shadow-md transition-shadow cursor-pointer" onClick={handleTaskClick}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white">{displayTask.title}</h4>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 relative" onClick={(e) => handleTaskMenu(displayTask.id, e)}>
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{displayTask.description}</p>
        
        <div className="flex items-center gap-2 mb-3">
          <Badge className={getPriorityColor(displayTask.priority)}>
            {displayTask.priority}
          </Badge>
          {getSLAStatusIcon(displayTask.slaStatus)}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            <span>{displayTask.assignee}</span>
          </div>
          {displayTask.dueDate && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{new Date(displayTask.dueDate).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        {displayTask.tags && displayTask.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {displayTask.tags.map((tag: string) => (
              <span key={tag} className="px-2 py-0.5 text-xs bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
          </CardContent>
        </Card>
        
        {/* Task Menu Dropdown */}
        {showTaskMenu === displayTask.id && (
          <div ref={menuRef} className="absolute right-0 top-8 z-50 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg py-1 min-w-[150px]">
            <button
              className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
              onClick={(e) => {
                e.stopPropagation()
                handleEditTask(displayTask.id)
              }}
            >
              <Edit className="h-4 w-4" />
              Edit
            </button>
            <button
              className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
              onClick={(e) => {
                e.stopPropagation()
                handleMoveTask(displayTask.id)
              }}
            >
              <Move className="h-4 w-4" />
              Move
            </button>
            <button
              className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
              onClick={(e) => {
                e.stopPropagation()
                handleDeleteTask(displayTask.id)
              }}
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
        )}
      </div>
    )
  }

  // Employee View - No AppLayout
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
          {/* Header */}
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
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Task Board
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Manage and track all tasks in a Kanban board view
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleFilter}>
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button size="sm" onClick={handleNewTask}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Task
                </Button>
              </div>
            </div>

          {/* Search and Filters */}
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Priorities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* To Do */}
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Circle className="h-4 w-4 text-gray-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">To Do</h3>
                <Badge variant="outline" className="ml-2">{tasks.todo.length}</Badge>
              </div>
            </div>
            <div className="space-y-2">
              {tasks.todo.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* In Progress */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">In Progress</h3>
                <Badge variant="outline" className="ml-2">{tasks.inProgress.length}</Badge>
              </div>
            </div>
            <div className="space-y-2">
              {tasks.inProgress.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Review */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Review</h3>
                <Badge variant="outline" className="ml-2">{tasks.review.length}</Badge>
              </div>
            </div>
            <div className="space-y-2">
              {tasks.review.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Done */}
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Done</h3>
                <Badge variant="outline" className="ml-2">{tasks.done.length}</Badge>
              </div>
            </div>
            <div className="space-y-2">
              {tasks.done.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        </div>

        {/* New Task Modal */}
        <Modal
          isOpen={showNewTaskModal}
          onClose={() => {
            if (!isCreating) {
              setShowNewTaskModal(false)
              setNewTask({
                title: '',
                description: '',
                priority: 'MEDIUM',
                assignedToEmployeeId: '',
                assigneeName: '',
                department: '',
                estimatedHours: '',
                dueDate: '',
                dueTime: '',
                source: 'MANAGER',
                requiresApproval: false
              })
            }
          }}
          title="Create New Task"
          size="xl"
        >
          <div className="space-y-4">
            <div>
              <Label>Task Title *</Label>
              <Input
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Enter task title"
                disabled={isCreating}
              />
            </div>
            <div>
              <Label>Description *</Label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Enter detailed task description..."
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[120px]"
                disabled={isCreating}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Priority *</Label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isCreating}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </div>
              <div>
                <Label>Task Source</Label>
                <select
                  value={newTask.source}
                  onChange={(e) => setNewTask({ ...newTask, source: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isCreating}
                >
                  <option value="MANAGER">Manager Assigned</option>
                  <option value="SYSTEM">System Generated</option>
                  <option value="SELF">Self Created</option>
                </select>
              </div>
            </div>
            <div>
              <Label>Assign To Employee *</Label>
              {loadingEmployees ? (
                <div className="flex items-center gap-2 p-3 border border-gray-300 dark:border-gray-600 rounded-lg">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Loading employees...</span>
                </div>
              ) : (
                <select
                  value={newTask.assignedToEmployeeId}
                  onChange={(e) => handleEmployeeSelect(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isCreating}
                >
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.employeeId}){emp.department ? ` - ${emp.department}` : ''}
                    </option>
                  ))}
                </select>
              )}
              {newTask.assignedToEmployeeId && newTask.department && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  Department: {newTask.department}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Due Date</Label>
                <Input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  disabled={isCreating}
                />
              </div>
              <div>
                <Label>Due Time</Label>
                <Input
                  type="time"
                  value={newTask.dueTime}
                  onChange={(e) => setNewTask({ ...newTask, dueTime: e.target.value })}
                  disabled={isCreating || !newTask.dueDate}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Estimated Hours</Label>
                <Input
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={newTask.estimatedHours}
                  onChange={(e) => setNewTask({ ...newTask, estimatedHours: e.target.value })}
                  placeholder="e.g., 2.5"
                  disabled={isCreating}
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Used for SLA calculation
                </p>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newTask.requiresApproval || false}
                    onChange={(e) => setNewTask({ ...newTask, requiresApproval: e.target.checked })}
                    className="rounded"
                    disabled={isCreating}
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Requires Approval
                  </span>
                </label>
              </div>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
              <p className="text-xs text-blue-800 dark:text-blue-300">
                <strong>Note:</strong> This task will be automatically linked to:
                <ul className="list-disc list-inside mt-1 space-y-0.5">
                  <li>Employee's workday and attendance tracking</li>
                  <li>Performance reviews and analytics</li>
                  <li>SLA monitoring and alerts</li>
                  <li>Time tracking and payroll integration</li>
                </ul>
              </p>
            </div>
            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowNewTaskModal(false)
                  setNewTask({
                    title: '',
                    description: '',
                    priority: 'MEDIUM',
                    assignedToEmployeeId: '',
                    assigneeName: '',
                    department: '',
                    estimatedHours: '',
                    dueDate: '',
                    dueTime: '',
                    source: 'MANAGER',
                    requiresApproval: false
                  })
                }}
                disabled={isCreating}
              >
                Cancel
              </Button>
              <Button onClick={handleSaveTask} disabled={isCreating}>
                {isCreating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Task
                  </>
                )}
              </Button>
            </div>
          </div>
        </Modal>

        {/* Filter Modal */}
        <Modal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          title="Filter Tasks"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Priority</Label>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Priorities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>
            <div>
              <Label>Status</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Status</option>
                <option value="todo">To Do</option>
                <option value="inProgress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div>
              <Label>Assignee</Label>
              <Input placeholder="Filter by assignee" />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowFilter(false)}>
                Close
              </Button>
              <Button onClick={() => {
                setShowFilter(false)
                alert('Filters applied!')
              }}>
                Apply Filters
              </Button>
            </div>
          </div>
        </Modal>

        {/* Edit Task Modal */}
        {showEditModal && (() => {
          const allTasks = [...tasks.todo, ...tasks.inProgress, ...tasks.review, ...tasks.done]
          const selectedTask = allTasks.find(t => t.id === showEditModal)
          if (!selectedTask) return null
          
          return (
          <Modal
            isOpen={!!showEditModal}
            onClose={() => setShowEditModal(null)}
            title="Edit Task"
            size="lg"
          >
            <div className="space-y-4">
              <div>
                <Label>Task Title *</Label>
                <Input
                  defaultValue={selectedTask.title}
                  placeholder="Enter task title"
                />
              </div>
              <div>
                <Label>Description *</Label>
                <textarea
                  defaultValue={selectedTask.description}
                  placeholder="Enter task description"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[100px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Priority</Label>
                  <select
                    defaultValue={selectedTask.priority}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
                <div>
                  <Label>Due Date</Label>
                  <Input
                    type="date"
                    defaultValue={selectedTask.dueDate}
                  />
                </div>
              </div>
              <div>
                <Label>Assign To</Label>
                <Input
                  defaultValue={selectedTask.assignee}
                  placeholder="Enter assignee name"
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowEditModal(null)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  alert('Task updated successfully!')
                  setShowEditModal(null)
                }}>
                  Save Changes
                </Button>
              </div>
            </div>
          </Modal>
          )
        })()}

        {/* Move Task Modal */}
        {showMoveModal && (() => {
          const allTasks = [...tasks.todo, ...tasks.inProgress, ...tasks.review, ...tasks.done]
          const selectedTask = allTasks.find(t => t.id === showMoveModal)
          if (!selectedTask) return null
          
          return (
          <Modal
            isOpen={!!showMoveModal}
            onClose={() => setShowMoveModal(null)}
            title="Move Task"
            size="md"
          >
            <div className="space-y-4">
              <div>
                <Label>Task</Label>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{selectedTask.title}</p>
              </div>
              <div>
                <Label>Move To Status *</Label>
                <select 
                  value={moveTaskStatus}
                  onChange={(e) => setMoveTaskStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isMoving}
                >
                  <option value="">Select Status</option>
                  <option value="todo">To Do</option>
                  <option value="inProgress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div>
                <Label>Notes (Optional)</Label>
                <textarea
                  placeholder="Add any notes about this move..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[80px]"
                  disabled={isMoving}
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowMoveModal(null)
                    setMoveTaskStatus('')
                  }}
                  disabled={isMoving}
                >
                  Cancel
                </Button>
                <Button onClick={handleSaveMove} disabled={isMoving || !moveTaskStatus}>
                  {isMoving ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Moving...
                    </>
                  ) : (
                    <>
                      <Move className="h-4 w-4 mr-2" />
                      Move Task
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Modal>
          )
        })()}
        </div>
      </div>
    )
  }

  // Admin View - With AppLayout
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Task Board
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage and track all tasks in a Kanban board view
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleFilter}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button size="sm" onClick={handleNewTask}>
                <Plus className="h-4 w-4 mr-2" />
                New Task
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Priorities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* To Do */}
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Circle className="h-4 w-4 text-gray-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">To Do</h3>
                <Badge variant="outline" className="ml-2">{tasks.todo.length}</Badge>
              </div>
            </div>
            <div className="space-y-2">
              {tasks.todo.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* In Progress */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">In Progress</h3>
                <Badge variant="outline" className="ml-2">{tasks.inProgress.length}</Badge>
              </div>
            </div>
            <div className="space-y-2">
              {tasks.inProgress.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Review */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Review</h3>
                <Badge variant="outline" className="ml-2">{tasks.review.length}</Badge>
              </div>
            </div>
            <div className="space-y-2">
              {tasks.review.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Done */}
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Done</h3>
                <Badge variant="outline" className="ml-2">{tasks.done.length}</Badge>
              </div>
            </div>
            <div className="space-y-2">
              {tasks.done.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        </div>

        {/* All Modals - Same as employee view */}
        {/* New Task Modal */}
        <Modal
          isOpen={showNewTaskModal}
          onClose={() => {
            if (!isCreating) {
              setShowNewTaskModal(false)
              setNewTask({
                title: '',
                description: '',
                priority: 'MEDIUM',
                assignedToEmployeeId: '',
                assigneeName: '',
                department: '',
                estimatedHours: '',
                dueDate: '',
                dueTime: '',
                source: 'MANAGER',
                requiresApproval: false
              })
            }
          }}
          title="Create New Task"
          size="xl"
        >
          <div className="space-y-4">
            <div>
              <Label>Task Title *</Label>
              <Input
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Enter task title"
                disabled={isCreating}
              />
            </div>
            <div>
              <Label>Description *</Label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Enter detailed task description..."
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[120px]"
                disabled={isCreating}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Priority *</Label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isCreating}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </div>
              <div>
                <Label>Task Source</Label>
                <select
                  value={newTask.source}
                  onChange={(e) => setNewTask({ ...newTask, source: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isCreating}
                >
                  <option value="MANAGER">Manager Assigned</option>
                  <option value="SYSTEM">System Generated</option>
                  <option value="SELF">Self Created</option>
                </select>
              </div>
            </div>
            <div>
              <Label>Assign To Employee *</Label>
              {loadingEmployees ? (
                <div className="flex items-center gap-2 p-3 border border-gray-300 dark:border-gray-600 rounded-lg">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Loading employees...</span>
                </div>
              ) : (
                <select
                  value={newTask.assignedToEmployeeId}
                  onChange={(e) => handleEmployeeSelect(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isCreating}
                >
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.employeeId}){emp.department ? ` - ${emp.department}` : ''}
                    </option>
                  ))}
                </select>
              )}
              {newTask.assignedToEmployeeId && newTask.department && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  Department: {newTask.department}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Due Date</Label>
                <Input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  disabled={isCreating}
                />
              </div>
              <div>
                <Label>Due Time</Label>
                <Input
                  type="time"
                  value={newTask.dueTime}
                  onChange={(e) => setNewTask({ ...newTask, dueTime: e.target.value })}
                  disabled={isCreating || !newTask.dueDate}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Estimated Hours</Label>
                <Input
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={newTask.estimatedHours}
                  onChange={(e) => setNewTask({ ...newTask, estimatedHours: e.target.value })}
                  placeholder="e.g., 2.5"
                  disabled={isCreating}
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Used for SLA calculation
                </p>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newTask.requiresApproval || false}
                    onChange={(e) => setNewTask({ ...newTask, requiresApproval: e.target.checked })}
                    className="rounded"
                    disabled={isCreating}
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Requires Approval
                  </span>
                </label>
              </div>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
              <p className="text-xs text-blue-800 dark:text-blue-300">
                <strong>Note:</strong> This task will be automatically linked to:
                <ul className="list-disc list-inside mt-1 space-y-0.5">
                  <li>Employee's workday and attendance tracking</li>
                  <li>Performance reviews and analytics</li>
                  <li>SLA monitoring and alerts</li>
                  <li>Time tracking and payroll integration</li>
                </ul>
              </p>
            </div>
            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowNewTaskModal(false)
                  setNewTask({
                    title: '',
                    description: '',
                    priority: 'MEDIUM',
                    assignedToEmployeeId: '',
                    assigneeName: '',
                    department: '',
                    estimatedHours: '',
                    dueDate: '',
                    dueTime: '',
                    source: 'MANAGER',
                    requiresApproval: false
                  })
                }}
                disabled={isCreating}
              >
                Cancel
              </Button>
              <Button onClick={handleSaveTask} disabled={isCreating}>
                {isCreating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Task
                  </>
                )}
              </Button>
            </div>
          </div>
        </Modal>

        {/* Filter Modal */}
        <Modal
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
          title="Filter Tasks"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <Label>Priority</Label>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">All Priorities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>
            <div>
              <Label>Status</Label>
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="all">All Status</option>
                <option value="todo">To Do</option>
                <option value="inProgress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div>
              <Label>Assignee</Label>
              <Input placeholder="Filter by assignee" />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowFilter(false)}>
                Close
              </Button>
              <Button onClick={() => {
                setShowFilter(false)
                alert('Filters applied!')
              }}>
                Apply Filters
              </Button>
            </div>
          </div>
        </Modal>

        {/* Edit Task Modal - Admin View */}
        {showEditModal && editTaskData && (
          <Modal
            isOpen={!!showEditModal}
            onClose={() => {
              setShowEditModal(null)
              setEditTaskData(null)
            }}
            title="Edit Task"
            size="lg"
          >
            <div className="space-y-4">
              <div>
                <Label>Task Title *</Label>
                <Input
                  value={editTaskData.title || ''}
                  onChange={(e) => setEditTaskData({ ...editTaskData, title: e.target.value })}
                  placeholder="Enter task title"
                  disabled={isUpdating}
                />
              </div>
              <div>
                <Label>Description *</Label>
                <textarea
                  value={editTaskData.description || ''}
                  onChange={(e) => setEditTaskData({ ...editTaskData, description: e.target.value })}
                  placeholder="Enter task description"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[100px]"
                  disabled={isUpdating}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Priority</Label>
                  <select
                    value={editTaskData.priority || 'MEDIUM'}
                    onChange={(e) => setEditTaskData({ ...editTaskData, priority: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    disabled={isUpdating}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
                <div>
                  <Label>Due Date</Label>
                  <Input
                    type="date"
                    value={editTaskData.dueDate || ''}
                    onChange={(e) => setEditTaskData({ ...editTaskData, dueDate: e.target.value })}
                    disabled={isUpdating}
                  />
                </div>
              </div>
              <div>
                <Label>Assign To</Label>
                <select
                  value={employees.find(emp => emp.name === editTaskData.assignee)?.id || ''}
                  onChange={(e) => {
                    const employee = employees.find(emp => emp.id === e.target.value)
                    setEditTaskData({ ...editTaskData, assignee: employee?.name || '' })
                  }}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isUpdating || loadingEmployees}
                >
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.employeeId}){emp.department ? ` - ${emp.department}` : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowEditModal(null)
                    setEditTaskData(null)
                  }}
                  disabled={isUpdating}
                >
                  Cancel
                </Button>
                <Button onClick={handleSaveEdit} disabled={isUpdating}>
                  {isUpdating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Move Task Modal - Admin View */}
        {showMoveModal && (() => {
          const allTasks = [...tasks.todo, ...tasks.inProgress, ...tasks.review, ...tasks.done]
          const selectedTask = allTasks.find(t => t.id === showMoveModal)
          if (!selectedTask) return null
          
          return (
          <Modal
            isOpen={!!showMoveModal}
            onClose={() => {
              setShowMoveModal(null)
              setMoveTaskStatus('')
            }}
            title="Move Task"
            size="md"
          >
            <div className="space-y-4">
              <div>
                <Label>Task</Label>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{selectedTask.title}</p>
              </div>
              <div>
                <Label>Move To Status *</Label>
                <select 
                  value={moveTaskStatus}
                  onChange={(e) => setMoveTaskStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isMoving}
                >
                  <option value="">Select Status</option>
                  <option value="todo">To Do</option>
                  <option value="inProgress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div>
                <Label>Notes (Optional)</Label>
                <textarea
                  placeholder="Add any notes about this move..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white min-h-[80px]"
                  disabled={isMoving}
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowMoveModal(null)
                    setMoveTaskStatus('')
                  }}
                  disabled={isMoving}
                >
                  Cancel
                </Button>
                <Button onClick={handleSaveMove} disabled={isMoving || !moveTaskStatus}>
                  {isMoving ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Moving...
                    </>
                  ) : (
                    <>
                      <Move className="h-4 w-4 mr-2" />
                      Move Task
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Modal>
          )
        })()}
      </div>
    </AppLayout>
  )
}

export default function TaskBoardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <TaskBoardContent />
    </Suspense>
  )
}

