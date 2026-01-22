'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { useAuthReady, apiClient, useAuthStore, getTokenBroadcastChannel, receiveTokenFromMFE } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Search, Filter, Download, Mail, UserPlus, Users, Eye, Edit, Trash2, UserCheck, UserX, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, CheckCircle, XCircle, AlertCircle, Loader2, ArrowRightLeft, Calendar, Plus, FileText, BarChart3, Clock, Calculator } from 'lucide-react'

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
      localStorage.setItem('access_token', tokenFromUrl)
      console.log('✅ [employees] Token received from URL params, stored in localStorage')
      
      // Update Zustand store
      const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
      const refreshToken = localStorage.getItem('refresh_token')
      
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
              permissions: []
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
          permissions: []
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
      localStorage.setItem('access_token', received.token)
      
      if (received.user) {
        setAuth(received.user, received.token, received.refreshToken || '')
        console.log('✅ [employees] Zustand store updated with token from transfer utilities')
      } else {
        // Try to get user from localStorage
        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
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
    const currentToken = localStorage.getItem('access_token') || 
                        localStorage.getItem('accessToken') ||
                        localStorage.getItem('token')
    
    if (currentToken && currentToken.length > 20 && !currentToken.includes('mock') && !currentToken.startsWith('mock-')) {
      // Token exists - verify Zustand store is synced
      const store = useAuthStore.getState()
      if (!store.token || store.token !== currentToken) {
        // Token in localStorage but not in store - sync it
        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
        const refreshToken = localStorage.getItem('refresh_token')
        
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
          const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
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
    const refreshToken = localStorage.getItem('refresh_token')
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
      localStorage.setItem('access_token', token)
      
      if (user) {
        setAuth(user, token, refreshToken || '')
        console.log('✅ [employees] Zustand store updated with token from BroadcastChannel')
      } else {
        // Try to get user from localStorage
        const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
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
      const tokenFromStorage = localStorage.getItem('access_token') || 
                              localStorage.getItem('accessToken') ||
                              localStorage.getItem('token')
      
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
      const finalToken = localStorage.getItem('access_token') || 
                        localStorage.getItem('accessToken') ||
                        localStorage.getItem('token') ||
                        store.token
      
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
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedStore, setSelectedStore] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [selectedManager, setSelectedManager] = useState('')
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

  const [departments, setDepartments] = useState<string[]>(['All Departments'])
  const [stores, setStores] = useState<string[]>(['All Stores'])
  const [statuses] = useState<string[]>(['All', 'ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED']) // Status enum - fixed
  const [roles, setRoles] = useState<string[]>(['All Roles'])
  const [managers, setManagers] = useState<string[]>(['All Managers'])

  // Reset actualTotalRecords when filters change
  useEffect(() => {
    setActualTotalRecords(null) // Reset on filter change to re-fetch total
  }, [searchTerm, selectedDepartment, selectedStore, selectedStatus, selectedRole, selectedManager])

  // Fetch filter options from APIs (NO MOCK DATA)
  useEffect(() => {
    // CRITICAL: Wait for BOTH auth ready AND token available
    if (!isAuthReady || !tokenAvailable) {
      console.log('⏳ [employees] Waiting for auth ready:', isAuthReady, 'token available:', tokenAvailable)
      return
    }
    const fetchFilterOptions = async () => {
      try {
        // Fetch departments
        try {
          const deptResponse = await apiClient.get('/api/hr/departments', {
            params: { limit: 200, page: 1 }
          })
          const deptData = Array.isArray(deptResponse.data) ? deptResponse.data : (deptResponse.data?.data || [])
          if (Array.isArray(deptData)) {
            setDepartments(['All Departments', ...deptData.map((d: any) => d.name || d.code || '').filter(Boolean)])
          }
        } catch (error) {
          console.error('Error fetching departments:', error)
        }
        
        // Fetch stores
        try {
          const storesResponse = await apiClient.get('/api/hr/stores', {
            params: { limit: 200, page: 1 }
          })
          const storesData = Array.isArray(storesResponse.data) ? storesResponse.data : (storesResponse.data?.data || [])
          if (Array.isArray(storesData)) {
            setStores(['All Stores', ...storesData.map((s: any) => s.name || s.storeName || '').filter(Boolean)])
          }
        } catch (error) {
          console.error('Error fetching stores:', error)
        }
        
        // Fetch managers (from employees - extract unique reporting managers)
        try {
          const managersResponse = await apiClient.get('/api/hr/employees', {
            params: { limit: 200, page: 1 }
          })
          const managersData = Array.isArray(managersResponse.data) ? managersResponse.data : (managersResponse.data?.data || [])
          if (Array.isArray(managersData)) {
            const uniqueManagers = new Set<string>()
            managersData.forEach((emp: any) => {
              if (emp.reportingManager) {
                uniqueManagers.add(emp.reportingManager)
              }
              // Also add employees who are managers
              if (emp.roleFamily?.toLowerCase().includes('manager') || emp.designation?.toLowerCase().includes('manager')) {
                const name = emp.fullName || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || emp.name || ''
                if (name) uniqueManagers.add(name)
              }
            })
            setManagers(['All Managers', ...Array.from(uniqueManagers)])
          }
        } catch (error) {
          console.error('Error fetching managers:', error)
        }
      } catch (error) {
        console.error('Error fetching filter options:', error)
      }
    }
    
    fetchFilterOptions()
  }, [isAuthReady, tokenAvailable])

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
        if (selectedDepartment && selectedDepartment !== 'All Departments') queryParams.set('department', selectedDepartment)
        if (selectedStatus && selectedStatus !== 'All') queryParams.set('status', selectedStatus)
        if (selectedStore && selectedStore !== 'All Stores') queryParams.set('store', selectedStore)
        if (selectedRole && selectedRole !== 'All Roles') queryParams.set('role', selectedRole)
        if (selectedManager && selectedManager !== 'All Managers') queryParams.set('manager', selectedManager)
          const response = await apiClient.get('/api/hr/employees', {
            params: Object.fromEntries(queryParams)
          })
          const result = response.data
          
          // Backend might return: { data: [...], pagination: {...} } or just [...]
          let employeesList: Employee[] = []
          let paginationData: any = null
          
          if (Array.isArray(result)) {
            // Direct array response
            employeesList = result
          } else if (result.data && Array.isArray(result.data)) {
            // Nested data structure: { data: [...], pagination: {...} }
            employeesList = result.data
            paginationData = result.pagination
          } else if (result.employees && Array.isArray(result.employees)) {
            // Alternative structure: { employees: [...], pagination: {...} }
            employeesList = result.employees
            paginationData = result.pagination
          } else {
            employeesList = []
          }
          
          setEmployees(employeesList)
          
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
              employeesListLength: employeesList.length,
              currentPage,
              pageLimit,
              hasBackendTotal: !!totalCount,
              actualTotalRecords,
              rawPaginationData: paginationData
            })
            
            let finalTotalRecords = actualTotalRecords || totalCount || employeesList.length
            
            // CRITICAL: Only fetch actual count on page 1 if not already fetched
            if (!actualTotalRecords && currentPage === 1) {
              // Detect suspicious pagination
              const suspectIncorrectTotal = totalCount === pageLimit && 
                                           employeesList.length === pageLimit && 
                                           paginationData.pages === 1 && 
                                           paginationData.hasNext === false
              
              if (suspectIncorrectTotal) {
                console.warn('⚠️ Backend total looks incorrect, fetching actual count...')
                try {
                  const countResponse = await apiClient.get('/api/hr/employees', {
                    params: { 
                      page: 1, 
                      limit: 1000,
                      ...(searchTerm ? { search: searchTerm } : {}),
                      ...(selectedDepartment && selectedDepartment !== 'All Departments' ? { department: selectedDepartment } : {}),
                      ...(selectedStatus && selectedStatus !== 'All' ? { status: selectedStatus } : {}),
                      ...(selectedStore && selectedStore !== 'All Stores' ? { store: selectedStore } : {}),
                      ...(selectedRole && selectedRole !== 'All Roles' ? { role: selectedRole } : {}),
                      ...(selectedManager && selectedManager !== 'All Managers' ? { manager: selectedManager } : {})
                    }
                  })
                  
                  const countResult = countResponse.data
                  let actualTotal = totalCount
                  
                  if (countResult) {
                    const countPagination = countResult.pagination
                    if (countPagination) {
                      actualTotal = countPagination.totalRecords || 
                                   countPagination.total || 
                                   countPagination.count || 
                                   totalCount
                    }
                    
                    // Also check actual data length
                    const countData = Array.isArray(countResult) ? countResult : 
                                     (countResult.data && Array.isArray(countResult.data) ? countResult.data : 
                                     (countResult.employees && Array.isArray(countResult.employees) ? countResult.employees : []))
                    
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
            let totalCount = employeesList.length
            const hasMore = employeesList.length === 10
            
            if (hasMore) {
              // We have exactly 10 items, so there might be more - fetch with large limit to get total
              try {
                const countResponse = await apiClient.get('/api/hr/employees', {
                  params: { 
                    page: 1, 
                    limit: 1000, // Request large limit to get all employees
                    ...(searchTerm ? { search: searchTerm } : {}),
                    ...(selectedDepartment && selectedDepartment !== 'All Departments' ? { department: selectedDepartment } : {}),
                    ...(selectedStatus && selectedStatus !== 'All' ? { status: selectedStatus } : {}),
                    ...(selectedStore && selectedStore !== 'All Stores' ? { store: selectedStore } : {}),
                    ...(selectedRole && selectedRole !== 'All Roles' ? { role: selectedRole } : {}),
                    ...(selectedManager && selectedManager !== 'All Managers' ? { manager: selectedManager } : {})
                  }
                })
                
                if (countResponse.data) {
                  const countResult = countResponse.data
                  let allEmployees: Employee[] = []
                  
                  // Extract employees list
                  if (Array.isArray(countResult)) {
                    allEmployees = countResult
                  } else if (countResult.data && Array.isArray(countResult.data)) {
                    allEmployees = countResult.data
                  } else if (countResult.employees && Array.isArray(countResult.employees)) {
                    allEmployees = countResult.employees
                  }
                  
                  // Get total from pagination if available, otherwise use actual count
                  const countPagination = countResult.pagination || (countResult as any).pagination
                  if (countPagination) {
                    totalCount = countPagination.totalRecords || 
                                countPagination.total || 
                                countPagination.count || 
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
            const estimatedTotal = hasMore && totalCount === employeesList.length 
              ? (currentPage * 10) + 1 // If totalCount equals current page count and we have 10, estimate more
              : Math.max(totalCount, employeesList.length)
            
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
              employeesListLength: employeesList.length,
              finalHasNext: hasMore || calculatedHasNext
            })
            
            console.log('📊 Calculated pagination:', {
              totalCount,
              estimatedTotal,
              hasMore,
              employeesListLength: employeesList.length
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
        if (selectedDepartment && selectedDepartment !== 'All Departments') queryParams.set('department', selectedDepartment)
        if (selectedStatus && selectedStatus !== 'All') queryParams.set('status', selectedStatus)
        if (selectedStore && selectedStore !== 'All Stores') queryParams.set('store', selectedStore)
        if (selectedRole && selectedRole !== 'All Roles') queryParams.set('role', selectedRole)
        if (selectedManager && selectedManager !== 'All Managers') queryParams.set('manager', selectedManager)
        
        const refreshResponse = await apiClient.get('/api/hr/employees', {
          params: Object.fromEntries(queryParams)
        })
        const refreshResult = refreshResponse.data
        const employeesList = Array.isArray(refreshResult) ? refreshResult : (refreshResult?.data || refreshResult?.employees || [])
        setEmployees(employeesList)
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
        if (selectedDepartment && selectedDepartment !== 'All Departments') queryParams.set('department', selectedDepartment)
        if (selectedStatus && selectedStatus !== 'All') queryParams.set('status', selectedStatus)
        if (selectedStore && selectedStore !== 'All Stores') queryParams.set('store', selectedStore)
        if (selectedRole && selectedRole !== 'All Roles') queryParams.set('role', selectedRole)
        if (selectedManager && selectedManager !== 'All Managers') queryParams.set('manager', selectedManager)
        
        const refreshResponse = await apiClient.get('/api/hr/employees', {
          params: Object.fromEntries(queryParams)
        })
        const refreshResult = refreshResponse.data
        const employeesList = Array.isArray(refreshResult) ? refreshResult : (refreshResult?.data || refreshResult?.employees || [])
        setEmployees(employeesList)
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
      // Get auth token for authorization header
      const authStore = useAuthStore.getState()
      const token = authStore.token || localStorage.getItem('access_token') || localStorage.getItem('accessToken')
      
      // Use fetch directly for blob response
      const response = await fetch('/api/hr/employees/export', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        body: JSON.stringify({
          employeeIds: selectedEmployees,
          format: 'csv',
          filters: {
            department: selectedDepartment !== 'All Departments' ? selectedDepartment : undefined,
            status: selectedStatus !== 'All' ? selectedStatus : undefined,
            store: selectedStore !== 'All Stores' ? selectedStore : undefined,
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

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                Employee Management
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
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
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              ⚡ Quick Actions
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Frequently used actions for employee management
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              <Link href="/employees/onboarding">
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
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              🔍 Search & Filters
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Find and filter employees by various criteria
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4 sm:space-y-6">
              {/* Search */}
              <div>
                <Label htmlFor="search" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Search
                </Label>
                <div className="relative mt-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Enter name, ID, email, or department..."
                    className="pl-10 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>

              {/* Filter Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Store</Label>
                  <Select value={selectedStore} onValueChange={setSelectedStore}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Stores" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map((store) => (
                        <SelectItem key={store} value={store}>
                          {store}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Filter Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</Label>
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Roles" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Manager</Label>
                  <Select value={selectedManager} onValueChange={setSelectedManager}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Managers" />
                    </SelectTrigger>
                    <SelectContent>
                      {managers.map((manager) => (
                        <SelectItem key={manager} value={manager}>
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
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              👥 Employees Table
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              {loading ? 'Loading...' : `${pagination.totalRecords} employees found`}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                <span className="ml-3 text-gray-600 dark:text-gray-300">Loading employees...</span>
              </div>
            ) : employees.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-300">No employees found</p>
              </div>
            ) : (
              <>
                {/* Desktop Table View */}
                <div className="hidden lg:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">
                          <Checkbox
                            checked={selectAll}
                            onCheckedChange={handleSelectAll}
                            className="w-4 h-4"
                          />
                        </th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Employee ID</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Name</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Email</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Department</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Designation</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Store</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.map((employee) => (
                        <tr key={employee.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <Checkbox
                              checked={selectedEmployees.includes(employee.id)}
                              onCheckedChange={() => handleSelectEmployee(employee.id)}
                              className="w-4 h-4"
                            />
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-400">{employee.employeeId}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{employee.fullName}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.email}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.department}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.designation}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{employee.workLocation?.storeName || 'N/A'}</span>
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            {getStatusBadge(employee.status)}
                          </td>
                          <td className="py-2 sm:py-4 px-2 sm:px-4">
                            <div className="flex space-x-1 sm:space-x-2">
                              <Link href={`/employees/${employee.id}`}>
                                <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                  <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                                </Button>
                              </Link>
                              <Link href={`/employees/${employee.id}/edit`}>
                                <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                  <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                                </Button>
                              </Link>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 text-red-600 hover:text-red-700"
                                onClick={() => handleDeleteEmployee(employee.id)}
                              >
                                <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile/Tablet Card View */}
                <div className="lg:hidden space-y-4">
                  {employees.map((employee) => (
                    <Card key={employee.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Checkbox
                              checked={selectedEmployees.includes(employee.id)}
                              onCheckedChange={() => handleSelectEmployee(employee.id)}
                              className="w-4 h-4"
                            />
                            <div>
                              <h3 className="font-semibold text-gray-900 dark:text-white text-base">{employee.fullName}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{employee.employeeId}</p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Link href={`/employees/${employee.id}`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Link href={`/employees/${employee.id}/edit`}>
                              <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Department:</span>
                            <p className="font-medium text-gray-900 dark:text-white">{employee.department}</p>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Designation:</span>
                            <p className="font-medium text-gray-900 dark:text-white">{employee.designation}</p>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Store:</span>
                            <p className="font-medium text-gray-900 dark:text-white">{employee.workLocation?.storeName || 'N/A'}</p>
                          </div>
                          <div className="col-span-2">
                            <span className="text-gray-500 dark:text-gray-400">Status:</span>
                            <div className="mt-1">
                              {getStatusBadge(employee.status)}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>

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
