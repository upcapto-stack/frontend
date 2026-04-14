'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, useRef, Suspense, useCallback, useMemo } from 'react'
import type { LucideIcon } from 'lucide-react'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { jtsClient } from '@/lib/api/jts-client'
import { jtsToast } from '@/lib/jts-notify'
import { ConfirmActionModal } from '@/components/jts/ConfirmActionModal'
import { PromptActionModal } from '@/components/jts/PromptActionModal'
import {
  type BoardColumnKey,
  BOARD_COLUMN_KEYS,
  BOARD_COLUMN_API_STATUS,
  emptyBoard,
  groupTasksForBoard,
  flattenBoardTasks,
} from '@/lib/jts-board-utils'
import {
  validateBoardMove,
  canUseForceCompleteAction,
  taskEligibleForForceComplete,
} from '@/lib/jts-lifecycle'
import { mapAppRoleToJtsRole, navTierToJtsRbacRole } from '@/lib/jts-role-map'
import { safeFetch } from '@/lib/api-utils'
import type { CreateTaskDto, Task, TaskStatus } from '@/lib/types/task.types'
import { handleBackToShell } from '@/lib/navigation-helpers'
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
  ArrowLeft,
  FileText,
  ClipboardList,
  AlertTriangle,
} from 'lucide-react'
import Link from 'next/link'
import {
  mergePermissionsFromJwtPayload,
  parseEffectiveCodesFromPermissionPayload,
  parseEffectiveCodesFromJwtToken,
  useAuthStore,
  usePermissions,
} from '@etelios/shared'
import { toDeptValue } from '@/lib/dept-utils'
import { getWorkflowRisks } from '@/lib/jts-lifecycle'

import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'

const BOARD_COLUMN_META: {
  key: BoardColumnKey
  title: string
  Icon: LucideIcon
  panelClass: string
  iconClass: string
}[] = [
  { key: 'todo', title: 'To Do', Icon: Circle, panelClass: 'bg-gray-50 border border-gray-200 dark:bg-slate-900/90 dark:border-slate-700', iconClass: 'text-gray-500 dark:text-slate-300' },
  { key: 'accepted', title: 'Accepted', Icon: User, panelClass: 'bg-slate-50 border border-slate-200 dark:bg-slate-900/90 dark:border-slate-700', iconClass: 'text-slate-600 dark:text-slate-300' },
  { key: 'inProgress', title: 'In Progress', Icon: Clock, panelClass: 'bg-blue-50 border border-blue-200 dark:bg-blue-950/70 dark:border-blue-800', iconClass: 'text-blue-600 dark:text-blue-300' },
  { key: 'pendingApproval', title: 'Pending approval', Icon: FileText, panelClass: 'bg-amber-50 border border-amber-200 dark:bg-amber-950/70 dark:border-amber-800', iconClass: 'text-amber-600 dark:text-amber-300' },
  { key: 'pendingReview', title: 'Pending review', Icon: ClipboardList, panelClass: 'bg-yellow-50 border border-yellow-200 dark:bg-yellow-950/70 dark:border-yellow-800', iconClass: 'text-yellow-700 dark:text-yellow-300' },
  { key: 'blocked', title: 'Blocked', Icon: AlertTriangle, panelClass: 'bg-red-50 border border-red-200 dark:bg-red-950/70 dark:border-red-800', iconClass: 'text-red-600 dark:text-red-300' },
  { key: 'done', title: 'Done', Icon: CheckCircle2, panelClass: 'bg-green-50 border border-green-200 dark:bg-green-950/70 dark:border-green-800', iconClass: 'text-green-600 dark:text-green-300' },
]

const MOVE_COLUMN_OPTIONS = BOARD_COLUMN_META.map(({ key, title }) => ({ value: key, label: title }))

const TASK_EMPLOYEE_HINT_CODES = ['tasks:self', 'task:self', 'jts:employee', 'employee_tasks']
const TASK_MANAGER_HINT_CODES = ['tasks:assign', 'task:assign', 'jts:manager', 'tasks:approve']

interface Employee {
  id: string
  name: string
  employeeId: string
  department?: string
  designation?: string
}

function TaskBoardContent() {
  const token = useAuthStore((s) => s.token)
  const authUser = useAuthStore((s) => s.user)
  const { hasAny } = usePermissions()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPriority, setFilterPriority] = useState('all')
  const [filterEmployeeId, setFilterEmployeeId] = useState('all')
  const [filterDepartment, setFilterDepartment] = useState('all')
  const [pendingOnly, setPendingOnly] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [showNewTaskModal, setShowNewTaskModal] = useState(false)
  const [showTaskMenu, setShowTaskMenu] = useState<string | null>(null)
  const [showEditModal, setShowEditModal] = useState<string | null>(null)
  const [showMoveModal, setShowMoveModal] = useState<string | null>(null)
  const [deleteTaskId, setDeleteTaskId] = useState<string | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [isMoving, setIsMoving] = useState(false)
  const [editTaskData, setEditTaskData] = useState<any>(null)
  const [moveTaskStatus, setMoveTaskStatus] = useState<string>('')
  const [boardSelectMode, setBoardSelectMode] = useState(false)
  const [selectedTaskIds, setSelectedTaskIds] = useState<string[]>([])
  const [bulkBusy, setBulkBusy] = useState(false)
  const [bulkForceConfirmOpen, setBulkForceConfirmOpen] = useState(false)
  const [singleForceTask, setSingleForceTask] = useState<Task | null>(null)
  const [singleForceBusy, setSingleForceBusy] = useState(false)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [departments, setDepartments] = useState<string[]>([])
  const [loadingEmployees, setLoadingEmployees] = useState(false)

  const jwtPermCodes = useMemo(() => parseEffectiveCodesFromJwtToken(token), [token])
  const navUser = useMemo(() => {
    if (authUser) {
      const perms = authUser.permissions?.length ? authUser.permissions : jwtPermCodes ?? []
      return mergePermissionsFromJwtPayload(
        { ...authUser, permissions: perms },
        token
      ) as { permissions?: string[]; role?: string | null }
    }
    if (!token) return null
    try {
      const parts = token.split('.')
      if (parts.length !== 3) return null
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')))
      const fromPayload = parseEffectiveCodesFromPermissionPayload(payload)
      const codes = (fromPayload && fromPayload.length > 0 ? fromPayload : jwtPermCodes) ?? []
      if (codes.length === 0) return null
      const synth = { permissions: codes, role: null as string | null }
      return mergePermissionsFromJwtPayload(synth, token) as { permissions?: string[]; role?: string | null }
    } catch {
      return null
    }
  }, [authUser, token, jwtPermCodes])
  const tier = navUser ? getNavTierForUser(navUser) : null
  const boardActorJtsRole = useMemo(
    () => (navUser ? navTierToJtsRbacRole(tier) : mapAppRoleToJtsRole(null)),
    [navUser, tier]
  )
  const isManagerLike =
    hasAny(TASK_MANAGER_HINT_CODES) ||
    tier === 'manager' ||
    tier === 'hr' ||
    tier === 'admin'
  /** My-tasks board: self-service when not manager/HR/admin tier and hints or tier say employee. */
  const isEmployee =
    navUser != null &&
    !isManagerLike &&
    (hasAny(TASK_EMPLOYEE_HINT_CODES) || tier === 'employee')

  type NewTaskFormState = Omit<CreateTaskDto, 'estimatedHours' | 'dueAt'> & {
    assigneeName?: string
    department?: string
    estimatedHours?: string
    dueDate?: string
    dueTime?: string
  }
  const [newTask, setNewTask] = useState<NewTaskFormState>({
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
          setEmployees(
            empList
              .map((emp: any) => {
                const docId = String(emp._id ?? emp.id ?? '').trim()
                const code = String(emp.employeeId ?? emp.employee_id ?? '').trim()
                const id = docId || code
                if (!id) return null
                return {
                  id,
                  name:
                    emp.fullName ||
                    `${emp.firstName || ''} ${emp.lastName || ''}`.trim() ||
                    emp.name ||
                    'Unknown',
                  employeeId: code || docId,
                  department: toDeptValue(emp.department) || toDeptValue(emp.departmentName),
                  designation: emp.designation || emp.position,
                }
              })
              .filter(Boolean) as Employee[]
          )
          
          // Extract unique departments
          const deptSet = new Set<string>()
          empList.forEach((emp: any) => {
            if (emp.department || emp.departmentName) {
              deptSet.add(toDeptValue(emp.department) || toDeptValue(emp.departmentName))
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
    if (!isManagerLike) {
      jtsToast.error('Task creation from board is allowed for manager tier only.')
      return
    }
    setShowNewTaskModal(true)
  }

  const handleSaveTask = async () => {
    if (!newTask.title || !newTask.description || !newTask.assignedToEmployeeId) {
      jtsToast.error('Please fill in all required fields (Title, Description, and Assign To)')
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

      jtsToast.success('Task created successfully.')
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
      
      await loadBoardTasks()
    } catch (error: unknown) {
      console.error('Error creating task:', error)
      jtsToast.error(`Failed to create task: ${error instanceof Error ? error.message : 'Unknown error'}`)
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
      department: toDeptValue(employee?.department) || ''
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
    if (!isManagerLike) {
      jtsToast.error('Edit action requires manager tier access.')
      return
    }
    setShowTaskMenu(null)
    const allTasks = flattenBoardTasks(tasks) as Task[]
    const selectedTask = allTasks.find((t) => t.id === taskId)
    if (selectedTask) {
      const due = selectedTask.dueAt
      const dueDateStr =
        typeof due === 'string' ? due.split('T')[0] : due instanceof Date ? due.toISOString().split('T')[0] : ''
      setEditTaskData({
        id: selectedTask.id,
        title: selectedTask.title,
        description: selectedTask.description,
        priority: selectedTask.priority,
        dueDate: dueDateStr,
        assignee: selectedTask.assignedToEmployee?.name || '',
      })
      setShowEditModal(taskId)
    }
  }

  const handleSaveEdit = async () => {
    if (!isManagerLike) {
      jtsToast.error('Edit action requires manager tier access.')
      return
    }
    if (!editTaskData || !editTaskData.title || !editTaskData.description) {
      jtsToast.error('Please fill in all required fields')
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

      jtsToast.success('Task updated.')
      await loadBoardTasks()
    } catch (error: unknown) {
      console.error('Error updating task:', error)
      jtsToast.error(`Failed to update task: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleMoveTask = (taskId: string) => {
    if (!isManagerLike) {
      jtsToast.error('Move action requires manager tier access.')
      return
    }
    setShowTaskMenu(null)
    setMoveTaskStatus('')
    setShowMoveModal(taskId)
  }

  const handleSaveMove = async () => {
    if (!isManagerLike) {
      jtsToast.error('Move action requires manager tier access.')
      return
    }
    if (!showMoveModal || !moveTaskStatus) {
      jtsToast.error('Please select a column')
      return
    }

    setIsMoving(true)
    try {
      const col = moveTaskStatus as BoardColumnKey
      const apiStatus = (BOARD_COLUMN_API_STATUS[col] || moveTaskStatus.toUpperCase()) as TaskStatus
      const moved = (flattenBoardTasks(tasks) as Task[]).find((t) => t.id === showMoveModal)
      if (moved) {
        const guard = validateBoardMove(String(moved.status), col, boardActorJtsRole)
        if (!guard.allowed) {
          jtsToast.error(guard.reason || 'Move not allowed')
          return
        }
      }

      await jtsClient.updateTask(showMoveModal, { status: apiStatus })

      jtsToast.success('Task moved.')
      await loadBoardTasks()
    } catch (error: unknown) {
      console.error('Error moving task:', error)
      jtsToast.error(`Failed to move task: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsMoving(false)
    }
  }

  const [tasks, setTasks] = useState<Record<BoardColumnKey, any[]>>(() => emptyBoard())
  const [loadingTasks, setLoadingTasks] = useState(true)

  const employeeDeptMap = useMemo(() => {
    const map = new Map<string, string>()
    for (const emp of employees) {
      const dept = toDeptValue(emp.department)
      if (!dept) continue
      if (emp.id) map.set(String(emp.id), dept)
      if (emp.employeeId) map.set(String(emp.employeeId), dept)
    }
    return map
  }, [employees])

  const loadBoardTasks = useCallback(async () => {
    try {
      setLoadingTasks(true)
      const taskFilters: Record<string, string> = {}
      if (filterPriority !== 'all') {
        taskFilters.priority = filterPriority
      }
      if (searchTerm) {
        taskFilters.search = searchTerm
      }
      if (filterEmployeeId !== 'all') {
        taskFilters.employeeId = filterEmployeeId
      }

      // Employee view must always be scoped to "my tasks" only.
      const response = isEmployee
        ? await jtsClient.getTasksMy(taskFilters as Record<string, string | number | boolean>)
        : await jtsClient.getTasks(taskFilters)
      let allTasks = Array.isArray(response.data) ? response.data : []

      if (filterDepartment !== 'all') {
        allTasks = allTasks.filter((task) => {
          const deptFromTask = toDeptValue((task as any)?.assignedToEmployee?.department)
          if (deptFromTask) return deptFromTask === filterDepartment
          const assigneeId = String((task as any)?.assignedToEmployeeId || '')
          return assigneeId ? employeeDeptMap.get(assigneeId) === filterDepartment : false
        })
      }

      if (pendingOnly) {
        const terminal = new Set(['COMPLETED', 'DONE', 'CANCELLED', 'ARCHIVED', 'REJECTED'])
        allTasks = allTasks.filter((task) => !terminal.has(String((task as any)?.status || '').toUpperCase()))
      }

      setTasks(groupTasksForBoard(allTasks))
    } catch (error) {
      console.error('Error loading tasks:', error)
      setTasks(emptyBoard())
    } finally {
      setLoadingTasks(false)
    }
  }, [employeeDeptMap, filterDepartment, filterEmployeeId, filterPriority, isEmployee, pendingOnly, searchTerm])

  useEffect(() => {
    void loadBoardTasks()
  }, [loadBoardTasks])

  const handleDeleteTask = (taskId: string) => {
    if (!isManagerLike) {
      jtsToast.error('Delete action requires manager tier access.')
      return
    }
    setShowTaskMenu(null)
    setDeleteTaskId(taskId)
  }

  const confirmDeleteTask = async () => {
    if (!isManagerLike) {
      jtsToast.error('Delete action requires manager tier access.')
      return
    }
    if (!deleteTaskId) return
    setDeleteLoading(true)
    try {
      await jtsClient.deleteTask(deleteTaskId)
      setTasks((prev) => {
        const next = { ...prev }
        for (const k of BOARD_COLUMN_KEYS) {
          next[k] = prev[k].filter((t: { id: string }) => t.id !== deleteTaskId)
        }
        return next
      })
      jtsToast.success('Task deleted.')
      setDeleteTaskId(null)
    } catch (error: unknown) {
      console.error('Error deleting task:', error)
      jtsToast.error(`Failed to delete task: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setDeleteLoading(false)
    }
  }

  const toggleTaskSelected = useCallback((id: string) => {
    setSelectedTaskIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return [...next]
    })
  }, [])

  const runBulkComplete = async () => {
    const ids = [...new Set(selectedTaskIds.map((x) => String(x).trim()).filter(Boolean))]
    if (ids.length === 0) return
    setBulkBusy(true)
    try {
      let ok = 0
      let bad = 0
      const errSamples: string[] = []
      for (let i = 0; i < ids.length; i += 50) {
        const slice = ids.slice(i, i + 50)
        const res = await jtsClient.bulkTasks({ action: 'complete', taskIds: slice })
        ok += res.succeeded.length
        bad += res.failed.length
        for (const f of res.failed) {
          if (errSamples.length < 4) errSamples.push(f.code)
        }
      }
      const hint = errSamples.length ? ` (${errSamples.join('; ')})` : ''
      jtsToast.success(`Bulk complete: ${ok} succeeded${bad ? `, ${bad} failed${hint}` : '.'}`)
      setSelectedTaskIds([])
      setBoardSelectMode(false)
      await loadBoardTasks()
    } catch (e) {
      jtsToast.error(e instanceof Error ? e.message : 'Bulk complete failed')
    } finally {
      setBulkBusy(false)
    }
  }

  const runBulkForceComplete = async () => {
    const ids = [...new Set(selectedTaskIds.map((x) => String(x).trim()).filter(Boolean))]
    if (ids.length === 0) return
    setBulkBusy(true)
    setBulkForceConfirmOpen(false)
    try {
      let ok = 0
      let bad = 0
      for (let i = 0; i < ids.length; i += 50) {
        const slice = ids.slice(i, i + 50)
        const res = await jtsClient.bulkTasks({ action: 'force_complete', taskIds: slice })
        ok += res.succeeded.length
        bad += res.failed.length
      }
      jtsToast.success(`Bulk force complete: ${ok} succeeded${bad ? `, ${bad} failed` : '.'}`)
      setSelectedTaskIds([])
      setBoardSelectMode(false)
      await loadBoardTasks()
    } catch (e) {
      jtsToast.error(e instanceof Error ? e.message : 'Bulk force complete failed')
    } finally {
      setBulkBusy(false)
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
      if (boardSelectMode && isManagerLike) return
      window.location.href = `/tasks/${task.id}`
    }
    const assigneeName = task.assignedToEmployee?.name || task.assignee || '—'
    const assigneeDept = toDeptValue(task.assignedToEmployee?.department) || employeeDeptMap.get(String(task.assignedToEmployeeId || ''))
    const dueDate = task.dueAt || task.dueDate
    const showForceInMenu =
      isManagerLike &&
      taskEligibleForForceComplete(String(task.status || '')) &&
      canUseForceCompleteAction(boardActorJtsRole, authUser?.role ?? null)

    return (
      <div className="relative">
        <Card
          className="mb-3 cursor-pointer border border-border bg-card/95 hover:shadow-md hover:ring-1 hover:ring-primary/30 transition-all"
          onClick={handleTaskClick}
        >
          <CardContent className="p-4">
            <div className="flex items-start gap-2 mb-2 min-w-0">
              {boardSelectMode && isManagerLike && (
                <input
                  type="checkbox"
                  className="mt-1.5 h-4 w-4 shrink-0 rounded border-gray-300"
                  checked={selectedTaskIds.includes(task.id)}
                  onChange={(e) => {
                    e.stopPropagation()
                    toggleTaskSelected(task.id)
                  }}
                  onClick={(e) => e.stopPropagation()}
                  aria-label="Select task for bulk action"
                />
              )}
              <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
              <h4 className="min-w-0 flex-1 font-semibold text-sm text-gray-900 dark:text-white break-words line-clamp-2">{task.title}</h4>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 relative shrink-0 text-muted-foreground hover:text-foreground"
                onClick={(e) => handleTaskMenu(task.id, e)}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
              </div>
            </div>
        <p className="text-xs text-gray-600 dark:text-gray-300 mb-3 break-words line-clamp-3">{task.description}</p>
        
        <div className="flex items-center gap-2 mb-3">
          <Badge className={getPriorityColor(task.priority)}>
            {task.priority}
          </Badge>
          {getSLAStatusIcon(task.slaStatus)}
        </div>

        <div className="flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-300 min-w-0">
          <div className="flex items-center gap-1 min-w-0">
            <User className="h-3 w-3 shrink-0" />
            <span className="truncate">{assigneeName}</span>
          </div>
          {dueDate && (
            <div className="flex items-center gap-1 shrink-0">
              <Clock className="h-3 w-3 shrink-0" />
              <span>{new Date(dueDate).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        {assigneeDept && (
          <div className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 truncate">
            Dept: {assigneeDept}
          </div>
        )}

        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {task.tags.map((tag: string) => (
              <span key={tag} className="px-2 py-0.5 text-xs bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
        {getWorkflowRisks(task as Task).length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {getWorkflowRisks(task as Task).map((risk) => (
              <span key={risk} className="px-2 py-0.5 text-[10px] bg-amber-100 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 rounded">
                {risk}
              </span>
            ))}
          </div>
        )}
          </CardContent>
        </Card>
        
        {/* Task Menu Dropdown */}
        {showTaskMenu === task.id && (
          <div ref={menuRef} className="absolute right-0 top-8 z-50 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg shadow-lg py-1 min-w-[150px]">
            {isManagerLike && (
              <button
                className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
                onClick={(e) => {
                  e.stopPropagation()
                  handleEditTask(task.id)
                }}
              >
                <Edit className="h-4 w-4" />
                Edit
              </button>
            )}
            {isManagerLike && (
              <button
                className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
                onClick={(e) => {
                  e.stopPropagation()
                  handleMoveTask(task.id)
                }}
              >
                <Move className="h-4 w-4" />
                Move
              </button>
            )}
            {showForceInMenu && (
              <button
                className="w-full px-4 py-2 text-left text-sm text-amber-800 dark:text-amber-200 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
                onClick={(e) => {
                  e.stopPropagation()
                  setShowTaskMenu(null)
                  setSingleForceTask(task as Task)
                }}
              >
                <AlertTriangle className="h-4 w-4" />
                Force close
              </button>
            )}
            {isManagerLike && (
              <button
                className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-300 hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center gap-2"
                onClick={(e) => {
                  e.stopPropagation()
                  handleDeleteTask(task.id)
                }}
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    )
  }

  const renderKanbanColumns = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4">
      {BOARD_COLUMN_META.map(({ key, title, Icon, panelClass, iconClass }) => (
        <div key={key} className={`${panelClass} rounded-lg p-4 min-h-[120px]`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 min-w-0">
              <Icon className={`h-4 w-4 shrink-0 ${iconClass}`} />
              <h3 className="font-semibold text-gray-900 dark:text-white truncate text-sm">{title}</h3>
                <Badge variant="outline" className="ml-1 shrink-0 border-border text-foreground bg-background/80 dark:bg-slate-900/70">
                {tasks[key].length}
              </Badge>
            </div>
          </div>
          <div className="space-y-2">
            {tasks[key].map((task: Task, index: number) => (
              <TaskCard
                key={`${key}-${task.id || 'task'}-${index}`}
                task={task}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  const boardSummary = useMemo(() => {
    const all = flattenBoardTasks(tasks) as Task[]
    const terminal = new Set(['COMPLETED', 'DONE', 'CANCELLED', 'ARCHIVED', 'REJECTED'])
    const pending = all.filter((t) => !terminal.has(String(t.status || '').toUpperCase())).length
    return {
      total: all.length,
      pending,
      inProgress: tasks.inProgress.length,
      blocked: tasks.blocked.length + tasks.pendingApproval.length + tasks.pendingReview.length,
      done: tasks.done.length,
    }
  }, [tasks])

  const activeFilterCount = useMemo(() => {
    return [filterPriority !== 'all', filterEmployeeId !== 'all', filterDepartment !== 'all', pendingOnly].filter(Boolean)
      .length
  }, [filterDepartment, filterEmployeeId, filterPriority, pendingOnly])

  const resetBoardFilters = () => {
    setFilterPriority('all')
    setFilterEmployeeId('all')
    setFilterDepartment('all')
    setPendingOnly(false)
    setSearchTerm('')
  }

  const renderBoardControls = (scopeKey: string) => (
    <>
      <Card className="mt-4 border border-gray-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/80 shadow-sm">
        <CardContent className="p-3 sm:p-4">
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="h-9 px-3 bg-background/80 text-xs">
                Active filters: {activeFilterCount}
              </Badge>
              <Button variant="outline" size="sm" onClick={resetBoardFilters} disabled={!activeFilterCount && !searchTerm}>
                Clear
              </Button>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-3 py-2.5 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Priority: All</option>
              <option value="CRITICAL">Priority: Critical</option>
              <option value="HIGH">Priority: High</option>
              <option value="MEDIUM">Priority: Medium</option>
              <option value="LOW">Priority: Low</option>
            </select>
            <select
              value={filterEmployeeId}
              onChange={(e) => setFilterEmployeeId(e.target.value)}
              className="px-3 py-2.5 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Employee: All</option>
              {employees.map((emp) => (
                <option key={`${scopeKey}-emp-${emp.id}`} value={emp.id}>
                  {emp.name} ({emp.employeeId})
                </option>
              ))}
            </select>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-3 py-2.5 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Department: All</option>
              {departments.map((dept) => (
                <option key={`${scopeKey}-dept-${dept}`} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <label className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm text-gray-800 dark:text-gray-200">
              <input type="checkbox" checked={pendingOnly} onChange={(e) => setPendingOnly(e.target.checked)} />
              Pending only
            </label>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-4 mb-4">
        <Card className="border border-border/60"><CardContent className="p-3"><p className="text-xs text-muted-foreground">Total</p><p className="text-xl font-semibold">{boardSummary.total}</p></CardContent></Card>
        <Card className="border border-amber-200/70 dark:border-amber-900/70"><CardContent className="p-3"><p className="text-xs text-muted-foreground">Pending</p><p className="text-xl font-semibold">{boardSummary.pending}</p></CardContent></Card>
        <Card className="border border-blue-200/70 dark:border-blue-900/70"><CardContent className="p-3"><p className="text-xs text-muted-foreground">In Progress</p><p className="text-xl font-semibold">{boardSummary.inProgress}</p></CardContent></Card>
        <Card className="border border-rose-200/70 dark:border-rose-900/70"><CardContent className="p-3"><p className="text-xs text-muted-foreground">Review/Blocked</p><p className="text-xl font-semibold">{boardSummary.blocked}</p></CardContent></Card>
        <Card className="border border-green-200/70 dark:border-green-900/70"><CardContent className="p-3"><p className="text-xs text-muted-foreground">Done</p><p className="text-xl font-semibold">{boardSummary.done}</p></CardContent></Card>
      </div>
    </>
  )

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
                  onClick={() => handleBackToShell()}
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
                <Link href="/tasks/self-tasks">
                  <Button size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Self Task
                  </Button>
                </Link>
              </div>
            </div>

          {renderBoardControls('employee')}
        </div>

        {/* Kanban Board */}
        {renderKanbanColumns()}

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
                      {emp.name} ({emp.employeeId}){toDeptValue(emp.department) ? ` - ${toDeptValue(emp.department)}` : ''}
                    </option>
                  ))}
                </select>
              )}
              {newTask.assignedToEmployeeId && newTask.department && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  Department: {toDeptValue(newTask.department)}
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
                {MOVE_COLUMN_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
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
              <Button
                onClick={() => {
                  setShowFilter(false)
                  jtsToast.info('Filters applied.')
                }}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </Modal>

        {/* Edit Task Modal */}
        {showEditModal && (() => {
          const allTasks = flattenBoardTasks(tasks) as Task[]
          const selectedTask = allTasks.find((t) => t.id === showEditModal)
          if (!selectedTask) return null
          const dueAtVal = selectedTask.dueAt
          const dueDateOnly =
            typeof dueAtVal === 'string'
              ? dueAtVal.split('T')[0]
              : dueAtVal instanceof Date
                ? dueAtVal.toISOString().split('T')[0]
                : ''
          const assigneeName = selectedTask.assignedToEmployee?.name || ''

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
                    defaultValue={dueDateOnly}
                  />
                </div>
              </div>
              <div>
                <Label>Assign To</Label>
                <Input
                  defaultValue={assigneeName}
                  placeholder="Enter assignee name"
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowEditModal(null)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    jtsToast.success('Task updated.')
                    setShowEditModal(null)
                  }}
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </Modal>
          )
        })()}

        {/* Move Task Modal */}
        {showMoveModal && (() => {
          const allTasks = flattenBoardTasks(tasks) as Task[]
          const selectedTask = allTasks.find((t) => t.id === showMoveModal)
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
                <Label>Move to column *</Label>
                <select
                  value={moveTaskStatus}
                  onChange={(e) => setMoveTaskStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isMoving}
                >
                  <option value="">Select column</option>
                  {MOVE_COLUMN_OPTIONS.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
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
        <ConfirmActionModal
          open={!!deleteTaskId}
          onOpenChange={(open) => {
            if (!open && !deleteLoading) setDeleteTaskId(null)
          }}
          title="Delete this task?"
          description="This action cannot be undone."
          confirmLabel="Delete"
          variant="destructive"
          loading={deleteLoading}
          onConfirm={confirmDeleteTask}
        />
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
            <div className="flex items-center gap-4 flex-wrap min-w-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBackToShell()}
                className="flex items-center gap-2 shrink-0"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Dashboard</span>
              </Button>
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Task Board
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage and track all tasks in a Kanban board view
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {isManagerLike && (
                <Button
                  variant={boardSelectMode ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setBoardSelectMode((v) => {
                      const next = !v
                      if (!next) setSelectedTaskIds([])
                      return next
                    })
                  }}
                >
                  {boardSelectMode ? 'Exit selection' : 'Select tasks'}
                </Button>
              )}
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

          {renderBoardControls('admin')}

          {isManagerLike && boardSelectMode && selectedTaskIds.length > 0 && (
            <Card className="mt-4 border-amber-200/90 dark:border-amber-900/70 bg-amber-50/40 dark:bg-amber-950/20">
              <CardContent className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <span className="text-sm font-medium text-foreground">
                  {selectedTaskIds.length} task(s) selected (max 50 per API call; larger sets are split automatically)
                </span>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    disabled={bulkBusy}
                    className="gap-2"
                    onClick={() => void runBulkComplete()}
                  >
                    {bulkBusy ? <Loader2 className="h-4 w-4 animate-spin shrink-0" /> : null}
                    Bulk complete
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    disabled={bulkBusy}
                    onClick={() => setBulkForceConfirmOpen(true)}
                  >
                    Bulk force complete
                  </Button>
                  <Button size="sm" variant="outline" disabled={bulkBusy} onClick={() => setSelectedTaskIds([])}>
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Kanban Board */}
        {renderKanbanColumns()}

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
                      {emp.name} ({emp.employeeId}){toDeptValue(emp.department) ? ` - ${toDeptValue(emp.department)}` : ''}
                    </option>
                  ))}
                </select>
              )}
              {newTask.assignedToEmployeeId && newTask.department && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  Department: {toDeptValue(newTask.department)}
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
                {MOVE_COLUMN_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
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
              <Button
                onClick={() => {
                  setShowFilter(false)
                  jtsToast.info('Filters applied.')
                }}
              >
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
                      {emp.name} ({emp.employeeId}){toDeptValue(emp.department) ? ` - ${toDeptValue(emp.department)}` : ''}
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
          const allTasks = flattenBoardTasks(tasks) as Task[]
          const selectedTask = allTasks.find((t) => t.id === showMoveModal)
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
                <Label>Move to column *</Label>
                <select
                  value={moveTaskStatus}
                  onChange={(e) => setMoveTaskStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  disabled={isMoving}
                >
                  <option value="">Select column</option>
                  {MOVE_COLUMN_OPTIONS.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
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
        <ConfirmActionModal
          open={!!deleteTaskId}
          onOpenChange={(open) => {
            if (!open && !deleteLoading) setDeleteTaskId(null)
          }}
          title="Delete this task?"
          description="This action cannot be undone."
          confirmLabel="Delete"
          variant="destructive"
          loading={deleteLoading}
          onConfirm={confirmDeleteTask}
        />
        <ConfirmActionModal
          open={bulkForceConfirmOpen}
          onOpenChange={(open) => {
            if (!bulkBusy) setBulkForceConfirmOpen(open)
          }}
          title="Bulk force complete?"
          description={`This will force-complete ${selectedTaskIds.length} selected task(s), skipping checklist and review gates where the API allows. Failures are reported per task.`}
          confirmLabel="Force complete"
          variant="destructive"
          loading={bulkBusy}
          onConfirm={() => void runBulkForceComplete()}
        />
        <PromptActionModal
          open={!!singleForceTask}
          onOpenChange={(open) => {
            if (!open && !singleForceBusy) setSingleForceTask(null)
          }}
          title="Force close task"
          description="Override checklist, timer, and review gates for this task. Optional note for audit."
          placeholder="Note (optional)"
          confirmLabel="Force close"
          variant="destructive"
          required={false}
          multiline
          loading={singleForceBusy}
          onConfirm={async (note) => {
            if (!singleForceTask) return
            setSingleForceBusy(true)
            try {
              await jtsClient.forceCompleteTask(
                singleForceTask.id,
                note.trim() ? { notes: note.trim() } : undefined
              )
              jtsToast.success('Task force-completed.')
              setSingleForceTask(null)
              await loadBoardTasks()
            } catch (e) {
              jtsToast.error(e instanceof Error ? e.message : 'Force close failed')
            } finally {
              setSingleForceBusy(false)
            }
          }}
        />
      </div>
    </AppLayout>
  )
}

export default function TaskBoardPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    )
  }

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

