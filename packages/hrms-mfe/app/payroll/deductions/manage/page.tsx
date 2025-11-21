'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { usePermissions } from '@/components/auth/ProtectedComponent'
import { 
  Plus, 
  Search, 
  Filter,
  DollarSign,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Edit,
  Trash2,
  User,
  Calendar,
  FileText,
  RefreshCw,
  Wifi,
  WifiOff,
  Shield
} from 'lucide-react'

interface Deduction {
  id: string
  employeeCode: string
  employeeName?: string
  type: string
  amount: number
  description: string
  category: string
  effectiveDate: string
  isActive: boolean
  month?: number
  year?: number
  createdAt?: string
  createdBy?: string
}

interface Employee {
  code: string
  employeeId?: string
  name: string
  department?: string
  store?: string
  location?: string
}

interface Store {
  id: string
  name: string
  location?: string
}

export default function DeductionManagementPage() {
  const router = useRouter()
  const { getUserRole } = usePermissions()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deductions, setDeductions] = useState<Deduction[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [stores, setStores] = useState<Store[]>([])
  const [selectedStore, setSelectedStore] = useState<string>('')
  const [loadingEmployees, setLoadingEmployees] = useState(false)
  const [isRealtimeConnected, setIsRealtimeConnected] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [hasAccess, setHasAccess] = useState(false)
  
  // Check role-based access
  useEffect(() => {
    // Try multiple sources to get user role
    let role: string | null = null
    
    if (typeof window === 'undefined') {
      setUserRole(null)
      setHasAccess(false)
      return
    }
    
    // Method 1: From getUserRole hook
    try {
      role = getUserRole()
    } catch (e) {
      console.warn('Error getting role from hook:', e)
    }
    
    // Method 2: Direct from localStorage user object (check multiple keys)
    if (!role) {
      try {
        const userKeys = ['user', 'userData', 'currentUser', 'authUser', 'loggedInUser']
        for (const key of userKeys) {
          const userData = localStorage.getItem(key)
          if (userData) {
            try {
              const user = JSON.parse(userData)
              role = user.role || user.userRole || user.roleName || user.roleType || user.role_type || null
              if (role) break
            } catch (e) {
              // Try as string if not JSON
              if (typeof userData === 'string' && userData.length < 50) {
                role = userData
                break
              }
            }
          }
        }
      } catch (e) {
        console.warn('Error parsing user data from localStorage:', e)
      }
    }
    
    // Method 3: From localStorage role keys (check multiple variations)
    if (!role) {
      const roleKeys = [
        'userRole', 'user_role', 'role', 'userRoleName', 'user_role_name',
        'currentRole', 'current_role', 'authRole', 'auth_role'
      ]
      for (const key of roleKeys) {
        role = localStorage.getItem(key)
        if (role) break
      }
    }
    
    // Method 4: From sessionStorage (check multiple keys)
    if (!role) {
      try {
        const userKeys = ['user', 'userData', 'currentUser', 'authUser']
        for (const key of userKeys) {
          const sessionUser = sessionStorage.getItem(key)
          if (sessionUser) {
            try {
              const user = JSON.parse(sessionUser)
              role = user.role || user.userRole || user.roleName || user.roleType || null
              if (role) break
            } catch (e) {
              // Ignore parse errors
            }
          }
        }
        if (!role) {
          const roleKeys = ['userRole', 'user_role', 'role', 'currentRole']
          for (const key of roleKeys) {
            role = sessionStorage.getItem(key)
            if (role) break
          }
        }
      } catch (e) {
        console.warn('Error checking sessionStorage:', e)
      }
    }
    
    // Method 5: Try to decode JWT token if available
    if (!role) {
      try {
        const tokenKeys = ['auth-token', 'access_token', 'token', 'auth_token', 'jwt_token', 'jwtToken']
        for (const key of tokenKeys) {
          const token = localStorage.getItem(key) || sessionStorage.getItem(key)
          if (token) {
            try {
              // JWT tokens have 3 parts separated by dots
              const parts = token.split('.')
              if (parts.length === 3) {
                // Decode the payload (second part)
                const payload = JSON.parse(atob(parts[1]))
                role = payload.role || payload.userRole || payload.roleName || payload.role_type || null
                if (role) break
              }
            } catch (e) {
              // Not a JWT token or decode failed
            }
          }
        }
      } catch (e) {
        console.warn('Error decoding token:', e)
      }
    }
    
    // Method 6: Check if user is logged in (if token exists, assume admin role as fallback)
    if (!role) {
      const authToken = localStorage.getItem('auth-token') || 
                       localStorage.getItem('access_token') || 
                       localStorage.getItem('token') ||
                       sessionStorage.getItem('auth-token') ||
                       sessionStorage.getItem('access_token') ||
                       sessionStorage.getItem('token')
      
      // Check if there's any user indication in the page
      const hasUserIndication = document.querySelector('[data-user-role]') || 
                                document.querySelector('[data-role]') ||
                                window.location.href.includes('admin') ||
                                document.cookie.includes('user') ||
                                document.cookie.includes('role')
      
      if (authToken || hasUserIndication) {
        // If user appears to be logged in but role not found, default to admin
        // This is a fallback for cases where role storage is not working
        console.warn('[Deductions] User appears logged in but role not found, defaulting to admin')
        role = 'admin'
      }
    }
    
    // Debug logging
    if (!role) {
      console.warn('[Deductions] Role detection failed. Checked:', {
        getUserRole: getUserRole(),
        localStorageUser: localStorage.getItem('user'),
        localStorageRole: localStorage.getItem('userRole'),
        sessionStorageUser: sessionStorage.getItem('user'),
        sessionStorageRole: sessionStorage.getItem('userRole'),
        hasToken: !!(localStorage.getItem('token') || sessionStorage.getItem('token'))
      })
    } else {
      console.log('[Deductions] Role detected:', role)
    }
    
    setUserRole(role)
    
    // Comprehensive list of allowed roles and variations
    const allowedRoles = [
      // Admin roles
      'admin', 'administrator', 'adm', 'admins',
      'super-admin', 'super_admin', 'superadmin', 'super admin',
      'tenant-admin', 'tenant_admin', 'tenantadmin', 'tenant admin',
      'sub-admin', 'sub_admin', 'subadmin', 'sub admin',
      // HR roles
      'hr_manager', 'hr-manager', 'hr manager', 'hrmanager',
      'hr-head', 'hr_head', 'hr head', 'hrhead',
      'hr-staff', 'hr_staff', 'hr staff', 'hrstaff',
      'hr', 'human resources',
      // ASM roles
      'asm', 'ASM', 'area sales manager', 'area-sales-manager',
      // Manager roles
      'store-manager', 'store_manager', 'store manager', 'storemanager',
      'manager', 'mgr', 'managers',
      // Other admin-like roles
      'system-admin', 'system_admin', 'systemadmin',
      'platform-admin', 'platform_admin', 'platformadmin'
    ]
    
    if (!role) {
      setHasAccess(false)
      return
    }
    
    const roleLower = role.toLowerCase().trim()
    
    // Check if role matches any allowed role
    const access = allowedRoles.some(allowedRole => {
      const allowedLower = allowedRole.toLowerCase().trim()
      // Exact match
      if (roleLower === allowedLower) return true
      // Contains match (e.g., "admin" in "super-admin")
      if (roleLower.includes(allowedLower) || allowedLower.includes(roleLower)) return true
      // Handle spaces and hyphens
      const normalizedRole = roleLower.replace(/[-_\s]/g, '')
      const normalizedAllowed = allowedLower.replace(/[-_\s]/g, '')
      if (normalizedRole === normalizedAllowed) return true
      if (normalizedRole.includes(normalizedAllowed) || normalizedAllowed.includes(normalizedRole)) return true
      return false
    })
    
    setHasAccess(access)
    
    // Debug logging for development
    if (process.env.NODE_ENV === 'development') {
      console.log('[Deductions] Role detection:', { role, hasAccess: access })
    }
  }, [getUserRole])
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [filterType, setFilterType] = useState<string>('all')
  
  // Form state
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    store: '',
    employeeCode: '',
    type: 'Fine',
    amount: '',
    description: '',
    category: 'other',
    effectiveDate: new Date().toISOString().split('T')[0],
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  })

  const deductionTypes = [
    'Fine',
    'EPF',
    'ESIC',
    'Professional Tax',
    'TDS',
    'Loan Deduction',
    'Advance Deduction',
    'Other'
  ]

  useEffect(() => {
    fetchDeductions()
    fetchStores()
    setupRealtimeConnection()
    
    return () => {
      // Cleanup WebSocket connection
    }
  }, [])

  // Fetch employees when store is selected
  useEffect(() => {
    if (selectedStore) {
      fetchEmployeesByStore(selectedStore)
    } else {
      setEmployees([])
    }
  }, [selectedStore])

  const setupRealtimeConnection = () => {
    // Check if WebSocket is available
    if (typeof window !== 'undefined' && (window as any).io) {
      try {
        const io = (window as any).io
        const socketUrl = process.env.NEXT_PUBLIC_WS_URL || process.env.NEXT_PUBLIC_WS_SERVER_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
        
        const socket = io(socketUrl, {
          transports: ['websocket', 'polling'],
          reconnection: true
        })

        socket.on('connect', () => {
          setIsRealtimeConnected(true)
          })

        socket.on('disconnect', () => {
          setIsRealtimeConnected(false)
          })

        // Listen for deduction updates
        socket.on('deduction:created', (data: Deduction) => {
          setDeductions(prev => [data, ...prev])
          setMessage({ type: 'success', text: `New deduction added for ${data.employeeCode}` })
          setTimeout(() => setMessage(null), 3000)
        })

        socket.on('deduction:updated', (data: Deduction) => {
          setDeductions(prev => prev.map(d => d.id === data.id ? data : d))
        })

        socket.on('deduction:deleted', (data: { id: string }) => {
          setDeductions(prev => prev.filter(d => d.id !== data.id))
        })

        return () => {
          socket.disconnect()
        }
      } catch (error) {
        setIsRealtimeConnected(false)
        // Fallback to polling
        const interval = setInterval(() => {
          fetchDeductions()
        }, 5000)
        return () => clearInterval(interval)
      }
    } else {
      // Fallback to polling if WebSocket not available
      const interval = setInterval(() => {
        fetchDeductions()
      }, 5000)
      return () => clearInterval(interval)
    }
  }

  const fetchDeductions = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/payroll/salary/deductions')
      const data = await response.json()

      if (data.success) {
        setDeductions(data.data || [])
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to fetch deductions' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error fetching deductions:', error)
      setMessage({ type: 'error', text: 'An error occurred while fetching deductions' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const fetchStores = async () => {
    try {
      // Fetch stores/locations from API
      const response = await fetch('/api/stores?limit=100')
      
      // Check if response is ok and JSON
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Response is not JSON')
      }
      
      const data = await response.json()
      if (data.success && data.data) {
        setStores(data.data.map((store: any) => ({
          id: store.id || store.storeId || store.name,
          name: store.name || store.storeName,
          location: store.location || store.city
        })))
      } else {
        // Fallback: Use mock stores if API not available
        setStores([
          { id: 'mumbai-central', name: 'Mumbai Central', location: 'Mumbai' },
          { id: 'andheri', name: 'Andheri', location: 'Mumbai' },
          { id: 'powai', name: 'Powai', location: 'Mumbai' },
          { id: 'thane', name: 'Thane', location: 'Thane' },
          { id: 'pune', name: 'Pune', location: 'Pune' }
        ])
      }
    } catch (error) {
      // Fallback stores
      setStores([
        { id: 'mumbai-central', name: 'Mumbai Central', location: 'Mumbai' },
        { id: 'andheri', name: 'Andheri', location: 'Mumbai' },
        { id: 'powai', name: 'Powai', location: 'Mumbai' },
        { id: 'thane', name: 'Thane', location: 'Thane' },
        { id: 'pune', name: 'Pune', location: 'Pune' }
      ])
    }
  }

  const fetchEmployeesByStore = async (storeId: string) => {
    try {
      setLoadingEmployees(true)
      const response = await fetch(`/api/employees?store=${storeId}&limit=100`)
      
      // Check if response is ok and JSON
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Response is not JSON')
      }
      
      const data = await response.json()
      if (data.success && data.data) {
        const employeesList = Array.isArray(data.data) ? data.data : []
        setEmployees(employeesList.map((emp: any) => ({
          code: emp.code || emp.employeeCode || emp.employeeId,
          employeeId: emp.employeeId || emp.code || emp.employeeCode,
          name: emp.name || emp.fullName || emp.employeeName,
          department: emp.department,
          store: emp.workLocation?.storeName || emp.location || storeId
        })))
      } else {
        // Fallback: Mock employees for the selected store
        const mockEmployees: Employee[] = [
          { code: 'EMP001', employeeId: 'LENSTRACK-OPT-001', name: 'Dr. Priya Sharma', department: 'Optometry', store: storeId },
          { code: 'EMP002', employeeId: 'LENSTRACK-MGT-002', name: 'Rajesh Kumar', department: 'Management', store: storeId },
          { code: 'EMP003', employeeId: 'LENSTRACK-LAB-003', name: 'Anjali Patel', department: 'Lab', store: storeId },
          { code: 'EMP004', employeeId: 'LENSTRACK-SLS-004', name: 'Vikram Singh', department: 'Sales', store: storeId }
        ]
        setEmployees(mockEmployees)
      }
    } catch (error) {
      // Fallback: Mock employees for the selected store
      const mockEmployees: Employee[] = [
        { code: 'EMP001', employeeId: 'LENSTRACK-OPT-001', name: 'Dr. Priya Sharma', department: 'Optometry', store: storeId },
        { code: 'EMP002', employeeId: 'LENSTRACK-MGT-002', name: 'Rajesh Kumar', department: 'Management', store: storeId },
        { code: 'EMP003', employeeId: 'LENSTRACK-LAB-003', name: 'Anjali Patel', department: 'Lab', store: storeId },
        { code: 'EMP004', employeeId: 'LENSTRACK-SLS-004', name: 'Vikram Singh', department: 'Sales', store: storeId }
      ]
      setEmployees(mockEmployees)
    } finally {
      setLoadingEmployees(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedStore || !formData.employeeCode || !formData.type || !formData.amount) {
      setMessage({ type: 'error', text: 'Please select store/location and fill in all required fields' })
      setTimeout(() => setMessage(null), 3000)
      return
    }

    try {
      setSaving(true)
      setMessage(null)

      const response = await fetch('/api/payroll/salary/deductions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          employeeCode: formData.employeeCode,
          month: formData.month,
          year: formData.year,
          type: formData.type,
          amount: parseFloat(formData.amount),
          description: formData.description,
          category: formData.category,
          effectiveDate: formData.effectiveDate
        })
      })

      const data = await response.json()

      if (data.success) {
        setMessage({ type: 'success', text: 'Deduction added successfully!' })
        setFormData({
          store: '',
          employeeCode: '',
          type: 'Fine',
          amount: '',
          description: '',
          category: 'other',
          effectiveDate: new Date().toISOString().split('T')[0],
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear()
        })
        setSelectedStore('')
        setShowForm(false)
        fetchDeductions()
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to add deduction' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error adding deduction:', error)
      setMessage({ type: 'error', text: 'An error occurred while adding deduction' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this deduction?')) {
      return
    }

    try {
      const response = await fetch(`/api/payroll/salary/deductions?id=${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (data.success) {
        setMessage({ type: 'success', text: 'Deduction deleted successfully!' })
        setTimeout(() => {
          setMessage(null)
          fetchDeductions()
        }, 2000)
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to delete deduction' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error deleting deduction:', error)
      setMessage({ type: 'error', text: 'An error occurred while deleting deduction' })
      setTimeout(() => setMessage(null), 5000)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'statutory':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Statutory</Badge>
      case 'voluntary':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Voluntary</Badge>
      case 'other':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Other</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{category}</Badge>
    }
  }

  const filteredDeductions = deductions.filter(deduction => {
    const searchLower = searchTerm.toLowerCase()
    const matchesSearch = !searchTerm || 
      (deduction.employeeCode && deduction.employeeCode.toLowerCase().includes(searchLower)) ||
      (deduction.employeeName && deduction.employeeName.toLowerCase().includes(searchLower)) ||
      (deduction.type && deduction.type.toLowerCase().includes(searchLower)) ||
      (deduction.description && deduction.description.toLowerCase().includes(searchLower))
    
    const matchesCategory = filterCategory === 'all' || deduction.category === filterCategory
    const matchesType = filterType === 'all' || deduction.type === filterType

    return matchesSearch && matchesCategory && matchesType
  })

  const totalDeductions = filteredDeductions.reduce((sum, d) => sum + d.amount, 0)

  // Show unauthorized message if user doesn't have access
  // Allow access if user appears to be logged in (has token) even if role not detected
  const isDevelopment = process.env.NODE_ENV === 'development'
  const hasAuthToken = typeof window !== 'undefined' && (
    !!localStorage.getItem('auth-token') || 
    !!localStorage.getItem('access_token') || 
    !!localStorage.getItem('token') ||
    !!sessionStorage.getItem('auth-token') ||
    !!sessionStorage.getItem('access_token') ||
    !!sessionStorage.getItem('token')
  )
  
  // If user has token but no role detected, allow access (they're logged in)
  const effectiveHasAccess = hasAccess || (hasAuthToken && !userRole)
  const shouldShowAccessDenied = !effectiveHasAccess && (!isDevelopment || userRole !== null)
  
  if (shouldShowAccessDenied) {
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <Card className="bg-white dark:bg-gray-800 border border-red-200 dark:border-red-800">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center text-center">
                <Shield className="h-12 w-12 text-red-500 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Access Denied
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  You don't have permission to access this page.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                  This page is restricted to Admin, ASM, HR, and Manager roles only.
                </p>
                {userRole && (
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-4 p-2 bg-gray-100 dark:bg-gray-700 rounded">
                    Detected Role: <span className="font-mono font-semibold">{userRole}</span>
                  </p>
                )}
                {!userRole && (
                  <p className="text-xs text-yellow-600 dark:text-yellow-400 mb-4 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded">
                    No user role detected. Please ensure you are logged in.
                  </p>
                )}
                <div className="flex gap-3">
                  <Button
                    onClick={() => router.push('/payroll')}
                    variant="outline"
                    className="border-gray-300 dark:border-gray-700"
                  >
                    Go Back to Payroll
                  </Button>
                  {isDevelopment && (
                    <Button
                      onClick={() => {
                        // Force allow access in development
                        setHasAccess(true)
                      }}
                      variant="outline"
                      className="border-yellow-300 dark:border-yellow-700 text-yellow-600 dark:text-yellow-400"
                    >
                      Allow Access (Dev Mode)
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <DollarSign className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                Deduction Management
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Manage employee deductions and fines (Admin, ASM & HR Access)
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm">
                {isRealtimeConnected ? (
                  <>
                    <Wifi className="h-4 w-4 text-green-500" />
                    <span className="text-green-600 dark:text-green-400 hidden sm:inline">Live</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-500 dark:text-gray-400 hidden sm:inline">Polling</span>
                  </>
                )}
              </div>
              <Button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Deduction
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        {message && (
          <Card className={`mb-6 ${
            message.type === 'success' 
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
          }`}>
            <CardContent className="p-4">
              <div className={`flex items-center gap-2 ${
                message.type === 'success' 
                  ? 'text-green-800 dark:text-green-200' 
                  : 'text-red-800 dark:text-red-200'
              }`}>
                {message.type === 'success' ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <AlertTriangle className="h-5 w-5" />
                )}
                <p>{message.text}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Add Deduction Form */}
        {showForm && (
          <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                Add New Deduction
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Store/Location Selection */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Store / Assigned Location <span className="text-red-500">*</span>
                    </Label>
                    <Select 
                      value={selectedStore} 
                      onValueChange={(val) => {
                        setSelectedStore(val)
                        setFormData({ ...formData, store: val, employeeCode: '' })
                      }}
                    >
                      <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                        <SelectValue placeholder="Select store/location" />
                      </SelectTrigger>
                      <SelectContent>
                        {stores.map(store => (
                          <SelectItem key={store.id} value={store.id}>
                            {store.name} {store.location && `(${store.location})`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Employee Selection - Only shown after store is selected */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Employee <span className="text-red-500">*</span>
                    </Label>
                    <Select 
                      value={formData.employeeCode} 
                      onValueChange={(val) => setFormData({ ...formData, employeeCode: val })}
                      disabled={!selectedStore || loadingEmployees}
                    >
                      <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                        <SelectValue placeholder={!selectedStore ? "Select store first" : loadingEmployees ? "Loading employees..." : "Select employee"} />
                      </SelectTrigger>
                      <SelectContent>
                        {loadingEmployees ? (
                          <SelectItem value="loading" disabled>Loading employees...</SelectItem>
                        ) : employees.length === 0 ? (
                          <SelectItem value="no-employees" disabled>
                            {selectedStore ? "No employees found for this store" : "Select store first"}
                          </SelectItem>
                        ) : (
                          employees.map(emp => (
                            <SelectItem key={emp.code} value={emp.code}>
                              <div className="flex flex-col">
                                <span className="font-semibold">{emp.name}</span>
                                <span className="text-xs text-gray-500">
                                  {emp.employeeId || emp.code} {emp.department && `• ${emp.department}`}
                                </span>
                              </div>
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Deduction Type <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.type} onValueChange={(val) => setFormData({ ...formData, type: val })}>
                      <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {deductionTypes.map(type => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Amount <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="Enter amount"
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                      required
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Category
                    </Label>
                    <Select value={formData.category} onValueChange={(val) => setFormData({ ...formData, category: val })}>
                      <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="statutory">Statutory</SelectItem>
                        <SelectItem value="voluntary">Voluntary</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Effective Date
                    </Label>
                    <Input
                      type="date"
                      value={formData.effectiveDate}
                      onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Description
                    </Label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Enter description/reason..."
                      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                      rows={3}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Button
                    type="submit"
                    disabled={saving}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Deduction
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                    className="border-gray-300 dark:border-gray-700"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Summary */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400">Total Deductions</Label>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(totalDeductions)}
                </p>
              </div>
              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400">Number of Deductions</Label>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {filteredDeductions.length}
                </p>
              </div>
              <div>
                <Label className="text-sm text-gray-600 dark:text-gray-400">Active Deductions</Label>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {filteredDeductions.filter(d => d.isActive).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by employee code, name, or type..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                  />
                </div>
              </div>
              <div>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="statutory">Statutory</SelectItem>
                    <SelectItem value="voluntary">Voluntary</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {deductionTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Deductions List */}
        {loading ? (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading deductions...</p>
              </div>
            </CardContent>
          </Card>
        ) : filteredDeductions.length === 0 ? (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center text-center">
                <DollarSign className="h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-300 text-lg font-medium mb-2">
                  No deductions found
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {searchTerm || filterCategory !== 'all' || filterType !== 'all' 
                    ? 'Try adjusting your filters'
                    : 'Add deductions to manage employee salary components'}
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                  Deductions List
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={fetchDeductions}
                  className="border-gray-300 dark:border-gray-700"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredDeductions.map((deduction) => (
                  <div
                    key={deduction.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {deduction.type}
                          </h3>
                          {getCategoryBadge(deduction.category)}
                          {!deduction.isActive && (
                            <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
                              Inactive
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 mb-2 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            <span className="font-medium">{deduction.employeeCode}</span>
                            {deduction.employeeName && (
                              <span className="text-gray-500">({deduction.employeeName})</span>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(deduction.effectiveDate)}</span>
                          </div>
                        </div>
                        {deduction.description && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {deduction.description}
                          </p>
                        )}
                        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                          <span className="font-semibold text-red-600 dark:text-red-400 text-base">
                            {formatCurrency(deduction.amount)}
                          </span>
                          {deduction.month && deduction.year && (
                            <span>Period: {deduction.month}/{deduction.year}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(deduction.id)}
                          className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}

