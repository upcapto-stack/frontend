'use client'

import { useState, useEffect, use, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Edit, Mail, Phone, MapPin, Calendar, User, Building, Award, Clock, DollarSign, Heart, Shield, FileText, Download, Share2, CreditCard, Briefcase, Home, Key, Save, RotateCcw } from 'lucide-react'
import { apiUtils } from '@etelios/shared'
import { toDeptValue } from '@/lib/dept-utils'
import { WORK_MODE_LABELS, ATTENDANCE_POLICY_LABELS } from '@etelios/shared/utils'
import {
  buildIfMatch,
  flattenCatalog,
  getPermissionCatalog,
  getPermissionUser,
  parseEscalationPreviewAllowed,
  patchUserOverrides,
  postEscalationPreview,
  postUserPermissionReset,
  type PermissionEntry,
  type UserPermissionState,
} from '@/core/api/permissionMatrixApi'
import { readUserDataJson } from '@etelios/shared/lib/auth/tokenManager'

type ApiErrorLike = {
  response?: {
    status?: number
    data?: {
      message?: string
      error?: string
      code?: string
      currentRevision?: number
    }
  }
}

const LAST_EMPLOYEE_CONTEXT_KEY = 'hrms:lastEmployeeContext'

function getPermissionErrorMessage(err: unknown, fallback: string): string {
  const apiErr = err as ApiErrorLike
  const body = apiErr?.response?.data
  if (body?.message) return body.message
  if (body?.error) return body.error
  if (err instanceof Error && err.message) return err.message
  return fallback
}

function logPermissionApi(context: string, endpoint: string, err: unknown): void {
  const apiErr = err as ApiErrorLike
  console.info('[employee-permission-ui]', {
    context,
    endpoint,
    status: apiErr?.response?.status ?? 0,
    code: apiErr?.response?.data?.code,
  })
}

/** GET `/api/hr/employees/:id` may return `{ data: employee }` or the employee document at the root. */
function unwrapEmployeeFromApiResponse(raw: unknown): Record<string, unknown> | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const d = r.data
  if (d != null && typeof d === 'object' && !Array.isArray(d)) {
    const inner = d as Record<string, unknown>
    if (inner.employee && typeof inner.employee === 'object' && !Array.isArray(inner.employee)) {
      return inner.employee as Record<string, unknown>
    }
    return inner
  }
  if ('id' in r || '_id' in r || 'employeeId' in r || 'employee_id' in r) return r
  return null
}

function pickEmergencyContactFromEmployee(api: Record<string, unknown>): Record<string, unknown> {
  const direct = api.emergencyContact ?? api.emergency_contact
  if (direct && typeof direct === 'object' && !Array.isArray(direct)) return direct as Record<string, unknown>
  const arr = api.emergencyContacts ?? api.emergency_contacts
  if (Array.isArray(arr) && arr[0] && typeof arr[0] === 'object') return arr[0] as Record<string, unknown>
  for (const nestKey of ['workDetails', 'work_details', 'personalInfo', 'personal_info', 'personalDetails', 'personal_details']) {
    const nest = api[nestKey]
    if (!nest || typeof nest !== 'object' || Array.isArray(nest)) continue
    const n = nest as Record<string, unknown>
    const ec = n.emergencyContact ?? n.emergency_contact
    if (ec && typeof ec === 'object' && !Array.isArray(ec)) return ec as Record<string, unknown>
  }
  return {
    name: api.emergency_contact_name ?? api.emergency_name ?? api.nok_name,
    relationship: api.emergency_contact_relationship ?? api.nok_relationship ?? api.emergency_relationship,
    phone: api.emergency_contact_phone ?? api.emergency_phone ?? api.nok_phone ?? api.emergency_phone_number,
  } as Record<string, unknown>
}

function pickConfirmationDateRaw(api: Record<string, unknown>): unknown {
  const fromNested = (obj: unknown): unknown => {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return undefined
    const o = obj as Record<string, unknown>
    return o.confirmation_date ?? o.confirmationDate ?? o.probation_end_date ?? o.probationEndDate
  }
  return (
    api.confirmationDate ??
    api.confirmation_date ??
    api.date_of_confirmation ??
    api.dateOfConfirmation ??
    api.probation_end_date ??
    api.probationEndDate ??
    api.confirmationDueDate ??
    api.confirmation_due_date ??
    fromNested(api.workDetails) ??
    fromNested(api.work_details)
  )
}

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [employee, setEmployee] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [errorStatus, setErrorStatus] = useState<number | null>(null)
  const [permissionOptions, setPermissionOptions] = useState<PermissionEntry[]>([])
  const [customPermissions, setCustomPermissions] = useState<string[]>([])
  const [deniedPermissions, setDeniedPermissions] = useState<string[]>([])
  const [permissionState, setPermissionState] = useState<UserPermissionState | null>(null)
  const [permissionEtag, setPermissionEtag] = useState<string | undefined>(undefined)
  const [permissionsLoading, setPermissionsLoading] = useState(false)
  const [permissionsSaving, setPermissionsSaving] = useState(false)
  const [permissionError, setPermissionError] = useState<string | null>(null)
  const permissionRaw = (permissionState?.raw ?? {}) as Record<string, unknown>
  const rolePermissionSet = useMemo(
    () =>
      new Set(
        Array.isArray(permissionRaw?.role_permissions)
          ? (permissionRaw.role_permissions as string[])
          : Array.isArray(permissionRaw?.rolePermissions)
            ? (permissionRaw.rolePermissions as string[])
            : []
      ),
    [permissionRaw]
  )
  const effectivePermissionSet = useMemo(
    () =>
      new Set(
        Array.isArray(permissionRaw?.effective_permissions)
          ? (permissionRaw.effective_permissions as string[])
          : Array.isArray(permissionRaw?.effectivePermissions)
            ? (permissionRaw.effectivePermissions as string[])
            : []
      ),
    [permissionRaw]
  )

  const normalizePermissionsFromApi = (raw: unknown): string[] => {
    if (!Array.isArray(raw)) return []
    const out = new Set<string>()
    for (const item of raw) {
      if (typeof item === 'string' && item.trim()) {
        out.add(item.trim())
        continue
      }
      if (!item || typeof item !== 'object') continue
      const p = item as Record<string, unknown>
      const direct = p.code ?? p.name ?? p.id
      if (typeof direct === 'string' && direct.trim()) {
        out.add(direct.trim())
        continue
      }
      const module = typeof p.module === 'string' ? p.module.trim() : ''
      const resource = typeof p.resource === 'string' ? p.resource.trim() : ''
      const action = typeof p.action === 'string' ? p.action.trim() : ''
      if (module && action) {
        if (resource && resource !== '*') out.add(`${module}.${resource}.${action}`)
        else out.add(`${module}.${action}`)
      }
    }
    return [...out]
  }

  useEffect(() => {
    // Fetch employee data from API
    const fetchEmployee = async () => {
      try {
        setLoading(true)
        setError(null)
        setErrorStatus(null)

        if (typeof window !== 'undefined') {
          try {
            const raw = sessionStorage.getItem(LAST_EMPLOYEE_CONTEXT_KEY)
            if (raw) {
              const parsed = JSON.parse(raw) as {
                employeeId?: string
                tenantId?: string | null
                ts?: number
              }
              const currentUserRaw = readUserDataJson()
              const currentTenantId = currentUserRaw ? (JSON.parse(currentUserRaw)?.tenantId as string | undefined) : undefined
              const hasTenantDrift =
                parsed?.tenantId &&
                currentTenantId &&
                String(parsed.tenantId).trim().toLowerCase() !== String(currentTenantId).trim().toLowerCase()
              const isVeryOldLink = typeof parsed?.ts === 'number' && Date.now() - parsed.ts > 1000 * 60 * 60 * 12
              if (hasTenantDrift || isVeryOldLink) {
                setErrorStatus(404)
                setError('Employee context is stale. Please open employee detail from the latest employee list.')
                setLoading(false)
                return
              }
            }
          } catch (ctxErr) {
            console.warn('[employee-detail] Failed to validate detail context', ctxErr)
          }
        }
        
        const apiUrl = `/api/hr/employees/${resolvedParams.id}`
        const envelope = await apiUtils.get(apiUrl)
        const result = unwrapEmployeeFromApiResponse(envelope)

        if (result) {
          // Support both camelCase and snake_case from backend (same as edit page)
          const apiEmployee = result as Record<string, any>
          const wl = apiEmployee.workLocation || apiEmployee.work_location || {}
          const ca = apiEmployee.currentAddress || apiEmployee.current_address || {}
          const ec = pickEmergencyContactFromEmployee(result)
          const ba = apiEmployee.bankAccount || apiEmployee.bank_account || {}
          const sb = apiEmployee.salary_breakdown || apiEmployee.salaryBreakdown || {}
          const pe = apiEmployee.previousEmployment || apiEmployee.previous_employment || {}

          const toDisplayDate = (v: any) => (v ? new Date(v).toLocaleDateString('en-IN') : 'N/A')
          const orNa = (v: any) => (v != null && v !== '' ? v : 'N/A')

          const transformedEmployee = {
            id: apiEmployee.id || apiEmployee._id || apiEmployee.employeeId || apiEmployee.employee_id || resolvedParams.id,
            employeeId: orNa(apiEmployee.employeeId ?? apiEmployee.employee_id),
            code: orNa(apiEmployee.code ?? apiEmployee.employeeId ?? apiEmployee.employee_id),
            fullName: orNa(apiEmployee.fullName ?? apiEmployee.full_name ?? `${apiEmployee.firstName ?? apiEmployee.first_name ?? ''} ${apiEmployee.lastName ?? apiEmployee.last_name ?? ''}`.trim()),
            firstName: orNa(apiEmployee.firstName ?? apiEmployee.first_name),
            lastName: orNa(apiEmployee.lastName ?? apiEmployee.last_name),
            email: orNa(apiEmployee.email),
            phone: orNa(apiEmployee.phone),
            avatar: apiEmployee.avatar || '👤',

            // Work Details
            department: orNa(apiEmployee.department),
            designation: orNa(apiEmployee.designation),
            jobTitle: orNa(apiEmployee.jobTitle ?? apiEmployee.job_title ?? apiEmployee.designation),
            roleFamily: orNa(apiEmployee.roleFamily ?? apiEmployee.role_family),
            gradeBand: orNa(apiEmployee.gradeBand ?? apiEmployee.grade_band),
            status: (() => {
              const s = (apiEmployee.status ?? apiEmployee.employee_status ?? '').toString().toLowerCase()
              if (s === 'active') return 'Active'
              if (s === 'inactive') return 'Inactive'
              if (s === 'on-leave' || s === 'on_leave') return 'On Leave'
              if (s === 'terminated') return 'Terminated'
              if (s === 'pending') return 'Pending'
              return s ? 'Active' : 'N/A'
            })(),
            salary: orNa(apiEmployee.salary),
            annual_ctc: orNa(apiEmployee.annual_ctc ?? apiEmployee.annualCtc),
            salary_breakdown: {
              basic: orNa(sb.basic),
              hra: orNa(sb.hra),
              special_allowance: orNa(sb.special_allowance ?? sb.specialAllowance),
              pf_employer: orNa(sb.pf_employer ?? sb.pfEmployer),
              gratuity: orNa(sb.gratuity),
              other_allowances: orNa(sb.other_allowances ?? sb.otherAllowances)
            },

            // Dates
            doj: toDisplayDate(apiEmployee.doj),
            dob: toDisplayDate(apiEmployee.dob),
            gender: orNa(apiEmployee.gender),
            confirmationDate: toDisplayDate(pickConfirmationDateRaw(result)),

            // Reporting
            reportingManager: orNa(apiEmployee.reportingManager ?? apiEmployee.reporting_manager),
            reportingManagerName: orNa(apiEmployee.reportingManagerName ?? apiEmployee.reporting_manager_name),

            // Work Location
            workLocation: wl,
            storeName: orNa(wl.storeName ?? wl.store_name),
            storeCity: orNa(wl.city),
            storeState: orNa(wl.state),
            storePincode: orNa(wl.pincode),
            workMode: orNa(apiEmployee.workMode ?? apiEmployee.work_mode),
            attendancePolicy: orNa(apiEmployee.attendancePolicy ?? apiEmployee.attendance_policy),

            // Address
            currentAddress: ca,
            addressLine1: orNa(ca.lines?.[0] ?? ca.address_line_1 ?? ca.line1),
            addressLine2: ca.lines?.[1] ?? ca.address_line_2 ?? ca.line2 ?? '',
            addressCity: orNa(ca.city),
            addressState: orNa(ca.state),
            addressPincode: orNa(ca.pincode),
            addressCountry: ca.country || 'India',

            // Emergency Contact (normalized for display; several backend shapes)
            emergencyContact: {
              name: orNa(ec.name ?? ec.full_name ?? ec.fullName),
              relationship: orNa(ec.relationship ?? ec.relation ?? ec.relationship_type),
              phone: orNa(ec.phone ?? ec.contact_number ?? ec.mobile ?? ec.phone_number ?? ec.contactPhone)
            },

            // Statutory
            uan: orNa(apiEmployee.uan),
            esiNo: orNa(apiEmployee.esiNo ?? apiEmployee.esi_no ?? apiEmployee.esiNumber),
            panNumber: orNa(apiEmployee.panNumber ?? apiEmployee.pan_number ?? apiEmployee.pan),
            aadharMasked: orNa(apiEmployee.aadharMasked ?? apiEmployee.aadhar_masked ?? apiEmployee.aadhar),

            // Bank Account (normalized for display)
            bankAccount: {
              accountNumber: orNa(ba.accountNumber ?? ba.account_number ?? ba.account_no),
              ifscCode: orNa(ba.ifscCode ?? ba.ifsc_code ?? ba.ifsc),
              bankName: orNa(ba.bankName ?? ba.bank_name),
              branchName: orNa(ba.branchName ?? ba.branch_name ?? ba.branch),
              accountType: orNa(ba.accountType ?? ba.account_type)
            },

            // Previous Employment (normalized for display)
            previousEmployment: {
              has_previous_employment: pe.has_previous_employment ?? pe.hasPreviousEmployment ?? false,
              employer_name: pe.employer_name ?? pe.employerName ?? '',
              from_date: pe.from_date ?? pe.fromDate ?? '',
              to_date: pe.to_date ?? pe.toDate ?? '',
              form_16_available: pe.form_16_available ?? pe.form16Available ?? false
            },

            // Documents
            documents: apiEmployee.documents || [],
            permissions: normalizePermissionsFromApi(apiEmployee.permissions),

            // Legacy
            performance: apiEmployee.performance ?? 4.3,
            attendance: apiEmployee.attendance ?? 94.2,
            leaves: apiEmployee.leaves ?? 12,
            training: apiEmployee.training ?? 8,
            benefits: apiEmployee.benefits ?? ['Health Insurance', 'Life Insurance', 'PF']
          }
          setEmployee(transformedEmployee)
        } else {
          setError('Failed to fetch employee details')
        }
      } catch (err) {
        console.error('Error fetching employee:', err)
        const apiErr = err as ApiErrorLike
        const status = apiErr?.response?.status
        const message = apiErr?.response?.data?.message || apiErr?.response?.data?.error
        if (status === 404) {
          setErrorStatus(404)
          setError(message || 'Employee not found or no longer available.')
        } else if (status === 401 || status === 403) {
          setErrorStatus(status || 403)
          setError('You do not have access to view this employee.')
        } else {
          setErrorStatus(status || 500)
          setError(message || 'Failed to fetch employee details')
        }
      } finally {
        setLoading(false)
      }
    }

    if (resolvedParams.id) {
      fetchEmployee()
    }
  }, [resolvedParams.id])

  useEffect(() => {
    if (errorStatus !== 404) return
    const timeout = window.setTimeout(() => {
      router.push('/employees')
    }, 3000)
    return () => clearTimeout(timeout)
  }, [errorStatus, router])

  useEffect(() => {
    const fetchPermissionOptions = async () => {
      if (!employee?.id) return
      try {
        setPermissionsLoading(true)
        setPermissionError(null)
        const catalogRaw = await getPermissionCatalog()
        const options = flattenCatalog(catalogRaw)
        if (options.length > 0) {
          setPermissionOptions(options)
        } else {
          setPermissionOptions([])
        }

        const { state, etag } = await getPermissionUser(employee.id)
        setPermissionState(state)
        setPermissionEtag(etag)
        setCustomPermissions(state.custom_permissions || [])
        setDeniedPermissions(state.permission_denials || [])
      } catch (e) {
        console.error('Failed to load permission catalog', e)
        const fromEmployee = Array.isArray(employee?.permissions) ? employee.permissions : []
        if (fromEmployee.length > 0) {
          setPermissionOptions(fromEmployee.map((code: string) => ({ id: code, label: code })))
          setCustomPermissions(fromEmployee)
          setDeniedPermissions([])
          setPermissionError('Permission APIs unavailable, showing employee current effective permissions only.')
        } else {
          setPermissionError('Unable to load permission catalog')
        }
      } finally {
        setPermissionsLoading(false)
      }
    }

    void fetchPermissionOptions()
  }, [employee?.id, employee?.permissions])

  const toggleGrantPermission = (permissionCode: string, checked: boolean) => {
    setCustomPermissions((prev) => {
      const next = checked ? (prev.includes(permissionCode) ? prev : [...prev, permissionCode]) : prev.filter((x) => x !== permissionCode)
      return next
    })
    if (checked) {
      setDeniedPermissions((prev) => prev.filter((x) => x !== permissionCode))
    }
  }

  const toggleDenyPermission = (permissionCode: string, checked: boolean) => {
    setDeniedPermissions((prev) => {
      const next = checked ? (prev.includes(permissionCode) ? prev : [...prev, permissionCode]) : prev.filter((x) => x !== permissionCode)
      return next
    })
    if (checked) {
      setCustomPermissions((prev) => prev.filter((x) => x !== permissionCode))
    }
  }

  const saveEmployeePermissions = async () => {
    if (!employee?.id) return
    try {
      setPermissionsSaving(true)
      setPermissionError(null)
      const body = {
        custom_permissions: [...new Set(customPermissions)],
        permission_denials: [...new Set(deniedPermissions)],
      }

      const overlap = body.custom_permissions.filter((x) => body.permission_denials.includes(x))
      if (overlap.length > 0) {
        throw new Error(`Same permission cannot be both grant and deny: ${overlap.slice(0, 5).join(', ')}`)
      }

      const previewRaw = await postEscalationPreview(employee.id, body)
      const preview = parseEscalationPreviewAllowed(previewRaw)
      if (!preview.allowed) {
        throw new Error(preview.message || 'Escalation preview rejected the requested permission changes')
      }

      const ifMatch = permissionState ? buildIfMatch(permissionState, permissionEtag) : undefined
      if (!ifMatch) {
        throw new Error('Permission revision/ETag missing. Reload employee and try again.')
      }

      const endpoint = `/api/permission/user/${employee.id}/overrides`
      await patchUserOverrides(employee.id, body, ifMatch)

      const { state, etag } = await getPermissionUser(employee.id)
      setPermissionState(state)
      setPermissionEtag(etag)
      setCustomPermissions(state.custom_permissions || [])
      setDeniedPermissions(state.permission_denials || [])
    } catch (e) {
      console.error('Failed to update employee permissions', e)
      const apiErr = e as ApiErrorLike
      const status = apiErr?.response?.status
      const code = apiErr?.response?.data?.code
      if (status) logPermissionApi('saveEmployeePermissions', `/api/permission/user/${employee.id}/overrides`, e)
      if (status === 401) {
        setPermissionError('Session expired. Please login again.')
        return
      }
      if (status === 403 && code === 'TENANT_MISMATCH') {
        setPermissionError('Tenant mismatch detected. Re-login with correct tenant and retry.')
        return
      }
      if (apiErr?.response?.status === 412) {
        setPermissionError('Permission revision conflict detected. Reloading latest permissions...')
        try {
          const { state, etag } = await getPermissionUser(employee.id)
          setPermissionState(state)
          setPermissionEtag(etag)
          setCustomPermissions(state.custom_permissions || [])
          setDeniedPermissions(state.permission_denials || [])
          const retryIfMatch = buildIfMatch(state, etag)
          if (!retryIfMatch) return
          const wantsRetry = window.confirm(
            'Permissions were changed by another update. Latest state loaded. Retry save once with your current selections?'
          )
          if (!wantsRetry) return
          const retryBody = {
            custom_permissions: [...new Set(customPermissions)],
            permission_denials: [...new Set(deniedPermissions)],
          }
          await patchUserOverrides(employee.id, retryBody, retryIfMatch)
          const refreshed = await getPermissionUser(employee.id)
          setPermissionState(refreshed.state)
          setPermissionEtag(refreshed.etag)
          setCustomPermissions(refreshed.state.custom_permissions || [])
          setDeniedPermissions(refreshed.state.permission_denials || [])
          toast.success('Permissions saved after conflict refresh')
        } catch (reloadErr) {
          console.error('Failed to reload permissions after 412 conflict', reloadErr)
          setPermissionError(getPermissionErrorMessage(reloadErr, 'Unable to recover from revision conflict'))
        }
      } else {
        setPermissionError(getPermissionErrorMessage(e, 'Failed to update permissions'))
      }
    } finally {
      setPermissionsSaving(false)
    }
  }

  const resetEmployeePermissions = async () => {
    if (!employee?.id) return
    try {
      setPermissionsSaving(true)
      setPermissionError(null)
      const ifMatch = permissionState ? buildIfMatch(permissionState, permissionEtag) : undefined
      await postUserPermissionReset(employee.id, ifMatch)
      const { state, etag } = await getPermissionUser(employee.id)
      setPermissionState(state)
      setPermissionEtag(etag)
      setCustomPermissions(state.custom_permissions || [])
      setDeniedPermissions(state.permission_denials || [])
      toast.success('Permission overrides reset for this employee')
    } catch (e) {
      const apiErr = e as ApiErrorLike
      const status = apiErr?.response?.status
      const code = apiErr?.response?.data?.code
      if (status) logPermissionApi('resetEmployeePermissions', `/api/permission/user/${employee.id}/reset`, e)
      if (status === 401) {
        setPermissionError('Session expired. Please login again.')
        return
      }
      if (status === 403 && code === 'TENANT_MISMATCH') {
        setPermissionError('Tenant mismatch detected. Re-login with correct tenant and retry.')
        return
      }
      if (apiErr?.response?.status === 412) {
        setPermissionError('Permission revision conflict detected. Reloading latest permissions...')
        try {
          const { state, etag } = await getPermissionUser(employee.id)
          setPermissionState(state)
          setPermissionEtag(etag)
          setCustomPermissions(state.custom_permissions || [])
          setDeniedPermissions(state.permission_denials || [])
          const retryIfMatch = buildIfMatch(state, etag)
          if (!retryIfMatch) return
          const wantsRetry = window.confirm(
            'Revision changed on server. Retry reset once with latest revision?'
          )
          if (!wantsRetry) return
          await postUserPermissionReset(employee.id, retryIfMatch)
          const refreshed = await getPermissionUser(employee.id)
          setPermissionState(refreshed.state)
          setPermissionEtag(refreshed.etag)
          setCustomPermissions(refreshed.state.custom_permissions || [])
          setDeniedPermissions(refreshed.state.permission_denials || [])
          toast.success('Permission overrides reset')
        } catch (reloadErr) {
          console.error('Failed to reload permissions after reset conflict', reloadErr)
          setPermissionError(getPermissionErrorMessage(reloadErr, 'Unable to recover from revision conflict'))
        }
      } else {
        setPermissionError(getPermissionErrorMessage(e, 'Failed to reset permissions'))
      }
    } finally {
      setPermissionsSaving(false)
    }
  }

  const handleBack = () => {
    router.push('/employees')
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>
      case 'On Leave':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">On Leave</Badge>
      case 'Terminated':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Terminated</Badge>
      case 'Pending':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Pending</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96 px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Loading employee details...</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  if (error || (!loading && !employee)) {
    return (
      <AppLayout>
        <div className="text-center py-8 sm:py-12 px-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {errorStatus === 404 ? 'Employee Not Found' : 'Unable to Load Employee'}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6">
            {error || "The employee you're looking for doesn't exist."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
            <Button onClick={handleBack} variant="outline" className="w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Employees
            </Button>
            {errorStatus === 404 && (
              <Button onClick={() => router.push('/employees')} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
                Refresh Employee List
              </Button>
            )}
          </div>
          {errorStatus === 404 && (
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">Redirecting to employee list in 3 seconds…</p>
          )}
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <Button onClick={handleBack} variant="outline" className="flex items-center space-x-2 w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Employees</span>
              <span className="sm:hidden">Back</span>
            </Button>
            <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto justify-center sm:justify-start">
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                Employee Details
              </h1>
            </div>
            <div className="flex space-x-2 w-full sm:w-auto">
              <Link href={`/employees/${employee.id}/edit`} className="flex-1 sm:flex-initial">
                <Button className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Employee Info Card */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 mb-4 sm:mb-6">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-xl sm:text-2xl text-white font-bold mx-auto sm:mx-0 overflow-hidden">
                {employee.avatar && (employee.avatar.startsWith('http') || employee.avatar.startsWith('/')) ? (
                  <img 
                    src={employee.avatar} 
                    alt={employee.fullName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to initials if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      if (target.nextSibling) {
                        (target.nextSibling as HTMLElement).style.display = 'flex';
                      }
                    }}
                  />
                ) : null}
                <span className={employee.avatar && (employee.avatar.startsWith('http') || employee.avatar.startsWith('/')) ? 'hidden' : 'flex items-center justify-center w-full h-full'}>
                  {employee.fullName ? 
                    employee.fullName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) 
                    : '👤'}
                </span>
              </div>
              <div className="flex-1 w-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2 gap-2">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white break-words">{employee.fullName}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">ID: {employee.employeeId}</p>
                  </div>
                  {getStatusBadge(employee.status)}
                </div>
                <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-4 break-words">{employee.designation}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="flex items-start sm:items-center space-x-2">
                    <Mail className="w-4 h-4 text-gray-500 mt-1 sm:mt-0 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 break-words">{employee.email}</span>
                  </div>
                  <div className="flex items-start sm:items-center space-x-2">
                    <Phone className="w-4 h-4 text-gray-500 mt-1 sm:mt-0 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 break-words">{employee.phone}</span>
                  </div>
                  <div className="flex items-start sm:items-center space-x-2">
                    <Building className="w-4 h-4 text-gray-500 mt-1 sm:mt-0 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 break-words">{toDeptValue(employee.department)}</span>
                  </div>
                  <div className="flex items-start sm:items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-500 mt-1 sm:mt-0 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 break-words">{employee.storeName}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1 sm:gap-2">
            <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
            <TabsTrigger value="work" className="text-xs sm:text-sm">Work Details</TabsTrigger>
            <TabsTrigger value="statutory" className="text-xs sm:text-sm">Statutory</TabsTrigger>
            <TabsTrigger value="bank" className="text-xs sm:text-sm">Bank Details</TabsTrigger>
            <TabsTrigger value="documents" className="text-xs sm:text-sm">Documents</TabsTrigger>
            <TabsTrigger value="permissions" className="text-xs sm:text-sm">Permissions</TabsTrigger>
            <TabsTrigger value="benefits" className="text-xs sm:text-sm">Benefits</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Personal Details */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <User className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Personal Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Full Name:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.fullName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">First Name:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.firstName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Last Name:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.lastName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Date of Birth:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.dob}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Gender:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.gender}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Employee ID:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.employeeId}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Code:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.code}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Employment Details */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Employment Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Join Date:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.doj}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Confirmation Date:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.confirmationDate}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Department:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{toDeptValue(employee.department)}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Designation:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.designation}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Reporting Manager:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.reportingManagerName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Salary:</span>
                    <span className="text-sm sm:text-base font-medium break-words">₹{employee.salary}</span>
                  </div>
                </CardContent>
              </Card>
              
              {/* Salary & Compensation */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <DollarSign className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Salary & Compensation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Annual CTC:</span>
                    <span className="text-sm sm:text-base font-medium break-words">₹{employee.annual_ctc}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Monthly Gross:</span>
                    <span className="text-sm sm:text-base font-medium break-words">
                      ₹{employee.annual_ctc !== 'N/A' ? (parseFloat(employee.annual_ctc) / 12).toFixed(2) : 'N/A'}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Salary Breakdown (Annual):</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Basic:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.basic}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">HRA:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.hra}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Special Allowance:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.special_allowance}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">PF Employer:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.pf_employer}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Gratuity:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.gratuity}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Other Allowances:</span>
                        <span className="font-medium">₹{employee.salary_breakdown.other_allowances}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Address and Work Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Current Address */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <Home className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Current Address</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div>
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400 block mb-1">Address:</span>
                    <div className="text-sm sm:text-base font-medium break-words space-y-1">
                      {employee.addressLine1 !== 'N/A' && <div>{employee.addressLine1}</div>}
                      {employee.addressLine2 && <div>{employee.addressLine2}</div>}
                      <div>{employee.addressCity}, {employee.addressState} {employee.addressPincode}</div>
                      <div>{employee.addressCountry}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Work Location */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Work Location</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Store:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.storeName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">City:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.storeCity}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">State:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.storeState}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Pincode:</span>
                    <span className="text-sm sm:text-base font-medium break-words">{employee.storePincode}</span>
                  </div>
                  {employee.workMode && employee.workMode !== 'N/A' && (
                    <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                      <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Work mode:</span>
                      <span className="text-sm sm:text-base font-medium break-words">
                        {WORK_MODE_LABELS[employee.workMode as keyof typeof WORK_MODE_LABELS] || employee.workMode}
                      </span>
                    </div>
                  )}
                  {employee.attendancePolicy && employee.attendancePolicy !== 'N/A' && (
                    <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                      <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Attendance policy:</span>
                      <span className="text-sm sm:text-base font-medium break-words">
                        {ATTENDANCE_POLICY_LABELS[employee.attendancePolicy as keyof typeof ATTENDANCE_POLICY_LABELS] ||
                          employee.attendancePolicy}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Emergency Contact */}
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Emergency Contact</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                  <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Name:</span>
                  <span className="text-sm sm:text-base font-medium break-words">{employee.emergencyContact?.name || 'N/A'}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                  <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Relationship:</span>
                  <span className="text-sm sm:text-base font-medium break-words">{employee.emergencyContact?.relationship || 'N/A'}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0">
                  <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Phone:</span>
                  <span className="text-sm sm:text-base font-medium break-words">{employee.emergencyContact?.phone || 'N/A'}</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Work Details Tab */}
          <TabsContent value="work" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Work Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Designation:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.designation}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Job Title:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.jobTitle}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Role Family:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.roleFamily}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Grade Band:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.gradeBand}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Department:</span>
                    <span className="text-sm sm:text-base font-medium">{toDeptValue(employee.department)}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Status:</span>
                    <span className="text-sm sm:text-base font-medium">{getStatusBadge(employee.status)}</span>
                  </div>
                </div>
                
                {employee.previousEmployment?.has_previous_employment && (
                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <h4 className="text-base font-semibold mb-3 text-gray-900 dark:text-white">Previous Employment</h4>
                    <div className="space-y-2">
                      <div className="flex flex-col sm:flex-row justify-between gap-1">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Previous Employer:</span>
                        <span className="text-sm font-medium">{employee.previousEmployment.employer_name}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between gap-1">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Duration:</span>
                        <span className="text-sm font-medium">
                          {new Date(employee.previousEmployment.from_date).toLocaleDateString('en-IN')} to {new Date(employee.previousEmployment.to_date).toLocaleDateString('en-IN')}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between gap-1">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Form 16 Available:</span>
                        <span className="text-sm font-medium">{employee.previousEmployment.form_16_available ? 'Yes' : 'No'}</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Statutory Tab */}
          <TabsContent value="statutory" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Statutory & Compliance Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">UAN (EPF):</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.uan}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">ESI Number:</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.esiNo}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">PAN Number:</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.panNumber}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Aadhar (Masked):</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.aadharMasked}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bank Details Tab */}
          <TabsContent value="bank" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Bank Account Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-4 sm:p-6 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Account Number:</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.bankAccount?.accountNumber || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">IFSC Code:</span>
                    <span className="text-sm sm:text-base font-medium font-mono">{employee.bankAccount?.ifscCode || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Bank Name:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.bankAccount?.bankName || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Branch Name:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.bankAccount?.branchName || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between gap-1">
                    <span className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Account Type:</span>
                    <span className="text-sm sm:text-base font-medium">{employee.bankAccount?.accountType || 'N/A'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Employee Documents</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                {employee.documents && employee.documents.length > 0 ? (
                  <div className="space-y-3">
                    {employee.documents.map((doc: any, index: number) => (
                      <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex-1">
                          <span className="text-sm sm:text-base font-medium break-words block">{doc.type || doc}</span>
                          {doc.uploaded_at && (
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              Uploaded: {new Date(doc.uploaded_at).toLocaleDateString('en-IN')}
                            </span>
                          )}
                        </div>
                        <div className="flex space-x-2 w-full sm:w-auto">
                          <Button size="sm" variant="outline" className="flex-1 sm:flex-initial text-xs sm:text-sm" onClick={() => doc.url && window.open(doc.url)}>
                            <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                            Download
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 sm:flex-initial text-xs sm:text-sm">
                            <Share2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                            Share
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">No documents uploaded</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Permissions Tab */}
          <TabsContent value="permissions" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <Key className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Employee Permissions</span>
                </CardTitle>
                <CardDescription>
                  View and manage route/capability permissions for this employee account.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-4 sm:p-6 pt-0">
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Employee User ID:</span> {employee.id}
                </div>

                {permissionError && (
                  <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                    {permissionError}
                  </div>
                )}

                {permissionsLoading ? (
                  <div className="text-sm text-gray-500 dark:text-gray-400">Loading permissions...</div>
                ) : permissionOptions.length === 0 ? (
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    No permission catalog found. Backend should expose `/api/permission/catalog`.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {permissionOptions.map((permission) => {
                      const code = permission.id
                      const grantChecked = customPermissions.includes(code)
                      const denyChecked = deniedPermissions.includes(code)
                      const fromRole = rolePermissionSet.has(code)
                      const isEffective = effectivePermissionSet.has(code)
                      return (
                        <label
                          key={code}
                          className="flex items-start space-x-3 rounded-md border border-slate-200 dark:border-slate-700 p-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/30"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-medium break-all">{permission.label || code}</div>
                            {permission.description && (
                              <div className="text-xs text-gray-500 dark:text-gray-400">{permission.description}</div>
                            )}
                            <div className="mt-1 flex flex-wrap gap-1">
                              {fromRole && (
                                <Badge variant="secondary" className="text-[10px]">Role default</Badge>
                              )}
                              {isEffective && (
                                <Badge variant="outline" className="text-[10px]">Effective</Badge>
                              )}
                            </div>
                            <div className="mt-2 flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <Checkbox
                                  checked={grantChecked}
                                  onCheckedChange={(value) => toggleGrantPermission(code, Boolean(value))}
                                />
                                <span className="text-xs text-green-700 dark:text-green-300">Grant</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Checkbox
                                  checked={denyChecked}
                                  onCheckedChange={(value) => toggleDenyPermission(code, Boolean(value))}
                                />
                                <span className="text-xs text-red-700 dark:text-red-300">Deny</span>
                              </div>
                            </div>
                          </div>
                        </label>
                      )
                    })}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Grants: {customPermissions.length} | Denials: {deniedPermissions.length} | Effective: {effectivePermissionSet.size}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={resetEmployeePermissions}
                      disabled={permissionsSaving || permissionsLoading || !employee?.id}
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                    <Button
                      onClick={saveEmployeePermissions}
                      disabled={permissionsSaving || permissionsLoading || !employee?.id}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {permissionsSaving ? 'Saving...' : 'Save Permissions'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Benefits Tab */}
          <TabsContent value="benefits" className="space-y-4 sm:space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Employee Benefits</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {employee.benefits && employee.benefits.map((benefit: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm sm:text-base font-medium break-words">{benefit}</span>
                    </div>
                  ))}
                </div>
                
                {/* Performance Metrics */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="text-base font-semibold mb-4 text-gray-900 dark:text-white">Performance Metrics</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <Award className="w-6 h-6 text-yellow-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Performance</p>
                      <p className="text-lg font-bold text-yellow-600">{employee.performance}/5</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <Clock className="w-6 h-6 text-green-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Attendance</p>
                      <p className="text-lg font-bold text-green-600">{employee.attendance}%</p>
                    </div>
                    <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <Calendar className="w-6 h-6 text-blue-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Leaves</p>
                      <p className="text-lg font-bold text-blue-600">{employee.leaves}</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <Award className="w-6 h-6 text-purple-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-600 dark:text-gray-400">Training</p>
                      <p className="text-lg font-bold text-purple-600">{employee.training}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
