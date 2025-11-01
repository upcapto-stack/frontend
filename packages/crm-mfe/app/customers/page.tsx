'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Users,
  UserCheck,
  UserPlus,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  Plus,
  BarChart3,
  Settings,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Tag,
  MapPin,
  Calendar,
  Heart,
  Gift,
  Wallet,
  CreditCard
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface Customer {
  id: string
  customerId: string
  name: string
  email: string
  phone: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other'
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  preferences?: {
    communication: string[]
    language: string
    timezone: string
  }
  tags?: string[]
  source?: string
  notes?: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  createdAt: string
  lastVisit?: string
  totalSpent?: number
  loyaltyPoints?: number
  walletBalance?: number
}

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  // Form state for creating new customer
  const [newCustomer, setNewCustomer] = useState({
    customerId: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      pincode: ''
    },
    preferences: {
      communication: ['email'],
      language: 'English',
      timezone: 'UTC+5:30'
    },
    tags: [] as string[],
    source: 'website',
    notes: ''
  })

  useEffect(() => {
    setMounted(true)
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockCustomers: Customer[] = [
        {
          id: '1',
          customerId: 'CUST001',
          name: 'Raj Kumar',
          email: 'raj.kumar@email.com',
          phone: '+91 98765 43210',
          dateOfBirth: '1990-05-15',
          gender: 'male',
          address: {
            street: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
            pincode: '400001'
          },
          preferences: {
            communication: ['email', 'sms'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['VIP', 'Premium'],
          source: 'website',
          notes: 'Regular customer, prefers premium products',
          status: 'vip',
          createdAt: '2024-01-15',
          lastVisit: '2024-01-20',
          totalSpent: 25000,
          loyaltyPoints: 1250,
          walletBalance: 500
        },
        {
          id: '2',
          customerId: 'CUST002',
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 43211',
          dateOfBirth: '1988-08-22',
          gender: 'female',
          address: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India',
            pincode: '110001'
          },
          preferences: {
            communication: ['email'],
            language: 'Hindi',
            timezone: 'UTC+5:30'
          },
          tags: ['New'],
          source: 'referral',
          notes: 'New customer, interested in eyewear',
          status: 'new',
          createdAt: '2024-01-18',
          lastVisit: '2024-01-18',
          totalSpent: 5000,
          loyaltyPoints: 250,
          walletBalance: 0
        },
        {
          id: '3',
          customerId: 'CUST003',
          name: 'Amit Singh',
          email: 'amit.singh@email.com',
          phone: '+91 98765 43212',
          dateOfBirth: '1985-12-10',
          gender: 'male',
          address: {
            street: '789 Business Plaza',
            city: 'Bangalore',
            state: 'Karnataka',
            country: 'India',
            pincode: '560001'
          },
          preferences: {
            communication: ['email', 'whatsapp'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['Regular'],
          source: 'walk-in',
          notes: 'Regular customer, prefers contact lenses',
          status: 'active',
          createdAt: '2023-12-01',
          lastVisit: '2024-01-19',
          totalSpent: 15000,
          loyaltyPoints: 750,
          walletBalance: 200
        }
      ]
      setCustomers(mockCustomers)
    } catch (error) {
      console.error('Error loading customers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCustomer = async () => {
    try {
      // Mock API call - replace with actual implementation
      const customer: Customer = {
        id: Date.now().toString(),
        customerId: newCustomer.customerId,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        dateOfBirth: newCustomer.dateOfBirth,
        gender: newCustomer.gender,
        address: newCustomer.address,
        preferences: newCustomer.preferences,
        tags: newCustomer.tags,
        source: newCustomer.source,
        notes: newCustomer.notes,
        status: 'new',
        createdAt: new Date().toISOString().split('T')[0],
        totalSpent: 0,
        loyaltyPoints: 0,
        walletBalance: 0
      }

      setCustomers([...customers, customer])
      setShowCreateDialog(false)
      setNewCustomer({
        customerId: '',
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'male',
        address: {
          street: '',
          city: '',
          state: '',
          country: 'India',
          pincode: ''
        },
        preferences: {
          communication: ['email'],
          language: 'English',
          timezone: 'UTC+5:30'
        },
        tags: [],
        source: 'website',
        notes: ''
      })
    } catch (error) {
      console.error('Error creating customer:', error)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  // Calculate stats from customers data
  const customerStats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    newCustomers: customers.filter(c => c.status === 'new').length,
    vipCustomers: customers.filter(c => c.status === 'vip').length,
    customerGrowth: 12.5,
    customerValue: customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0),
    retentionRate: 85,
    satisfaction: 4.8
  }

  const recentCustomers = customers.slice(0, 5).map(customer => ({
    name: customer.name,
    type: customer.status === 'vip' ? 'VIP Customer' : 
          customer.status === 'new' ? 'New Customer' : 'Active Customer',
    time: '2 hours ago',
    status: customer.status
  }))

  return (
    <ProtectedComponent requiredPermissions={['view_customers']}>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  👥 Customer Management Dashboard
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Last updated: {mounted ? lastRefresh : 'Loading...'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                {darkMode ? '☀️' : '🌙'}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
        {/* Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Customers</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{customerStats.totalCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={() => handleModuleClick('/crm/customers/all')}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Active Customers</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{customerStats.activeCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={() => handleModuleClick('/crm/customers/active')}>
                  View Active
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New Customers</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{customerStats.newCustomers}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={() => handleModuleClick('/crm/customers/new')}>
                  View New
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>VIP Customers</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{customerStats.vipCustomers}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={() => handleModuleClick('/crm/customers/vip')}>
                  View VIP
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Customer Growth</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>+{customerStats.customerGrowth}%</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Users,
  UserCheck,
  UserPlus,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  Plus,
  BarChart3,
  Settings,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Tag,
  MapPin,
  Calendar,
  Heart,
  Gift,
  Wallet,
  CreditCard
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface Customer {
  id: string
  customerId: string
  name: string
  email: string
  phone: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other'
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  preferences?: {
    communication: string[]
    language: string
    timezone: string
  }
  tags?: string[]
  source?: string
  notes?: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  createdAt: string
  lastVisit?: string
  totalSpent?: number
  loyaltyPoints?: number
  walletBalance?: number
}

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  // Form state for creating new customer
  const [newCustomer, setNewCustomer] = useState({
    customerId: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      pincode: ''
    },
    preferences: {
      communication: ['email'],
      language: 'English',
      timezone: 'UTC+5:30'
    },
    tags: [] as string[],
    source: 'website',
    notes: ''
  })

  useEffect(() => {
    setMounted(true)
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockCustomers: Customer[] = [
        {
          id: '1',
          customerId: 'CUST001',
          name: 'Raj Kumar',
          email: 'raj.kumar@email.com',
          phone: '+91 98765 43210',
          dateOfBirth: '1990-05-15',
          gender: 'male',
          address: {
            street: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
            pincode: '400001'
          },
          preferences: {
            communication: ['email', 'sms'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['VIP', 'Premium'],
          source: 'website',
          notes: 'Regular customer, prefers premium products',
          status: 'vip',
          createdAt: '2024-01-15',
          lastVisit: '2024-01-20',
          totalSpent: 25000,
          loyaltyPoints: 1250,
          walletBalance: 500
        },
        {
          id: '2',
          customerId: 'CUST002',
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 43211',
          dateOfBirth: '1988-08-22',
          gender: 'female',
          address: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India',
            pincode: '110001'
          },
          preferences: {
            communication: ['email'],
            language: 'Hindi',
            timezone: 'UTC+5:30'
          },
          tags: ['New'],
          source: 'referral',
          notes: 'New customer, interested in eyewear',
          status: 'new',
          createdAt: '2024-01-18',
          lastVisit: '2024-01-18',
          totalSpent: 5000,
          loyaltyPoints: 250,
          walletBalance: 0
        },
        {
          id: '3',
          customerId: 'CUST003',
          name: 'Amit Singh',
          email: 'amit.singh@email.com',
          phone: '+91 98765 43212',
          dateOfBirth: '1985-12-10',
          gender: 'male',
          address: {
            street: '789 Business Plaza',
            city: 'Bangalore',
            state: 'Karnataka',
            country: 'India',
            pincode: '560001'
          },
          preferences: {
            communication: ['email', 'whatsapp'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['Regular'],
          source: 'walk-in',
          notes: 'Regular customer, prefers contact lenses',
          status: 'active',
          createdAt: '2023-12-01',
          lastVisit: '2024-01-19',
          totalSpent: 15000,
          loyaltyPoints: 750,
          walletBalance: 200
        }
      ]
      setCustomers(mockCustomers)
    } catch (error) {
      console.error('Error loading customers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCustomer = async () => {
    try {
      // Mock API call - replace with actual implementation
      const customer: Customer = {
        id: Date.now().toString(),
        customerId: newCustomer.customerId,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        dateOfBirth: newCustomer.dateOfBirth,
        gender: newCustomer.gender,
        address: newCustomer.address,
        preferences: newCustomer.preferences,
        tags: newCustomer.tags,
        source: newCustomer.source,
        notes: newCustomer.notes,
        status: 'new',
        createdAt: new Date().toISOString().split('T')[0],
        totalSpent: 0,
        loyaltyPoints: 0,
        walletBalance: 0
      }

      setCustomers([...customers, customer])
      setShowCreateDialog(false)
      setNewCustomer({
        customerId: '',
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'male',
        address: {
          street: '',
          city: '',
          state: '',
          country: 'India',
          pincode: ''
        },
        preferences: {
          communication: ['email'],
          language: 'English',
          timezone: 'UTC+5:30'
        },
        tags: [],
        source: 'website',
        notes: ''
      })
    } catch (error) {
      console.error('Error creating customer:', error)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  // Calculate stats from customers data
  const customerStats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    newCustomers: customers.filter(c => c.status === 'new').length,
    vipCustomers: customers.filter(c => c.status === 'vip').length,
    customerGrowth: 12.5,
    customerValue: customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0),
    retentionRate: 85,
    satisfaction: 4.8
  }

  const recentCustomers = customers.slice(0, 5).map(customer => ({
    name: customer.name,
    type: customer.status === 'vip' ? 'VIP Customer' : 
          customer.status === 'new' ? 'New Customer' : 'Active Customer',
    time: '2 hours ago',
    status: customer.status
  }))

  
  const handleViewChart = () => {
    console.log('View Chart clicked');
    // TODO: Implement View Chart functionality
  };
return (
    <ProtectedComponent requiredPermissions={['view_customers']}>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  👥 Customer Management Dashboard
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Last updated: {mounted ? lastRefresh : 'Loading...'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                {darkMode ? '☀️' : '🌙'}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
        {/* Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Customers</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{customerStats.totalCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={() => handleModuleClick('/crm/customers/all')}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Active Customers</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{customerStats.activeCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={() => handleModuleClick('/crm/customers/active')}>
                  View Active
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New Customers</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{customerStats.newCustomers}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={() => handleModuleClick('/crm/customers/new')}>
                  View New
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>VIP Customers</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{customerStats.vipCustomers}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={() => handleModuleClick('/crm/customers/vip')}>
                  View VIP
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Customer Growth</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>+{customerStats.customerGrowth}%</div>
                <Buttonvariant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300" onClick={handleViewChart}>
                  View Chart
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Customer Value</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>₹{customerStats.customerValue.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Retention Rate</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{customerStats.retentionRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Satisfaction</h3>
                  <Star className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{customerStats.satisfaction}/5 Stars</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Reviews
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Customer
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Customer</DialogTitle>
                    <DialogDescription>
                      Add a new customer to the system with complete information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="customerId">Customer ID</Label>
                          <Input
                            id="customerId"
                            value={newCustomer.customerId}
                            onChange={(e) => setNewCustomer({ ...newCustomer, customerId: e.target.value })}
                            placeholder="CUST001"
                          />
                        </div>
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="john.doe@email.com"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <Label htmlFor="dateOfBirth">Date of Birth</Label>
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={newCustomer.dateOfBirth}
                            onChange={(e) => setNewCustomer({ ...newCustomer, dateOfBirth: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="gender">Gender</Label>
                          <Select value={newCustomer.gender} onValueChange={(value: any) => setNewCustomer({ ...newCustomer, gender: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Address Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street"
                            value={newCustomer.address.street}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, street: e.target.value }
                            })}
                            placeholder="123 Main Street"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={newCustomer.address.city}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, city: e.target.value }
                            })}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={newCustomer.address.state}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, state: e.target.value }
                            })}
                            placeholder="Maharashtra"
                          />
                        </div>
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={newCustomer.address.country}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, country: e.target.value }
                            })}
                            placeholder="India"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pincode">Pincode</Label>
                          <Input
                            id="pincode"
                            value={newCustomer.address.pincode}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, pincode: e.target.value }
                            })}
                            placeholder="400001"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Preferences</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Communication Preferences</Label>
                          <div className="space-y-2 mt-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('email')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'email']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'email')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">Email</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('sms')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'sms']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'sms')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">SMS</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('whatsapp')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'whatsapp']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'whatsapp')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">WhatsApp</Label>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="language">Language</Label>
                          <Select value={newCustomer.preferences.language} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, language: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="English">English</SelectItem>
                              <SelectItem value="Hindi">Hindi</SelectItem>
                              <SelectItem value="Tamil">Tamil</SelectItem>
                              <SelectItem value="Telugu">Telugu</SelectItem>
                              <SelectItem value="Bengali">Bengali</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={newCustomer.preferences.timezone} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, timezone: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC+5:30">UTC+5:30 (IST)</SelectItem>
                              <SelectItem value="UTC+5:00">UTC+5:00 (PKT)</SelectItem>
                              <SelectItem value="UTC+6:00">UTC+6:00 (BST)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Additional Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="source">Source</Label>
                          <Select value={newCustomer.source} onValueChange={(value) => setNewCustomer({ ...newCustomer, source: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="website">Website</SelectItem>
                              <SelectItem value="referral">Referral</SelectItem>
                              <SelectItem value="walk-in">Walk-in</SelectItem>
                              <SelectItem value="social-media">Social Media</SelectItem>
                              <SelectItem value="advertisement">Advertisement</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="tags">Tags (comma separated)</Label>
                          <Input
                            id="tags"
                            value={newCustomer.tags.join(', ')}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                            })}
                            placeholder="VIP, Premium, Regular"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          value={newCustomer.notes}
                          onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                          placeholder="Additional notes about the customer..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateCustomer}>
                        Create Customer
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button
                onClick={() => handleModuleClick('/crm/customers/segments')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Segments
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/vip')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Award className="h-4 w-4 mr-2" />
                VIP
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/loyalty')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Gift className="h-4 w-4 mr-2" />
                Loyalty Program
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/wallet')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Wallet className="h-4 w-4 mr-2" />
                Wallet Management
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/settings')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Customers</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Latest customer activities with enhanced information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customers.slice(0, 5).map((customer) => (
                <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      customer.status === 'vip' ? 'bg-yellow-500' :
                      customer.status === 'active' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        👤 {customer.name}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {customer.customerId} • {customer.email}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Gift className="h-3 w-3 text-purple-500" />
                          <span className="text-xs text-purple-600 dark:text-purple-400">
                            {customer.loyaltyPoints || 0} pts
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Wallet className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600 dark:text-green-400">
                            ₹{customer.walletBalance || 0}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            ₹{customer.totalSpent || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <Badge variant={customer.status === 'vip' ? 'default' : customer.status === 'active' ? 'secondary' : 'outline'}>
                        {customer.status.toUpperCase()}
                      </Badge>
                      <div className="flex items-center space-x-1 mt-1">
                        {customer.tags?.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={() => handleModuleClick('/crm/customers/all')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                VIEW ALL CUSTOMERS
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </ProtectedComponent>
  )
}
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Customer Value</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>₹{customerStats.customerValue.toLocaleString()}</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Users,
  UserCheck,
  UserPlus,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  Plus,
  BarChart3,
  Settings,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Tag,
  MapPin,
  Calendar,
  Heart,
  Gift,
  Wallet,
  CreditCard
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface Customer {
  id: string
  customerId: string
  name: string
  email: string
  phone: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other'
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  preferences?: {
    communication: string[]
    language: string
    timezone: string
  }
  tags?: string[]
  source?: string
  notes?: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  createdAt: string
  lastVisit?: string
  totalSpent?: number
  loyaltyPoints?: number
  walletBalance?: number
}

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  // Form state for creating new customer
  const [newCustomer, setNewCustomer] = useState({
    customerId: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      pincode: ''
    },
    preferences: {
      communication: ['email'],
      language: 'English',
      timezone: 'UTC+5:30'
    },
    tags: [] as string[],
    source: 'website',
    notes: ''
  })

  useEffect(() => {
    setMounted(true)
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockCustomers: Customer[] = [
        {
          id: '1',
          customerId: 'CUST001',
          name: 'Raj Kumar',
          email: 'raj.kumar@email.com',
          phone: '+91 98765 43210',
          dateOfBirth: '1990-05-15',
          gender: 'male',
          address: {
            street: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
            pincode: '400001'
          },
          preferences: {
            communication: ['email', 'sms'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['VIP', 'Premium'],
          source: 'website',
          notes: 'Regular customer, prefers premium products',
          status: 'vip',
          createdAt: '2024-01-15',
          lastVisit: '2024-01-20',
          totalSpent: 25000,
          loyaltyPoints: 1250,
          walletBalance: 500
        },
        {
          id: '2',
          customerId: 'CUST002',
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 43211',
          dateOfBirth: '1988-08-22',
          gender: 'female',
          address: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India',
            pincode: '110001'
          },
          preferences: {
            communication: ['email'],
            language: 'Hindi',
            timezone: 'UTC+5:30'
          },
          tags: ['New'],
          source: 'referral',
          notes: 'New customer, interested in eyewear',
          status: 'new',
          createdAt: '2024-01-18',
          lastVisit: '2024-01-18',
          totalSpent: 5000,
          loyaltyPoints: 250,
          walletBalance: 0
        },
        {
          id: '3',
          customerId: 'CUST003',
          name: 'Amit Singh',
          email: 'amit.singh@email.com',
          phone: '+91 98765 43212',
          dateOfBirth: '1985-12-10',
          gender: 'male',
          address: {
            street: '789 Business Plaza',
            city: 'Bangalore',
            state: 'Karnataka',
            country: 'India',
            pincode: '560001'
          },
          preferences: {
            communication: ['email', 'whatsapp'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['Regular'],
          source: 'walk-in',
          notes: 'Regular customer, prefers contact lenses',
          status: 'active',
          createdAt: '2023-12-01',
          lastVisit: '2024-01-19',
          totalSpent: 15000,
          loyaltyPoints: 750,
          walletBalance: 200
        }
      ]
      setCustomers(mockCustomers)
    } catch (error) {
      console.error('Error loading customers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCustomer = async () => {
    try {
      // Mock API call - replace with actual implementation
      const customer: Customer = {
        id: Date.now().toString(),
        customerId: newCustomer.customerId,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        dateOfBirth: newCustomer.dateOfBirth,
        gender: newCustomer.gender,
        address: newCustomer.address,
        preferences: newCustomer.preferences,
        tags: newCustomer.tags,
        source: newCustomer.source,
        notes: newCustomer.notes,
        status: 'new',
        createdAt: new Date().toISOString().split('T')[0],
        totalSpent: 0,
        loyaltyPoints: 0,
        walletBalance: 0
      }

      setCustomers([...customers, customer])
      setShowCreateDialog(false)
      setNewCustomer({
        customerId: '',
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'male',
        address: {
          street: '',
          city: '',
          state: '',
          country: 'India',
          pincode: ''
        },
        preferences: {
          communication: ['email'],
          language: 'English',
          timezone: 'UTC+5:30'
        },
        tags: [],
        source: 'website',
        notes: ''
      })
    } catch (error) {
      console.error('Error creating customer:', error)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  // Calculate stats from customers data
  const customerStats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    newCustomers: customers.filter(c => c.status === 'new').length,
    vipCustomers: customers.filter(c => c.status === 'vip').length,
    customerGrowth: 12.5,
    customerValue: customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0),
    retentionRate: 85,
    satisfaction: 4.8
  }

  const recentCustomers = customers.slice(0, 5).map(customer => ({
    name: customer.name,
    type: customer.status === 'vip' ? 'VIP Customer' : 
          customer.status === 'new' ? 'New Customer' : 'Active Customer',
    time: '2 hours ago',
    status: customer.status
  }))

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <ProtectedComponent requiredPermissions={['view_customers']}>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  👥 Customer Management Dashboard
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Last updated: {mounted ? lastRefresh : 'Loading...'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                {darkMode ? '☀️' : '🌙'}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
        {/* Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Customers</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{customerStats.totalCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={() => handleModuleClick('/crm/customers/all')}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Active Customers</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{customerStats.activeCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={() => handleModuleClick('/crm/customers/active')}>
                  View Active
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New Customers</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{customerStats.newCustomers}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={() => handleModuleClick('/crm/customers/new')}>
                  View New
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>VIP Customers</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{customerStats.vipCustomers}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={() => handleModuleClick('/crm/customers/vip')}>
                  View VIP
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Customer Growth</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>+{customerStats.customerGrowth}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Chart
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Customer Value</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>₹{customerStats.customerValue.toLocaleString()}</div>
                <Buttonvariant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Retention Rate</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{customerStats.retentionRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Satisfaction</h3>
                  <Star className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{customerStats.satisfaction}/5 Stars</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Reviews
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Customer
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Customer</DialogTitle>
                    <DialogDescription>
                      Add a new customer to the system with complete information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="customerId">Customer ID</Label>
                          <Input
                            id="customerId"
                            value={newCustomer.customerId}
                            onChange={(e) => setNewCustomer({ ...newCustomer, customerId: e.target.value })}
                            placeholder="CUST001"
                          />
                        </div>
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="john.doe@email.com"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <Label htmlFor="dateOfBirth">Date of Birth</Label>
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={newCustomer.dateOfBirth}
                            onChange={(e) => setNewCustomer({ ...newCustomer, dateOfBirth: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="gender">Gender</Label>
                          <Select value={newCustomer.gender} onValueChange={(value: any) => setNewCustomer({ ...newCustomer, gender: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Address Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street"
                            value={newCustomer.address.street}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, street: e.target.value }
                            })}
                            placeholder="123 Main Street"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={newCustomer.address.city}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, city: e.target.value }
                            })}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={newCustomer.address.state}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, state: e.target.value }
                            })}
                            placeholder="Maharashtra"
                          />
                        </div>
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={newCustomer.address.country}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, country: e.target.value }
                            })}
                            placeholder="India"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pincode">Pincode</Label>
                          <Input
                            id="pincode"
                            value={newCustomer.address.pincode}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, pincode: e.target.value }
                            })}
                            placeholder="400001"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Preferences</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Communication Preferences</Label>
                          <div className="space-y-2 mt-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('email')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'email']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'email')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">Email</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('sms')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'sms']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'sms')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">SMS</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('whatsapp')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'whatsapp']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'whatsapp')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">WhatsApp</Label>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="language">Language</Label>
                          <Select value={newCustomer.preferences.language} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, language: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="English">English</SelectItem>
                              <SelectItem value="Hindi">Hindi</SelectItem>
                              <SelectItem value="Tamil">Tamil</SelectItem>
                              <SelectItem value="Telugu">Telugu</SelectItem>
                              <SelectItem value="Bengali">Bengali</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={newCustomer.preferences.timezone} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, timezone: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC+5:30">UTC+5:30 (IST)</SelectItem>
                              <SelectItem value="UTC+5:00">UTC+5:00 (PKT)</SelectItem>
                              <SelectItem value="UTC+6:00">UTC+6:00 (BST)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Additional Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="source">Source</Label>
                          <Select value={newCustomer.source} onValueChange={(value) => setNewCustomer({ ...newCustomer, source: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="website">Website</SelectItem>
                              <SelectItem value="referral">Referral</SelectItem>
                              <SelectItem value="walk-in">Walk-in</SelectItem>
                              <SelectItem value="social-media">Social Media</SelectItem>
                              <SelectItem value="advertisement">Advertisement</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="tags">Tags (comma separated)</Label>
                          <Input
                            id="tags"
                            value={newCustomer.tags.join(', ')}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                            })}
                            placeholder="VIP, Premium, Regular"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          value={newCustomer.notes}
                          onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                          placeholder="Additional notes about the customer..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateCustomer}>
                        Create Customer
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button
                onClick={() => handleModuleClick('/crm/customers/segments')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Segments
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/vip')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Award className="h-4 w-4 mr-2" />
                VIP
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/loyalty')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Gift className="h-4 w-4 mr-2" />
                Loyalty Program
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/wallet')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Wallet className="h-4 w-4 mr-2" />
                Wallet Management
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/settings')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Customers</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Latest customer activities with enhanced information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customers.slice(0, 5).map((customer) => (
                <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      customer.status === 'vip' ? 'bg-yellow-500' :
                      customer.status === 'active' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        👤 {customer.name}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {customer.customerId} • {customer.email}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Gift className="h-3 w-3 text-purple-500" />
                          <span className="text-xs text-purple-600 dark:text-purple-400">
                            {customer.loyaltyPoints || 0} pts
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Wallet className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600 dark:text-green-400">
                            ₹{customer.walletBalance || 0}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            ₹{customer.totalSpent || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <Badge variant={customer.status === 'vip' ? 'default' : customer.status === 'active' ? 'secondary' : 'outline'}>
                        {customer.status.toUpperCase()}
                      </Badge>
                      <div className="flex items-center space-x-1 mt-1">
                        {customer.tags?.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={() => handleModuleClick('/crm/customers/all')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                VIEW ALL CUSTOMERS
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </ProtectedComponent>
  )
}
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Retention Rate</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{customerStats.retentionRate}%</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Users,
  UserCheck,
  UserPlus,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  Plus,
  BarChart3,
  Settings,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Tag,
  MapPin,
  Calendar,
  Heart,
  Gift,
  Wallet,
  CreditCard
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface Customer {
  id: string
  customerId: string
  name: string
  email: string
  phone: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other'
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  preferences?: {
    communication: string[]
    language: string
    timezone: string
  }
  tags?: string[]
  source?: string
  notes?: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  createdAt: string
  lastVisit?: string
  totalSpent?: number
  loyaltyPoints?: number
  walletBalance?: number
}

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  // Form state for creating new customer
  const [newCustomer, setNewCustomer] = useState({
    customerId: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      pincode: ''
    },
    preferences: {
      communication: ['email'],
      language: 'English',
      timezone: 'UTC+5:30'
    },
    tags: [] as string[],
    source: 'website',
    notes: ''
  })

  useEffect(() => {
    setMounted(true)
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockCustomers: Customer[] = [
        {
          id: '1',
          customerId: 'CUST001',
          name: 'Raj Kumar',
          email: 'raj.kumar@email.com',
          phone: '+91 98765 43210',
          dateOfBirth: '1990-05-15',
          gender: 'male',
          address: {
            street: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
            pincode: '400001'
          },
          preferences: {
            communication: ['email', 'sms'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['VIP', 'Premium'],
          source: 'website',
          notes: 'Regular customer, prefers premium products',
          status: 'vip',
          createdAt: '2024-01-15',
          lastVisit: '2024-01-20',
          totalSpent: 25000,
          loyaltyPoints: 1250,
          walletBalance: 500
        },
        {
          id: '2',
          customerId: 'CUST002',
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 43211',
          dateOfBirth: '1988-08-22',
          gender: 'female',
          address: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India',
            pincode: '110001'
          },
          preferences: {
            communication: ['email'],
            language: 'Hindi',
            timezone: 'UTC+5:30'
          },
          tags: ['New'],
          source: 'referral',
          notes: 'New customer, interested in eyewear',
          status: 'new',
          createdAt: '2024-01-18',
          lastVisit: '2024-01-18',
          totalSpent: 5000,
          loyaltyPoints: 250,
          walletBalance: 0
        },
        {
          id: '3',
          customerId: 'CUST003',
          name: 'Amit Singh',
          email: 'amit.singh@email.com',
          phone: '+91 98765 43212',
          dateOfBirth: '1985-12-10',
          gender: 'male',
          address: {
            street: '789 Business Plaza',
            city: 'Bangalore',
            state: 'Karnataka',
            country: 'India',
            pincode: '560001'
          },
          preferences: {
            communication: ['email', 'whatsapp'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['Regular'],
          source: 'walk-in',
          notes: 'Regular customer, prefers contact lenses',
          status: 'active',
          createdAt: '2023-12-01',
          lastVisit: '2024-01-19',
          totalSpent: 15000,
          loyaltyPoints: 750,
          walletBalance: 200
        }
      ]
      setCustomers(mockCustomers)
    } catch (error) {
      console.error('Error loading customers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCustomer = async () => {
    try {
      // Mock API call - replace with actual implementation
      const customer: Customer = {
        id: Date.now().toString(),
        customerId: newCustomer.customerId,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        dateOfBirth: newCustomer.dateOfBirth,
        gender: newCustomer.gender,
        address: newCustomer.address,
        preferences: newCustomer.preferences,
        tags: newCustomer.tags,
        source: newCustomer.source,
        notes: newCustomer.notes,
        status: 'new',
        createdAt: new Date().toISOString().split('T')[0],
        totalSpent: 0,
        loyaltyPoints: 0,
        walletBalance: 0
      }

      setCustomers([...customers, customer])
      setShowCreateDialog(false)
      setNewCustomer({
        customerId: '',
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'male',
        address: {
          street: '',
          city: '',
          state: '',
          country: 'India',
          pincode: ''
        },
        preferences: {
          communication: ['email'],
          language: 'English',
          timezone: 'UTC+5:30'
        },
        tags: [],
        source: 'website',
        notes: ''
      })
    } catch (error) {
      console.error('Error creating customer:', error)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  // Calculate stats from customers data
  const customerStats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    newCustomers: customers.filter(c => c.status === 'new').length,
    vipCustomers: customers.filter(c => c.status === 'vip').length,
    customerGrowth: 12.5,
    customerValue: customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0),
    retentionRate: 85,
    satisfaction: 4.8
  }

  const recentCustomers = customers.slice(0, 5).map(customer => ({
    name: customer.name,
    type: customer.status === 'vip' ? 'VIP Customer' : 
          customer.status === 'new' ? 'New Customer' : 'Active Customer',
    time: '2 hours ago',
    status: customer.status
  }))

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
  };
return (
    <ProtectedComponent requiredPermissions={['view_customers']}>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  👥 Customer Management Dashboard
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Last updated: {mounted ? lastRefresh : 'Loading...'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                {darkMode ? '☀️' : '🌙'}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
        {/* Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Customers</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{customerStats.totalCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={() => handleModuleClick('/crm/customers/all')}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Active Customers</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{customerStats.activeCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={() => handleModuleClick('/crm/customers/active')}>
                  View Active
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New Customers</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{customerStats.newCustomers}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={() => handleModuleClick('/crm/customers/new')}>
                  View New
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>VIP Customers</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{customerStats.vipCustomers}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={() => handleModuleClick('/crm/customers/vip')}>
                  View VIP
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Customer Growth</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>+{customerStats.customerGrowth}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Chart
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Customer Value</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>₹{customerStats.customerValue.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Retention Rate</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{customerStats.retentionRate}%</div>
                <Buttonvariant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300" onClick={handleViewDetails}>
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Satisfaction</h3>
                  <Star className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{customerStats.satisfaction}/5 Stars</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Reviews
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Customer
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Customer</DialogTitle>
                    <DialogDescription>
                      Add a new customer to the system with complete information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="customerId">Customer ID</Label>
                          <Input
                            id="customerId"
                            value={newCustomer.customerId}
                            onChange={(e) => setNewCustomer({ ...newCustomer, customerId: e.target.value })}
                            placeholder="CUST001"
                          />
                        </div>
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="john.doe@email.com"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <Label htmlFor="dateOfBirth">Date of Birth</Label>
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={newCustomer.dateOfBirth}
                            onChange={(e) => setNewCustomer({ ...newCustomer, dateOfBirth: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="gender">Gender</Label>
                          <Select value={newCustomer.gender} onValueChange={(value: any) => setNewCustomer({ ...newCustomer, gender: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Address Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street"
                            value={newCustomer.address.street}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, street: e.target.value }
                            })}
                            placeholder="123 Main Street"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={newCustomer.address.city}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, city: e.target.value }
                            })}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={newCustomer.address.state}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, state: e.target.value }
                            })}
                            placeholder="Maharashtra"
                          />
                        </div>
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={newCustomer.address.country}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, country: e.target.value }
                            })}
                            placeholder="India"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pincode">Pincode</Label>
                          <Input
                            id="pincode"
                            value={newCustomer.address.pincode}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, pincode: e.target.value }
                            })}
                            placeholder="400001"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Preferences</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Communication Preferences</Label>
                          <div className="space-y-2 mt-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('email')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'email']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'email')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">Email</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('sms')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'sms']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'sms')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">SMS</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('whatsapp')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'whatsapp']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'whatsapp')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">WhatsApp</Label>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="language">Language</Label>
                          <Select value={newCustomer.preferences.language} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, language: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="English">English</SelectItem>
                              <SelectItem value="Hindi">Hindi</SelectItem>
                              <SelectItem value="Tamil">Tamil</SelectItem>
                              <SelectItem value="Telugu">Telugu</SelectItem>
                              <SelectItem value="Bengali">Bengali</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={newCustomer.preferences.timezone} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, timezone: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC+5:30">UTC+5:30 (IST)</SelectItem>
                              <SelectItem value="UTC+5:00">UTC+5:00 (PKT)</SelectItem>
                              <SelectItem value="UTC+6:00">UTC+6:00 (BST)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Additional Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="source">Source</Label>
                          <Select value={newCustomer.source} onValueChange={(value) => setNewCustomer({ ...newCustomer, source: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="website">Website</SelectItem>
                              <SelectItem value="referral">Referral</SelectItem>
                              <SelectItem value="walk-in">Walk-in</SelectItem>
                              <SelectItem value="social-media">Social Media</SelectItem>
                              <SelectItem value="advertisement">Advertisement</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="tags">Tags (comma separated)</Label>
                          <Input
                            id="tags"
                            value={newCustomer.tags.join(', ')}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                            })}
                            placeholder="VIP, Premium, Regular"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          value={newCustomer.notes}
                          onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                          placeholder="Additional notes about the customer..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateCustomer}>
                        Create Customer
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button
                onClick={() => handleModuleClick('/crm/customers/segments')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Segments
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/vip')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Award className="h-4 w-4 mr-2" />
                VIP
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/loyalty')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Gift className="h-4 w-4 mr-2" />
                Loyalty Program
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/wallet')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Wallet className="h-4 w-4 mr-2" />
                Wallet Management
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/settings')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Customers</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Latest customer activities with enhanced information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customers.slice(0, 5).map((customer) => (
                <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      customer.status === 'vip' ? 'bg-yellow-500' :
                      customer.status === 'active' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        👤 {customer.name}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {customer.customerId} • {customer.email}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Gift className="h-3 w-3 text-purple-500" />
                          <span className="text-xs text-purple-600 dark:text-purple-400">
                            {customer.loyaltyPoints || 0} pts
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Wallet className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600 dark:text-green-400">
                            ₹{customer.walletBalance || 0}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            ₹{customer.totalSpent || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <Badge variant={customer.status === 'vip' ? 'default' : customer.status === 'active' ? 'secondary' : 'outline'}>
                        {customer.status.toUpperCase()}
                      </Badge>
                      <div className="flex items-center space-x-1 mt-1">
                        {customer.tags?.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={() => handleModuleClick('/crm/customers/all')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                VIEW ALL CUSTOMERS
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </ProtectedComponent>
  )
}
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Satisfaction</h3>
                  <Star className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{customerStats.satisfaction}/5 Stars</div>
                'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Users,
  UserCheck,
  UserPlus,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  Plus,
  BarChart3,
  Settings,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Tag,
  MapPin,
  Calendar,
  Heart,
  Gift,
  Wallet,
  CreditCard
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface Customer {
  id: string
  customerId: string
  name: string
  email: string
  phone: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other'
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  preferences?: {
    communication: string[]
    language: string
    timezone: string
  }
  tags?: string[]
  source?: string
  notes?: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  createdAt: string
  lastVisit?: string
  totalSpent?: number
  loyaltyPoints?: number
  walletBalance?: number
}

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  // Form state for creating new customer
  const [newCustomer, setNewCustomer] = useState({
    customerId: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      pincode: ''
    },
    preferences: {
      communication: ['email'],
      language: 'English',
      timezone: 'UTC+5:30'
    },
    tags: [] as string[],
    source: 'website',
    notes: ''
  })

  useEffect(() => {
    setMounted(true)
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockCustomers: Customer[] = [
        {
          id: '1',
          customerId: 'CUST001',
          name: 'Raj Kumar',
          email: 'raj.kumar@email.com',
          phone: '+91 98765 43210',
          dateOfBirth: '1990-05-15',
          gender: 'male',
          address: {
            street: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
            pincode: '400001'
          },
          preferences: {
            communication: ['email', 'sms'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['VIP', 'Premium'],
          source: 'website',
          notes: 'Regular customer, prefers premium products',
          status: 'vip',
          createdAt: '2024-01-15',
          lastVisit: '2024-01-20',
          totalSpent: 25000,
          loyaltyPoints: 1250,
          walletBalance: 500
        },
        {
          id: '2',
          customerId: 'CUST002',
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 43211',
          dateOfBirth: '1988-08-22',
          gender: 'female',
          address: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India',
            pincode: '110001'
          },
          preferences: {
            communication: ['email'],
            language: 'Hindi',
            timezone: 'UTC+5:30'
          },
          tags: ['New'],
          source: 'referral',
          notes: 'New customer, interested in eyewear',
          status: 'new',
          createdAt: '2024-01-18',
          lastVisit: '2024-01-18',
          totalSpent: 5000,
          loyaltyPoints: 250,
          walletBalance: 0
        },
        {
          id: '3',
          customerId: 'CUST003',
          name: 'Amit Singh',
          email: 'amit.singh@email.com',
          phone: '+91 98765 43212',
          dateOfBirth: '1985-12-10',
          gender: 'male',
          address: {
            street: '789 Business Plaza',
            city: 'Bangalore',
            state: 'Karnataka',
            country: 'India',
            pincode: '560001'
          },
          preferences: {
            communication: ['email', 'whatsapp'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['Regular'],
          source: 'walk-in',
          notes: 'Regular customer, prefers contact lenses',
          status: 'active',
          createdAt: '2023-12-01',
          lastVisit: '2024-01-19',
          totalSpent: 15000,
          loyaltyPoints: 750,
          walletBalance: 200
        }
      ]
      setCustomers(mockCustomers)
    } catch (error) {
      console.error('Error loading customers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCustomer = async () => {
    try {
      // Mock API call - replace with actual implementation
      const customer: Customer = {
        id: Date.now().toString(),
        customerId: newCustomer.customerId,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        dateOfBirth: newCustomer.dateOfBirth,
        gender: newCustomer.gender,
        address: newCustomer.address,
        preferences: newCustomer.preferences,
        tags: newCustomer.tags,
        source: newCustomer.source,
        notes: newCustomer.notes,
        status: 'new',
        createdAt: new Date().toISOString().split('T')[0],
        totalSpent: 0,
        loyaltyPoints: 0,
        walletBalance: 0
      }

      setCustomers([...customers, customer])
      setShowCreateDialog(false)
      setNewCustomer({
        customerId: '',
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'male',
        address: {
          street: '',
          city: '',
          state: '',
          country: 'India',
          pincode: ''
        },
        preferences: {
          communication: ['email'],
          language: 'English',
          timezone: 'UTC+5:30'
        },
        tags: [],
        source: 'website',
        notes: ''
      })
    } catch (error) {
      console.error('Error creating customer:', error)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  // Calculate stats from customers data
  const customerStats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    newCustomers: customers.filter(c => c.status === 'new').length,
    vipCustomers: customers.filter(c => c.status === 'vip').length,
    customerGrowth: 12.5,
    customerValue: customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0),
    retentionRate: 85,
    satisfaction: 4.8
  }

  const recentCustomers = customers.slice(0, 5).map(customer => ({
    name: customer.name,
    type: customer.status === 'vip' ? 'VIP Customer' : 
          customer.status === 'new' ? 'New Customer' : 'Active Customer',
    time: '2 hours ago',
    status: customer.status
  }))

  
  const handleViewReviews = () => {
    console.log('View Reviews clicked');
    // TODO: Implement View Reviews functionality
  };
return (
    <ProtectedComponent requiredPermissions={['view_customers']}>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  👥 Customer Management Dashboard
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Last updated: {mounted ? lastRefresh : 'Loading...'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                {darkMode ? '☀️' : '🌙'}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
        {/* Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Customers</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{customerStats.totalCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={() => handleModuleClick('/crm/customers/all')}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Active Customers</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{customerStats.activeCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={() => handleModuleClick('/crm/customers/active')}>
                  View Active
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New Customers</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{customerStats.newCustomers}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={() => handleModuleClick('/crm/customers/new')}>
                  View New
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>VIP Customers</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{customerStats.vipCustomers}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={() => handleModuleClick('/crm/customers/vip')}>
                  View VIP
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Customer Growth</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>+{customerStats.customerGrowth}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Chart
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Customer Value</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>₹{customerStats.customerValue.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Retention Rate</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{customerStats.retentionRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Satisfaction</h3>
                  <Star className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{customerStats.satisfaction}/5 Stars</div>
                <Buttonvariant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300" onClick={handleViewReviews}>
                  View Reviews
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Customer
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Customer</DialogTitle>
                    <DialogDescription>
                      Add a new customer to the system with complete information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="customerId">Customer ID</Label>
                          <Input
                            id="customerId"
                            value={newCustomer.customerId}
                            onChange={(e) => setNewCustomer({ ...newCustomer, customerId: e.target.value })}
                            placeholder="CUST001"
                          />
                        </div>
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="john.doe@email.com"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <Label htmlFor="dateOfBirth">Date of Birth</Label>
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={newCustomer.dateOfBirth}
                            onChange={(e) => setNewCustomer({ ...newCustomer, dateOfBirth: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="gender">Gender</Label>
                          <Select value={newCustomer.gender} onValueChange={(value: any) => setNewCustomer({ ...newCustomer, gender: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Address Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street"
                            value={newCustomer.address.street}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, street: e.target.value }
                            })}
                            placeholder="123 Main Street"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={newCustomer.address.city}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, city: e.target.value }
                            })}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={newCustomer.address.state}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, state: e.target.value }
                            })}
                            placeholder="Maharashtra"
                          />
                        </div>
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={newCustomer.address.country}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, country: e.target.value }
                            })}
                            placeholder="India"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pincode">Pincode</Label>
                          <Input
                            id="pincode"
                            value={newCustomer.address.pincode}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, pincode: e.target.value }
                            })}
                            placeholder="400001"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Preferences</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Communication Preferences</Label>
                          <div className="space-y-2 mt-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('email')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'email']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'email')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">Email</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('sms')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'sms']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'sms')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">SMS</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('whatsapp')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'whatsapp']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'whatsapp')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">WhatsApp</Label>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="language">Language</Label>
                          <Select value={newCustomer.preferences.language} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, language: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="English">English</SelectItem>
                              <SelectItem value="Hindi">Hindi</SelectItem>
                              <SelectItem value="Tamil">Tamil</SelectItem>
                              <SelectItem value="Telugu">Telugu</SelectItem>
                              <SelectItem value="Bengali">Bengali</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={newCustomer.preferences.timezone} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, timezone: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC+5:30">UTC+5:30 (IST)</SelectItem>
                              <SelectItem value="UTC+5:00">UTC+5:00 (PKT)</SelectItem>
                              <SelectItem value="UTC+6:00">UTC+6:00 (BST)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Additional Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="source">Source</Label>
                          <Select value={newCustomer.source} onValueChange={(value) => setNewCustomer({ ...newCustomer, source: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="website">Website</SelectItem>
                              <SelectItem value="referral">Referral</SelectItem>
                              <SelectItem value="walk-in">Walk-in</SelectItem>
                              <SelectItem value="social-media">Social Media</SelectItem>
                              <SelectItem value="advertisement">Advertisement</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="tags">Tags (comma separated)</Label>
                          <Input
                            id="tags"
                            value={newCustomer.tags.join(', ')}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                            })}
                            placeholder="VIP, Premium, Regular"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          value={newCustomer.notes}
                          onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                          placeholder="Additional notes about the customer..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateCustomer}>
                        Create Customer
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button
                onClick={() => handleModuleClick('/crm/customers/segments')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Segments
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/vip')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Award className="h-4 w-4 mr-2" />
                VIP
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/loyalty')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Gift className="h-4 w-4 mr-2" />
                Loyalty Program
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/wallet')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Wallet className="h-4 w-4 mr-2" />
                Wallet Management
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/settings')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Customers</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Latest customer activities with enhanced information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customers.slice(0, 5).map((customer) => (
                <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      customer.status === 'vip' ? 'bg-yellow-500' :
                      customer.status === 'active' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        👤 {customer.name}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {customer.customerId} • {customer.email}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Gift className="h-3 w-3 text-purple-500" />
                          <span className="text-xs text-purple-600 dark:text-purple-400">
                            {customer.loyaltyPoints || 0} pts
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Wallet className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600 dark:text-green-400">
                            ₹{customer.walletBalance || 0}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            ₹{customer.totalSpent || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <Badge variant={customer.status === 'vip' ? 'default' : customer.status === 'active' ? 'secondary' : 'outline'}>
                        {customer.status.toUpperCase()}
                      </Badge>
                      <div className="flex items-center space-x-1 mt-1">
                        {customer.tags?.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={() => handleModuleClick('/crm/customers/all')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                VIEW ALL CUSTOMERS
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </ProtectedComponent>
  )
}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Users,
  UserCheck,
  UserPlus,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  Plus,
  BarChart3,
  Settings,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Tag,
  MapPin,
  Calendar,
  Heart,
  Gift,
  Wallet,
  CreditCard
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface Customer {
  id: string
  customerId: string
  name: string
  email: string
  phone: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other'
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  preferences?: {
    communication: string[]
    language: string
    timezone: string
  }
  tags?: string[]
  source?: string
  notes?: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  createdAt: string
  lastVisit?: string
  totalSpent?: number
  loyaltyPoints?: number
  walletBalance?: number
}

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  // Form state for creating new customer
  const [newCustomer, setNewCustomer] = useState({
    customerId: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      pincode: ''
    },
    preferences: {
      communication: ['email'],
      language: 'English',
      timezone: 'UTC+5:30'
    },
    tags: [] as string[],
    source: 'website',
    notes: ''
  })

  useEffect(() => {
    setMounted(true)
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockCustomers: Customer[] = [
        {
          id: '1',
          customerId: 'CUST001',
          name: 'Raj Kumar',
          email: 'raj.kumar@email.com',
          phone: '+91 98765 43210',
          dateOfBirth: '1990-05-15',
          gender: 'male',
          address: {
            street: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
            pincode: '400001'
          },
          preferences: {
            communication: ['email', 'sms'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['VIP', 'Premium'],
          source: 'website',
          notes: 'Regular customer, prefers premium products',
          status: 'vip',
          createdAt: '2024-01-15',
          lastVisit: '2024-01-20',
          totalSpent: 25000,
          loyaltyPoints: 1250,
          walletBalance: 500
        },
        {
          id: '2',
          customerId: 'CUST002',
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 43211',
          dateOfBirth: '1988-08-22',
          gender: 'female',
          address: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India',
            pincode: '110001'
          },
          preferences: {
            communication: ['email'],
            language: 'Hindi',
            timezone: 'UTC+5:30'
          },
          tags: ['New'],
          source: 'referral',
          notes: 'New customer, interested in eyewear',
          status: 'new',
          createdAt: '2024-01-18',
          lastVisit: '2024-01-18',
          totalSpent: 5000,
          loyaltyPoints: 250,
          walletBalance: 0
        },
        {
          id: '3',
          customerId: 'CUST003',
          name: 'Amit Singh',
          email: 'amit.singh@email.com',
          phone: '+91 98765 43212',
          dateOfBirth: '1985-12-10',
          gender: 'male',
          address: {
            street: '789 Business Plaza',
            city: 'Bangalore',
            state: 'Karnataka',
            country: 'India',
            pincode: '560001'
          },
          preferences: {
            communication: ['email', 'whatsapp'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['Regular'],
          source: 'walk-in',
          notes: 'Regular customer, prefers contact lenses',
          status: 'active',
          createdAt: '2023-12-01',
          lastVisit: '2024-01-19',
          totalSpent: 15000,
          loyaltyPoints: 750,
          walletBalance: 200
        }
      ]
      setCustomers(mockCustomers)
    } catch (error) {
      console.error('Error loading customers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCustomer = async () => {
    try {
      // Mock API call - replace with actual implementation
      const customer: Customer = {
        id: Date.now().toString(),
        customerId: newCustomer.customerId,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        dateOfBirth: newCustomer.dateOfBirth,
        gender: newCustomer.gender,
        address: newCustomer.address,
        preferences: newCustomer.preferences,
        tags: newCustomer.tags,
        source: newCustomer.source,
        notes: newCustomer.notes,
        status: 'new',
        createdAt: new Date().toISOString().split('T')[0],
        totalSpent: 0,
        loyaltyPoints: 0,
        walletBalance: 0
      }

      setCustomers([...customers, customer])
      setShowCreateDialog(false)
      setNewCustomer({
        customerId: '',
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'male',
        address: {
          street: '',
          city: '',
          state: '',
          country: 'India',
          pincode: ''
        },
        preferences: {
          communication: ['email'],
          language: 'English',
          timezone: 'UTC+5:30'
        },
        tags: [],
        source: 'website',
        notes: ''
      })
    } catch (error) {
      console.error('Error creating customer:', error)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  // Calculate stats from customers data
  const customerStats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    newCustomers: customers.filter(c => c.status === 'new').length,
    vipCustomers: customers.filter(c => c.status === 'vip').length,
    customerGrowth: 12.5,
    customerValue: customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0),
    retentionRate: 85,
    satisfaction: 4.8
  }

  const recentCustomers = customers.slice(0, 5).map(customer => ({
    name: customer.name,
    type: customer.status === 'vip' ? 'VIP Customer' : 
          customer.status === 'new' ? 'New Customer' : 'Active Customer',
    time: '2 hours ago',
    status: customer.status
  }))

  
  const handlePlusclassNameh4w4mr2AddCustomer = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                    Add Customer clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                    Add Customer functionality
  };
return (
    <ProtectedComponent requiredPermissions={['view_customers']}>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  👥 Customer Management Dashboard
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Last updated: {mounted ? lastRefresh : 'Loading...'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                {darkMode ? '☀️' : '🌙'}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
        {/* Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Customers</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{customerStats.totalCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={() => handleModuleClick('/crm/customers/all')}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Active Customers</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{customerStats.activeCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={() => handleModuleClick('/crm/customers/active')}>
                  View Active
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New Customers</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{customerStats.newCustomers}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={() => handleModuleClick('/crm/customers/new')}>
                  View New
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>VIP Customers</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{customerStats.vipCustomers}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={() => handleModuleClick('/crm/customers/vip')}>
                  View VIP
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Customer Growth</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>+{customerStats.customerGrowth}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Chart
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Customer Value</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>₹{customerStats.customerValue.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Retention Rate</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{customerStats.retentionRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Satisfaction</h3>
                  <Star className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{customerStats.satisfaction}/5 Stars</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Reviews
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <ButtonclassName="bg-blue-600 hover:bg-blue-700 text-white" onClick={handlePlusclassNameh4w4mr2AddCustomer}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Customer
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Customer</DialogTitle>
                    <DialogDescription>
                      Add a new customer to the system with complete information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="customerId">Customer ID</Label>
                          <Input
                            id="customerId"
                            value={newCustomer.customerId}
                            onChange={(e) => setNewCustomer({ ...newCustomer, customerId: e.target.value })}
                            placeholder="CUST001"
                          />
                        </div>
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="john.doe@email.com"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <Label htmlFor="dateOfBirth">Date of Birth</Label>
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={newCustomer.dateOfBirth}
                            onChange={(e) => setNewCustomer({ ...newCustomer, dateOfBirth: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="gender">Gender</Label>
                          <Select value={newCustomer.gender} onValueChange={(value: any) => setNewCustomer({ ...newCustomer, gender: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Address Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street"
                            value={newCustomer.address.street}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, street: e.target.value }
                            })}
                            placeholder="123 Main Street"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={newCustomer.address.city}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, city: e.target.value }
                            })}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={newCustomer.address.state}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, state: e.target.value }
                            })}
                            placeholder="Maharashtra"
                          />
                        </div>
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={newCustomer.address.country}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, country: e.target.value }
                            })}
                            placeholder="India"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pincode">Pincode</Label>
                          <Input
                            id="pincode"
                            value={newCustomer.address.pincode}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, pincode: e.target.value }
                            })}
                            placeholder="400001"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Preferences</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Communication Preferences</Label>
                          <div className="space-y-2 mt-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('email')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'email']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'email')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">Email</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('sms')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'sms']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'sms')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">SMS</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('whatsapp')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'whatsapp']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'whatsapp')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">WhatsApp</Label>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="language">Language</Label>
                          <Select value={newCustomer.preferences.language} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, language: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="English">English</SelectItem>
                              <SelectItem value="Hindi">Hindi</SelectItem>
                              <SelectItem value="Tamil">Tamil</SelectItem>
                              <SelectItem value="Telugu">Telugu</SelectItem>
                              <SelectItem value="Bengali">Bengali</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={newCustomer.preferences.timezone} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, timezone: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC+5:30">UTC+5:30 (IST)</SelectItem>
                              <SelectItem value="UTC+5:00">UTC+5:00 (PKT)</SelectItem>
                              <SelectItem value="UTC+6:00">UTC+6:00 (BST)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Additional Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="source">Source</Label>
                          <Select value={newCustomer.source} onValueChange={(value) => setNewCustomer({ ...newCustomer, source: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="website">Website</SelectItem>
                              <SelectItem value="referral">Referral</SelectItem>
                              <SelectItem value="walk-in">Walk-in</SelectItem>
                              <SelectItem value="social-media">Social Media</SelectItem>
                              <SelectItem value="advertisement">Advertisement</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="tags">Tags (comma separated)</Label>
                          <Input
                            id="tags"
                            value={newCustomer.tags.join(', ')}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                            })}
                            placeholder="VIP, Premium, Regular"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          value={newCustomer.notes}
                          onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                          placeholder="Additional notes about the customer..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateCustomer}>
                        Create Customer
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button
                onClick={() => handleModuleClick('/crm/customers/segments')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Segments
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/vip')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Award className="h-4 w-4 mr-2" />
                VIP
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/loyalty')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Gift className="h-4 w-4 mr-2" />
                Loyalty Program
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/wallet')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Wallet className="h-4 w-4 mr-2" />
                Wallet Management
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/settings')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Customers</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Latest customer activities with enhanced information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customers.slice(0, 5).map((customer) => (
                <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      customer.status === 'vip' ? 'bg-yellow-500' :
                      customer.status === 'active' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        👤 {customer.name}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {customer.customerId} • {customer.email}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Gift className="h-3 w-3 text-purple-500" />
                          <span className="text-xs text-purple-600 dark:text-purple-400">
                            {customer.loyaltyPoints || 0} pts
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Wallet className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600 dark:text-green-400">
                            ₹{customer.walletBalance || 0}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            ₹{customer.totalSpent || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <Badge variant={customer.status === 'vip' ? 'default' : customer.status === 'active' ? 'secondary' : 'outline'}>
                        {customer.status.toUpperCase()}
                      </Badge>
                      <div className="flex items-center space-x-1 mt-1">
                        {customer.tags?.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={() => handleModuleClick('/crm/customers/all')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                VIEW ALL CUSTOMERS
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </ProtectedComponent>
  )
}
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Customer</DialogTitle>
                    <DialogDescription>
                      Add a new customer to the system with complete information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="customerId">Customer ID</Label>
                          <Input
                            id="customerId"
                            value={newCustomer.customerId}
                            onChange={(e) => setNewCustomer({ ...newCustomer, customerId: e.target.value })}
                            placeholder="CUST001"
                          />
                        </div>
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="john.doe@email.com"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <Label htmlFor="dateOfBirth">Date of Birth</Label>
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={newCustomer.dateOfBirth}
                            onChange={(e) => setNewCustomer({ ...newCustomer, dateOfBirth: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="gender">Gender</Label>
                          <Select value={newCustomer.gender} onValueChange={(value: any) => setNewCustomer({ ...newCustomer, gender: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Address Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street"
                            value={newCustomer.address.street}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, street: e.target.value }
                            })}
                            placeholder="123 Main Street"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={newCustomer.address.city}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, city: e.target.value }
                            })}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={newCustomer.address.state}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, state: e.target.value }
                            })}
                            placeholder="Maharashtra"
                          />
                        </div>
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={newCustomer.address.country}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, country: e.target.value }
                            })}
                            placeholder="India"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pincode">Pincode</Label>
                          <Input
                            id="pincode"
                            value={newCustomer.address.pincode}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, pincode: e.target.value }
                            })}
                            placeholder="400001"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Preferences</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Communication Preferences</Label>
                          <div className="space-y-2 mt-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('email')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'email']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'email')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">Email</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('sms')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'sms']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'sms')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">SMS</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('whatsapp')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'whatsapp']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'whatsapp')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">WhatsApp</Label>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="language">Language</Label>
                          <Select value={newCustomer.preferences.language} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, language: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="English">English</SelectItem>
                              <SelectItem value="Hindi">Hindi</SelectItem>
                              <SelectItem value="Tamil">Tamil</SelectItem>
                              <SelectItem value="Telugu">Telugu</SelectItem>
                              <SelectItem value="Bengali">Bengali</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={newCustomer.preferences.timezone} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, timezone: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC+5:30">UTC+5:30 (IST)</SelectItem>
                              <SelectItem value="UTC+5:00">UTC+5:00 (PKT)</SelectItem>
                              <SelectItem value="UTC+6:00">UTC+6:00 (BST)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Additional Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="source">Source</Label>
                          <Select value={newCustomer.source} onValueChange={(value) => setNewCustomer({ ...newCustomer, source: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="website">Website</SelectItem>
                              <SelectItem value="referral">Referral</SelectItem>
                              <SelectItem value="walk-in">Walk-in</SelectItem>
                              <SelectItem value="social-media">Social Media</SelectItem>
                              <SelectItem value="advertisement">Advertisement</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="tags">Tags (comma separated)</Label>
                          <Input
                            id="tags"
                            value={newCustomer.tags.join(', ')}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                            })}
                            placeholder="VIP, Premium, Regular"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          value={newCustomer.notes}
                          onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                          placeholder="Additional notes about the customer..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateCustomer}>
                        Create Customer
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button
                onClick={() => handleModuleClick('/crm/customers/segments')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Segments
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/vip')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Award className="h-4 w-4 mr-2" />
                VIP
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/loyalty')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Gift className="h-4 w-4 mr-2" />
                Loyalty Program
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/wallet')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Wallet className="h-4 w-4 mr-2" />
                Wallet Management
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/settings')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Customers</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Latest customer activities with enhanced information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customers.slice(0, 5).map((customer) => (
                <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      customer.status === 'vip' ? 'bg-yellow-500' :
                      customer.status === 'active' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        👤 {customer.name}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {customer.customerId} • {customer.email}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Gift className="h-3 w-3 text-purple-500" />
                          <span className="text-xs text-purple-600 dark:text-purple-400">
                            {customer.loyaltyPoints || 0} pts
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Wallet className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600 dark:text-green-400">
                            ₹{customer.walletBalance || 0}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            ₹{customer.totalSpent || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <Badge variant={customer.status === 'vip' ? 'default' : customer.status === 'active' ? 'secondary' : 'outline'}>
                        {customer.status.toUpperCase()}
                      </Badge>
                      <div className="flex items-center space-x-1 mt-1">
                        {customer.tags?.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Users,
  UserCheck,
  UserPlus,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  Plus,
  BarChart3,
  Settings,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Tag,
  MapPin,
  Calendar,
  Heart,
  Gift,
  Wallet,
  CreditCard
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface Customer {
  id: string
  customerId: string
  name: string
  email: string
  phone: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other'
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  preferences?: {
    communication: string[]
    language: string
    timezone: string
  }
  tags?: string[]
  source?: string
  notes?: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  createdAt: string
  lastVisit?: string
  totalSpent?: number
  loyaltyPoints?: number
  walletBalance?: number
}

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  // Form state for creating new customer
  const [newCustomer, setNewCustomer] = useState({
    customerId: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      pincode: ''
    },
    preferences: {
      communication: ['email'],
      language: 'English',
      timezone: 'UTC+5:30'
    },
    tags: [] as string[],
    source: 'website',
    notes: ''
  })

  useEffect(() => {
    setMounted(true)
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockCustomers: Customer[] = [
        {
          id: '1',
          customerId: 'CUST001',
          name: 'Raj Kumar',
          email: 'raj.kumar@email.com',
          phone: '+91 98765 43210',
          dateOfBirth: '1990-05-15',
          gender: 'male',
          address: {
            street: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
            pincode: '400001'
          },
          preferences: {
            communication: ['email', 'sms'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['VIP', 'Premium'],
          source: 'website',
          notes: 'Regular customer, prefers premium products',
          status: 'vip',
          createdAt: '2024-01-15',
          lastVisit: '2024-01-20',
          totalSpent: 25000,
          loyaltyPoints: 1250,
          walletBalance: 500
        },
        {
          id: '2',
          customerId: 'CUST002',
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 43211',
          dateOfBirth: '1988-08-22',
          gender: 'female',
          address: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India',
            pincode: '110001'
          },
          preferences: {
            communication: ['email'],
            language: 'Hindi',
            timezone: 'UTC+5:30'
          },
          tags: ['New'],
          source: 'referral',
          notes: 'New customer, interested in eyewear',
          status: 'new',
          createdAt: '2024-01-18',
          lastVisit: '2024-01-18',
          totalSpent: 5000,
          loyaltyPoints: 250,
          walletBalance: 0
        },
        {
          id: '3',
          customerId: 'CUST003',
          name: 'Amit Singh',
          email: 'amit.singh@email.com',
          phone: '+91 98765 43212',
          dateOfBirth: '1985-12-10',
          gender: 'male',
          address: {
            street: '789 Business Plaza',
            city: 'Bangalore',
            state: 'Karnataka',
            country: 'India',
            pincode: '560001'
          },
          preferences: {
            communication: ['email', 'whatsapp'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['Regular'],
          source: 'walk-in',
          notes: 'Regular customer, prefers contact lenses',
          status: 'active',
          createdAt: '2023-12-01',
          lastVisit: '2024-01-19',
          totalSpent: 15000,
          loyaltyPoints: 750,
          walletBalance: 200
        }
      ]
      setCustomers(mockCustomers)
    } catch (error) {
      console.error('Error loading customers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCustomer = async () => {
    try {
      // Mock API call - replace with actual implementation
      const customer: Customer = {
        id: Date.now().toString(),
        customerId: newCustomer.customerId,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        dateOfBirth: newCustomer.dateOfBirth,
        gender: newCustomer.gender,
        address: newCustomer.address,
        preferences: newCustomer.preferences,
        tags: newCustomer.tags,
        source: newCustomer.source,
        notes: newCustomer.notes,
        status: 'new',
        createdAt: new Date().toISOString().split('T')[0],
        totalSpent: 0,
        loyaltyPoints: 0,
        walletBalance: 0
      }

      setCustomers([...customers, customer])
      setShowCreateDialog(false)
      setNewCustomer({
        customerId: '',
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'male',
        address: {
          street: '',
          city: '',
          state: '',
          country: 'India',
          pincode: ''
        },
        preferences: {
          communication: ['email'],
          language: 'English',
          timezone: 'UTC+5:30'
        },
        tags: [],
        source: 'website',
        notes: ''
      })
    } catch (error) {
      console.error('Error creating customer:', error)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  // Calculate stats from customers data
  const customerStats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    newCustomers: customers.filter(c => c.status === 'new').length,
    vipCustomers: customers.filter(c => c.status === 'vip').length,
    customerGrowth: 12.5,
    customerValue: customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0),
    retentionRate: 85,
    satisfaction: 4.8
  }

  const recentCustomers = customers.slice(0, 5).map(customer => ({
    name: customer.name,
    type: customer.status === 'vip' ? 'VIP Customer' : 
          customer.status === 'new' ? 'New Customer' : 'Active Customer',
    time: '2 hours ago',
    status: customer.status
  }))

  
  const handleEyeclassNameh3w3 = () => {
    console.log('<Eye className="h-3 w-3" /> clicked');
    // TODO: Implement <Eye className="h-3 w-3" /> functionality
  };
return (
    <ProtectedComponent requiredPermissions={['view_customers']}>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  👥 Customer Management Dashboard
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Last updated: {mounted ? lastRefresh : 'Loading...'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                {darkMode ? '☀️' : '🌙'}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
        {/* Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Customers</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{customerStats.totalCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={() => handleModuleClick('/crm/customers/all')}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Active Customers</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{customerStats.activeCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={() => handleModuleClick('/crm/customers/active')}>
                  View Active
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New Customers</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{customerStats.newCustomers}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={() => handleModuleClick('/crm/customers/new')}>
                  View New
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>VIP Customers</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{customerStats.vipCustomers}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={() => handleModuleClick('/crm/customers/vip')}>
                  View VIP
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Customer Growth</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>+{customerStats.customerGrowth}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Chart
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Customer Value</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>₹{customerStats.customerValue.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Retention Rate</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{customerStats.retentionRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Satisfaction</h3>
                  <Star className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{customerStats.satisfaction}/5 Stars</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Reviews
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Customer
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Customer</DialogTitle>
                    <DialogDescription>
                      Add a new customer to the system with complete information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="customerId">Customer ID</Label>
                          <Input
                            id="customerId"
                            value={newCustomer.customerId}
                            onChange={(e) => setNewCustomer({ ...newCustomer, customerId: e.target.value })}
                            placeholder="CUST001"
                          />
                        </div>
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="john.doe@email.com"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <Label htmlFor="dateOfBirth">Date of Birth</Label>
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={newCustomer.dateOfBirth}
                            onChange={(e) => setNewCustomer({ ...newCustomer, dateOfBirth: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="gender">Gender</Label>
                          <Select value={newCustomer.gender} onValueChange={(value: any) => setNewCustomer({ ...newCustomer, gender: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Address Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street"
                            value={newCustomer.address.street}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, street: e.target.value }
                            })}
                            placeholder="123 Main Street"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={newCustomer.address.city}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, city: e.target.value }
                            })}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={newCustomer.address.state}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, state: e.target.value }
                            })}
                            placeholder="Maharashtra"
                          />
                        </div>
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={newCustomer.address.country}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, country: e.target.value }
                            })}
                            placeholder="India"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pincode">Pincode</Label>
                          <Input
                            id="pincode"
                            value={newCustomer.address.pincode}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, pincode: e.target.value }
                            })}
                            placeholder="400001"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Preferences</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Communication Preferences</Label>
                          <div className="space-y-2 mt-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('email')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'email']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'email')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">Email</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('sms')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'sms']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'sms')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">SMS</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('whatsapp')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'whatsapp']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'whatsapp')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">WhatsApp</Label>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="language">Language</Label>
                          <Select value={newCustomer.preferences.language} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, language: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="English">English</SelectItem>
                              <SelectItem value="Hindi">Hindi</SelectItem>
                              <SelectItem value="Tamil">Tamil</SelectItem>
                              <SelectItem value="Telugu">Telugu</SelectItem>
                              <SelectItem value="Bengali">Bengali</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={newCustomer.preferences.timezone} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, timezone: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC+5:30">UTC+5:30 (IST)</SelectItem>
                              <SelectItem value="UTC+5:00">UTC+5:00 (PKT)</SelectItem>
                              <SelectItem value="UTC+6:00">UTC+6:00 (BST)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Additional Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="source">Source</Label>
                          <Select value={newCustomer.source} onValueChange={(value) => setNewCustomer({ ...newCustomer, source: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="website">Website</SelectItem>
                              <SelectItem value="referral">Referral</SelectItem>
                              <SelectItem value="walk-in">Walk-in</SelectItem>
                              <SelectItem value="social-media">Social Media</SelectItem>
                              <SelectItem value="advertisement">Advertisement</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="tags">Tags (comma separated)</Label>
                          <Input
                            id="tags"
                            value={newCustomer.tags.join(', ')}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                            })}
                            placeholder="VIP, Premium, Regular"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          value={newCustomer.notes}
                          onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                          placeholder="Additional notes about the customer..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateCustomer}>
                        Create Customer
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button
                onClick={() => handleModuleClick('/crm/customers/segments')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Segments
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/vip')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Award className="h-4 w-4 mr-2" />
                VIP
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/loyalty')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Gift className="h-4 w-4 mr-2" />
                Loyalty Program
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/wallet')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Wallet className="h-4 w-4 mr-2" />
                Wallet Management
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/settings')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Customers</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Latest customer activities with enhanced information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customers.slice(0, 5).map((customer) => (
                <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      customer.status === 'vip' ? 'bg-yellow-500' :
                      customer.status === 'active' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        👤 {customer.name}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {customer.customerId} • {customer.email}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Gift className="h-3 w-3 text-purple-500" />
                          <span className="text-xs text-purple-600 dark:text-purple-400">
                            {customer.loyaltyPoints || 0} pts
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Wallet className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600 dark:text-green-400">
                            ₹{customer.walletBalance || 0}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            ₹{customer.totalSpent || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <Badge variant={customer.status === 'vip' ? 'default' : customer.status === 'active' ? 'secondary' : 'outline'}>
                        {customer.status.toUpperCase()}
                      </Badge>
                      <div className="flex items-center space-x-1 mt-1">
                        {customer.tags?.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleEyeclassNameh3w3}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={() => handleModuleClick('/crm/customers/all')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                VIEW ALL CUSTOMERS
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </ProtectedComponent>
  )
}
                      'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Users,
  UserCheck,
  UserPlus,
  Award,
  TrendingUp,
  DollarSign,
  Star,
  ArrowLeft,
  RefreshCw,
  Plus,
  BarChart3,
  Settings,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Download,
  Tag,
  MapPin,
  Calendar,
  Heart,
  Gift,
  Wallet,
  CreditCard
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'

interface Customer {
  id: string
  customerId: string
  name: string
  email: string
  phone: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other'
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  preferences?: {
    communication: string[]
    language: string
    timezone: string
  }
  tags?: string[]
  source?: string
  notes?: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  createdAt: string
  lastVisit?: string
  totalSpent?: number
  loyaltyPoints?: number
  walletBalance?: number
}

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  // Form state for creating new customer
  const [newCustomer, setNewCustomer] = useState({
    customerId: '',
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      pincode: ''
    },
    preferences: {
      communication: ['email'],
      language: 'English',
      timezone: 'UTC+5:30'
    },
    tags: [] as string[],
    source: 'website',
    notes: ''
  })

  useEffect(() => {
    setMounted(true)
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    setLoading(true)
    try {
      // Mock data - replace with actual API call
      const mockCustomers: Customer[] = [
        {
          id: '1',
          customerId: 'CUST001',
          name: 'Raj Kumar',
          email: 'raj.kumar@email.com',
          phone: '+91 98765 43210',
          dateOfBirth: '1990-05-15',
          gender: 'male',
          address: {
            street: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            country: 'India',
            pincode: '400001'
          },
          preferences: {
            communication: ['email', 'sms'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['VIP', 'Premium'],
          source: 'website',
          notes: 'Regular customer, prefers premium products',
          status: 'vip',
          createdAt: '2024-01-15',
          lastVisit: '2024-01-20',
          totalSpent: 25000,
          loyaltyPoints: 1250,
          walletBalance: 500
        },
        {
          id: '2',
          customerId: 'CUST002',
          name: 'Priya Sharma',
          email: 'priya.sharma@email.com',
          phone: '+91 98765 43211',
          dateOfBirth: '1988-08-22',
          gender: 'female',
          address: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            country: 'India',
            pincode: '110001'
          },
          preferences: {
            communication: ['email'],
            language: 'Hindi',
            timezone: 'UTC+5:30'
          },
          tags: ['New'],
          source: 'referral',
          notes: 'New customer, interested in eyewear',
          status: 'new',
          createdAt: '2024-01-18',
          lastVisit: '2024-01-18',
          totalSpent: 5000,
          loyaltyPoints: 250,
          walletBalance: 0
        },
        {
          id: '3',
          customerId: 'CUST003',
          name: 'Amit Singh',
          email: 'amit.singh@email.com',
          phone: '+91 98765 43212',
          dateOfBirth: '1985-12-10',
          gender: 'male',
          address: {
            street: '789 Business Plaza',
            city: 'Bangalore',
            state: 'Karnataka',
            country: 'India',
            pincode: '560001'
          },
          preferences: {
            communication: ['email', 'whatsapp'],
            language: 'English',
            timezone: 'UTC+5:30'
          },
          tags: ['Regular'],
          source: 'walk-in',
          notes: 'Regular customer, prefers contact lenses',
          status: 'active',
          createdAt: '2023-12-01',
          lastVisit: '2024-01-19',
          totalSpent: 15000,
          loyaltyPoints: 750,
          walletBalance: 200
        }
      ]
      setCustomers(mockCustomers)
    } catch (error) {
      console.error('Error loading customers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCustomer = async () => {
    try {
      // Mock API call - replace with actual implementation
      const customer: Customer = {
        id: Date.now().toString(),
        customerId: newCustomer.customerId,
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        dateOfBirth: newCustomer.dateOfBirth,
        gender: newCustomer.gender,
        address: newCustomer.address,
        preferences: newCustomer.preferences,
        tags: newCustomer.tags,
        source: newCustomer.source,
        notes: newCustomer.notes,
        status: 'new',
        createdAt: new Date().toISOString().split('T')[0],
        totalSpent: 0,
        loyaltyPoints: 0,
        walletBalance: 0
      }

      setCustomers([...customers, customer])
      setShowCreateDialog(false)
      setNewCustomer({
        customerId: '',
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'male',
        address: {
          street: '',
          city: '',
          state: '',
          country: 'India',
          pincode: ''
        },
        preferences: {
          communication: ['email'],
          language: 'English',
          timezone: 'UTC+5:30'
        },
        tags: [],
        source: 'website',
        notes: ''
      })
    } catch (error) {
      console.error('Error creating customer:', error)
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleRefresh = () => {
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  // Calculate stats from customers data
  const customerStats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    newCustomers: customers.filter(c => c.status === 'new').length,
    vipCustomers: customers.filter(c => c.status === 'vip').length,
    customerGrowth: 12.5,
    customerValue: customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0),
    retentionRate: 85,
    satisfaction: 4.8
  }

  const recentCustomers = customers.slice(0, 5).map(customer => ({
    name: customer.name,
    type: customer.status === 'vip' ? 'VIP Customer' : 
          customer.status === 'new' ? 'New Customer' : 'Active Customer',
    time: '2 hours ago',
    status: customer.status
  }))

  
  const handleEditclassNameh3w3 = () => {
    console.log('<Edit className="h-3 w-3" /> clicked');
    // TODO: Implement <Edit className="h-3 w-3" /> functionality
  };
return (
    <ProtectedComponent requiredPermissions={['view_customers']}>
      <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.back()}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  👥 Customer Management Dashboard
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Last updated: {mounted ? lastRefresh : 'Loading...'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
              >
                {darkMode ? '☀️' : '🌙'}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
        {/* Customer Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Customer Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Customers</h3>
                  <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{customerStats.totalCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300" onClick={() => handleModuleClick('/crm/customers/all')}>
                  View All
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-green-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-green-900'}`}>Active Customers</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-green-900'}`}>{customerStats.activeCustomers.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-green-600 dark:text-green-400 hover:text-green-500 dark:hover:text-green-300" onClick={() => handleModuleClick('/crm/customers/active')}>
                  View Active
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-purple-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-purple-900'}`}>New Customers</h3>
                  <UserPlus className={`h-5 w-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-900'}`}>{customerStats.newCustomers}</div>
                <Button variant="link" className="p-0 text-purple-600 dark:text-purple-400 hover:text-purple-500 dark:hover:text-purple-300" onClick={() => handleModuleClick('/crm/customers/new')}>
                  View New
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-yellow-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-yellow-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-yellow-900'}`}>VIP Customers</h3>
                  <Award className={`h-5 w-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-yellow-900'}`}>{customerStats.vipCustomers}</div>
                <Button variant="link" className="p-0 text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300" onClick={() => handleModuleClick('/crm/customers/vip')}>
                  View VIP
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-indigo-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-indigo-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-indigo-900'}`}>Customer Growth</h3>
                  <TrendingUp className={`h-5 w-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-indigo-900'}`}>+{customerStats.customerGrowth}%</div>
                <Button variant="link" className="p-0 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300">
                  View Chart
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-emerald-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-emerald-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-emerald-900'}`}>Customer Value</h3>
                  <DollarSign className={`h-5 w-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-emerald-900'}`}>₹{customerStats.customerValue.toLocaleString()}</div>
                <Button variant="link" className="p-0 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-cyan-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-cyan-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-cyan-900'}`}>Retention Rate</h3>
                  <UserCheck className={`h-5 w-5 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-cyan-900'}`}>{customerStats.retentionRate}%</div>
                <Button variant="link" className="p-0 text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300">
                  View Details
                </Button>
              </div>

              <div className={`${darkMode ? 'bg-gray-700' : 'bg-rose-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-rose-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-rose-900'}`}>Satisfaction</h3>
                  <Star className={`h-5 w-5 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-rose-900'}`}>{customerStats.satisfaction}/5 Stars</div>
                <Button variant="link" className="p-0 text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300">
                  View Reviews
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Customer
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Create New Customer</DialogTitle>
                    <DialogDescription>
                      Add a new customer to the system with complete information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Basic Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="customerId">Customer ID</Label>
                          <Input
                            id="customerId"
                            value={newCustomer.customerId}
                            onChange={(e) => setNewCustomer({ ...newCustomer, customerId: e.target.value })}
                            placeholder="CUST001"
                          />
                        </div>
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            placeholder="john.doe@email.com"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <Label htmlFor="dateOfBirth">Date of Birth</Label>
                          <Input
                            id="dateOfBirth"
                            type="date"
                            value={newCustomer.dateOfBirth}
                            onChange={(e) => setNewCustomer({ ...newCustomer, dateOfBirth: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="gender">Gender</Label>
                          <Select value={newCustomer.gender} onValueChange={(value: any) => setNewCustomer({ ...newCustomer, gender: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Address Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Address Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street"
                            value={newCustomer.address.street}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, street: e.target.value }
                            })}
                            placeholder="123 Main Street"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={newCustomer.address.city}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, city: e.target.value }
                            })}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={newCustomer.address.state}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, state: e.target.value }
                            })}
                            placeholder="Maharashtra"
                          />
                        </div>
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={newCustomer.address.country}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, country: e.target.value }
                            })}
                            placeholder="India"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pincode">Pincode</Label>
                          <Input
                            id="pincode"
                            value={newCustomer.address.pincode}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              address: { ...newCustomer.address, pincode: e.target.value }
                            })}
                            placeholder="400001"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Preferences</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Communication Preferences</Label>
                          <div className="space-y-2 mt-2">
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('email')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'email']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'email')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">Email</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('sms')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'sms']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'sms')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">SMS</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox 
                                checked={newCustomer.preferences.communication.includes('whatsapp')}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: [...newCustomer.preferences.communication, 'whatsapp']
                                      }
                                    })
                                  } else {
                                    setNewCustomer({
                                      ...newCustomer,
                                      preferences: {
                                        ...newCustomer.preferences,
                                        communication: newCustomer.preferences.communication.filter(c => c !== 'whatsapp')
                                      }
                                    })
                                  }
                                }}
                              />
                              <Label className="text-sm">WhatsApp</Label>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="language">Language</Label>
                          <Select value={newCustomer.preferences.language} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, language: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="English">English</SelectItem>
                              <SelectItem value="Hindi">Hindi</SelectItem>
                              <SelectItem value="Tamil">Tamil</SelectItem>
                              <SelectItem value="Telugu">Telugu</SelectItem>
                              <SelectItem value="Bengali">Bengali</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={newCustomer.preferences.timezone} onValueChange={(value) => setNewCustomer({ 
                            ...newCustomer, 
                            preferences: { ...newCustomer.preferences, timezone: value }
                          })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC+5:30">UTC+5:30 (IST)</SelectItem>
                              <SelectItem value="UTC+5:00">UTC+5:00 (PKT)</SelectItem>
                              <SelectItem value="UTC+6:00">UTC+6:00 (BST)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Additional Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="source">Source</Label>
                          <Select value={newCustomer.source} onValueChange={(value) => setNewCustomer({ ...newCustomer, source: value })}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="website">Website</SelectItem>
                              <SelectItem value="referral">Referral</SelectItem>
                              <SelectItem value="walk-in">Walk-in</SelectItem>
                              <SelectItem value="social-media">Social Media</SelectItem>
                              <SelectItem value="advertisement">Advertisement</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="tags">Tags (comma separated)</Label>
                          <Input
                            id="tags"
                            value={newCustomer.tags.join(', ')}
                            onChange={(e) => setNewCustomer({ 
                              ...newCustomer, 
                              tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                            })}
                            placeholder="VIP, Premium, Regular"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          value={newCustomer.notes}
                          onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                          placeholder="Additional notes about the customer..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateCustomer}>
                        Create Customer
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button
                onClick={() => handleModuleClick('/crm/customers/segments')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Segments
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/vip')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Award className="h-4 w-4 mr-2" />
                VIP
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/loyalty')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Gift className="h-4 w-4 mr-2" />
                Loyalty Program
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/wallet')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Wallet className="h-4 w-4 mr-2" />
                Wallet Management
              </Button>
              <Button
                onClick={() => handleModuleClick('/crm/customers/settings')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Customers</CardTitle>
            <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Latest customer activities with enhanced information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customers.slice(0, 5).map((customer) => (
                <div key={customer.id} className={`flex items-center justify-between p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      customer.status === 'vip' ? 'bg-yellow-500' :
                      customer.status === 'active' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        👤 {customer.name}
                      </h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {customer.customerId} • {customer.email}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1">
                          <Gift className="h-3 w-3 text-purple-500" />
                          <span className="text-xs text-purple-600 dark:text-purple-400">
                            {customer.loyaltyPoints || 0} pts
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Wallet className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600 dark:text-green-400">
                            ₹{customer.walletBalance || 0}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            ₹{customer.totalSpent || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <Badge variant={customer.status === 'vip' ? 'default' : customer.status === 'active' ? 'secondary' : 'outline'}>
                        {customer.status.toUpperCase()}
                      </Badge>
                      <div className="flex items-center space-x-1 mt-1">
                        {customer.tags?.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button variant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Buttonvariant="outline" size="sm" className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`} onClick={handleEditclassNameh3w3}>
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={() => handleModuleClick('/crm/customers/all')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                VIEW ALL CUSTOMERS
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </ProtectedComponent>
  )
}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button
                onClick={() => handleModuleClick('/crm/customers/all')}
                variant="outline"
                className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                VIEW ALL CUSTOMERS
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </ProtectedComponent>
  )
}