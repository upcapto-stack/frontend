'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { jtsClient } from '@/lib/api/jts-client'
import { getCurrentEmployeeId } from '@/lib/auth-helpers'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'
import { getAuthHeaders } from '@/lib/api-auth'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { jtsToast } from '@/lib/jts-notify'
import { coalesceEffectivePermissionStrings, useAuthStore, usePermissions } from '@etelios/shared'
import { getNavTier } from '@etelios/shared/lib/hrms-nav-access'

/** Avoid broad `tasks:read`-style aliases so managers are not classified as employees. */
const TASK_EMPLOYEE_HINT_CODES = ['tasks:self', 'task:self', 'jts:employee', 'employee_tasks']
const TASK_MANAGER_HINT_CODES = ['tasks:assign', 'task:assign', 'jts:manager', 'tasks:approve']

type EmployeeOption = {
  /** HR employee document id (`_id` / `id`) — preferred for JTS `assignedToEmployeeId`. */
  mongoId: string
  /** Business code e.g. EMP-2026-* (display / search only when no document id). */
  employeeId: string
  name: string
  department: string
}

function assigneeLabelFor(emp: EmployeeOption): string {
  return `${emp.name} (${emp.employeeId})${emp.department ? ` - ${emp.department}` : ''}`
}

/** JTS expects catalog / HR document id (`_id`), not business `EMP-*` codes. */
function jtsEmployeeDocumentId(emp: EmployeeOption): string {
  const doc = emp.mongoId?.trim()
  if (doc) return doc
  return emp.employeeId?.trim() || ''
}

type ParentTaskOption = {
  id: string
  title: string
  taskCode?: string
  status?: string
}

function extractTaskArray(payload: any): any[] {
  if (Array.isArray(payload)) return payload
  if (!payload || typeof payload !== 'object') return []
  if (Array.isArray(payload.data)) return payload.data
  if (Array.isArray(payload.tasks)) return payload.tasks
  if (Array.isArray(payload.items)) return payload.items
  if (payload.data && typeof payload.data === 'object') {
    if (Array.isArray(payload.data.items)) return payload.data.items
    if (Array.isArray(payload.data.tasks)) return payload.data.tasks
  }
  return []
}

function toDeptLabel(value: unknown): string {
  if (!value) return ''
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'object') {
    const v = value as Record<string, unknown>
    return String(v.name || v.departmentName || v.label || '').trim()
  }
  return ''
}

function taskDepartment(task: any): string {
  return (
    toDeptLabel(task?.department) ||
    toDeptLabel(task?.departmentName) ||
    toDeptLabel(task?.assignedToEmployee?.department) ||
    toDeptLabel(task?.assignedToEmployee?.departmentName) ||
    toDeptLabel(task?.employee?.department) ||
    toDeptLabel(task?.employee?.departmentName)
  )
}

function readJwtPayload(token: string | null): Record<string, unknown> | null {
  if (!token) return null
  try {
    const part = token.split('.')[1]
    if (!part) return null
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(base64)) as Record<string, unknown>
  } catch {
    return null
  }
}

function getCurrentUserEmployeeKeys(): string[] {
  const keys = new Set<string>()

  const push = (value: unknown) => {
    if (typeof value !== 'string') return
    const v = value.trim()
    if (!v) return
    keys.add(v.toLowerCase())
  }

  push(getCurrentEmployeeId())

  try {
    const raw = localStorage.getItem('user')
    if (raw) {
      const u = JSON.parse(raw) as Record<string, unknown>
      push(u.employeeId)
      push(u.employee_id)
      push(u.id)
      push(u.userId)
      push(u._id)
    }
  } catch {
    /* ignore */
  }

  const payload = readJwtPayload(getAccessToken())
  if (payload) {
    push(payload.employee_id)
    push(payload.employeeId)
    push(payload.userId)
    push(payload.sub)
  }

  return Array.from(keys)
}

function CreateTaskPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const tasksListPath = '/tasks?view=employee'
  const { hasAny } = usePermissions()
  const authUser = useAuthStore((s) => s.user)
  /** Avoid hydration mismatch: role/tier only applied after mount (SSR has no auth store). */
  const [mounted, setMounted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'>('MEDIUM')
  const [assigneeMongoId, setAssigneeMongoId] = useState('')
  const [reviewerMongoId, setReviewerMongoId] = useState('')
  const [dueAt, setDueAt] = useState('')
  const [requiresReview, setRequiresReview] = useState(false)
  const [requiresEvidence, setRequiresEvidence] = useState(false)
  const [requiresTimer, setRequiresTimer] = useState(false)
  const [estimatedHours, setEstimatedHours] = useState('')
  const [parentTaskId, setParentTaskId] = useState('')
  const [employees, setEmployees] = useState<EmployeeOption[]>([])
  const [loadingEmployees, setLoadingEmployees] = useState(false)
  const [myDepartment, setMyDepartment] = useState('')
  const [assigneeQuery, setAssigneeQuery] = useState('')
  const [reviewerQuery, setReviewerQuery] = useState('')
  const [parentTaskQuery, setParentTaskQuery] = useState('')
  const [parentTasks, setParentTasks] = useState<ParentTaskOption[]>([])
  const [loadingParentTasks, setLoadingParentTasks] = useState(false)
  const [dependencyTaskQuery, setDependencyTaskQuery] = useState('')
  const [selectedDependencyTasks, setSelectedDependencyTasks] = useState<ParentTaskOption[]>([])
  const roleEffective = (authUser?.role ?? '').toString().toLowerCase()
  const isEmployee =
    viewParam === 'employee' ||
    hasAny(TASK_EMPLOYEE_HINT_CODES) ||
    roleEffective === 'employee'
  const isManager =
    hasAny(TASK_MANAGER_HINT_CODES) ||
    roleEffective === 'manager' ||
    (roleEffective.includes('manager') && roleEffective !== 'employee')
  /** No AppLayout / sidebar: frontline + managers. HR & admin keep full chrome. */
  const navTier = getNavTier({ permissions: coalesceEffectivePermissionStrings(authUser ?? null) })
  const useMinimalTaskShell =
    viewParam === 'employee' || navTier === 'employee' || navTier === 'manager'

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user')
      if (raw) {
        const u = JSON.parse(raw) as Record<string, unknown>
        setMyDepartment(
          toDeptLabel(u.department) ||
            toDeptLabel(u.departmentName) ||
            toDeptLabel(u.dept) ||
            ''
        )
      }
    } catch {
      /* ignore */
    }
    setMounted(true)
  }, [])

  useEffect(() => {
    const loadParentTasksByRole = async () => {
      setLoadingParentTasks(true)
      try {
        let list: any[] = []
        if (isEmployee) {
          const mine = await jtsClient.getTasksMy({ page: 1, limit: 200 } as any)
          list = extractTaskArray(mine)
          if (list.length === 0) {
            const meId = getCurrentEmployeeId()
            const scoped = await jtsClient.getTasks({
              employeeId: meId || undefined,
              page: 1,
              limit: 200,
            } as any)
            list = extractTaskArray(scoped)
          }
        } else if (isManager) {
          const all = await jtsClient.getTasks({ page: 1, limit: 400 } as any)
          const allList = extractTaskArray(all)
          const dept = myDepartment.trim().toLowerCase()
          list = dept
            ? allList.filter((t: any) => taskDepartment(t).toLowerCase() === dept)
            : allList
        } else {
          const all = await jtsClient.getTasks({ page: 1, limit: 200 } as any)
          list = extractTaskArray(all)
        }
        const normalized = list
          .map((t: any) => {
            const id = String(t?.id || t?._id || t?.taskId || '').trim()
            if (!id) return null
            return {
              id,
              title: String(t?.title || t?.name || 'Untitled task'),
              taskCode: t?.taskCode ? String(t.taskCode) : undefined,
              status: t?.status ? String(t.status) : undefined,
            } as ParentTaskOption
          })
          .filter(Boolean) as ParentTaskOption[]
        setParentTasks(normalized)
        // Keep parent selection only if still valid in current scope.
        if (parentTaskId && !normalized.some((t) => t.id === parentTaskId)) {
          setParentTaskId('')
          setParentTaskQuery('')
        }
      } catch {
        setParentTasks([])
        setParentTaskId('')
        setParentTaskQuery('')
      } finally {
        setLoadingParentTasks(false)
      }
    }
    void loadParentTasksByRole()
  }, [isEmployee, isManager, myDepartment])

  useEffect(() => {
    const loadEmployees = async () => {
      setLoadingEmployees(true)
      try {
        const headers = getAuthHeaders()

        // Primary endpoint enforces tenant header; fallback endpoint supports broader shapes.
        let res = await fetch('/api/hr/employees?limit=200&page=1', {
          credentials: 'include',
          headers,
        })
        if (!res.ok) {
          res = await fetch('/api/employees?limit=200&page=1', {
            credentials: 'include',
            headers,
          })
        }
        const json = await res.json().catch(() => ({}))
        const payload = Array.isArray(json)
          ? json
          : (json?.data?.items || json?.data?.employees || json?.data || json?.employees || [])
        const normalized: EmployeeOption[] = (Array.isArray(payload) ? payload : [])
          .map((emp: any) => {
            const rawDocId = String(emp?._id ?? emp?.id ?? '').trim()
            const hrCode = String(emp?.employeeId || emp?.employee_id || '').trim()
            const employeeId = hrCode || rawDocId
            if (!employeeId) return null
            const mongoId = rawDocId
            const name = String(
              emp?.fullName ||
                `${emp?.firstName || ''} ${emp?.lastName || ''}`.trim() ||
                emp?.name ||
                employeeId
            ).trim()
            const department = toDeptLabel(emp?.department) || toDeptLabel(emp?.departmentName)
            return {
              mongoId,
              employeeId,
              name,
              department,
            }
          })
          .filter(Boolean) as EmployeeOption[]
        setEmployees(normalized)
      } catch {
        setEmployees([])
      } finally {
        setLoadingEmployees(false)
      }
    }
    void loadEmployees()
  }, [])

  // Map logged-in user (HR code or JWT id) to HRMS employee document id for default assignee.
  useEffect(() => {
    if (employees.length === 0) return
    const meKeys = getCurrentUserEmployeeKeys()
    if (meKeys.length === 0) return
    const match = employees.find(
      (e) =>
        meKeys.includes(e.mongoId.toLowerCase()) ||
        meKeys.includes(e.employeeId.toLowerCase())
    )
    if (!match) return
    setAssigneeMongoId((prev) => (prev ? prev : match.employeeId))
    setAssigneeQuery((prev) => (prev ? prev : assigneeLabelFor(match)))
  }, [employees])

  const visibleEmployees =
    isEmployee && myDepartment
      ? employees.filter((e) => e.department && e.department.toLowerCase() === myDepartment.toLowerCase())
      : employees

  const filteredAssignees = visibleEmployees.filter((e) => {
    const q = assigneeQuery.trim().toLowerCase()
    if (!q) return true
    return (
      e.name.toLowerCase().includes(q) ||
      e.employeeId.toLowerCase().includes(q) ||
      e.department.toLowerCase().includes(q)
    )
  })

  const filteredReviewers = visibleEmployees.filter((e) => {
    const q = reviewerQuery.trim().toLowerCase()
    if (!q) return true
    return (
      e.name.toLowerCase().includes(q) ||
      e.employeeId.toLowerCase().includes(q) ||
      e.department.toLowerCase().includes(q)
    )
  })

  const parentTaskLabelFor = (t: ParentTaskOption) =>
    `${t.taskCode ? `${t.taskCode} - ` : ''}${t.title} [${t.id}]${t.status ? ` (${t.status})` : ''}`

  const filteredParentTasks = parentTasks.filter((t) => {
    const q = parentTaskQuery.trim().toLowerCase()
    if (!q) return true
    return (
      t.id.toLowerCase().includes(q) ||
      t.title.toLowerCase().includes(q) ||
      (t.taskCode || '').toLowerCase().includes(q) ||
      (t.status || '').toLowerCase().includes(q)
    )
  })

  const filteredDependencyTasks = parentTasks.filter((t) => {
    if (parentTaskId && t.id === parentTaskId) return false
    if (selectedDependencyTasks.some((s) => s.id === t.id)) return false
    const q = dependencyTaskQuery.trim().toLowerCase()
    if (!q) return true
    return (
      t.id.toLowerCase().includes(q) ||
      t.title.toLowerCase().includes(q) ||
      (t.taskCode || '').toLowerCase().includes(q) ||
      (t.status || '').toLowerCase().includes(q)
    )
  })

  const assignToMe = () => {
    const meKeys = getCurrentUserEmployeeKeys()
    if (meKeys.length === 0) {
      jtsToast.error('Current user employee id not found. Please select assignee manually.')
      return
    }

    const match =
      visibleEmployees.find(
        (e) => meKeys.includes(e.mongoId.toLowerCase()) || meKeys.includes(e.employeeId.toLowerCase())
      ) ||
      employees.find(
        (e) => meKeys.includes(e.mongoId.toLowerCase()) || meKeys.includes(e.employeeId.toLowerCase())
      )

    if (!match) {
      jtsToast.error('Could not map current user to employee list. Please select assignee manually.')
      return
    }

    setAssigneeMongoId(jtsEmployeeDocumentId(match))
    setAssigneeQuery(assigneeLabelFor(match))
    jtsToast.success('Assigned to you.')
  }

  const submit = async () => {
    if (!title.trim() || !assigneeMongoId.trim()) {
      jtsToast.error('Title and assignee are required.')
      return
    }
    if (!assigneeMongoId.trim()) {
      jtsToast.error('Pick assignee from suggestions.')
      return
    }
    if (reviewerMongoId && !reviewerMongoId.trim()) {
      jtsToast.error('Pick reviewer from suggestions.')
      return
    }
    const selectedDeps = selectedDependencyTasks.map((t) => t.id)
    const mergedDeps = Array.from(new Set([...selectedDeps])).filter((id) => id !== parentTaskId)

    setSaving(true)
    try {
      const assigneeId = assigneeMongoId.trim()
      const reviewerId = reviewerMongoId.trim()
      const t = await jtsClient.createTask({
        title: title.trim(),
        description: description.trim() || '—',
        priority,
        assignedToEmployeeId: assigneeId,
        dueAt: dueAt ? new Date(dueAt).toISOString() : undefined,
        estimatedHours: estimatedHours ? Number(estimatedHours) : undefined,
        // SELF source requires requester employee mapping in backend catalog.
        // For manager/admin-created tasks use MANAGER source.
        source: isEmployee ? 'SELF' : 'MANAGER',
        requiresApproval: false,
        reviewerEmployeeId: reviewerId || undefined,
        requiresReview: requiresReview || undefined,
        requiresEvidence: requiresEvidence || undefined,
        requiresTimer: requiresTimer || undefined,
        parentTaskId: parentTaskId.trim() || undefined,
        dependencyTaskIds: mergedDeps.length > 0 ? mergedDeps : undefined,
      })
      jtsToast.success('Task created.')
      router.push(`/tasks/${t.id}${useMinimalTaskShell ? '?view=employee' : ''}`)
    } catch (e) {
      jtsToast.error(e instanceof Error ? e.message : 'Create failed')
    } finally {
      setSaving(false)
    }
  }

  if (!mounted) {
    return (
      <div
        className="min-h-screen bg-gray-50 dark:bg-gray-900"
        aria-busy
        aria-label="Loading"
      />
    )
  }

  const form = (
    <Card>
      <CardHeader>
        <CardTitle>Create task</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" />
        </div>
        <div>
          <Label htmlFor="desc">Description</Label>
          <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="prio">Priority</Label>
            <select
              id="prio"
              value={priority}
              onChange={(e) => setPriority(e.target.value as typeof priority)}
              className="w-full mt-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>
          <div>
            <Label htmlFor="due">DUE Date and Time</Label>
            <Input
              id="due"
              type="datetime-local"
              value={dueAt}
              onChange={(e) => setDueAt(e.target.value)}
              className="text-gray-900 dark:text-gray-100 [color-scheme:light] dark:[color-scheme:dark]"
            />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="assignee">Assigned to</Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={assignToMe}
              disabled={loadingEmployees}
            >
              Assign to me
            </Button>
          </div>
          <Input
            id="assignee-search"
            list="assignee-options"
            value={assigneeQuery}
            onChange={(e) => {
              const value = e.target.value
              setAssigneeQuery(value)
              const matchByLabel = visibleEmployees.find((emp) => assigneeLabelFor(emp) === value)
              if (matchByLabel) {
                setAssigneeMongoId(jtsEmployeeDocumentId(matchByLabel))
                return
              }
              const byCode = visibleEmployees.find(
                (emp) => emp.employeeId.toLowerCase() === value.trim().toLowerCase()
              )
              const byMongo = visibleEmployees.find(
                (emp) => emp.mongoId.toLowerCase() === value.trim().toLowerCase()
              )
              setAssigneeMongoId(
                byMongo ? jtsEmployeeDocumentId(byMongo) : byCode ? jtsEmployeeDocumentId(byCode) : ''
              )
            }}
            placeholder={loadingEmployees ? 'Loading employees...' : 'Type and select assignee'}
            className="mt-1"
          />
          <datalist id="assignee-options">
            {filteredAssignees.slice(0, 100).map((emp) => (
              <option key={emp.mongoId} value={assigneeLabelFor(emp)} />
            ))}
          </datalist>
          <p className="mt-1 text-xs text-muted-foreground">
            {assigneeMongoId
              ? 'Selected assignee.'
              : 'Choose from suggestions to select employee.'}
          </p>
        </div>
        <div>
          <Label htmlFor="reviewer">Reviewer</Label>
          <Input
            id="reviewer-search"
            list="reviewer-options"
            value={reviewerQuery}
            onChange={(e) => {
              const value = e.target.value
              setReviewerQuery(value)
              const matchByLabel = visibleEmployees.find((emp) => assigneeLabelFor(emp) === value)
              if (matchByLabel) {
                setReviewerMongoId(jtsEmployeeDocumentId(matchByLabel))
                return
              }
              const byCode = visibleEmployees.find(
                (emp) => emp.employeeId.toLowerCase() === value.trim().toLowerCase()
              )
              const byMongo = visibleEmployees.find(
                (emp) => emp.mongoId.toLowerCase() === value.trim().toLowerCase()
              )
              setReviewerMongoId(
                byMongo ? jtsEmployeeDocumentId(byMongo) : byCode ? jtsEmployeeDocumentId(byCode) : ''
              )
            }}
            placeholder={loadingEmployees ? 'Loading employees...' : 'Type and select reviewer'}
            className="mt-1"
          />
          <datalist id="reviewer-options">
            {filteredReviewers.slice(0, 100).map((emp) => (
              <option key={`rev-${emp.mongoId}`} value={assigneeLabelFor(emp)} />
            ))}
          </datalist>
          <p className="mt-1 text-xs text-muted-foreground">
            {reviewerMongoId ? 'Selected reviewer.' : 'Select reviewer from suggestions.'}
          </p>
        </div>
        <div>
          <Label htmlFor="parent">Parent task id</Label>
          <Input
            id="parent"
            list="parent-task-options"
            value={parentTaskQuery}
            onChange={(e) => {
              const value = e.target.value
              setParentTaskQuery(value)
              const exactLabel = parentTasks.find((t) => parentTaskLabelFor(t) === value)
              if (exactLabel) {
                setParentTaskId(exactLabel.id)
                return
              }
              const exactId = parentTasks.find((t) => t.id.toLowerCase() === value.trim().toLowerCase())
              setParentTaskId(exactId ? exactId.id : '')
            }}
            placeholder={
              loadingParentTasks
                ? 'Loading parent tasks...'
                : 'Type and select parent task'
            }
          />
          <datalist id="parent-task-options">
            {filteredParentTasks.slice(0, 120).map((t) => (
              <option key={t.id} value={parentTaskLabelFor(t)} />
            ))}
          </datalist>
          <p className="mt-1 text-xs text-muted-foreground">
            {parentTaskId
              ? `Selected parent task ID: ${parentTaskId}`
              : 'Select a parent task from suggestions.'}
          </p>
        </div>
        <div>
          <Label htmlFor="deps">Dependency task ids</Label>
          <Input
            id="deps-search"
            list="dependency-task-options"
            value={dependencyTaskQuery}
            onChange={(e) => {
              const value = e.target.value
              setDependencyTaskQuery(value)
              const exactLabel = parentTasks.find((t) => parentTaskLabelFor(t) === value)
              if (exactLabel && !selectedDependencyTasks.some((s) => s.id === exactLabel.id)) {
                setSelectedDependencyTasks((prev) => [...prev, exactLabel])
                setDependencyTaskQuery('')
              }
            }}
            placeholder={loadingParentTasks ? 'Loading tasks...' : 'Type and select dependency task'}
            className="mt-1 mb-2"
          />
          <datalist id="dependency-task-options">
            {filteredDependencyTasks.slice(0, 120).map((t) => (
              <option key={`dep-${t.id}`} value={parentTaskLabelFor(t)} />
            ))}
          </datalist>
          {selectedDependencyTasks.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {selectedDependencyTasks.map((t) => (
                <span
                  key={`chip-${t.id}`}
                  className="inline-flex items-center gap-1 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 px-2 py-1 text-xs"
                >
                  {t.taskCode || t.id}
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedDependencyTasks((prev) => prev.filter((x) => x.id !== t.id))
                    }
                    className="ml-1"
                  >
                    x
                  </button>
                </span>
              ))}
            </div>
          )}
          <p className="mt-1 text-xs text-muted-foreground">
            Select one or more dependency tasks from suggestions.
          </p>
        </div>
        <div>
          <Label htmlFor="est">Estimated hours to complete the task</Label>
          <Input
            id="est"
            type="text"
            inputMode="decimal"
            placeholder="e.g. 2 or 1.5"
            value={estimatedHours}
            onChange={(e) => setEstimatedHours(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={requiresReview}
              onChange={(e) => setRequiresReview(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400"
            />
            Requires review
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={requiresEvidence}
              onChange={(e) => setRequiresEvidence(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400"
            />
            Requires evidence
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={requiresTimer}
              onChange={(e) => setRequiresTimer(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400"
            />
            Requires timer
          </label>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => void submit()} disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Create
          </Button>
          <Button variant="outline" asChild>
            <Link href={useMinimalTaskShell ? '/tasks?view=employee' : '/tasks'}>Cancel</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  if (useMinimalTaskShell) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-2xl mx-auto p-4 sm:p-6 space-y-6">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => router.push(tasksListPath)}
            className="flex items-center gap-2 w-fit"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          {form}
        </div>
      </div>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <Button variant="outline" size="sm" asChild>
          <Link href="/tasks">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to tasks
          </Link>
        </Button>
        {form}
      </div>
    </AppLayout>
  )
}

export default function CreateTaskPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-600 dark:text-gray-400">
          Loading…
        </div>
      }
    >
      <CreateTaskPageContent />
    </Suspense>
  )
}
