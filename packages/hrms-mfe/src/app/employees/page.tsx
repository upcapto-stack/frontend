'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { getAuthHeaders } from '@/lib/api-auth'
import { useAuthReady, apiClient, useAuthStore, getTokenBroadcastChannel, receiveTokenFromMFE } from '@etelios/shared'
import { getAccessToken, getRefreshToken, readUserDataJson, setAccessToken, setRefreshToken, setUserDataJson } from '@etelios/shared/lib/auth/tokenManager'
import { useHrFilterOptions } from '@/hooks/useHrFilterOptions'
import { fetchHrEmployeesResponse } from '@/core/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import {
  Search,
  Filter,
  Download,
  Mail,
  UserPlus,
  UserCheck,
  UserX,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  ArrowRightLeft,
  Calendar,
  Plus,
  FileText,
  BarChart3,
  Clock,
  Calculator,
} from 'lucide-react'
import { EmployeesTable } from './components/EmployeesTable'

interface Employee {
  id: string
  employeeId: string
  code?: string
  fullName: string
  firstName?: string
  lastName?: string
  email: string
  phone?: string
  designation: string
  department: string
  roleFamily?: string
  status: string
  workLocation?: {
    storeId?: string
    storeName?: string
    city?: string
    state?: string
  }
  reportingManager?: string
  doj?: string
}

const LAST_EMPLOYEE_CONTEXT_KEY = 'hrms:lastEmployeeContext'

const resolveEmployeeRouteId = (row: any): string => {
  const candidates = [row?.id, row?._id, row?.employeeId, row?.employee_id, row?.code]
  for (const candidate of candidates) {
    if (candidate != null && String(candidate).trim()) return String(candidate).trim()
  }
  return ''
}

const normalizeEmployeeRow = (row: any): Employee | null => {
  const routeId = resolveEmployeeRouteId(row)
  if (!routeId) return null
  return {
    ...row,
    id: routeId,
    employeeId: String(row?.employeeId ?? row?.employee_id ?? row?.code ?? routeId),
  } as Employee
}

// Helper function to validate token
const isValidToken = (token: string | null | undefined): boolean => {
  if (!token) return false
  if (token.length <= 20) return false
  if (token.includes('mock') || token.startsWith('mock-')) return false
  return true
}

export default function EmployeeManagementPage() {
  const isAuthReady = useAuthReady() // Wait for auth store to be ready
  const { setAuth } = useAuthStore()
  const currentTenantId = useAuthStore((s) => s.user?.tenantId)
  
  // State to track if token is available
  const [tokenAvailable, setTokenAvailable] = useState(false)
  
  // CRITICAL: Comprehensive token detection and synchronization
  // Priority: URL params > token transfer utilities > localStorage > BroadcastChannel > Redirect to login
  useEffect(() => {
    if (typeof window === 'undefined' || !isAuthReady) return
    
    const urlParams = new URLSearchParams(window.location.search)
    const tokenFromUrl = urlParams.get('token')
    
    // PRIORITY 1: Token from URL params (from Shell redirect)
    if (tokenFromUrl && tokenFromUrl.length > 20 && !tokenFromUrl.includes('mock') && !tokenFromUrl.startsWith('mock-')) {
      setAccessToken(tokenFromUrl)
      console.log('✅ [employees] Token received from URL params, stored in localStorage')
      
      // Update Zustand store
      const userData = readUserDataJson()
      const refreshToken = getRefreshToken()
      
      if (userData) {
        try {
          const user = JSON.parse(userData)
          if (user && user.email) {
            setAuth(user, tokenFromUrl, refreshToken || '')
            console.log('✅ [employees] Zustand store updated with token from URL')
          }
        } catch (e) {
          // Invalid userData - create minimal user
          if (refreshToken) {
            const minimalUser = {
              id: 'temp',
              email: 'loading@example.com',
              name: 'Loading...',
              role: 'employee',
              permissions: [] as string[],
              tenantId: '',
            }
            setAuth(minimalUser, tokenFromUrl, refreshToken)
            console.log('✅ [employees] Zustand store updated with token (minimal user)')
          }
        }
      } else if (refreshToken) {
        const minimalUser = {
          id: 'temp',
          email: 'loading@example.com',
          name: 'Loading...',
          role: 'employee',
          permissions: [] as string[],
          tenantId: '',
        }
        setAuth(minimalUser, tokenFromUrl, refreshToken)
        console.log('✅ [employees] Zustand store updated with token (minimal user, no userData)')
      }
      
      // Remove token from URL for security
      urlParams.delete('token')
      const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '')
      window.history.replaceState({}, '', newUrl)
      console.log('🔒 [employees] Token removed from URL for security')
      setTokenAvailable(true)
      return // Exit early - token found and stored
    }
    
    // PRIORITY 2: Receive token from token transfer utilities (for direct navigation)
    const received = receiveTokenFromMFE()
    if (received.token) {
      console.log('✅ [employees] Token received from token transfer utilities')
      setAccessToken(received.token)
      
      if (received.user) {
        setAuth(received.user, received.token, received.refreshToken || '')
        console.log('✅ [employees] Zustand store updated with token from transfer utilities')
      } else {
        // Try to get user from localStorage
        const userData = readUserDataJson()
        if (userData) {
          try {
            const user = JSON.parse(userData)
            if (user && user.email) {
              setAuth(user, received.token, received.refreshToken || '')
              console.log('✅ [employees] Zustand store updated with token (user from localStorage)')
            }
          } catch (e) {
            // Invalid userData
          }
        }
      }
      setTokenAvailable(true)
      return // Exit early - token found and stored
    }
    
    // PRIORITY 3: Check localStorage for existing token
    const currentToken = getAccessToken()
    
    if (currentToken && currentToken.length > 20 && !currentToken.includes('mock') && !currentToken.startsWith('mock-')) {
      // Token exists - verify Zustand store is synced
      const store = useAuthStore.getState()
      if (!store.token || store.token !== currentToken) {
        // Token in localStorage but not in store - sync it
        const userData = readUserDataJson()
        const refreshToken = getRefreshToken()
        
        // Try to get user from localStorage first
        if (userData) {
          try {
            const user = JSON.parse(userData)
            if (user && user.email) {
              setAuth(user, currentToken, refreshToken || '')
              console.log('✅ [employees] Zustand store synced with localStorage token')
            }
          } catch (e) {
            // Invalid userData - try Zustand store
            if (store.user && store.user.email) {
              setAuth(store.user, currentToken, refreshToken || '')
              console.log('✅ [employees] Zustand store synced with token (user from store)')
            }
          }
        } else if (store.user && store.user.email) {
          // No userData in localStorage, but user exists in store
          setAuth(store.user, currentToken, refreshToken || '')
          console.log('✅ [employees] Zustand store synced with token (user from store, no localStorage)')
        }
      } else if (store.user && store.user.email) {
        // Token matches, but ensure user is set
        if (!store.user || !store.user.email) {
          const userData = readUserDataJson()
          if (userData) {
            try {
              const user = JSON.parse(userData)
              if (user && user.email) {
                setAuth(user, currentToken, store.refreshToken || '')
                console.log('✅ [employees] Zustand store user synced from localStorage')
              }
            } catch (e) {
              // Invalid userData
            }
          }
        }
      }
      setTokenAvailable(true)
      return // Token found, exit
    }
    
    // PRIORITY 4: Check refresh token (access token may have expired)
    const refreshToken = getRefreshToken()
    if (refreshToken && refreshToken.length > 20 && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-')) {
      console.warn('⚠️ [employees] Access token missing but refresh token exists - token may have expired')
      console.warn('⚠️ [employees] API calls will attempt token refresh on 401')
      // Don't set tokenAvailable - let apiClient handle token refresh
      return
    }
    
    // PRIORITY 5: Listen for BroadcastChannel token transfers (for cross-tab communication)
    const channel = getTokenBroadcastChannel()
    const unsubscribe = channel.onToken((token, user, refreshToken) => {
      console.log('✅ [employees] Token received via BroadcastChannel')
      setAccessToken(token)
      
      if (user) {
        setAuth(user, token, refreshToken || '')
        console.log('✅ [employees] Zustand store updated with token from BroadcastChannel')
      } else {
        // Try to get user from localStorage
        const userData = readUserDataJson()
        if (userData) {
          try {
            const parsedUser = JSON.parse(userData)
            if (parsedUser && parsedUser.email) {
              setAuth(parsedUser, token, refreshToken || '')
              console.log('✅ [employees] Zustand store updated with token (user from localStorage)')
            }
          } catch (e) {
            // Invalid userData
          }
        }
      }
      setTokenAvailable(true)
    })
    
    // PRIORITY 6: Re-check token availability after a short delay
    // This handles cases where token detection is still in progress
    const checkToken = () => {
      const tokenFromStorage = getAccessToken()
      
      const store = useAuthStore.getState()
      const tokenFromStore = store.token
      
      // Use component-level isValidToken helper
      const hasValidToken = isValidToken(tokenFromStorage) || isValidToken(tokenFromStore)
      
      if (hasValidToken) {
        setTokenAvailable(true)
        console.log('✅ [employees] Token available for API calls (re-checked)')
      } else {
        console.warn('⚠️ [employees] Token not available yet')
      }
    }
    
    // Final check: If no token after all attempts, redirect to shell login
    const finalTokenCheck = setTimeout(() => {
      const store = useAuthStore.getState()
      const finalToken = getAccessToken() || store.token
      
      if (!isValidToken(finalToken) && store.isReady && !store.isAuthenticated) {
        console.warn('⚠️ [employees] No valid token found - redirecting to Shell login')
        const shellUrl = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
        const loginUrl = `${shellUrl}/auth/login?redirect=${encodeURIComponent(window.location.href)}`
        console.log('🔗 [employees] Redirecting to Shell login:', loginUrl)
        window.location.href = loginUrl
      }
    }, 3000) // Wait 3 seconds for token transfer
    
    // Check immediately and after delays
    checkToken()
    const timeout1 = setTimeout(checkToken, 100)
    const timeout2 = setTimeout(checkToken, 500)
    const timeout3 = setTimeout(checkToken, 1000)
    
    return () => {
      unsubscribe()
      clearTimeout(timeout1)
      clearTimeout(timeout2)
      clearTimeout(timeout3)
      clearTimeout(finalTokenCheck)
    }
  }, [isAuthReady, setAuth])
  
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState<string>('dept-0') // index-based for unique Radix keys
  const [selectedStore, setSelectedStore] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('status-0')
  const [selectedRole, setSelectedRole] = useState<string>('role-0')
  const [selectedManager, setSelectedManager] = useState<string>('manager-0')
  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [bulkActionLoading, setBulkActionLoading] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [actualTotalRecords, setActualTotalRecords] = useState<number | null>(null) // Store actual total after first fetch
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 1,
    hasNext: false,
    hasPrev: false
  })

  const filterOptions = useHrFilterOptions(Boolean(isAuthReady && tokenAvailable))
  const { departments, stores, managers } = filterOptions
  const [statuses] = useState<string[]>(['All', 'ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED']) // Status enum - fixed
  const [roles, setRoles] = useState<string[]>(['All Roles'])

  // Derive filter values for API from index-based selection (Radix uses value as key — must be unique)
  const storeFilterName =
    !selectedStore || selectedStore === 'all'
      ? ''
      : (stores[parseInt(selectedStore.replace('store-', ''), 10)] ?? '')
  const departmentFilterName =
    !selectedDepartment || selectedDepartment === 'dept-0'
      ? ''
      : (departments[parseInt(selectedDepartment.replace('dept-', ''), 10)] ?? '')
  const statusFilterName =
    !selectedStatus || selectedStatus === 'status-0'
      ? ''
      : (statuses[parseInt(selectedStatus.replace('status-', ''), 10)] ?? '')
  const roleFilterName =
    !selectedRole || selectedRole === 'role-0'
      ? ''
      : (roles[parseInt(selectedRole.replace('role-', ''), 10)] ?? '')
  const managerFilterName =
    !selectedManager || selectedManager === 'manager-0'
      ? ''
      : (managers[parseInt(selectedManager.replace('manager-', ''), 10)] ?? '')

  // Reset actualTotalRecords when filters change
  useEffect(() => {
    setActualTotalRecords(null) // Reset on filter change to re-fetch total
  }, [searchTerm, selectedDepartment, selectedStore, selectedStatus, selectedRole, selectedManager])

  // Fetch employees from API
  useEffect(() => {
    // CRITICAL: Wait for BOTH auth ready AND token available
    if (!isAuthReady || !tokenAvailable) {
      console.log('⏳ [employees] Waiting for auth ready:', isAuthReady, 'token available:', tokenAvailable)
      return
    }
    
    const fetchEmployees = async () => {
      try {
        setLoading(true)
        
        const queryParams = new URLSearchParams()
        queryParams.set('page', currentPage.toString())
        queryParams.set('limit', '10')
        if (searchTerm) queryParams.set('search', searchTerm)
        if (departmentFilterName) queryParams.set('department', departmentFilterName)
        if (statusFilterName) queryParams.set('status', statusFilterName)
        if (storeFilterName) queryParams.set('store', storeFilterName)
        if (roleFilterName) queryParams.set('role', roleFilterName)
        if (managerFilterName) queryParams.set('manager', managerFilterName)
          const result = (await fetchHrEmployeesResponse(
            Object.fromEntries(queryParams) as Record<string, string>
          )) as Record<string, unknown> | unknown[]
          
          // Backend might return: { data: [...], pagination: {...} } or just [...]
          let employeesList: Employee[] = []
          let paginationData: any = null
          
          if (Array.isArray(result)) {
            // Direct array response
            employeesList = result as Employee[]
          } else if (result.data && Array.isArray(result.data)) {
            // Nested data structure: { data: [...], pagination: {...} }
            employeesList = result.data as Employee[]
            paginationData = result.pagination
          } else if (result.employees && Array.isArray(result.employees)) {
            // Alternative structure: { employees: [...], pagination: {...} }
            employeesList = result.employees as Employee[]
            paginationData = result.pagination
          } else {
            employeesList = []
          }
          
          const normalizedEmployees = employeesList
            .map((row: any) => normalizeEmployeeRow(row))
            .filter(Boolean) as Employee[]
          setEmployees(normalizedEmployees)
          
          // Check if pagination is in result (not in result.data)
          if (!paginationData && (result as any).pagination) {
            paginationData = (result as any).pagination
          }
          
          // Set pagination from backend response or calculate from data
          if (paginationData) {
            // Backend provided pagination metadata
            // Try multiple field names for total count
            const totalCount = paginationData.totalRecords || 
                              paginationData.total || 
                              paginationData.count ||
                              paginationData.totalCount ||
                              null
            
            const pageLimit = paginationData.limit || 10
            
            // CRITICAL BACKEND BUG WORKAROUND:
            // Backend returns incorrect 'total' when limit < actual total
            // e.g., limit=10 returns total=10 even if there are 21 employees
            // Solution: Fetch actual total on page 1, then reuse it for all pages
            
            console.log('📊 [Pagination] Backend metadata analysis:', {
              totalCount,
              employeesListLength: normalizedEmployees.length,
              currentPage,
              pageLimit,
              hasBackendTotal: !!totalCount,
              actualTotalRecords,
              rawPaginationData: paginationData
            })
            
            let finalTotalRecords = actualTotalRecords || totalCount || normalizedEmployees.length
            
            // CRITICAL: Only fetch actual count on page 1 if not already fetched
            if (!actualTotalRecords && currentPage === 1) {
              // Detect suspicious pagination
              const suspectIncorrectTotal = totalCount === pageLimit && 
                                           normalizedEmployees.length === pageLimit &&
                                           paginationData.pages === 1 && 
                                           paginationData.hasNext === false
              
              if (suspectIncorrectTotal) {
                console.warn('⚠️ Backend total looks incorrect, fetching actual count...')
                try {
                  const countParams: Record<string, string> = {
                    page: '1',
                    limit: '1000',
                    ...(searchTerm ? { search: searchTerm } : {}),
                    ...(departmentFilterName ? { department: departmentFilterName } : {}),
                    ...(statusFilterName ? { status: statusFilterName } : {}),
                    ...(storeFilterName ? { store: storeFilterName } : {}),
                    ...(roleFilterName ? { role: roleFilterName } : {}),
                    ...(managerFilterName ? { manager: managerFilterName } : {}),
                  }
                  const countResult = (await fetchHrEmployeesResponse(countParams)) as Record<
                    string,
                    unknown
                  > | unknown[]
                  let actualTotal = totalCount
                  
                  if (countResult) {
                    const countPagination = !Array.isArray(countResult)
                      ? (countResult as Record<string, unknown>).pagination
                      : undefined
                    if (countPagination && typeof countPagination === 'object') {
                      const cp = countPagination as Record<string, unknown>
                      actualTotal = (cp.totalRecords as number) ||
                                   (cp.total as number) ||
                                   (cp.count as number) ||
                                   totalCount
                    }
                    
                    // Also check actual data length
                    const countData = Array.isArray(countResult) ? countResult : 
                                     ((countResult as Record<string, unknown>).data && Array.isArray((countResult as Record<string, unknown>).data) ? (countResult as Record<string, { data?: unknown[] }>).data : 
                                     ((countResult as Record<string, unknown>).employees && Array.isArray((countResult as Record<string, unknown>).employees) ? (countResult as Record<string, { employees?: unknown[] }>).employees : [])) as unknown[]
                    
                    if (countData.length > totalCount) {
                      actualTotal = countData.length
                    }
                  }
                  
                  console.log('✅ Actual total fetched:', actualTotal)
                  setActualTotalRecords(actualTotal) // Store for future pages
                  finalTotalRecords = actualTotal
                } catch (error) {
                  console.error('❌ Error fetching actual count:', error)
                  // Fall through to use backend values
                }
              }
            }
            
            // Calculate pagination with final total (either from state or freshly fetched)
            const totalPagesValue = Math.ceil(finalTotalRecords / pageLimit)
            const calculatedHasNext = currentPage < totalPagesValue
            
            setPagination({
              page: currentPage,
              limit: pageLimit,
              totalRecords: finalTotalRecords,
              totalPages: totalPagesValue,
              hasNext: calculatedHasNext,
              hasPrev: currentPage > 1
            })
            
            console.log('📊 [Pagination] Final values:', {
              currentPage,
              totalPagesValue,
              totalRecordsValue: finalTotalRecords,
              pageLimit,
              calculatedHasNext,
              usedStoredTotal: !!actualTotalRecords
            })
          } else {
            // No pagination metadata - need to fetch total count
            // Make a separate call to get total count without pagination
            console.log('⚠️ No pagination metadata, fetching total count...')
            
            // Strategy: If we got exactly 10 items, fetch with a large limit to get total count
            let totalCount = normalizedEmployees.length
            const hasMore = normalizedEmployees.length === 10
            
            if (hasMore) {
              // We have exactly 10 items, so there might be more - fetch with large limit to get total
              try {
                const countParams2: Record<string, string> = {
                  page: '1',
                  limit: '1000',
                  ...(searchTerm ? { search: searchTerm } : {}),
                  ...(departmentFilterName ? { department: departmentFilterName } : {}),
                  ...(statusFilterName ? { status: statusFilterName } : {}),
                  ...(storeFilterName ? { store: storeFilterName } : {}),
                  ...(roleFilterName ? { role: roleFilterName } : {}),
                  ...(managerFilterName ? { manager: managerFilterName } : {}),
                }
                const countResult = (await fetchHrEmployeesResponse(countParams2)) as Record<
                  string,
                  unknown
                > | unknown[] | null

                if (countResult) {
                  let allEmployees: Employee[] = []
                  
                  // Extract employees list
                  if (Array.isArray(countResult)) {
                    allEmployees = countResult as Employee[]
                  } else if (countResult.data && Array.isArray(countResult.data)) {
                    allEmployees = countResult.data as Employee[]
                  } else if (countResult.employees && Array.isArray(countResult.employees)) {
                    allEmployees = countResult.employees as Employee[]
                  }
                  
                  // Get total from pagination if available, otherwise use actual count
                  const countPagination = !Array.isArray(countResult)
                    ? (countResult as Record<string, unknown>).pagination
                    : undefined
                  if (countPagination && typeof countPagination === 'object') {
                    const cp = countPagination as Record<string, unknown>
                    totalCount = (cp.totalRecords as number) ||
                                (cp.total as number) ||
                                (cp.count as number) ||
                                allEmployees.length
                  } else {
                    // Use actual count of employees returned
                    totalCount = allEmployees.length
                  }
                  
                  console.log('📊 [Pagination] Fetched total count:', {
                    totalCount,
                    allEmployeesLength: allEmployees.length,
                    hasPagination: !!countPagination
                  })
                }
              } catch (error) {
                console.error('Error fetching count:', error)
                // Fallback: estimate based on current page
                totalCount = (currentPage * 10) + 1
              }
            }
            
            // Calculate estimated total
            const estimatedTotal = hasMore && totalCount === normalizedEmployees.length
              ? (currentPage * 10) + 1 // If totalCount equals current page count and we have 10, estimate more
              : Math.max(totalCount, normalizedEmployees.length)
            
            const totalPagesValue = Math.ceil(estimatedTotal / 10)
            const calculatedHasNext = currentPage < totalPagesValue
            
            setPagination({
              page: currentPage,
              limit: 10,
              totalRecords: estimatedTotal,
              totalPages: totalPagesValue,
              hasNext: hasMore || calculatedHasNext,
              hasPrev: currentPage > 1
            })
            
            console.log('📊 [Pagination] Calculated (no metadata):', {
              currentPage,
              totalPagesValue,
              estimatedTotal,
              hasMore,
              calculatedHasNext,
              employeesListLength: normalizedEmployees.length,
              finalHasNext: hasMore || calculatedHasNext
            })
            
            console.log('📊 Calculated pagination:', {
              totalCount,
              estimatedTotal,
              hasMore,
              employeesListLength: normalizedEmployees.length
            })
          }
      } catch (error: any) {
        console.error('Error fetching employees:', error)
        setEmployees([])
        setPagination({
          page: 1,
          limit: 10,
          totalRecords: 0,
          totalPages: 1,
          hasNext: false,
          hasPrev: false
        })
      } finally {
        setLoading(false)
      }
    }

    fetchEmployees()
  }, [isAuthReady, tokenAvailable, currentPage, searchTerm, selectedDepartment, selectedStore, selectedStatus, selectedRole, selectedManager])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'INACTIVE':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>
      case 'ON_LEAVE':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">On Leave</Badge>
      case 'TERMINATED':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Terminated</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const handleSelectEmployee = (employeeId: string) => {
    if (selectedEmployees.includes(employeeId)) {
      setSelectedEmployees(selectedEmployees.filter(id => id !== employeeId))
    } else {
      setSelectedEmployees([...selectedEmployees, employeeId])
    }
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedEmployees([])
      setSelectAll(false)
    } else {
      setSelectedEmployees(employees.map(emp => emp.id))
      setSelectAll(true)
    }
  }

  const handleSearch = () => {
    setCurrentPage(1)
  }

  // Bulk Actions Handlers
  const handleBulkActivate = async () => {
    if (selectedEmployees.length === 0) {
      alert('Please select at least one employee')
      return
    }

    if (!confirm(`Are you sure you want to activate ${selectedEmployees.length} employee(s)?`)) {
      return
    }

    setBulkActionLoading('activate')
    try {
      const response = await apiClient.post('/api/hr/employees/bulk-actions', {
        action: 'activate',
        employeeIds: selectedEmployees
      })

      if (response.data?.success) {
        alert(`Successfully activated ${response.data.data?.updated || selectedEmployees.length} employee(s)`)
        setSelectedEmployees([])
        setSelectAll(false)
        // Refresh employee list
        const queryParams = new URLSearchParams()
        queryParams.set('page', currentPage.toString())
        queryParams.set('limit', '10')
        if (searchTerm) queryParams.set('search', searchTerm)
        if (departmentFilterName) queryParams.set('department', departmentFilterName)
        if (statusFilterName) queryParams.set('status', statusFilterName)
        if (storeFilterName) queryParams.set('store', storeFilterName)
        if (roleFilterName) queryParams.set('role', roleFilterName)
        if (managerFilterName) queryParams.set('manager', managerFilterName)
        
        const refreshResult = (await fetchHrEmployeesResponse(
          Object.fromEntries(queryParams) as Record<string, string>
        )) as Record<string, unknown> | unknown[]
        const employeesList = Array.isArray(refreshResult)
          ? refreshResult
          : ((refreshResult as Record<string, unknown>)?.data ||
              (refreshResult as Record<string, unknown>)?.employees ||
              []) as unknown[]
        const normalizedEmployees = employeesList
          .map((row: any) => normalizeEmployeeRow(row))
          .filter(Boolean) as Employee[]
        setEmployees(normalizedEmployees)
      } else {
        alert(response.data?.error || 'Failed to activate employees')
      }
    } catch (error: any) {
      console.error('Error activating employees:', error)
      alert(error.response?.data?.error || error.response?.data?.message || 'Failed to activate employees')
    } finally {
      setBulkActionLoading(null)
    }
  }

  const handleBulkDeactivate = async () => {
    if (selectedEmployees.length === 0) {
      alert('Please select at least one employee')
      return
    }

    if (!confirm(`Are you sure you want to deactivate ${selectedEmployees.length} employee(s)?`)) {
      return
    }

    setBulkActionLoading('deactivate')
    try {
      const response = await apiClient.post('/api/hr/employees/bulk-actions', {
        action: 'deactivate',
        employeeIds: selectedEmployees
      })

      if (response.data?.success) {
        alert(`Successfully deactivated ${response.data.data?.updated || selectedEmployees.length} employee(s)`)
        setSelectedEmployees([])
        setSelectAll(false)
        // Refresh employee list
        const queryParams = new URLSearchParams()
        queryParams.set('page', currentPage.toString())
        queryParams.set('limit', '10')
        if (searchTerm) queryParams.set('search', searchTerm)
        if (departmentFilterName) queryParams.set('department', departmentFilterName)
        if (statusFilterName) queryParams.set('status', statusFilterName)
        if (storeFilterName) queryParams.set('store', storeFilterName)
        if (roleFilterName) queryParams.set('role', roleFilterName)
        if (managerFilterName) queryParams.set('manager', managerFilterName)
        
        const refreshResult = (await fetchHrEmployeesResponse(
          Object.fromEntries(queryParams) as Record<string, string>
        )) as Record<string, unknown> | unknown[]
        const employeesList = Array.isArray(refreshResult)
          ? refreshResult
          : ((refreshResult as Record<string, unknown>)?.data ||
              (refreshResult as Record<string, unknown>)?.employees ||
              []) as unknown[]
        const normalizedEmployees = employeesList
          .map((row: any) => normalizeEmployeeRow(row))
          .filter(Boolean) as Employee[]
        setEmployees(normalizedEmployees)
      } else {
        alert(response.data?.error || 'Failed to deactivate employees')
      }
    } catch (error: any) {
      console.error('Error deactivating employees:', error)
      alert(error.response?.data?.error || error.response?.data?.message || 'Failed to deactivate employees')
    } finally {
      setBulkActionLoading(null)
    }
  }

  const handleBulkExport = async () => {
    if (selectedEmployees.length === 0) {
      alert('Please select at least one employee')
      return
    }

    setBulkActionLoading('export')
    try {
      const response = await fetch('/api/hr/employees/export', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({
          employeeIds: selectedEmployees,
          format: 'csv',
          filters: {
            department: departmentFilterName || undefined,
            status: statusFilterName || undefined,
            store: storeFilterName || undefined,
          }
        }),
        credentials: 'include',
      })

      if (response.ok) {
        const contentType = response.headers.get('content-type') || ''
        
        if (contentType.includes('application/json')) {
          // JSON response with download URL
          const data = await response.json()
          if (data.success && data.downloadUrl) {
            window.open(data.downloadUrl, '_blank')
            alert(`Export completed. Download started.`)
          } else {
            alert(data.error || 'Failed to export employees')
          }
        } else {
          // Blob response (file download)
          const blob = await response.blob()
          const url = window.URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = url
          const contentDisposition = response.headers.get('content-disposition')
          const filename = contentDisposition?.split('filename=')[1]?.replace(/"/g, '') || `employees_export_${new Date().toISOString().split('T')[0]}.csv`
          link.download = filename
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          window.URL.revokeObjectURL(url)
          alert(`Successfully exported ${selectedEmployees.length} employee(s)`)
        }
      } else {
        const errorData = await response.json().catch(() => ({}))
        alert(errorData.error || 'Failed to export employees')
      }
    } catch (error: any) {
      console.error('Error exporting employees:', error)
      // Fallback: Generate CSV client-side
      const selectedEmployeesData = employees.filter(emp => selectedEmployees.includes(emp.id))
      const csvContent = generateCSV(selectedEmployeesData)
      const blob = new Blob([csvContent], { type: 'text/csv' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `employees_export_${new Date().toISOString().split('T')[0]}.csv`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      alert(`Exported ${selectedEmployees.length} employee(s) (fallback mode)`)
    } finally {
      setBulkActionLoading(null)
    }
  }

  const handleBulkEmail = async () => {
    if (selectedEmployees.length === 0) {
      alert('Please select at least one employee')
      return
    }

    const subject = prompt('Enter email subject:')
    if (!subject) return

    const message = prompt('Enter email message:')
    if (!message) return

    setBulkActionLoading('email')
    try {
      const response = await apiClient.post('/api/hr/employees/email', {
        employeeIds: selectedEmployees,
        subject,
        message
      })

      if (response.data?.success) {
        alert(`Email sent successfully to ${response.data.data?.sent || response.data.sent || selectedEmployees.length} employee(s)`)
        if (response.data.data?.failed > 0 || response.data.failed > 0) {
          alert(`Failed to send to ${response.data.data?.failed || response.data.failed} employee(s)`)
        }
      } else {
        alert(response.data?.error || 'Failed to send email')
      }
    } catch (error: any) {
      console.error('Error sending email:', error)
      alert(error.response?.data?.error || error.response?.data?.message || 'Failed to send email')
    } finally {
      setBulkActionLoading(null)
    }
  }

  // Helper function to generate CSV
  const generateCSV = (employeesData: Employee[]): string => {
    const headers = ['Employee ID', 'Name', 'Email', 'Phone', 'Department', 'Designation', 'Status', 'Store']
    const rows = employeesData.map(emp => [
      emp.employeeId || '',
      emp.fullName || '',
      emp.email || '',
      emp.phone || '',
      emp.department || '',
      emp.designation || '',
      emp.status || '',
      emp.workLocation?.storeName || ''
    ])
    
    const csvRows = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ]
    
    return csvRows.join('\n')
  }

  const handleDeleteEmployee = async (employeeId: string) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      try {
        // In a real implementation, call DELETE API
        // await safeFetch(`/api/employees/${employeeId}`, { method: 'DELETE' })
        // Then refetch employees
        } catch (error) {
        console.error('Error deleting employee:', error)
      }
    }
  }

  const handleOpenEmployeeDetail = useCallback(
    (employee: Employee) => {
      if (typeof window === 'undefined') return
      try {
        const payload = {
          employeeId: employee.id,
          tenantId: currentTenantId || null,
          ts: Date.now(),
        }
        sessionStorage.setItem(LAST_EMPLOYEE_CONTEXT_KEY, JSON.stringify(payload))
      } catch (e) {
        console.warn('[employees] Failed to persist detail context:', e)
      }
    },
    [currentTenantId]
  )

  return (
    <AppLayout>
      <div className="w-full min-w-0 max-w-full overflow-x-hidden max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8 min-w-0">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between mb-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 min-w-0 flex-1">
              <Link href="/" className="shrink-0">
                <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Dashboard</span>
                  <span className="sm:hidden">Back</span>
                </Button>
              </Link>
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <span className="flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" aria-hidden>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-6 sm:w-6">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white truncate">
                  Employee Management
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0 w-full xl:w-auto xl:justify-end">
              <Link href="/roster">
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <Calendar className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Roster Management</span>
                  <span className="sm:hidden">Roster</span>
                </Button>
              </Link>
              <Link href="/transfers">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <ArrowRightLeft className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Transfer Management</span>
                  <span className="sm:hidden">Transfer</span>
                </Button>
              </Link>
              <Link href="/employees/onboarding">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <UserPlus className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Add Employee</span>
                  <span className="sm:hidden">Add</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Manage your workforce efficiently
          </p>
        </div>

        {/* Quick Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8 overflow-hidden">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              ⚡ Quick Actions
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Frequently used actions for employee management
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0 min-w-0 overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 min-w-0 [&>*]:min-w-0">
              <Link href="/employees/onboarding" className="block">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/50 dark:hover:bg-blue-900 border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Plus className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Add Employee</span>
                </Button>
              </Link>
              
              <Link href="/employees/onboarding/bulk">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-green-50 hover:bg-green-100 dark:bg-green-900/50 dark:hover:bg-green-900 border-green-200 dark:border-green-700 text-green-600 dark:text-green-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <FileText className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Bulk Import</span>
                </Button>
              </Link>
              
              <Link href="/reports">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/50 dark:hover:bg-purple-900 border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Generate Report</span>
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                onClick={() => {
                  if (selectedEmployees.length === 0) {
                    alert('Please select at least one employee first')
                    return
                  }
                  handleBulkEmail()
                }}
                disabled={selectedEmployees.length === 0 || bulkActionLoading === 'email'}
                className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/50 dark:hover:bg-orange-900 border-orange-200 dark:border-orange-700 text-orange-600 dark:text-orange-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {bulkActionLoading === 'email' ? (
                  <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 mb-2 animate-spin" />
                ) : (
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                )}
                <span className="text-xs sm:text-sm font-medium text-center">
                  {bulkActionLoading === 'email' ? 'Sending...' : 'Send Email'}
                </span>
              </Button>
              
              <Link href="/attendance">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-teal-50 hover:bg-teal-100 dark:bg-teal-900/50 dark:hover:bg-teal-900 border-teal-200 dark:border-teal-700 text-teal-600 dark:text-teal-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Attendance</span>
                </Button>
              </Link>
              
              <Link href="/payroll">
                <Button 
                  variant="outline" 
                  className="w-full h-auto flex flex-col items-center justify-center p-4 sm:p-6 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/50 dark:hover:bg-emerald-900 border-emerald-200 dark:border-emerald-700 text-emerald-600 dark:text-emerald-400 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Calculator className="w-5 h-5 sm:w-6 sm:h-6 mb-2" />
                  <span className="text-xs sm:text-sm font-medium text-center">Payroll</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Search & Filters */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8 overflow-hidden">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              🔍 Search & Filters
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Find and filter employees by various criteria
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0 min-w-0 overflow-hidden">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              {/* Search */}
              <div className="min-w-0">
                <Label htmlFor="search" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Search
                </Label>
                <div className="relative mt-1 min-w-0">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Enter name, ID, email, or department..."
                    className="w-full min-w-0 pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>

              {/* Filter Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 min-w-0 [&>*]:min-w-0">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="mt-1 w-full min-w-0 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept, i) => (
                        <SelectItem key={`dept-${i}`} value={`dept-${i}`}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Store</Label>
                  <Select value={selectedStore} onValueChange={setSelectedStore}>
                    <SelectTrigger className="mt-1 w-full min-w-0 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Stores" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem key="store-all" value="all">
                        All Stores
                      </SelectItem>
                      {stores.map((store, i) => {
                        const isDuplicate = stores.indexOf(store) !== i
                        const label = isDuplicate ? `${store} (${i + 1})` : store
                        return (
                          <SelectItem key={`store-${i}`} value={`store-${i}`}>
                            {label}
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="mt-1 w-full min-w-0 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status, i) => (
                        <SelectItem key={`status-${i}`} value={`status-${i}`}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Filter Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 min-w-0 [&>*]:min-w-0">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger className="mt-1 w-full min-w-0 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Roles" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role, i) => (
                        <SelectItem key={`role-${i}`} value={`role-${i}`}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Manager</Label>
                  <Select value={selectedManager} onValueChange={setSelectedManager}>
                    <SelectTrigger className="mt-1 w-full min-w-0 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Managers" />
                    </SelectTrigger>
                    <SelectContent>
                      {managers.map((manager, i) => (
                        <SelectItem key={`manager-${i}`} value={`manager-${i}`}>
                          {manager}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="text-center">
                <Button 
                  onClick={handleSearch}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Employees Table */}
        <EmployeesTable
          employees={employees}
          loading={loading}
          totalRecords={pagination.totalRecords}
          selectAll={selectAll}
          selectedEmployees={selectedEmployees}
          onSelectAll={handleSelectAll}
          onSelectEmployee={handleSelectEmployee}
          onOpenEmployeeDetail={handleOpenEmployeeDetail}
          onDelete={handleDeleteEmployee}
          renderStatusBadge={getStatusBadge}
        />

        {/* Pagination */}
        {!loading && employees.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 lg:mb-8">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.totalRecords)} of {pagination.totalRecords} employees
            </div>
            <div className="flex items-center space-x-1 sm:space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={!pagination.hasPrev}
                className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2"
              >
                <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                <span className="hidden sm:inline">Previous</span>
                <span className="sm:hidden">Prev</span>
              </Button>
              
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                let pageNum
                if (pagination.totalPages <= 5) {
                  pageNum = i + 1
                } else if (pagination.page <= 3) {
                  pageNum = i + 1
                } else if (pagination.page >= pagination.totalPages - 2) {
                  pageNum = pagination.totalPages - 4 + i
                } else {
                  pageNum = pagination.page - 2 + i
                }
                return (
                  <Button
                    key={pageNum}
                    variant={pagination.page === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className={pagination.page === pageNum ? "bg-blue-600 text-white" : ""}
                  >
                    {pageNum}
                  </Button>
                )
              })}
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => {
                  const nextPage = Math.min(pagination.totalPages, currentPage + 1)
                  console.log('🔄 [Pagination] Next button clicked:', {
                    currentPage,
                    nextPage,
                    totalPages: pagination.totalPages,
                    hasNext: pagination.hasNext,
                    totalRecords: pagination.totalRecords
                  })
                  if (nextPage !== currentPage) {
                    setCurrentPage(nextPage)
                  }
                }}
                disabled={currentPage >= pagination.totalPages || (!pagination.hasNext && currentPage >= pagination.totalPages)}
                className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="hidden sm:inline">Next</span>
                <span className="sm:hidden">Next</span>
                <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* Bulk Actions */}
        {selectedEmployees.length > 0 && (
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                ⚡ Bulk Actions
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Perform actions on {selectedEmployees.length} selected employee(s)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Button 
                  variant="outline" 
                  disabled={bulkActionLoading === 'deactivate'}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2 disabled:opacity-50"
                  onClick={handleBulkDeactivate}
                >
                  {bulkActionLoading === 'deactivate' ? (
                    <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1 animate-spin" />
                  ) : (
                    <UserX className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  )}
                  <span className="hidden sm:inline">{bulkActionLoading === 'deactivate' ? 'Deactivating...' : 'Deactivate'}</span>
                  <span className="sm:hidden">{bulkActionLoading === 'deactivate' ? '...' : 'Deact'}</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  disabled={bulkActionLoading === 'activate'}
                  className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2 disabled:opacity-50"
                  onClick={handleBulkActivate}
                >
                  {bulkActionLoading === 'activate' ? (
                    <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1 animate-spin" />
                  ) : (
                    <UserCheck className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  )}
                  <span className="hidden sm:inline">{bulkActionLoading === 'activate' ? 'Activating...' : 'Activate'}</span>
                  <span className="sm:hidden">{bulkActionLoading === 'activate' ? '...' : 'Act'}</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  disabled={bulkActionLoading === 'export'}
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2 disabled:opacity-50"
                  onClick={handleBulkExport}
                >
                  {bulkActionLoading === 'export' ? (
                    <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1 animate-spin" />
                  ) : (
                    <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  )}
                  <span className="hidden sm:inline">{bulkActionLoading === 'export' ? 'Exporting...' : 'Export'}</span>
                  <span className="sm:hidden">{bulkActionLoading === 'export' ? '...' : 'Exp'}</span>
                </Button>
                
                <Button 
                  variant="outline" 
                  disabled={bulkActionLoading === 'email'}
                  className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-sm px-2 sm:px-3 py-2 disabled:opacity-50"
                  onClick={handleBulkEmail}
                >
                  {bulkActionLoading === 'email' ? (
                    <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1 animate-spin" />
                  ) : (
                    <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  )}
                  <span className="hidden sm:inline">{bulkActionLoading === 'email' ? 'Sending...' : 'Send Email'}</span>
                  <span className="sm:hidden">{bulkActionLoading === 'email' ? '...' : 'Email'}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}
