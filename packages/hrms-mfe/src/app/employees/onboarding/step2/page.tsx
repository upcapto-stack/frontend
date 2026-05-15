'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'

const AppLayout = dynamic(
  () => import('@/components/AppLayout').then(m => m.default).catch(() => () => <div />),
  { ssr: false, loading: () => <div className="min-h-screen bg-gray-50 dark:bg-gray-900" /> }
)
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, ArrowRight, Save, Briefcase, Building, DollarSign, Calendar, MapPin, Plus, X, User, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { apiClient } from '@etelios/shared'
import { EmployeeService, DepartmentService } from '@etelios/shared/services/organization'
import { calculateBreakdownFromCTC, getMonthlyBreakdownFromCTC, formatSalaryDisplay } from '@/lib/ctc-calculator'
import { toDeptValue } from '@/lib/dept-utils'
import type { Department, Employee } from '@etelios/shared/services/organization'
import { DatePicker } from '@etelios/shared/components/ui'
import { fetchHrDepartmentsRoot, fetchHrEmployeesResponse, fetchHrStoreById, fetchHrStoresWithParams } from '@/core/api'
import {

  WORK_MODE_LABELS,
  ATTENDANCE_POLICY_LABELS,
  resolveAttendanceDefaultsFromStoreId,
} from '@etelios/shared/utils'

// Parse address string like "area, city, state, 492001" to { city, state, pincode }
function parseAddressToLocation(address: string | undefined): { city: string; state: string; pincode: string } {
  if (!address || typeof address !== 'string') return { city: '', state: '', pincode: '' }
  const parts = address.split(',').map(p => p.trim()).filter(Boolean)
  if (parts.length === 0) return { city: '', state: '', pincode: '' }
  const pincode = parts.length >= 1 && /^\d{6}$/.test(parts[parts.length - 1]) ? parts[parts.length - 1] : ''
  const state = parts.length >= 2 ? parts[parts.length - 2] : ''
  const city = parts.length >= 3 ? parts[parts.length - 3] : (parts[0] || '')
  return { city, state, pincode }
}

// Get city, state, pincode from address (string or object) or from store-like object (address + top-level city/state)
function getLocationFromAddress(address: string | Record<string, unknown> | undefined): { city: string; state: string; pincode: string } {
  if (!address) return { city: '', state: '', pincode: '' }
  if (typeof address === 'string') return parseAddressToLocation(address)
  const obj = address as Record<string, unknown>
  const addr = obj.address as Record<string, unknown> | undefined
  const city = String(obj.city ?? obj.addressCity ?? addr?.city ?? addr?.addressCity ?? '')
  const state = String(obj.state ?? obj.addressState ?? addr?.state ?? addr?.addressState ?? '')
  const pincode = String(obj.pincode ?? obj.zipCode ?? obj.zip ?? addr?.pincode ?? addr?.zipCode ?? addr?.zip ?? '')
  return { city, state, pincode }
}

/** Single source of truth: extract work location from any store API response (list item or GET-by-id). */
function getWorkLocationFromStoreResponse(raw: Record<string, unknown> | null | undefined): { city: string; state: string; pincode: string } {
  if (!raw || typeof raw !== 'object') return { city: '', state: '', pincode: '' }
  const r = raw as Record<string, unknown> & { location?: { address?: unknown; city?: string; state?: string; pincode?: string }; workLocation?: { address?: unknown; city?: string; state?: string; pincode?: string } }
  const addr = raw.address ?? r.location?.address ?? r.workLocation?.address
  const fromAddr = getLocationFromAddress(addr as string | Record<string, unknown> | undefined)
  const city = String(raw.city ?? r.location?.city ?? r.workLocation?.city ?? fromAddr.city ?? '')
  const state = String(raw.state ?? r.location?.state ?? r.workLocation?.state ?? fromAddr.state ?? '')
  const pincode = String(raw.pincode ?? r.location?.pincode ?? r.workLocation?.pincode ?? fromAddr.pincode ?? '')
  return { city, state, pincode }
}

export default function OnboardingStep2Page() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    designation: '',
    department: '',
    role_family: '',
    grade_band: '',
    joining_date: '',
    confirmation_date: '',
    store_id: '',
    selected_store: null as any,
    work_location_city: '',
    work_location_state: '',
    work_location_pincode: '',
    reporting_manager_id: '',
    reporting_manager_name: '', // For manual typing
    selected_manager: null as any,
    employee_status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED',
    category: '',
    base_salary: '',
    annual_ctc: '',
    salary_breakdown: {
      basic: '',
      hra: '',
      special_allowance: '',
      pf_employer: '',
      gratuity: '',
      other_allowances: ''
    },
    target_sales: '',
    pf_applicable: false,
    esic_applicable: false,
    pt_applicable: false,
    tds_applicable: false,
    pan_number: '',
    tax_state: '',
    leave_entitlements: {
      casual_leave: 12,
      sick_leave: 12,
      privilege_leave: 21
    },
    incentive_slabs: [] as Array<{
      name: string
      min_sales: number
      max_sales: number
      incentive_percentage: number
      active: boolean
    }>,
    workMode: 'STORE_BOUND' as 'STORE_BOUND' | 'BACKOFFICE' | 'ROAMING',
    attendancePolicy: 'STRICT_GEOFENCE' as 'STRICT_GEOFENCE' | 'NO_GEOFENCE' | 'FLEXI_SHIFT'
  })
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [stepError, setStepError] = useState('')
  const [departments, setDepartments] = useState<Department[]>([])
  const [departmentOptions, setDepartmentOptions] = useState<string[]>([]) // string-only list for dropdown (never objects)
  const [employees, setEmployees] = useState<Employee[]>([])
  const [eligibleManagers, setEligibleManagers] = useState<Employee[]>([])
  const [suggestedManager, setSuggestedManager] = useState<Employee | null>(null)
  const [loadingData, setLoadingData] = useState(false)
  const [dataFetchError, setDataFetchError] = useState<string | null>(null)
  const [stores, setStores] = useState<Array<{ id: string; name: string; city?: string; state?: string; pincode?: string; address?: string; addressObject?: Record<string, unknown> }>>([])
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch: placeholder must match server on first client render
  useEffect(() => {
    setMounted(true)
  }, [])

  // Default work location for Backoffice / Office (auto-fill when user selects these)
  const DEFAULT_BACKOFFICE_LOCATION = { city: 'Backoffice', state: 'Head Office', pincode: '' }
  const DEFAULT_OFFICE_LOCATION = { city: 'Corporate Office', state: 'Head Office', pincode: '' }

  // Safety net: when store is selected but work location still empty (e.g. GET-by-id failed), fetch store by id and fill
  useEffect(() => {
    const s = formData.selected_store
    if (!s?.id || s.id === 'backoffice' || s.id === 'office' || s.id === 'none') return
    const empty = !formData.work_location_city && !formData.work_location_state && !formData.work_location_pincode
    if (!empty) return

    let cancelled = false
    fetchHrStoreById(String(s.id)).then(storeData => {
      const res = { data: storeData } as any
      if (cancelled) return
      const raw = (res.data?.data ?? res.data) as Record<string, unknown> | undefined
      const { city, state, pincode } = getWorkLocationFromStoreResponse(raw)
      if (!city && !state && !pincode) return
      setFormData(prev => ({
        ...prev,
        work_location_city: city || prev.work_location_city,
        work_location_state: state || prev.work_location_state,
        work_location_pincode: pincode || prev.work_location_pincode,
        selected_store: prev.selected_store ? { ...prev.selected_store, city, state, pincode, address: [city, state, pincode].filter(Boolean).join(', ') } : prev.selected_store
      }))
      setErrors(prev => {
        const next = { ...prev }
        delete next.work_location_city
        delete next.work_location_state
        delete next.work_location_pincode
        return next
      })
    }).catch(() => { /* ignore */ })

    return () => { cancelled = true }
  }, [formData.selected_store?.id, formData.work_location_city, formData.work_location_state, formData.work_location_pincode])

  const fetchStores = useCallback(async () => {
    try {
      const response = ({ data: await fetchHrStoresWithParams({ limit: 200, page: 1 } as any) } as any)
      const result = response.data
      const storesData = Array.isArray(result) ? result : (result?.stores || result?.data || [])

      if (storesData && storesData.length > 0) {
        const transformedStores = storesData.map((store: any) => {
          const rawAddress = store.address || store.location?.address || store.workLocation?.address || ''
          const isAddressObject = rawAddress && typeof rawAddress === 'object' && !Array.isArray(rawAddress)
          // Top-level and nested address keys (backend may use addressCity, addressState, etc.)
          let city = store.city || store.location?.city || store.workLocation?.city
            || (isAddressObject ? (rawAddress.city || rawAddress.addressCity || '') : '')
          let state = store.state || store.location?.state || store.workLocation?.state
            || (isAddressObject ? (rawAddress.state || rawAddress.addressState || '') : '')
          let pincode = store.pincode || store.location?.pincode || store.workLocation?.pincode
            || (isAddressObject ? (rawAddress.pincode || rawAddress.zipCode || rawAddress.zip || '') : '')
          if (!city || !state || !pincode) {
            if (isAddressObject) {
              if (!city) city = rawAddress.city || rawAddress.addressCity || ''
              if (!state) state = rawAddress.state || rawAddress.addressState || ''
              if (!pincode) pincode = rawAddress.pincode || rawAddress.zipCode || rawAddress.zip || ''
            } else if (typeof rawAddress === 'string') {
              const parsed = parseAddressToLocation(rawAddress)
              if (!city) city = parsed.city
              if (!state) state = parsed.state
              if (!pincode) pincode = parsed.pincode
            }
          }
          const streetPart = rawAddress && typeof rawAddress === 'object'
            ? (rawAddress.street || rawAddress.line1 || rawAddress.addressLine1 || '')
            : ''
          const addressString = typeof rawAddress === 'string'
            ? rawAddress
            : (rawAddress && typeof rawAddress === 'object'
              ? [streetPart, city, state, pincode].filter(Boolean).join(', ')
              : '') || [city, state, pincode].filter(Boolean).join(', ')
          return {
            id: String(store.id || store._id || store.storeId || store.code || ''),
            name: store.name || store.storeName || '',
            city,
            state,
            pincode,
            address: addressString,
            addressObject: isAddressObject ? rawAddress : (typeof rawAddress === 'string' ? undefined : undefined)
          }
        }).filter((s: any) => s.id && s.name)

        setStores(transformedStores)
        console.log('✅ Fetched stores from API:', transformedStores.length)
      } else {
        console.warn('⚠️ No stores data in response, using empty list')
        setStores([])
      }
    } catch (error) {
      console.error('Error fetching stores:', error)
      setStores([])
    }
  }, [])

  const fetchDepartments = useCallback(async () => {
    setLoadingData(true)
    setDataFetchError(null)
    const timeoutMs = 15000
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Departments request timed out')), timeoutMs)
    )
    try {
      const response = await Promise.race([
        ({ data: await fetchHrDepartmentsRoot() } as any),
        timeoutPromise
      ])
      const result = response.data
      const raw = Array.isArray(result) ? result : (Array.isArray(result?.data) ? result.data : [])
      const depts: Department[] = Array.isArray(raw) ? raw : []
      setDepartments(depts)
      const opts: string[] = []
      for (let i = 0; i < depts.length; i++) {
        const s = String(toDeptValue((depts as any)[i]) || '').trim()
        if (s) opts.push(s)
      }
      setDepartmentOptions(opts)
    } catch (err: any) {
      console.error('Error fetching departments:', err)
      setDataFetchError(err?.message || 'Failed to load departments')
      setDepartmentOptions([])
    } finally {
      setLoadingData(false)
    }
  }, [])

  const fetchEmployees = useCallback(async () => {
    try {
      // Optimized: Use pagination with reasonable limit for dropdown
      // Fetch first page with 200 records (enough for dropdown selection)
      // If more needed, can implement search/filter in dropdown
      const response = ({ data: await fetchHrEmployeesResponse({ status: 'ACTIVE', limit: 200, page: 1 } as any) } as any)
      const result = response.data
      const emps: Employee[] = Array.isArray(result) ? result : (result?.employees || result?.data || [])
      setEmployees(emps)
    } catch (err) {
      console.error('Error fetching employees:', err)
      setEmployees([])
    }
  }, [])

  // Fetch departments, employees, and stores once on mount (empty deps = run only once, no loop)
  useEffect(() => {
    fetchDepartments()
    fetchEmployees()
    fetchStores()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional: run only on mount to avoid request loop
  }, [])

  const updateEligibleManagers = useCallback(() => {
    const deptStr = toDeptValue(formData.department)
    if (!deptStr) {
      setEligibleManagers([])
      return
    }

    // Find department by name or ID
    const department = departments.find(
      dept => dept.name === deptStr || dept.id === deptStr || dept.code === deptStr || toDeptValue(dept) === deptStr
    )

    if (department) {
      // Try using EmployeeService first
      const managers = EmployeeService.getEligibleReportingManagers(
        department.id,
        null, // No employeeId yet (new employee)
        employees
      )

      // If no managers found, try fallback matching
      if (managers.length === 0) {
        console.warn('⚠️ No managers found using EmployeeService, trying fallback matching')

        // Fallback: Match by department name, code, or ID
        const fallbackManagers = employees.filter(emp => {
          const isActive = emp.status === 'ACTIVE' || !emp.status
          const matchesDepartment =
            emp.departmentId === department.id ||
            emp.departmentId === department.name ||
            emp.departmentId === department.code ||
            (emp.department && (
              emp.department.id === department.id ||
              emp.department.name === department.name ||
              emp.department.code === department.code ||
              toDeptValue(emp.department) === deptStr
            )) ||
            (typeof emp.department === 'string' && emp.department === deptStr)

          return isActive && matchesDepartment
        })

        if (fallbackManagers.length > 0) {
          console.log('✅ Found managers using fallback matching:', fallbackManagers.length)
          setEligibleManagers(fallbackManagers)
          return
        }
      }

      setEligibleManagers(managers)
    } else {
      // Fallback: filter by department name (when department object not found)
      console.warn('⚠️ Department object not found, using fallback matching by name')
      const managers = employees.filter(emp => {
        const isActive = emp.status === 'ACTIVE' || !emp.status
        const matchesDepartment =
          emp.departmentId === deptStr ||
          (emp.department && toDeptValue(emp.department) === deptStr) ||
          (typeof emp.department === 'string' && emp.department === deptStr)

        return isActive && matchesDepartment
      })

      console.log('✅ Found managers using fallback (no department object):', managers.length)
      setEligibleManagers(managers)
    }
  }, [formData.department, departments, employees])

  const suggestDepartmentManager = useCallback(() => {
    const deptStr = toDeptValue(formData.department)
    if (!deptStr) {
      setSuggestedManager(null)
      return
    }

    const department = departments.find(
      dept => dept.name === deptStr || dept.id === deptStr || dept.code === deptStr || toDeptValue(dept) === deptStr
    )

    if (department) {
      const suggested = EmployeeService.getSuggestedReportingManager(
        department.id,
        departments,
        employees
      )
      setSuggestedManager(suggested)

      // Auto-select suggested manager if available; never store object in reporting_manager_name
      if (suggested && !formData.reporting_manager_id) {
        const rawName = (suggested as { name?: unknown }).name
        const nameStr = typeof rawName === 'string' ? rawName : (typeof rawName === 'object' && rawName !== null && 'en' in (rawName as object) ? String((rawName as { en?: string }).en ?? '') : '') || (suggested as { fullName?: string }).fullName || `${(suggested as { firstName?: string }).firstName || ''} ${(suggested as { lastName?: string }).lastName || ''}`.trim() || String(rawName ?? '')
        setFormData(prev => ({
          ...prev,
          reporting_manager_id: suggested.id,
          reporting_manager_name: nameStr,
        }))
      }
    }
  }, [formData.department, formData.reporting_manager_id, departments, employees])

  // Update eligible managers when department or employees change
  useEffect(() => {
    if (formData.department) {
      updateEligibleManagers()
      suggestDepartmentManager()
    } else {
      setEligibleManagers([])
      setSuggestedManager(null)
    }
  }, [formData.department, employees, departments, updateEligibleManagers, suggestDepartmentManager])

  useEffect(() => {
    // Load saved data - never put department object in formData (would cause "Objects are not valid as a React child")
    const savedData = localStorage.getItem('onboarding-data')
    if (savedData) {
      try {
        const data = JSON.parse(savedData)
        if (data.workDetails) {
          const work = data.workDetails as Record<string, unknown>
          const { department: _dept, role_family: _rf, ...workRest } = work
          const departmentStr = toDeptValue(_dept as string | { id?: string; _id?: string; name?: string; code?: string } | null | undefined) || ''
          const roleFamilyStr = toDeptValue(_rf as string | { id?: string; name?: string; code?: string } | null | undefined) || ''
          const wmU = String(work.workMode ?? '').toUpperCase()
          const wm: 'STORE_BOUND' | 'BACKOFFICE' | 'ROAMING' =
            wmU === 'STORE_BOUND' || wmU === 'BACKOFFICE' || wmU === 'ROAMING' ? (wmU as typeof wm) : 'STORE_BOUND'
          const apU = String(work.attendancePolicy ?? '').toUpperCase()
          const ap: 'STRICT_GEOFENCE' | 'NO_GEOFENCE' | 'FLEXI_SHIFT' =
            apU === 'STRICT_GEOFENCE' || apU === 'NO_GEOFENCE' || apU === 'FLEXI_SHIFT' ? (apU as typeof ap) : 'STRICT_GEOFENCE'
          setFormData(prev => ({
            ...prev,
            ...workRest,
            department: departmentStr,
            role_family: roleFamilyStr,
            workMode: wm as typeof prev.workMode,
            attendancePolicy: ap as typeof prev.attendancePolicy
          }))
        }
      } catch (e) {
        console.error('Error loading saved data:', e)
      }
    }
  }, [])

  useEffect(() => {
    // Auto-calculate confirmation date (6 months from joining date)
    if (formData.joining_date) {
      const joiningDate = new Date(formData.joining_date)
      const confirmationDate = new Date(joiningDate)
      confirmationDate.setMonth(confirmationDate.getMonth() + 6)
      setFormData(prev => ({
        ...prev,
        confirmation_date: confirmationDate.toISOString().split('T')[0]
      }))
    }
  }, [formData.joining_date])

  // Auto-fill salary breakdown when annual_ctc is set (including on load from draft)
  useEffect(() => {
    const numCtc = parseFloat(String(formData.annual_ctc).trim())
    if (!Number.isFinite(numCtc) || numCtc <= 0) return
    const breakdown = calculateBreakdownFromCTC(numCtc)
    if (!breakdown) return
    setFormData(prev => ({
      ...prev,
      base_salary: formatSalaryDisplay(breakdown.grossMonthly, 2),
      salary_breakdown: {
        basic: formatSalaryDisplay(breakdown.basicAnnual),
        hra: formatSalaryDisplay(breakdown.hraAnnual),
        special_allowance: formatSalaryDisplay(breakdown.specialAllowanceAnnual),
        pf_employer: formatSalaryDisplay(breakdown.pfEmployerAnnual),
        gratuity: formatSalaryDisplay(breakdown.gratuityAnnual),
        other_allowances: formatSalaryDisplay(breakdown.otherAllowancesAnnual)
      }
    }))
  }, [formData.annual_ctc])

  const handleInputChange = (field: string, value: any) => {
    if (field === 'department') {
      const str = String(toDeptValue(value) || '')
      setFormData(prev => ({ ...prev, department: str }))
      setErrors(prev => { const next = { ...prev }; delete next.department; return next })
      return
    }
    if (field === 'role_family') {
      const str = String(toDeptValue(value) || (value ?? ''))
      setFormData(prev => ({ ...prev, role_family: str }))
      setErrors(prev => { const next = { ...prev }; delete next.role_family; return next })
      return
    }
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev] as any,
          [child]: value
        }
      }))
    } else if (field === 'annual_ctc') {
      const numCtc = typeof value === 'string' ? parseFloat(value) : value
      const breakdown = Number.isFinite(numCtc) && numCtc > 0 ? calculateBreakdownFromCTC(numCtc) : null
      setFormData(prev => ({
        ...prev,
        annual_ctc: value,
        ...(breakdown
          ? {
            base_salary: formatSalaryDisplay(breakdown.grossMonthly, 2),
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
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleStoreSelect = async (value: string) => {
    // Handle special cases: Backoffice and Office — auto-fill work location as per type
    if (value === 'backoffice' || value === 'office') {
      const defaults = value === 'backoffice' ? DEFAULT_BACKOFFICE_LOCATION : DEFAULT_OFFICE_LOCATION
      const { workMode, attendancePolicy } = resolveAttendanceDefaultsFromStoreId(value)
      setFormData(prev => ({
        ...prev,
        store_id: value,
        workMode,
        attendancePolicy,
        selected_store: {
          id: value,
          name: value === 'backoffice' ? 'Backoffice' : 'Office',
          address: '',
          city: defaults.city,
          state: defaults.state,
          pincode: defaults.pincode
        },
        work_location_city: defaults.city,
        work_location_state: defaults.state,
        work_location_pincode: defaults.pincode
      }))
      return
    }

    // Handle "None" option (no store)
    if (value === 'none') {
      const { workMode, attendancePolicy } = resolveAttendanceDefaultsFromStoreId('')
      setFormData(prev => ({
        ...prev,
        store_id: '',
        workMode,
        attendancePolicy,
        selected_store: null,
        work_location_city: '',
        work_location_state: '',
        work_location_pincode: ''
      }))
      return
    }

    // Permanent fix: work location always from GET-by-id (single source of truth), not from list API
    const valueStr = String(value)
    const store = stores.find(s => s.id === valueStr || s.id === value)
    if (store) {
      let city = ''
      let state = ''
      let pincode = ''

      if (store.id) {
        try {
          const res = ({ data: await fetchHrStoreById(String(store.id) as any) } as any)
          const raw = (res.data?.data ?? res.data) as Record<string, unknown> | undefined
          const loc = getWorkLocationFromStoreResponse(raw)
          city = loc.city
          state = loc.state
          pincode = loc.pincode
        } catch (e) {
          console.warn('Store-by-id fetch failed, using list data as fallback:', e)
          const listLoc = getWorkLocationFromStoreResponse(store as unknown as Record<string, unknown>)
          city = store.city ?? listLoc.city
          state = store.state ?? listLoc.state
          pincode = store.pincode ?? listLoc.pincode
        }
      }

      const addressStr = store.address || [city, state, pincode].filter(Boolean).join(', ')
      const { workMode, attendancePolicy } = resolveAttendanceDefaultsFromStoreId(valueStr)
      setFormData(prev => ({
        ...prev,
        store_id: valueStr,
        workMode,
        attendancePolicy,
        selected_store: {
          id: store.id,
          name: store.name,
          city,
          state,
          pincode,
          address: addressStr
        },
        work_location_city: city,
        work_location_state: state,
        work_location_pincode: pincode
      }))
      setErrors(prev => {
        const next = { ...prev }
        delete next.work_location_city
        delete next.work_location_state
        delete next.work_location_pincode
        return next
      })
    }
  }

  const handleManagerSelect = (managerId: string) => {
    if (!managerId || managerId === 'none' || managerId === 'loading') {
      setFormData(prev => ({
        ...prev,
        reporting_manager_id: '',
        reporting_manager_name: '',
        selected_manager: null
      }))
      return
    }

    // Try to find manager in eligibleManagers first, then in all employees
    let manager = eligibleManagers.find(emp => emp.id === managerId || emp.employeeId === managerId)
    if (!manager) {
      manager = employees.find(emp => emp.id === managerId || emp.employeeId === managerId)
    }

    if (manager) {
      const managerName = manager.name || manager.fullName || `${manager.firstName || ''} ${manager.lastName || ''}`.trim()
      setFormData(prev => ({
        ...prev,
        reporting_manager_id: managerId,
        reporting_manager_name: managerName,
        selected_manager: manager
      }))
      console.log('✅ Selected reporting manager:', { id: managerId, name: managerName })
    } else {
      console.warn('⚠️ Manager not found:', managerId, { eligibleCount: eligibleManagers.length, totalCount: employees.length })
    }
  }

  const addIncentiveSlab = () => {
    setFormData(prev => ({
      ...prev,
      incentive_slabs: [
        ...prev.incentive_slabs,
        {
          name: '',
          min_sales: 0,
          max_sales: 0,
          incentive_percentage: 0,
          active: true
        }
      ]
    }))
  }

  const removeIncentiveSlab = (index: number) => {
    setFormData(prev => ({
      ...prev,
      incentive_slabs: prev.incentive_slabs.filter((_, i) => i !== index)
    }))
  }

  const updateIncentiveSlab = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      incentive_slabs: prev.incentive_slabs.map((slab, i) =>
        i === index ? { ...slab, [field]: value } : slab
      )
    }))
  }

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.designation || !formData.designation.trim()) {
      newErrors.designation = 'Designation is required'
    }
    if (!formData.department) newErrors.department = 'Department is required'
    if (!formData.role_family) newErrors.role_family = 'Role Family is required'
    if (!formData.joining_date) newErrors.joining_date = 'Joining Date is required'
    // Store is optional - backoffice/office employees may not have a store
    // Reporting Manager is optional (top-level employees like CEO, Directors may not have one)
    if (!formData.work_location_city) newErrors.work_location_city = 'Work Location City is required'
    if (!formData.work_location_state) newErrors.work_location_state = 'Work Location State is required'
    if (!formData.work_location_pincode) newErrors.work_location_pincode = 'Work Location Pincode is required'
    if (!formData.employee_status) newErrors.employee_status = 'Employee Status is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    setStepError('')
    try {
      const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
      savedData.workDetails = {
        ...formData,
        department: toDeptValue(formData.department) || '',
        role_family: toDeptValue(formData.role_family as string | { id?: string; name?: string; code?: string } | null | undefined) || ''
      }
      localStorage.setItem('onboarding-data', JSON.stringify(savedData))
    } catch (error) {
      console.error('Error saving draft:', error)
      setStepError('Draft save failed')
    } finally {
      setIsSaving(false)
    }
  }

  const handleNext = () => {
    if (!validateForm()) {
      return
    }

    const savedData = JSON.parse(localStorage.getItem('onboarding-data') || '{}')
    savedData.workDetails = {
      ...formData,
      department: toDeptValue(formData.department) || '',
      role_family: toDeptValue(formData.role_family as string | { id?: string; name?: string; code?: string } | null | undefined) || ''
    }
    localStorage.setItem('onboarding-data', JSON.stringify(savedData))

    router.push('/employees/onboarding/step3')
  }

  const progress = (() => {
    const required = ['designation', 'department', 'role_family', 'joining_date',
      'work_location_city', 'work_location_state', 'employee_status']
    // store_id and reporting_manager_id are optional, so not included in required fields
    const filled = required.filter(field => formData[field as keyof typeof formData])
    return Math.round((filled.length / required.length) * 100)
  })()

  // Department dropdown: always string (never object) to avoid "Objects are not valid as a React child"
  const departmentSelectValue = String(toDeptValue(formData.department) || '')
  const roleFamilyValue = String(toDeptValue(formData.role_family as string | { id?: string; name?: string; code?: string } | null | undefined) || '')
  const categories = ['SALES', 'BACKEND', 'LAB', 'HR', 'MANAGEMENT', 'TECH']

  // Common grade bands for suggestions (different companies use different structures)
  const gradeBands = [
    // Alphabetical bands
    'A', 'B', 'C', 'D', 'E', 'F',
    // Manager bands
    'M1', 'M2', 'M3', 'M4', 'M5',
    // Executive bands
    'E1', 'E2', 'E3', 'E4', 'E5',
    // Senior bands
    'S1', 'S2', 'S3', 'S4', 'S5',
    // Junior bands
    'J1', 'J2', 'J3',
    // Level bands
    'L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7',
    // Grade bands
    'G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7',
    // Band combinations
    'Band A', 'Band B', 'Band C', 'Band D',
    'Band 1', 'Band 2', 'Band 3', 'Band 4', 'Band 5',
    // Other common formats
    'P1', 'P2', 'P3', 'P4', 'P5', // Professional bands
    'T1', 'T2', 'T3', 'T4', 'T5'  // Technical bands
  ]

  // Common designations for dropdown
  const designations = [
    // Management & Leadership
    'CEO', 'COO', 'CFO', 'CTO', 'Director',
    'General Manager', 'Regional Manager', 'Area Manager',
    'Sales Head', 'HR Head', 'Finance Head', 'Operations Head',

    // Manager Roles
    'Area Sales Manager (ASM)', 'ASM', 'Sales Manager', 'Store Manager',
    'HR Manager', 'Finance Manager', 'Operations Manager', 'Warehouse Manager',
    'Regional Sales Manager', 'Territory Manager',

    // Supervisory Roles
    'Team Lead', 'Supervisor', 'Senior Supervisor',

    // Sales Roles
    'Sales Executive', 'Senior Sales Executive', 'Sales Associate',
    'Sales Representative', 'Business Development Executive',

    // HR Roles
    'HR Executive', 'HR Associate', 'HR Coordinator', 'Recruiter',

    // Finance Roles
    'Finance Executive', 'Accountant', 'Senior Accountant', 'Finance Analyst',

    // Operations Roles
    'Operations Executive', 'Operations Associate',

    // Technical Roles
    'Software Engineer', 'Senior Software Engineer', 'Tech Lead',
    'System Administrator', 'IT Support',

    // Store Roles
    'Store Executive', 'Store Associate', 'Cashier', 'Optometrist',
    'Lab Technician', 'Fitting Technician', 'Delivery Executive',

    // Other Common Roles
    'Executive', 'Associate', 'Coordinator', 'Assistant', 'Trainee'
  ]
  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ]

  // Single string for department everywhere (never render object)
  const departmentStr = toDeptValue(formData.department)

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <Link href="/employees/onboarding/step1">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Step 2: Work Details</h1>
            {stepError && (
              <div className="bg-red-50 border border-red-200 rounded p-3 text-red-700 text-sm mb-4">
                {stepError}
              </div>
            )}
            <p className="text-gray-600 dark:text-gray-400">Enter employment information and work location</p>
            {dataFetchError && (
              <div className="mt-4 p-4 bg-red-50 text-red-700 border border-red-200 rounded-md">
                <p className="font-semibold flex items-center">
                  <X className="w-5 h-5 mr-2" />
                  Backend Connection Error
                </p>
                <p className="text-sm mt-1">
                  Could not load drop-down lists: {dataFetchError}. Please ensure the backend is running and reachable.
                </p>
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <Card className="mb-6 border-gray-200 dark:border-gray-700">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-900 dark:text-gray-100 font-medium">Step 2 Progress</span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {/* Work Information */}
            <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-gray-100">Work Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="designation" className="text-gray-900 dark:text-gray-100">
                      Designation <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="designation"
                        list="designation-suggestions"
                        value={formData.designation}
                        onChange={(e) => handleInputChange('designation', e.target.value)}
                        className={errors.designation ? 'border-red-500 dark:border-red-400' : ''}
                        placeholder="Type designation (e.g., Sales Manager, ASM, Store Executive)"
                      />
                      <datalist id="designation-suggestions">
                        {designations.map((desig) => (
                          <option key={desig} value={desig} />
                        ))}
                      </datalist>
                    </div>
                    {errors.designation && <p className="text-sm text-red-500 dark:text-red-400">{errors.designation}</p>}
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Type your designation manually or select from suggestions. Different companies use different designations.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department" className="text-gray-900 dark:text-gray-100">
                      Department <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    {/* Native select to avoid Radix ever receiving/rendering department object (id, _id, name, code) */}
                    <select
                      id="department"
                      value={departmentSelectValue}
                      onChange={(e) => {
                        const str = e.target.value
                        handleInputChange('department', str)
                        handleInputChange('reporting_manager_id', '')
                        handleInputChange('reporting_manager_name', '')
                      }}
                      disabled={loadingData}
                      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.department ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'}`}
                    >
                      <option value="">
                        {!mounted ? 'Select Department' : loadingData ? 'Loading departments...' : departmentOptions.length === 0 ? 'No departments from backend' : 'Select Department'}
                      </option>
                      {departmentOptions.map((item, idx) => {
                        const label = typeof item === 'string' ? item : String(toDeptValue(item as any) || '')
                        return <option key={idx} value={label}>{label}</option>
                      })}
                    </select>
                    {errors.department && <p className="text-sm text-red-500 dark:text-red-400">{errors.department}</p>}
                    {mounted && loadingData && (
                      <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center">
                        <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                        Loading departments...
                      </p>
                    )}
                    {mounted && !loadingData && dataFetchError && (
                      <p className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-2 flex-wrap">
                        <span>{dataFetchError}</span>
                        <Button type="button" variant="outline" size="sm" onClick={() => fetchDepartments()}>
                          Retry
                        </Button>
                      </p>
                    )}
                    {mounted && !loadingData && !dataFetchError && departmentOptions.length === 0 && (
                      <p className="text-xs text-amber-600 dark:text-amber-400">Departments are loaded from backend. None found—add departments in settings or check API.</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role_family" className="text-gray-900 dark:text-gray-100">
                      Role Family <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <select
                      id="role_family"
                      value={roleFamilyValue}
                      onChange={(e) => handleInputChange('role_family', e.target.value)}
                      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.role_family ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'}`}
                    >
                      <option value="">Select Role Family</option>
                      {departmentOptions.map((item, idx) => {
                        const label = typeof item === 'string' ? item : String(toDeptValue(item as any) || '')
                        return <option key={`rf-${idx}`} value={label}>{label}</option>
                      })}
                    </select>
                    {errors.role_family && <p className="text-sm text-red-500 dark:text-red-400">{errors.role_family}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="grade_band" className="text-gray-900 dark:text-gray-100">
                      Grade Band <span className="text-gray-600 dark:text-gray-400 text-xs">(Optional)</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="grade_band"
                        list="grade-band-suggestions"
                        value={formData.grade_band}
                        onChange={(e) => handleInputChange('grade_band', e.target.value)}
                        placeholder="Type grade band (e.g., M1, E2, Band A, L3) or select from suggestions"
                      />
                      <datalist id="grade-band-suggestions">
                        {gradeBands.map((band) => (
                          <option key={band} value={band} />
                        ))}
                      </datalist>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Enter grade band manually. Different companies use different band structures (M1-M5, E1-E5, A-D, L1-L7, etc.)
                    </p>
                  </div>

                  <DatePicker
                    label="Joining Date"
                    value={formData.joining_date}
                    onChange={(value) => handleInputChange('joining_date', value)}
                    required
                    error={errors.joining_date}
                    className="w-full"
                  />

                  <DatePicker
                    label="Confirmation Date"
                    value={formData.confirmation_date}
                    onChange={(value) => handleInputChange('confirmation_date', value)}
                    disabled
                    className="w-full"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400">Auto-calculated: 6 months from joining date</p>
                </div>

                {/* Store Selection - Optional */}
                <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="space-y-2">
                    <Label className="text-gray-900 dark:text-gray-100">
                      Work Location Type <span className="text-gray-600 dark:text-gray-400 text-xs">(Optional)</span>
                    </Label>
                    <Select
                      value={formData.store_id || 'none'}
                      onValueChange={handleStoreSelect}
                    >
                      <SelectTrigger className={errors.store_id ? 'border-red-500 dark:border-red-400' : ''}>
                        <SelectValue placeholder="Select work location type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None (Manual Entry)</SelectItem>
                        <SelectItem value="backoffice">Backoffice</SelectItem>
                        <SelectItem value="office">Office</SelectItem>
                        {stores.length > 0 ? (
                          stores.map((store) => (
                            <SelectItem key={store.id} value={store.id}>
                              {store.name} {store.city ? `- ${store.city}` : ''}
                            </SelectItem>
                          ))
                        ) : (
                          <SelectItem value="loading" disabled>Loading stores...</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                    {errors.store_id && <p className="text-sm text-red-500 dark:text-red-400">{errors.store_id}</p>}
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Select store for store employees, or "Backoffice"/"Office" for non-store employees. Select "None" to enter work location manually.
                    </p>
                  </div>

                  {formData.selected_store && formData.selected_store.id !== 'none' && (
                    <Card className="bg-gray-50 dark:bg-gray-800 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <p className="font-semibold text-gray-900 dark:text-gray-100">
                            {formData.selected_store.id === 'backoffice' || formData.selected_store.id === 'office'
                              ? `Location Type: ${formData.selected_store.name}`
                              : `Store: ${formData.selected_store.name}`}
                          </p>
                          {formData.selected_store.address && (
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Address: {(() => {
                                const addr = formData.selected_store.address
                                if (!addr) return 'N/A'
                                if (typeof addr === 'string') return addr
                                if (typeof addr === 'object') {
                                  const parts = [addr.street, addr.city, addr.state, addr.zipCode].filter(Boolean)
                                  return parts.length > 0 ? parts.join(', ') : 'N/A'
                                }
                                return 'N/A'
                              })()}
                            </p>
                          )}
                          {(formData.selected_store.id === 'backoffice' || formData.selected_store.id === 'office') && (
                            <p className="text-xs text-gray-600 dark:text-gray-400">Work location below is auto-filled as per type; you can edit if needed.</p>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setFormData(prev => ({ ...prev, store_id: '', selected_store: null }))}
                          >
                            Change Location
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="work_location_city" className="text-gray-900 dark:text-gray-100">
                        Work Location City <span className="text-red-500 dark:text-red-400">*</span>
                      </Label>
                      <Input
                        id="work_location_city"
                        value={formData.work_location_city}
                        onChange={(e) => handleInputChange('work_location_city', e.target.value)}
                        className={errors.work_location_city ? 'border-red-500 dark:border-red-400' : ''}
                        disabled={!!formData.selected_store && formData.selected_store.id !== 'backoffice' && formData.selected_store.id !== 'office' && formData.selected_store.id !== 'none'}
                      />
                      {errors.work_location_city && <p className="text-sm text-red-500 dark:text-red-400">{errors.work_location_city}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="work_location_state" className="text-gray-900 dark:text-gray-100">
                        Work Location State <span className="text-red-500 dark:text-red-400">*</span>
                      </Label>
                      <Input
                        id="work_location_state"
                        value={formData.work_location_state}
                        onChange={(e) => handleInputChange('work_location_state', e.target.value)}
                        className={errors.work_location_state ? 'border-red-500 dark:border-red-400' : ''}
                        disabled={!!formData.selected_store && formData.selected_store.id !== 'backoffice' && formData.selected_store.id !== 'office' && formData.selected_store.id !== 'none'}
                      />
                      {errors.work_location_state && <p className="text-sm text-red-500 dark:text-red-400">{errors.work_location_state}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="work_location_pincode" className="text-gray-900 dark:text-gray-100">
                        Work Location Pincode <span className="text-red-500 dark:text-red-400">*</span>
                      </Label>
                      <Input
                        id="work_location_pincode"
                        value={formData.work_location_pincode}
                        onChange={(e) => handleInputChange('work_location_pincode', e.target.value)}
                        className={errors.work_location_pincode ? 'border-red-500 dark:border-red-400' : ''}
                        disabled={!!formData.selected_store && formData.selected_store.id !== 'backoffice' && formData.selected_store.id !== 'office' && formData.selected_store.id !== 'none'}
                      />
                      {errors.work_location_pincode && <p className="text-sm text-red-500 dark:text-red-400">{errors.work_location_pincode}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700 mt-4">
                    <div className="space-y-2">
                      <Label className="text-gray-900 dark:text-gray-100">Work mode</Label>
                      <Select
                        value={formData.workMode}
                        onValueChange={(v) => handleInputChange('workMode', v)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select work mode" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="STORE_BOUND">{WORK_MODE_LABELS.STORE_BOUND}</SelectItem>
                          <SelectItem value="BACKOFFICE">{WORK_MODE_LABELS.BACKOFFICE}</SelectItem>
                          <SelectItem value="ROAMING">{WORK_MODE_LABELS.ROAMING}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-gray-900 dark:text-gray-100">Attendance policy</Label>
                      <Select
                        value={formData.attendancePolicy}
                        onValueChange={(v) => handleInputChange('attendancePolicy', v)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select policy" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="STRICT_GEOFENCE">{ATTENDANCE_POLICY_LABELS.STRICT_GEOFENCE}</SelectItem>
                          <SelectItem value="NO_GEOFENCE">{ATTENDANCE_POLICY_LABELS.NO_GEOFENCE}</SelectItem>
                          <SelectItem value="FLEXI_SHIFT">{ATTENDANCE_POLICY_LABELS.FLEXI_SHIFT}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 md:col-span-2">
                      Choosing Backoffice or Office above auto-sets backoffice + no geofence (HR defaults). A real store defaults to store-bound + strict geofence. For management-style flexibility, prefer BACKOFFICE or ROAMING with NO_GEOFENCE — FLEXI_SHIFT alone does not disable store binding in attendance rules.
                    </p>
                  </div>
                </div>

                {/* Reporting Manager - Optional (native select to avoid ever rendering department object) */}
                <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="space-y-2">
                    <Label htmlFor="reporting_manager_id" className="text-gray-900 dark:text-gray-100">
                      Reporting Manager <span className="text-gray-600 dark:text-gray-400 text-xs">(Optional)</span>
                    </Label>
                    {(() => {
                      const managerOptions: { value: string; label: string }[] = []
                      if (!departmentStr) {
                        managerOptions.push({ value: '', label: 'Select department first' })
                      } else if (eligibleManagers.length === 0) {
                        managerOptions.push({ value: '', label: 'No employees available in this department' })
                      } else {
                        managerOptions.push({ value: 'none', label: 'None (Top-level employee)' })
                        if (suggestedManager && (suggestedManager.id || suggestedManager.employeeId)) {
                          const sid = String(suggestedManager.id || suggestedManager.employeeId)
                          const sname = String(suggestedManager.name || suggestedManager.fullName || `${suggestedManager.firstName || ''} ${suggestedManager.lastName || ''}`.trim() || 'Unknown')
                          managerOptions.push({ value: sid, label: `${sname} (Suggested)` })
                        }
                        eligibleManagers
                          .filter(emp => {
                            const eid = emp.id || emp.employeeId
                            const sid = suggestedManager?.id || suggestedManager?.employeeId
                            return !suggestedManager || eid !== sid
                          })
                          .forEach(manager => {
                            const mid = manager.id || manager.employeeId
                            if (!mid) return
                            const mname = String(manager.name || manager.fullName || `${manager.firstName || ''} ${manager.lastName || ''}`.trim() || 'Unknown')
                            managerOptions.push({ value: String(mid), label: mname })
                          })
                      }
                      const reportingManagerValue = !departmentStr || eligibleManagers.length === 0 ? '' : (formData.reporting_manager_id || 'none')
                      return (
                        <select
                          id="reporting_manager_id"
                          value={reportingManagerValue}
                          onChange={(e) => handleManagerSelect(e.target.value)}
                          disabled={!departmentStr}
                          className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.reporting_manager_id ? 'border-red-500 dark:border-red-400' : ''}`}
                        >
                          {managerOptions.map((opt, idx) => (
                            <option key={idx} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      )
                    })()}
                    {errors.reporting_manager_id && <p className="text-sm text-red-500 dark:text-red-400">{errors.reporting_manager_id}</p>}
                    {suggestedManager && !formData.reporting_manager_id && (
                      <p className="text-xs text-blue-600 dark:text-blue-400 flex items-center">
                        💡 Suggested: {String(suggestedManager.name || suggestedManager.fullName || '')} (Department Manager)
                      </p>
                    )}
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Select a reporting manager from the same department. Leave empty for top-level employees (CEO, Directors, etc.)
                    </p>
                  </div>
                </div>

                {/* Employee Status */}
                <div className="space-y-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Label className="text-gray-900 dark:text-gray-100">
                    Employee Status <span className="text-red-500 dark:text-red-400">*</span>
                  </Label>
                  <div className="flex flex-wrap gap-4">
                    {(['ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED'] as const).map((status) => (
                      <label key={status} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="employee_status"
                          value={status}
                          checked={formData.employee_status === status}
                          onChange={(e) => handleInputChange('employee_status', e.target.value)}
                          className="w-4 h-4 text-blue-600 dark:text-blue-400"
                        />
                        <span className="text-sm text-gray-900 dark:text-gray-100">{status}</span>
                      </label>
                    ))}
                  </div>
                  {errors.employee_status && <p className="text-sm text-red-500 dark:text-red-400">{errors.employee_status}</p>}
                </div>
              </CardContent>
            </Card>

            {/* Salary & Compensation (for all employees) */}
            <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900 dark:text-gray-100">Salary & Compensation</CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-gray-400">
                  Annual CTC and salary breakdown details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Annual CTC */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-900 dark:text-gray-100">
                      Annual CTC (Cost to Company) <span className="text-red-500 dark:text-red-400">*</span>
                    </Label>
                    <div className="flex gap-2">
                      <span className="self-center text-gray-600 dark:text-gray-400">₹</span>
                      <Input
                        type="number"
                        value={formData.annual_ctc}
                        onChange={(e) => handleInputChange('annual_ctc', e.target.value)}
                        placeholder="Enter annual CTC"
                        className="flex-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-gray-900 dark:text-gray-100">Monthly Gross Salary</Label>
                    <div className="flex gap-2">
                      <span className="self-center text-gray-600 dark:text-gray-400">₹</span>
                      <Input
                        type="text"
                        value={formData.base_salary || (formData.annual_ctc ? (parseFloat(formData.annual_ctc) / 12).toFixed(2) : '')}
                        disabled
                        className="flex-1 bg-gray-50 dark:bg-gray-800 dark:bg-gray-800"
                      />
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Auto-calculated from CTC (enter CTC above)</p>
                  </div>
                </div>

                {/* Pura breakdown formula se (read-only) */}
                {formData.annual_ctc && getMonthlyBreakdownFromCTC(parseFloat(formData.annual_ctc)) && (
                  <Card className="bg-gray-50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700">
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
                        const b = getMonthlyBreakdownFromCTC(parseFloat(formData.annual_ctc))!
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
                  <Label className="text-gray-900 dark:text-gray-100 font-semibold">Salary Breakdown (Annual)</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Basic Salary</Label>
                      <div className="flex gap-2">
                        <span className="self-center text-gray-600 dark:text-gray-400">₹</span>
                        <Input
                          type="number"
                          value={formData.salary_breakdown.basic}
                          onChange={(e) => handleInputChange('salary_breakdown.basic', e.target.value)}
                          placeholder="Enter basic"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600 dark:text-gray-400">House Rent Allowance</Label>
                      <div className="flex gap-2">
                        <span className="self-center text-gray-600 dark:text-gray-400">₹</span>
                        <Input
                          type="number"
                          value={formData.salary_breakdown.hra}
                          onChange={(e) => handleInputChange('salary_breakdown.hra', e.target.value)}
                          placeholder="Enter HRA"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Special Allowance</Label>
                      <div className="flex gap-2">
                        <span className="self-center text-gray-600 dark:text-gray-400">₹</span>
                        <Input
                          type="number"
                          value={formData.salary_breakdown.special_allowance}
                          onChange={(e) => handleInputChange('salary_breakdown.special_allowance', e.target.value)}
                          placeholder="Enter allowance"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600 dark:text-gray-400">PF Employer Contribution</Label>
                      <div className="flex gap-2">
                        <span className="self-center text-gray-600 dark:text-gray-400">₹</span>
                        <Input
                          type="number"
                          value={formData.salary_breakdown.pf_employer}
                          onChange={(e) => handleInputChange('salary_breakdown.pf_employer', e.target.value)}
                          placeholder="Enter PF contribution"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Gratuity</Label>
                      <div className="flex gap-2">
                        <span className="self-center text-gray-600 dark:text-gray-400">₹</span>
                        <Input
                          type="number"
                          value={formData.salary_breakdown.gratuity}
                          onChange={(e) => handleInputChange('salary_breakdown.gratuity', e.target.value)}
                          placeholder="Enter gratuity"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600 dark:text-gray-400">Other Allowances</Label>
                      <div className="flex gap-2">
                        <span className="self-center text-gray-600 dark:text-gray-400">₹</span>
                        <Input
                          type="number"
                          value={formData.salary_breakdown.other_allowances}
                          onChange={(e) => handleInputChange('salary_breakdown.other_allowances', e.target.value)}
                          placeholder="Enter other allowances"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sales specific fields */}
                {(departmentStr === 'Sales' || formData.category === 'SALES') && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="space-y-2">
                      <Label className="text-gray-900 dark:text-gray-100">Category</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => handleInputChange('category', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-900 dark:text-gray-100">Target Sales</Label>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          value={formData.target_sales}
                          onChange={(e) => handleInputChange('target_sales', e.target.value)}
                          placeholder="Enter target"
                        />
                        <span className="self-center text-gray-600 dark:text-gray-400">₹</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Statutory Applicability */}
                <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Label className="text-gray-900 dark:text-gray-100 font-semibold">Statutory Applicability</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={formData.pf_applicable}
                        onCheckedChange={(checked) => handleInputChange('pf_applicable', checked)}
                      />
                      <Label className="text-sm">PF Applicable</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={formData.esic_applicable}
                        onCheckedChange={(checked) => handleInputChange('esic_applicable', checked)}
                      />
                      <Label className="text-sm">ESIC Applicable</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={formData.pt_applicable}
                        onCheckedChange={(checked) => handleInputChange('pt_applicable', checked)}
                      />
                      <Label className="text-sm">PT Applicable</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={formData.tds_applicable}
                        onCheckedChange={(checked) => handleInputChange('tds_applicable', checked)}
                      />
                      <Label className="text-sm">TDS Applicable</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Incentive Slabs for Sales */}
            {(departmentStr === 'Sales' || formData.category === 'SALES') && (
              <Card className="border-gray-200 dark:border-gray-700 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900 dark:text-gray-100">Incentive Slabs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-gray-900 dark:text-gray-100">PAN Number</Label>
                      <Input
                        value={formData.pan_number}
                        onChange={(e) => handleInputChange('pan_number', e.target.value.toUpperCase())}
                        placeholder="ABCDE1234F"
                        maxLength={10}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-900 dark:text-gray-100">State (for Tax Calculation)</Label>
                      <Select
                        value={formData.tax_state}
                        onValueChange={(value) => handleInputChange('tax_state', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select State" />
                        </SelectTrigger>
                        <SelectContent>
                          {indianStates.map((state) => (
                            <SelectItem key={state} value={state}>{state}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Label className="text-gray-900 dark:text-gray-100">Leave Entitlements</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm text-gray-600 dark:text-gray-400">Casual Leave</Label>
                        <Input
                          type="number"
                          value={formData.leave_entitlements.casual_leave}
                          onChange={(e) => handleInputChange('leave_entitlements.casual_leave', parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm text-gray-600 dark:text-gray-400">Sick Leave</Label>
                        <Input
                          type="number"
                          value={formData.leave_entitlements.sick_leave}
                          onChange={(e) => handleInputChange('leave_entitlements.sick_leave', parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm text-gray-600 dark:text-gray-400">Privilege Leave</Label>
                        <Input
                          type="number"
                          value={formData.leave_entitlements.privilege_leave}
                          onChange={(e) => handleInputChange('leave_entitlements.privilege_leave', parseInt(e.target.value) || 0)}
                        />
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleInputChange('leave_entitlements', { casual_leave: 12, sick_leave: 12, privilege_leave: 21 })}
                    >
                      Reset to Default
                    </Button>
                  </div>

                  {/* Incentive Slabs */}
                  <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <Label className="text-gray-900 dark:text-gray-100">Incentive Slabs (for Sales employees)</Label>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={addIncentiveSlab}
                        className="flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Add Incentive Slab
                      </Button>
                    </div>

                    {formData.incentive_slabs.map((slab, index) => (
                      <Card key={index} className="bg-gray-50 dark:bg-gray-800 dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-semibold text-gray-900 dark:text-gray-100">Slab {index + 1}</h4>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeIncentiveSlab(index)}
                              className="text-red-500 dark:text-red-400"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label className="text-sm">Slab Name</Label>
                              <Input
                                value={slab.name}
                                onChange={(e) => updateIncentiveSlab(index, 'name', e.target.value)}
                                placeholder="Enter name"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">Min Sales (₹)</Label>
                              <Input
                                type="number"
                                value={slab.min_sales}
                                onChange={(e) => updateIncentiveSlab(index, 'min_sales', parseFloat(e.target.value) || 0)}
                                placeholder="Enter amount"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">Max Sales (₹)</Label>
                              <Input
                                type="number"
                                value={slab.max_sales}
                                onChange={(e) => updateIncentiveSlab(index, 'max_sales', parseFloat(e.target.value) || 0)}
                                placeholder="Enter amount"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">Incentive %</Label>
                              <Input
                                type="number"
                                value={slab.incentive_percentage}
                                onChange={(e) => updateIncentiveSlab(index, 'incentive_percentage', parseFloat(e.target.value) || 0)}
                                placeholder="Enter percentage"
                              />
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mt-4">
                            <Checkbox
                              checked={slab.active}
                              onCheckedChange={(checked) => updateIncentiveSlab(index, 'active', checked)}
                            />
                            <Label className="text-sm">Active</Label>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-4 mt-6">
            <Button
              variant="outline"
              onClick={() => router.push('/employees/onboarding/step1')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleSaveDraft}
                disabled={isSaving}
                className="flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Draft'}
              </Button>
              <Button
                onClick={handleNext}
                className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white flex items-center gap-2"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
