'use client'

import { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Save, X, Search, FileText, Download } from 'lucide-react'
import { apiUtils } from '@etelios/shared'
import { calculateBreakdownFromCTC, getMonthlyBreakdownFromCTC, formatSalaryDisplay } from '@/lib/ctc-calculator'
import { toDeptValue } from '@/lib/dept-utils'
import { getAuthHeaders } from '@/lib/api-auth'
import {
  WORK_MODE_LABELS,
  ATTENDANCE_POLICY_LABELS,
  resolveAttendanceDefaultsFromStoreId,
} from '@etelios/shared/utils'

/** Radix Select: keep `value` a string for the component lifetime (no `undefined` when department empty). */
const DEPT_SELECT_NONE = '__hrms_employee_edit_dept_none__'

// Complete employee state matching backend API spec
interface EmployeeState {
  // Basic Info
  id: string
  employeeId: string
  code: string
  firstName: string
  lastName: string
  fullName: string
  email: string
  phone: string
  avatar: string
  
  // Work Details
  department: string
  designation: string
  jobTitle: string
  roleFamily: string
  gradeBand: string
  grade_band: string
  status: string
  salary: string
  annual_ctc: string
  salary_breakdown: {
    basic: string
    hra: string
    special_allowance: string
    pf_employer: string
    gratuity: string
    other_allowances: string
  }
  
  // Dates
  doj: string
  dob: string
  gender: string
  confirmationDate: string
  
  // Reporting
  reportingManager: string
  reportingManagerName: string
  
  // Work Location
  workLocation: {
    storeId: string
    storeName: string
    city: string
    state: string
    pincode: string
  }
  workMode: string
  attendancePolicy: string
  
  // Address
  currentAddress: {
    lines: string[]
    city: string
    state: string
    pincode: string
    country: string
  }
  
  // Emergency Contact
  emergencyContact: {
    name: string
    relationship: string
    phone: string
  }
  
  // Statutory
  uan: string
  esiNo: string
  panNumber: string
  aadharMasked: string
  
  // Bank Account
  bankAccount: {
    accountNumber: string
    ifscCode: string
    bankName: string
    branchName: string
    accountType: string
  }
  
  // Previous Employment
  previousEmployment: {
    has_previous_employment: boolean
    employer_name: string
    from_date: string
    to_date: string
    form_16_available: boolean
  }

  documents: Array<Record<string, unknown>>
}

export default function EmployeeEditPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploadingDocuments, setUploadingDocuments] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({})
  
  // Stores, Departments and Managers for dropdowns
  const [stores, setStores] = useState<any[]>([])
  const [departments, setDepartments] = useState<Array<{ id?: string; _id?: string; name?: string; code?: string }>>([])
  const [managers, setManagers] = useState<any[]>([])
  const [managerSearch, setManagerSearch] = useState('')
  const [showManagerDropdown, setShowManagerDropdown] = useState(false)
  
  // Complete employee state
  const [employee, setEmployee] = useState<EmployeeState>({
    id: '',
    employeeId: '',
    code: '',
    firstName: '',
    lastName: '',
    fullName: '',
    email: '',
    phone: '',
    avatar: '',
    department: '',
    designation: '',
    jobTitle: '',
    roleFamily: '',
    gradeBand: '',
    grade_band: '',
    status: '',
    salary: '',
    annual_ctc: '',
    salary_breakdown: {
      basic: '',
      hra: '',
      special_allowance: '',
      pf_employer: '',
      gratuity: '',
      other_allowances: ''
    },
    doj: '',
    dob: '',
    gender: '',
    confirmationDate: '',
    reportingManager: '',
    reportingManagerName: '',
    workLocation: {
      storeId: '',
      storeName: '',
      city: '',
      state: '',
      pincode: ''
    },
    workMode: 'STORE_BOUND',
    attendancePolicy: 'STRICT_GEOFENCE',
    currentAddress: {
      lines: ['', ''],
      city: '',
      state: '',
      pincode: '',
      country: 'India'
    },
    emergencyContact: {
      name: '',
      relationship: '',
      phone: ''
    },
    uan: '',
    esiNo: '',
    panNumber: '',
    aadharMasked: '',
    bankAccount: {
      accountNumber: '',
      ifscCode: '',
      bankName: '',
      branchName: '',
      accountType: ''
    },
    previousEmployment: {
      has_previous_employment: false,
      employer_name: '',
      from_date: '',
      to_date: '',
      form_16_available: false
    },
    documents: []
  })

  // Fetch stores and managers on mount
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        // Fetch stores (if API exists, otherwise use mock data)
        try {
          const storesResponse = (await apiUtils.get('/api/stores')) as { data?: unknown }
          setStores((Array.isArray(storesResponse.data) ? storesResponse.data : []) as any[])
        } catch (err) {
          console.log('Stores API not available, using mock data')
          // Mock stores if API doesn't exist
          setStores([
            { id: 'store_1', name: 'Store A - Mumbai', city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
            { id: 'store_2', name: 'Store B - Delhi', city: 'Delhi', state: 'Delhi', pincode: '110001' },
            { id: 'store_3', name: 'Store C - Bangalore', city: 'Bangalore', state: 'Karnataka', pincode: '560001' },
            { id: 'store_4', name: 'Store D - Chennai', city: 'Chennai', state: 'Tamil Nadu', pincode: '600001' },
            { id: 'store_5', name: 'Store E - Kolkata', city: 'Kolkata', state: 'West Bengal', pincode: '700001' }
          ])
        }
        
        // Fetch departments for Department dropdown
        try {
          const deptResponse = await apiUtils.get('/api/hr/departments') as Record<string, unknown> | unknown[]
          const rawDepts = Array.isArray(deptResponse)
            ? deptResponse
            : (deptResponse?.data != null && Array.isArray((deptResponse as Record<string, unknown>).data))
              ? (deptResponse as Record<string, unknown>).data
              : []
          setDepartments(Array.isArray(rawDepts) ? rawDepts : [])
        } catch (deptErr) {
          console.warn('Departments API not available:', deptErr)
          setDepartments([])
        }

        // Fetch employees for manager selection
        const employeesResponse = (await apiUtils.get('/api/hr/employees')) as {
          data?: { employees?: unknown } | unknown[] | Record<string, unknown>
        }
        const erData = employeesResponse.data
        const employeesList =
          erData && typeof erData === 'object' && !Array.isArray(erData) && 'employees' in erData
            ? (erData as { employees: unknown }).employees
            : erData || []
        setManagers(Array.isArray(employeesList) ? employeesList.filter((emp: any) => emp.id !== resolvedParams.id) : [])
      } catch (err) {
        console.error('Error fetching dropdown data:', err)
      }
    }
    
    fetchDropdownData()
  }, [resolvedParams.id])

  useEffect(() => {
    // Fetch employee data from API
    const fetchEmployee = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = (await apiUtils.get(`/api/hr/employees/${resolvedParams.id}`)) as Record<string, unknown> & {
          data?: unknown
        }
        // Unwrap: API returns { success, data: employee } or direct employee
        const result = (response?.data != null && typeof response.data === 'object' && !Array.isArray(response.data))
          ? (response.data as Record<string, any>)
          : (response as Record<string, any>)

        if (result && typeof result === 'object') {
          const apiEmployee = result as Record<string, any>
          // Support both camelCase and snake_case from backend; allow nested objects for location/store
          const wlRaw = apiEmployee.workLocation || apiEmployee.work_location || apiEmployee.store
          const wl = typeof wlRaw === 'object' && wlRaw !== null
            ? wlRaw
            : (typeof wlRaw === 'string' ? { storeName: wlRaw, store_name: wlRaw } : {})
          const ca = apiEmployee.currentAddress || apiEmployee.current_address || {}
          const ec = apiEmployee.emergencyContact || apiEmployee.emergency_contact || {}
          const ba = apiEmployee.bankAccount || apiEmployee.bank_account || {}
          const sb = apiEmployee.salary_breakdown || apiEmployee.salaryBreakdown || {}
          const pe = apiEmployee.previousEmployment || apiEmployee.previous_employment || {}

          const toDate = (v: any) => {
            if (!v) return ''
            if (typeof v === 'string') return v.split('T')[0]
            if (v instanceof Date) return v.toISOString().split('T')[0]
            return ''
          }
          // Reporting manager can be object (id, name) or string
          const rm = apiEmployee.reportingManager ?? apiEmployee.reporting_manager ?? apiEmployee.manager
          const reportingManagerId = typeof rm === 'object' && rm && (rm.id ?? rm._id ?? rm.employeeId ?? rm.employee_id) ? (rm.id ?? rm._id ?? rm.employeeId ?? rm.employee_id) : (typeof rm === 'string' ? rm : '')
          const reportingManagerNameVal = typeof rm === 'object' && rm && (rm.name ?? rm.fullName ?? rm.full_name) ? (rm.name ?? rm.fullName ?? rm.full_name) : (apiEmployee.reportingManagerName ?? apiEmployee.reporting_manager_name ?? '')

          const transformedEmployee: EmployeeState = {
            id: String(apiEmployee.id ?? apiEmployee._id ?? resolvedParams.id),
            employeeId: String(apiEmployee.employeeId ?? apiEmployee.employee_id ?? apiEmployee.code ?? ''),
            code: String(apiEmployee.code ?? apiEmployee.employeeId ?? apiEmployee.employee_id ?? ''),
            firstName: String(apiEmployee.firstName ?? apiEmployee.first_name ?? ''),
            lastName: String(apiEmployee.lastName ?? apiEmployee.last_name ?? ''),
            fullName: String(apiEmployee.fullName ?? apiEmployee.full_name ?? ((`${apiEmployee.firstName ?? apiEmployee.first_name ?? ''} ${apiEmployee.lastName ?? apiEmployee.last_name ?? ''}`.trim()) || '')),
            email: String(apiEmployee.email ?? ''),
            phone: String(apiEmployee.phone ?? ''),
            avatar: String(apiEmployee.avatar ?? ''),

            department: toDeptValue(apiEmployee.department ?? apiEmployee.departmentRef ?? null) || '',
            designation: String(apiEmployee.designation ?? apiEmployee.jobTitle ?? apiEmployee.job_title ?? ''),
            jobTitle: String(apiEmployee.jobTitle ?? apiEmployee.job_title ?? apiEmployee.designation ?? ''),
            roleFamily: String(apiEmployee.roleFamily ?? apiEmployee.role_family ?? apiEmployee.roleName ?? apiEmployee.role_name ?? ''),
            gradeBand: String(apiEmployee.gradeBand ?? apiEmployee.grade_band ?? ''),
            grade_band: String(apiEmployee.grade_band ?? apiEmployee.gradeBand ?? ''),
            status: (() => {
              const s = String(apiEmployee.status ?? apiEmployee.employee_status ?? '').toLowerCase()
              if (s === 'active') return 'Active'
              if (s === 'inactive') return 'Inactive'
              if (s === 'on-leave' || s === 'on_leave') return 'On Leave'
              if (s === 'terminated') return 'Terminated'
              if (s === 'pending') return 'Pending'
              return s ? 'Active' : 'Active'
            })(),
            salary: String(apiEmployee.salary ?? apiEmployee.base_salary ?? apiEmployee.baseSalary ?? ''),
            annual_ctc: String(apiEmployee.annual_ctc ?? apiEmployee.annualCtc ?? ''),
            salary_breakdown: {
              basic: String(sb.basic ?? ''),
              hra: String(sb.hra ?? ''),
              special_allowance: String(sb.special_allowance ?? sb.specialAllowance ?? ''),
              pf_employer: String(sb.pf_employer ?? sb.pfEmployer ?? ''),
              gratuity: String(sb.gratuity ?? ''),
              other_allowances: String(sb.other_allowances ?? sb.otherAllowances ?? '')
            },

            doj: toDate(apiEmployee.doj ?? apiEmployee.joinDate ?? apiEmployee.join_date) || '',
            dob: toDate(apiEmployee.dob ?? apiEmployee.dateOfBirth ?? apiEmployee.date_of_birth) || '',
            gender: String(apiEmployee.gender ?? ''),
            confirmationDate: toDate(apiEmployee.confirmationDate ?? apiEmployee.confirmation_date) || '',

            reportingManager: String(reportingManagerId),
            reportingManagerName: String(reportingManagerNameVal),

            workLocation: {
              storeId: String(wl.storeId ?? wl.store_id ?? wl.id ?? wl._id ?? ''),
              storeName: String(wl.storeName ?? wl.store_name ?? wl.name ?? (typeof apiEmployee.store === 'string' ? apiEmployee.store : '')),
              city: String(wl.city ?? ''),
              state: String(wl.state ?? ''),
              pincode: String(wl.pincode ?? '')
            },
            workMode: (() => {
              const w = String(apiEmployee.workMode ?? apiEmployee.work_mode ?? '').toUpperCase()
              if (w === 'STORE_BOUND' || w === 'BACKOFFICE' || w === 'ROAMING') return w
              return 'STORE_BOUND'
            })(),
            attendancePolicy: (() => {
              const p = String(apiEmployee.attendancePolicy ?? apiEmployee.attendance_policy ?? '').toUpperCase()
              if (p === 'STRICT_GEOFENCE' || p === 'NO_GEOFENCE' || p === 'FLEXI_SHIFT') return p
              return 'STRICT_GEOFENCE'
            })(),

            currentAddress: {
              lines: Array.isArray(ca.lines) ? ca.lines.map((x: any) => String(x ?? '')) : [String(ca.address_line_1 ?? ca.line1 ?? ca.line_1 ?? ''), String(ca.address_line_2 ?? ca.line2 ?? ca.line_2 ?? '')],
              city: String(ca.city ?? ''),
              state: String(ca.state ?? ''),
              pincode: String(ca.pincode ?? ''),
              country: String(ca.country ?? 'India')
            },

            emergencyContact: {
              name: String(ec.name ?? ''),
              relationship: String(ec.relationship ?? ''),
              phone: String(ec.phone ?? ec.contact_number ?? ec.mobile ?? '')
            },

            uan: String(apiEmployee.uan ?? ''),
            esiNo: String(apiEmployee.esiNo ?? apiEmployee.esi_no ?? apiEmployee.esiNumber ?? apiEmployee.esi_number ?? ''),
            panNumber: String(apiEmployee.panNumber ?? apiEmployee.pan_number ?? apiEmployee.pan ?? ''),
            aadharMasked: String(apiEmployee.aadharMasked ?? apiEmployee.aadhar_masked ?? apiEmployee.aadhar ?? ''),

            bankAccount: {
              accountNumber: String(ba.accountNumber ?? ba.account_number ?? ba.account_no ?? ''),
              ifscCode: String(ba.ifscCode ?? ba.ifsc_code ?? ba.ifsc ?? ''),
              bankName: String(ba.bankName ?? ba.bank_name ?? ''),
              branchName: String(ba.branchName ?? ba.branch_name ?? ba.branch ?? ''),
              accountType: String(ba.accountType ?? ba.account_type ?? '')
            },

            previousEmployment: {
              has_previous_employment: Boolean(pe.has_previous_employment ?? pe.hasPreviousEmployment ?? false),
              employer_name: String(pe.employer_name ?? pe.employerName ?? ''),
              from_date: toDate(pe.from_date ?? pe.fromDate) || '',
              to_date: toDate(pe.to_date ?? pe.toDate) || '',
              form_16_available: Boolean(pe.form_16_available ?? pe.form16Available ?? false)
            },

            documents: Array.isArray(apiEmployee.documents) ? apiEmployee.documents : []
          }
          
          setEmployee(transformedEmployee)
          setManagerSearch(transformedEmployee.reportingManagerName)
        } else {
          const errMsg = (result && typeof result === 'object' && (result as Record<string, unknown>).error) || (response?.error) || (response?.message) || 'Failed to fetch employee details'
          setError(typeof errMsg === 'string' ? errMsg : 'Failed to fetch employee details')
        }
      } catch (err) {
        console.error('Error fetching employee:', err)
        setError('Failed to fetch employee details')
      } finally {
        setLoading(false)
      }
    }

    if (resolvedParams.id) {
      fetchEmployee()
    }
  }, [resolvedParams.id])

  const handleInputChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const parts = field.split('.')
      if (parts.length === 2) {
        const [parent, child] = parts
        setEmployee(prev => ({
          ...prev,
          [parent]: {
            ...(prev[parent as keyof typeof prev] as any),
            [child]: value
          }
        }))
      } else if (parts.length === 3) {
        // For nested objects like currentAddress.lines[0]
        const [parent, child, index] = parts
        setEmployee(prev => {
          const parentObj = prev[parent as keyof typeof prev] as any
          const childArray = [...(parentObj[child] || [])]
          childArray[parseInt(index)] = value
          return {
            ...prev,
            [parent]: {
              ...parentObj,
              [child]: childArray
            }
          }
        })
      }
    } else if (field === 'annual_ctc') {
      const numCtc = typeof value === 'string' ? parseFloat(value) : value
      const breakdown = Number.isFinite(numCtc) && numCtc > 0 ? calculateBreakdownFromCTC(numCtc) : null
      setEmployee(prev => ({
        ...prev,
        annual_ctc: value,
        ...(breakdown
          ? {
              salary: formatSalaryDisplay(breakdown.grossMonthly, 2),
              salary_breakdown: {
                basic: formatSalaryDisplay(breakdown.basicAnnual),
                hra: formatSalaryDisplay(breakdown.hraAnnual),
                special_allowance: formatSalaryDisplay(breakdown.specialAllowanceAnnual),
                pf_employer: formatSalaryDisplay(breakdown.pfEmployerAnnual),
                gratuity: formatSalaryDisplay(breakdown.gratuityAnnual),
                other_allowances: formatSalaryDisplay(breakdown.otherAllowancesAnnual)
              }
            }
          : {})
      }))
    } else {
      setEmployee(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const handleStoreChange = (storeId: string) => {
    if (storeId === 'backoffice' || storeId === 'office') {
      const defaults =
        storeId === 'backoffice'
          ? { city: 'Backoffice', state: 'Head Office', pincode: '' }
          : { city: 'Corporate Office', state: 'Head Office', pincode: '' }
      const { workMode, attendancePolicy } = resolveAttendanceDefaultsFromStoreId(storeId)
      setEmployee(prev => ({
        ...prev,
        workMode,
        attendancePolicy,
        workLocation: {
          storeId,
          storeName: storeId === 'backoffice' ? 'Backoffice' : 'Office',
          city: defaults.city,
          state: defaults.state,
          pincode: defaults.pincode
        }
      }))
      return
    }
    const store = stores.find(
      s => String(s.id ?? '') === storeId || String(s._id ?? '') === storeId
    )
    if (store) {
      const resolvedId = String(store.id ?? store._id ?? storeId)
      const { workMode, attendancePolicy } = resolveAttendanceDefaultsFromStoreId(resolvedId)
      setEmployee(prev => ({
        ...prev,
        workMode,
        attendancePolicy,
        workLocation: {
          storeId: resolvedId,
          storeName: store.name,
          city: store.city,
          state: store.state,
          pincode: store.pincode
        }
      }))
    }
  }

  const handleManagerSelect = (manager: any) => {
    setEmployee(prev => ({
      ...prev,
      reportingManager: manager.id,
      reportingManagerName: manager.fullName || manager.name
    }))
    setManagerSearch(manager.fullName || manager.name)
    setShowManagerDropdown(false)
  }

  // Document Upload Handler
  const handleDocumentUpload = async (file: File, documentType: string, category: string = 'OTHER') => {
    if (!file) return null

    try {
      setUploadingDocuments(true)
      setUploadProgress(prev => ({ ...prev, [documentType]: 0 }))

      const formData = new FormData()
      formData.append('file', file)
      formData.append('employee_id', resolvedParams.id)
      formData.append('document_type', documentType)
      formData.append('category', category)
      formData.append('compliance_required', 'true')

      const response = await fetch('/api/documents/upload', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: formData,
        credentials: 'include',
      })

      const result = await response.json()

      if (result.success) {
        console.log(`✅ ${documentType} uploaded successfully:`, result.data)
        setUploadProgress(prev => ({ ...prev, [documentType]: 100 }))
        
        // Add uploaded document to employee documents list
        setEmployee(prev => ({
          ...prev,
          documents: [...(prev.documents || []), result.data]
        }))
        
        // Show success message
        setTimeout(() => {
          setUploadProgress(prev => {
            const newProgress = { ...prev }
            delete newProgress[documentType]
            return newProgress
          })
        }, 2000)

        return result.data
      } else {
        throw new Error(result.message || result.error || 'Upload failed')
      }
    } catch (err: any) {
      console.error(`❌ Error uploading ${documentType}:`, err)
      setUploadProgress(prev => {
        const newProgress = { ...prev }
        delete newProgress[documentType]
        return newProgress
      })
      // Don't throw - allow continuing with other uploads
      alert(`Failed to upload ${documentType}: ${err.message}`)
      return null
    } finally {
      setUploadingDocuments(false)
    }
  }

  const filteredManagers = managers.filter(m => 
    (m.fullName || m.name || '').toLowerCase().includes(managerSearch.toLowerCase()) ||
    (m.employeeId || '').toLowerCase().includes(managerSearch.toLowerCase())
  )

  const handleSave = async () => {
    try {
      setSaving(true)
      setError(null)
      
      // Resolve departmentId from departments list when user changed department (backend may need id)
      const selectedDept = departments.find(
        (d) => (toDeptValue(d) || '').trim() === (employee.department || '').trim()
      )
      const departmentId = selectedDept?.id ?? selectedDept?._id ?? undefined

      // Prepare data for API - exact backend format
      const updateData = {
        // Basic Info
        fullName: employee.fullName,
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
        phone: employee.phone,
        code: employee.employeeId, // Sync code with employeeId
        
        // Work Details – send both name/code and id so backend can use either
        department: employee.department?.trim() || undefined,
        ...(departmentId && { departmentId, department_id: departmentId }),
        designation: employee.designation,
        jobTitle: employee.jobTitle || employee.designation,
        roleFamily: employee.roleFamily,
        gradeBand: employee.gradeBand,
        grade_band: employee.grade_band || employee.gradeBand,
        status: employee.status === 'Active' ? 'active' :
                employee.status === 'Inactive' ? 'inactive' :
                employee.status === 'On Leave' ? 'on-leave' :
                employee.status === 'Terminated' ? 'terminated' :
                employee.status === 'Pending' ? 'pending' :
                (typeof employee.status === 'string' ? employee.status.toLowerCase().replace(/_/g, '-') : 'active'),
        salary: employee.salary,
        annual_ctc: employee.annual_ctc,
        salary_breakdown: {
          basic: employee.salary_breakdown.basic,
          hra: employee.salary_breakdown.hra,
          special_allowance: employee.salary_breakdown.special_allowance,
          pf_employer: employee.salary_breakdown.pf_employer,
          gratuity: employee.salary_breakdown.gratuity,
          other_allowances: employee.salary_breakdown.other_allowances
        },
        
        // Dates
        doj: employee.doj,
        dob: employee.dob,
        // Omit gender when empty – backend enum does not accept ''
        ...(employee.gender?.trim() && { gender: employee.gender.trim() }),
        confirmationDate: employee.confirmationDate,
        
        // Reporting
        reportingManager: employee.reportingManager,
        reportingManagerName: employee.reportingManagerName,
        
        // Work Location (full object)
        workLocation: {
          storeId: employee.workLocation.storeId,
          storeName: employee.workLocation.storeName,
          city: employee.workLocation.city,
          state: employee.workLocation.state,
          pincode: employee.workLocation.pincode
        },
        workMode: employee.workMode,
        attendancePolicy: employee.attendancePolicy,
        
        // Address (structured with array)
        currentAddress: {
          lines: employee.currentAddress.lines.filter(line => line.trim() !== ''),
          city: employee.currentAddress.city,
          state: employee.currentAddress.state,
          pincode: employee.currentAddress.pincode,
          country: employee.currentAddress.country
        },
        
        // Emergency Contact (omit empty relationship – backend enum does not accept '')
        emergencyContact: {
          name: employee.emergencyContact.name,
          ...(employee.emergencyContact.relationship?.trim() && { relationship: employee.emergencyContact.relationship.trim() }),
          phone: employee.emergencyContact.phone
        },
        
        // Statutory
        uan: employee.uan,
        esiNo: employee.esiNo,
        panNumber: employee.panNumber,
        
        // Bank Account (omit empty accountType – backend enum does not accept '')
        bankAccount: {
          accountNumber: employee.bankAccount.accountNumber,
          ifscCode: employee.bankAccount.ifscCode,
          bankName: employee.bankAccount.bankName,
          branchName: employee.bankAccount.branchName,
          ...(employee.bankAccount.accountType?.trim() && { accountType: employee.bankAccount.accountType.trim() })
        },
        
        // Previous Employment
        previousEmployment: {
          has_previous_employment: employee.previousEmployment.has_previous_employment,
          employer_name: employee.previousEmployment.employer_name,
          from_date: employee.previousEmployment.from_date,
          to_date: employee.previousEmployment.to_date,
          form_16_available: employee.previousEmployment.form_16_available
        }
      }
      
      console.log('Sending update data:', updateData)
      
      const response = (await apiUtils.put(`/api/hr/employees/${resolvedParams.id}`, updateData)) as { data?: unknown }
      const result = response.data
      
      if (result) {
        router.push(`/employees/${resolvedParams.id}`)
      } else {
        setError('Failed to update employee')
        setSaving(false)
      }
    } catch (err: any) {
      console.error('Error updating employee:', err)
      setError(err.response?.data?.error || err.response?.data?.message || err.message || 'Failed to update employee')
      setSaving(false)
    }
  }

  const handleCancel = () => {
    router.push(`/employees/${resolvedParams.id}`)
  }

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading employee data...</p>
          </div>
        </div>
      </AppLayout>
    )
  }

  if (error && !employee.fullName) {
    return (
      <AppLayout>
        <div className="text-center py-8 sm:py-12 px-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">Error Loading Employee</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Button onClick={handleCancel} variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Employee</span>
              <span className="sm:hidden">Back</span>
            </Button>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">✏️ Edit Employee</span>
                <span className="sm:hidden">✏️ Edit</span>
              </h1>
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
              <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <X className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Cancel</span>
                <span className="sm:hidden">Cancel</span>
              </Button>
              <Button onClick={handleSave} disabled={saving} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Update employee information and details
          </p>
          {error && (
            <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg">
              <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
            </div>
          )}
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Basic Information */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📝 Basic Information
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Update employee's basic details
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="fullName" className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={employee.fullName ?? ""}
                    onChange={(e) => {
                      const fullName = e.target.value
                      handleInputChange('fullName', fullName)
                      // Auto-split full name into firstName and lastName for backend compatibility
                      const nameParts = fullName.trim().split(/\s+/)
                      if (nameParts.length > 0) {
                        handleInputChange('firstName', nameParts[0])
                        handleInputChange('lastName', nameParts.slice(1).join(' ') || '')
                      } else {
                        handleInputChange('firstName', '')
                        handleInputChange('lastName', '')
                      }
                    }}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <Label htmlFor="employeeId" className="text-sm font-medium text-gray-700 dark:text-gray-300">Employee ID *</Label>
                  <Input
                    id="employeeId"
                    value={employee.employeeId ?? ""}
                    onChange={(e) => handleInputChange('employeeId', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={employee.email ?? ""}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</Label>
                  <Input
                    id="phone"
                    value={employee.phone ?? ""}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="9876543210"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="dob" className="text-sm font-medium text-gray-700 dark:text-gray-300">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={employee.dob ?? ""}
                    onChange={(e) => handleInputChange('dob', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="gender" className="text-sm font-medium text-gray-700 dark:text-gray-300">Gender</Label>
                  <Select value={employee.gender ?? ""} onValueChange={(value) => handleInputChange('gender', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Work Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                💼 Work Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Update employment and work information
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="department" className="text-sm font-medium text-gray-700 dark:text-gray-300">Department *</Label>
                  <Select
                    value={(() => {
                      const d = (toDeptValue(employee.department) ?? '').trim()
                      return d || DEPT_SELECT_NONE
                    })()}
                    onValueChange={(value) =>
                      handleInputChange('department', value === DEPT_SELECT_NONE ? '' : value)
                    }
                  >
                    <SelectTrigger id="department" className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={DEPT_SELECT_NONE}>
                        {departments.length === 0 ? 'No departments loaded' : 'Select department'}
                      </SelectItem>
                      {departments.map((dept) => {
                        const val = toDeptValue(dept) || String(dept.name ?? dept.code ?? dept.id ?? dept._id ?? '')
                        if (!val) return null
                        return <SelectItem key={val} value={val}>{val}</SelectItem>
                      })}
                      {/* Ensure current value is always an option so it displays */}
                      {toDeptValue(employee.department) && !departments.some((d) => (toDeptValue(d) || '') === toDeptValue(employee.department)) && (
                        <SelectItem value={toDeptValue(employee.department)}>{toDeptValue(employee.department)}</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="designation" className="text-sm font-medium text-gray-700 dark:text-gray-300">Designation *</Label>
                  <Input
                    id="designation"
                    value={employee.designation ?? ""}
                    onChange={(e) => handleInputChange('designation', e.target.value)}
                    placeholder="e.g., Software Engineer"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="roleFamily" className="text-sm font-medium text-gray-700 dark:text-gray-300">Role Family</Label>
                  <Input
                    id="roleFamily"
                    value={employee.roleFamily ?? ""}
                    onChange={(e) => handleInputChange('roleFamily', e.target.value)}
                    placeholder="e.g., Engineering"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="gradeBand" className="text-sm font-medium text-gray-700 dark:text-gray-300">Grade Band</Label>
                  <Input
                    id="gradeBand"
                    value={employee.gradeBand ?? ""}
                    onChange={(e) => {
                      handleInputChange('gradeBand', e.target.value)
                      handleInputChange('grade_band', e.target.value)
                    }}
                    placeholder="e.g., L3, M1"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="status" className="text-sm font-medium text-gray-700 dark:text-gray-300">Status *</Label>
                  <Select value={employee.status ?? ""} onValueChange={(value) => handleInputChange('status', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                      <SelectItem value="On Leave">On Leave</SelectItem>
                      <SelectItem value="Terminated">Terminated</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="doj" className="text-sm font-medium text-gray-700 dark:text-gray-300">Date of Joining *</Label>
                  <Input
                    id="doj"
                    type="date"
                    value={employee.doj ?? ""}
                    onChange={(e) => handleInputChange('doj', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="confirmationDate" className="text-sm font-medium text-gray-700 dark:text-gray-300">Confirmation Date</Label>
                  <Input
                    id="confirmationDate"
                    type="date"
                    value={employee.confirmationDate ?? ""}
                    onChange={(e) => handleInputChange('confirmationDate', e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="salary" className="text-sm font-medium text-gray-700 dark:text-gray-300">Monthly Salary (Old Field)</Label>
                  <Input
                    id="salary"
                    value={employee.salary ?? ""}
                    onChange={(e) => handleInputChange('salary', e.target.value)}
                    placeholder="50000"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary & Compensation */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                💰 Salary & Compensation
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Annual CTC and salary breakdown details
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              {/* Annual CTC */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="annual_ctc" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Annual CTC (Cost to Company) <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex gap-2 mt-1">
                    <span className="self-center text-gray-500 dark:text-gray-400">₹</span>
                    <Input
                      id="annual_ctc"
                      type="number"
                      value={employee.annual_ctc ?? ""}
                      onChange={(e) => handleInputChange('annual_ctc', e.target.value)}
                      placeholder="Enter annual CTC"
                      className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Monthly Gross Salary</Label>
                  <div className="flex gap-2 mt-1">
                    <span className="self-center text-gray-500 dark:text-gray-400">₹</span>
                    <Input
                      type="text"
                      value={employee.salary || (employee.annual_ctc ? (parseFloat(employee.annual_ctc) / 12).toFixed(2) : '')}
                      disabled
                      className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-gray-50 dark:bg-gray-700 border-2 text-gray-600 dark:text-gray-300 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Auto-calculated from CTC (enter CTC above)</p>
                </div>
              </div>

              {/* Pura breakdown formula se (read-only) */}
              {employee.annual_ctc && getMonthlyBreakdownFromCTC(parseFloat(employee.annual_ctc)) && (
                <Card className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-gray-800 dark:text-gray-200">
                      Pura breakdown (formula se auto-calculated)
                    </CardTitle>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Basic 50% of gross · HRA 50% of basic · PF 12% cap ₹1,800 · Gratuity 4.81% · ESIC if gross ≤ ₹21,000
                    </p>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                    {(() => {
                      const b = getMonthlyBreakdownFromCTC(parseFloat(employee.annual_ctc))!
                      return (
                        <>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Gross (monthly)</span><span className="font-medium">₹{formatSalaryDisplay(b.grossMonthly, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Basic</span><span className="font-medium">₹{formatSalaryDisplay(b.basic, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">HRA</span><span className="font-medium">₹{formatSalaryDisplay(b.hra, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Special Allowance</span><span className="font-medium">₹{formatSalaryDisplay(b.specialAllowance, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">PF (Employee)</span><span className="font-medium">₹{formatSalaryDisplay(b.epfEmployee, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">PF (Employer)</span><span className="font-medium">₹{formatSalaryDisplay(b.epfEmployer, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">ESIC (Employee)</span><span className="font-medium">₹{formatSalaryDisplay(b.esicEmployee, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">ESIC (Employer)</span><span className="font-medium">₹{formatSalaryDisplay(b.esicEmployer, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Gratuity</span><span className="font-medium">₹{formatSalaryDisplay(b.gratuity, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Monthly CTC</span><span className="font-medium">₹{formatSalaryDisplay(b.monthlyCTC, 2)}</span></div>
                          <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Annual CTC</span><span className="font-medium">₹{formatSalaryDisplay(b.monthlyCTC * 12, 0)}</span></div>
                          <div className="flex justify-between col-span-full pt-2 border-t border-gray-200 dark:border-gray-700"><span className="text-gray-700 dark:text-gray-300 font-medium">Net Take Home (monthly)</span><span className="font-semibold text-green-600 dark:text-green-400">₹{formatSalaryDisplay(b.netTakeHome, 2)}</span></div>
                        </>
                      )
                    })()}
                  </CardContent>
                </Card>
              )}

              {/* Salary Breakdown */}
              <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Label className="text-base font-semibold text-gray-900 dark:text-white">Salary Breakdown (Annual)</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Basic Salary</Label>
                    <div className="flex gap-2 mt-1">
                      <span className="self-center text-gray-500 dark:text-gray-400">₹</span>
                      <Input
                        type="number"
                        value={employee.salary_breakdown.basic ?? ""}
                        onChange={(e) => handleInputChange('salary_breakdown.basic', e.target.value)}
                        placeholder="Enter basic"
                        className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">House Rent Allowance</Label>
                    <div className="flex gap-2 mt-1">
                      <span className="self-center text-gray-500 dark:text-gray-400">₹</span>
                      <Input
                        type="number"
                        value={employee.salary_breakdown.hra ?? ""}
                        onChange={(e) => handleInputChange('salary_breakdown.hra', e.target.value)}
                        placeholder="Enter HRA"
                        className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Special Allowance</Label>
                    <div className="flex gap-2 mt-1">
                      <span className="self-center text-gray-500 dark:text-gray-400">₹</span>
                      <Input
                        type="number"
                        value={employee.salary_breakdown.special_allowance ?? ""}
                        onChange={(e) => handleInputChange('salary_breakdown.special_allowance', e.target.value)}
                        placeholder="Enter allowance"
                        className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">PF Employer Contribution</Label>
                    <div className="flex gap-2 mt-1">
                      <span className="self-center text-gray-500 dark:text-gray-400">₹</span>
                      <Input
                        type="number"
                        value={employee.salary_breakdown.pf_employer ?? ""}
                        onChange={(e) => handleInputChange('salary_breakdown.pf_employer', e.target.value)}
                        placeholder="Enter PF contribution"
                        className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Gratuity</Label>
                    <div className="flex gap-2 mt-1">
                      <span className="self-center text-gray-500 dark:text-gray-400">₹</span>
                      <Input
                        type="number"
                        value={employee.salary_breakdown.gratuity ?? ""}
                        onChange={(e) => handleInputChange('salary_breakdown.gratuity', e.target.value)}
                        placeholder="Enter gratuity"
                        className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Other Allowances</Label>
                    <div className="flex gap-2 mt-1">
                      <span className="self-center text-gray-500 dark:text-gray-400">₹</span>
                      <Input
                        type="number"
                        value={employee.salary_breakdown.other_allowances ?? ""}
                        onChange={(e) => handleInputChange('salary_breakdown.other_allowances', e.target.value)}
                        placeholder="Enter other allowances"
                        className="flex-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Work Location */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📍 Work Location
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Update store and work location details
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div className="sm:col-span-2 lg:col-span-3">
                  <Label htmlFor="store" className="text-sm font-medium text-gray-700 dark:text-gray-300">Store</Label>
                  <Select value={employee.workLocation.storeId ?? ""} onValueChange={handleStoreChange}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select store">
                        {employee.workLocation.storeName || 'Select store'}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="backoffice">Backoffice (HQ)</SelectItem>
                      <SelectItem value="office">Office (Corporate)</SelectItem>
                      {stores.map((store, index) => {
                        const storeKey = String(store.id ?? store._id ?? 'store')
                        return (
                          <SelectItem key={`${storeKey}-${index}`} value={storeKey}>
                            {store.name} - {store.city}
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="workCity" className="text-sm font-medium text-gray-700 dark:text-gray-300">City</Label>
                  <Input
                    id="workCity"
                    value={employee.workLocation.city ?? ""}
                    onChange={(e) => handleInputChange('workLocation.city', e.target.value)}
                    placeholder="Mumbai"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="workState" className="text-sm font-medium text-gray-700 dark:text-gray-300">State</Label>
                  <Input
                    id="workState"
                    value={employee.workLocation.state ?? ""}
                    onChange={(e) => handleInputChange('workLocation.state', e.target.value)}
                    placeholder="Maharashtra"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="workPincode" className="text-sm font-medium text-gray-700 dark:text-gray-300">Pincode</Label>
                  <Input
                    id="workPincode"
                    value={employee.workLocation.pincode ?? ""}
                    onChange={(e) => handleInputChange('workLocation.pincode', e.target.value)}
                    placeholder="400001"
                    maxLength={6}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                Attendance &amp; work mode
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Controls how clock-in, geofence, and roster rules apply (HR / attendance services).
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Work mode</Label>
                <Select
                  value={employee.workMode ?? ""}
                  onValueChange={(v) => handleInputChange('workMode', v)}
                >
                  <SelectTrigger className="h-10 sm:h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="STORE_BOUND">{WORK_MODE_LABELS.STORE_BOUND}</SelectItem>
                    <SelectItem value="BACKOFFICE">{WORK_MODE_LABELS.BACKOFFICE}</SelectItem>
                    <SelectItem value="ROAMING">{WORK_MODE_LABELS.ROAMING}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Attendance policy</Label>
                <Select
                  value={employee.attendancePolicy ?? ""}
                  onValueChange={(v) => handleInputChange('attendancePolicy', v)}
                >
                  <SelectTrigger className="h-10 sm:h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="STRICT_GEOFENCE">{ATTENDANCE_POLICY_LABELS.STRICT_GEOFENCE}</SelectItem>
                    <SelectItem value="NO_GEOFENCE">{ATTENDANCE_POLICY_LABELS.NO_GEOFENCE}</SelectItem>
                    <SelectItem value="FLEXI_SHIFT">{ATTENDANCE_POLICY_LABELS.FLEXI_SHIFT}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Reporting */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                👥 Reporting Structure
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Update reporting manager
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="relative">
                <Label htmlFor="manager" className="text-sm font-medium text-gray-700 dark:text-gray-300">Reporting Manager</Label>
                <div className="relative mt-1">
                  <Input
                    id="manager"
                    value={managerSearch}
                    onChange={(e) => {
                      setManagerSearch(e.target.value)
                      setShowManagerDropdown(true)
                    }}
                    onFocus={() => setShowManagerDropdown(true)}
                    placeholder="Search by name or employee ID"
                    className="h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                {showManagerDropdown && filteredManagers.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {filteredManagers.slice(0, 10).map((manager) => (
                      <div
                        key={manager.id}
                        className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                        onClick={() => handleManagerSelect(manager)}
                      >
                        <div className="font-medium text-sm text-gray-900 dark:text-white">
                          {manager.fullName || manager.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {manager.employeeId} • {manager.designation || toDeptValue(manager.department)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {employee.reportingManagerName && (
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Selected: {employee.reportingManagerName} (ID: {employee.reportingManager})
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Address */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏠 Current Address
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Update residential address details
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="sm:col-span-2">
                  <Label htmlFor="addressLine1" className="text-sm font-medium text-gray-700 dark:text-gray-300">Address Line 1</Label>
                  <Input
                    id="addressLine1"
                    value={employee.currentAddress.lines[0] || ''}
                    onChange={(e) => handleInputChange('currentAddress.lines.0', e.target.value)}
                    placeholder="Street address"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="addressLine2" className="text-sm font-medium text-gray-700 dark:text-gray-300">Address Line 2</Label>
                  <Input
                    id="addressLine2"
                    value={employee.currentAddress.lines[1] || ''}
                    onChange={(e) => handleInputChange('currentAddress.lines.1', e.target.value)}
                    placeholder="Area, landmark"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="addressCity" className="text-sm font-medium text-gray-700 dark:text-gray-300">City</Label>
                  <Input
                    id="addressCity"
                    value={employee.currentAddress.city ?? ""}
                    onChange={(e) => handleInputChange('currentAddress.city', e.target.value)}
                    placeholder="Mumbai"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="addressState" className="text-sm font-medium text-gray-700 dark:text-gray-300">State</Label>
                  <Input
                    id="addressState"
                    value={employee.currentAddress.state ?? ""}
                    onChange={(e) => handleInputChange('currentAddress.state', e.target.value)}
                    placeholder="Maharashtra"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="addressPincode" className="text-sm font-medium text-gray-700 dark:text-gray-300">Pincode</Label>
                  <Input
                    id="addressPincode"
                    value={employee.currentAddress.pincode ?? ""}
                    onChange={(e) => handleInputChange('currentAddress.pincode', e.target.value)}
                    placeholder="400001"
                    maxLength={6}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="addressCountry" className="text-sm font-medium text-gray-700 dark:text-gray-300">Country</Label>
                  <Select value={employee.currentAddress.country ?? ""} onValueChange={(value) => handleInputChange('currentAddress.country', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="India">India</SelectItem>
                      <SelectItem value="USA">USA</SelectItem>
                      <SelectItem value="UK">UK</SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🚨 Emergency Contact
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Update emergency contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="emergencyName" className="text-sm font-medium text-gray-700 dark:text-gray-300">Contact Name</Label>
                  <Input
                    id="emergencyName"
                    value={employee.emergencyContact.name ?? ""}
                    onChange={(e) => handleInputChange('emergencyContact.name', e.target.value)}
                    placeholder="Full name"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyRelationship" className="text-sm font-medium text-gray-700 dark:text-gray-300">Relationship</Label>
                  <Select value={employee.emergencyContact.relationship ?? ""} onValueChange={(value) => handleInputChange('emergencyContact.relationship', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Father">Father</SelectItem>
                      <SelectItem value="Mother">Mother</SelectItem>
                      <SelectItem value="Spouse">Spouse</SelectItem>
                      <SelectItem value="Sibling">Sibling</SelectItem>
                      <SelectItem value="Child">Child</SelectItem>
                      <SelectItem value="Friend">Friend</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="emergencyPhone" className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</Label>
                  <Input
                    id="emergencyPhone"
                    value={employee.emergencyContact.phone ?? ""}
                    onChange={(e) => handleInputChange('emergencyContact.phone', e.target.value)}
                    placeholder="9876543210"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statutory Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Statutory & Compliance Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Mandatory information for EPF, ESI, PAN, and Aadhar
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="uan" className="text-sm font-medium text-gray-700 dark:text-gray-300">UAN (Universal Account Number)</Label>
                  <Input
                    id="uan"
                    value={employee.uan ?? ""}
                    onChange={(e) => handleInputChange('uan', e.target.value)}
                    placeholder="123456789012"
                    maxLength={12}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                  <p className="mt-1 text-xs text-gray-500">12 digits</p>
                </div>
                <div>
                  <Label htmlFor="esiNo" className="text-sm font-medium text-gray-700 dark:text-gray-300">ESI Number</Label>
                  <Input
                    id="esiNo"
                    value={employee.esiNo ?? ""}
                    onChange={(e) => handleInputChange('esiNo', e.target.value)}
                    placeholder="123456789012345"
                    maxLength={17}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                  <p className="mt-1 text-xs text-gray-500">15-17 digits</p>
                </div>
                <div>
                  <Label htmlFor="panNumber" className="text-sm font-medium text-gray-700 dark:text-gray-300">PAN Number</Label>
                  <Input
                    id="panNumber"
                    value={employee.panNumber ?? ""}
                    onChange={(e) => handleInputChange('panNumber', e.target.value.toUpperCase())}
                    placeholder="ABCDE1234F"
                    maxLength={10}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                  <p className="mt-1 text-xs text-gray-500">Format: ABCDE1234F</p>
                </div>
                <div>
                  <Label htmlFor="aadharMasked" className="text-sm font-medium text-gray-700 dark:text-gray-300">Aadhar Number (Masked)</Label>
                  <Input
                    id="aadharMasked"
                    value={employee.aadharMasked ?? ""}
                    disabled
                    placeholder="XXXX XXXX 9012"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-gray-100 dark:bg-gray-700 border-2 text-gray-500 dark:text-gray-400 border-gray-300 dark:border-gray-600"
                  />
                  <p className="mt-1 text-xs text-gray-500">Read-only (set by system)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bank Account Details */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                🏦 Bank Account Details
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Bank account information for salary payments
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="accountNumber" className="text-sm font-medium text-gray-700 dark:text-gray-300">Account Number</Label>
                  <Input
                    id="accountNumber"
                    value={employee.bankAccount.accountNumber ?? ""}
                    onChange={(e) => handleInputChange('bankAccount.accountNumber', e.target.value)}
                    placeholder="1234567890"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="ifscCode" className="text-sm font-medium text-gray-700 dark:text-gray-300">IFSC Code</Label>
                  <Input
                    id="ifscCode"
                    value={employee.bankAccount.ifscCode ?? ""}
                    onChange={(e) => handleInputChange('bankAccount.ifscCode', e.target.value.toUpperCase())}
                    placeholder="HDFC0000123"
                    maxLength={11}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                  <p className="mt-1 text-xs text-gray-500">11 characters</p>
                </div>
                <div>
                  <Label htmlFor="bankName" className="text-sm font-medium text-gray-700 dark:text-gray-300">Bank Name</Label>
                  <Input
                    id="bankName"
                    value={employee.bankAccount.bankName ?? ""}
                    onChange={(e) => handleInputChange('bankAccount.bankName', e.target.value)}
                    placeholder="HDFC Bank"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="branchName" className="text-sm font-medium text-gray-700 dark:text-gray-300">Branch Name</Label>
                  <Input
                    id="branchName"
                    value={employee.bankAccount.branchName ?? ""}
                    onChange={(e) => handleInputChange('bankAccount.branchName', e.target.value)}
                    placeholder="Mumbai Main Branch"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label htmlFor="accountType" className="text-sm font-medium text-gray-700 dark:text-gray-300">Account Type</Label>
                  <Select value={employee.bankAccount.accountType ?? ""} onValueChange={(value) => handleInputChange('bankAccount.accountType', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="Select account type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Savings">Savings</SelectItem>
                      <SelectItem value="Current">Current</SelectItem>
                      <SelectItem value="Salary">Salary</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Previous Employment */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                💼 Previous Employment
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Details of previous employer (required for Form 16 and tax calculation)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasPreviousEmployment"
                  checked={employee.previousEmployment.has_previous_employment}
                  onCheckedChange={(checked) => 
                    handleInputChange('previousEmployment.has_previous_employment', checked === true)
                  }
                />
                <Label htmlFor="hasPreviousEmployment" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Has previous employment in current financial year
                </Label>
              </div>
              
              {employee.previousEmployment.has_previous_employment && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pl-6 border-l-2 border-blue-500">
                  <div className="sm:col-span-2">
                    <Label htmlFor="employerName" className="text-sm font-medium text-gray-700 dark:text-gray-300">Previous Employer Name</Label>
                    <Input
                      id="employerName"
                      value={employee.previousEmployment.employer_name ?? ""}
                      onChange={(e) => handleInputChange('previousEmployment.employer_name', e.target.value)}
                      placeholder="Company Name"
                      className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="fromDate" className="text-sm font-medium text-gray-700 dark:text-gray-300">From Date</Label>
                    <Input
                      id="fromDate"
                      type="date"
                      value={employee.previousEmployment.from_date ?? ""}
                      onChange={(e) => handleInputChange('previousEmployment.from_date', e.target.value)}
                      className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                  <div>
                    <Label htmlFor="toDate" className="text-sm font-medium text-gray-700 dark:text-gray-300">To Date</Label>
                    <Input
                      id="toDate"
                      type="date"
                      value={employee.previousEmployment.to_date ?? ""}
                      onChange={(e) => handleInputChange('previousEmployment.to_date', e.target.value)}
                      className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="form16Available"
                        checked={employee.previousEmployment.form_16_available}
                        onCheckedChange={(checked) => 
                          handleInputChange('previousEmployment.form_16_available', checked === true)
                        }
                      />
                      <Label htmlFor="form16Available" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Form 16 available from previous employer
                      </Label>
                    </div>
                    
                    {employee.previousEmployment.form_16_available && (
                      <div className="pl-6 border-l-2 border-blue-400">
                        <Label htmlFor="form16Upload" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Upload Form 16 (PDF only)
                        </Label>
                        <Input
                          id="form16Upload"
                          type="file"
                          accept=".pdf"
                          className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                          onChange={async (e) => {
                            const file = e.target.files?.[0]
                            if (file) {
                              console.log('Form 16 file selected:', file.name)
                              await handleDocumentUpload(file, 'FORM_16', 'TAX_DOCUMENT')
                            }
                          }}
                        />
                        <p className="mt-1 text-xs text-gray-500">Maximum file size: 5MB</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Documents Upload */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📄 Documents
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Upload employee documents (Aadhar, PAN, Education Certificates, etc.)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              {/* Existing Documents */}
              {employee.documents && employee.documents.length > 0 && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                  <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 flex items-center">
                    <FileText className="w-4 h-4 mr-2" />
                    Uploaded Documents ({employee.documents.length})
                  </h4>
                  <div className="space-y-2">
                    {employee.documents.map((doc: any, index: number) => (
                      <div key={index} className="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded-lg border border-blue-100 dark:border-gray-700">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {doc.document_type || doc.type || 'Document'}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {doc.file_name || doc.name || 'Unknown file'}
                            {doc.file_size && ` • ${(doc.file_size / 1024).toFixed(1)} KB`}
                            {doc.uploaded_at && ` • Uploaded: ${new Date(doc.uploaded_at).toLocaleDateString('en-IN')}`}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          {doc.url && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs"
                              onClick={() => window.open(doc.url, '_blank')}
                            >
                              <Download className="w-3 h-3 mr-1" />
                              View
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={async () => {
                              if (confirm(`Delete ${doc.document_type || 'this document'}?`)) {
                                // TODO: API call to delete document
                                console.log('Delete document:', doc.id)
                                // Remove from local state
                                setEmployee(prev => ({
                                  ...prev,
                                  documents: prev.documents.filter((_: any, i: number) => i !== index)
                                }))
                              }
                            }}
                          >
                            <X className="w-3 h-3 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload New Documents */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Upload New Documents</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {/* Aadhar Card */}
                <div>
                  <Label htmlFor="aadharUpload" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Aadhar Card (PDF/Image)
                  </Label>
                  <Input
                    id="aadharUpload"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    onChange={async (e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        console.log('Aadhar file selected:', file.name)
                        await handleDocumentUpload(file, 'AADHAR', 'IDENTITY_PROOF')
                      }
                    }}
                  />
                  <p className="mt-1 text-xs text-gray-500">PDF or Image (Max 5MB)</p>
                  {uploadProgress['AADHAR'] !== undefined && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${uploadProgress['AADHAR']}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-blue-600 mt-1">Uploading... {uploadProgress['AADHAR']}%</p>
                    </div>
                  )}
                </div>

                {/* PAN Card */}
                <div>
                  <Label htmlFor="panUpload" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    PAN Card (PDF/Image)
                  </Label>
                  <Input
                    id="panUpload"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    onChange={async (e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        console.log('PAN file selected:', file.name)
                        await handleDocumentUpload(file, 'PAN', 'TAX_DOCUMENT')
                      }
                    }}
                  />
                  <p className="mt-1 text-xs text-gray-500">PDF or Image (Max 5MB)</p>
                </div>

                {/* Education Certificates */}
                <div>
                  <Label htmlFor="educationUpload" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Education Certificates (PDF)
                  </Label>
                  <Input
                    id="educationUpload"
                    type="file"
                    accept=".pdf"
                    multiple
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    onChange={async (e) => {
                      const files = e.target.files
                      if (files) {
                        console.log('Education certificates selected:', Array.from(files).map(f => f.name))
                        // Upload all files sequentially
                        for (let i = 0; i < files.length; i++) {
                          await handleDocumentUpload(files[i], `EDUCATION_${i + 1}`, 'EDUCATION')
                        }
                      }
                    }}
                  />
                  <p className="mt-1 text-xs text-gray-500">Multiple PDFs allowed (Max 5MB each)</p>
                </div>

                {/* Experience Letters */}
                <div>
                  <Label htmlFor="experienceUpload" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Experience/Relieving Letters (PDF)
                  </Label>
                  <Input
                    id="experienceUpload"
                    type="file"
                    accept=".pdf"
                    multiple
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    onChange={async (e) => {
                      const files = e.target.files
                      if (files) {
                        console.log('Experience letters selected:', Array.from(files).map(f => f.name))
                        // Upload all files sequentially
                        for (let i = 0; i < files.length; i++) {
                          await handleDocumentUpload(files[i], `EXPERIENCE_${i + 1}`, 'EXPERIENCE_LETTER')
                        }
                      }
                    }}
                  />
                  <p className="mt-1 text-xs text-gray-500">Multiple PDFs allowed (Max 5MB each)</p>
                </div>

                {/* Bank Proof (Cancelled Cheque/Passbook) */}
                <div>
                  <Label htmlFor="bankProofUpload" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Bank Proof (Cancelled Cheque/Passbook)
                  </Label>
                  <Input
                    id="bankProofUpload"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    onChange={async (e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        console.log('Bank proof selected:', file.name)
                        await handleDocumentUpload(file, 'BANK_PROOF', 'BANK_DOCUMENT')
                      }
                    }}
                  />
                  <p className="mt-1 text-xs text-gray-500">PDF or Image (Max 5MB)</p>
                </div>

                {/* Other Documents */}
                <div>
                  <Label htmlFor="otherUpload" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Other Documents
                  </Label>
                  <Input
                    id="otherUpload"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    multiple
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                    onChange={async (e) => {
                      const files = e.target.files
                      if (files) {
                        console.log('Other documents selected:', Array.from(files).map(f => f.name))
                        // Upload all files sequentially
                        for (let i = 0; i < files.length; i++) {
                          await handleDocumentUpload(files[i], `OTHER_${i + 1}`, 'OTHER')
                        }
                      }
                    }}
                  />
                  <p className="mt-1 text-xs text-gray-500">Multiple files allowed (Max 5MB each)</p>
                </div>
              </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">📌 Document Upload Guidelines:</h4>
                <ul className="text-xs text-blue-800 dark:text-blue-200 space-y-1 list-disc list-inside">
                  <li>All documents should be clear and readable</li>
                  <li>Maximum file size: 5MB per file</li>
                  <li>Accepted formats: PDF, JPG, PNG</li>
                  <li>Ensure all personal information is visible</li>
                  <li>Documents will be verified by HR team</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center sm:justify-end space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6">
            <Button onClick={handleCancel} variant="outline" className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
