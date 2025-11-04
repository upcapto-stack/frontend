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
  CreditCard,
  Search,
  Filter,
  X,
  Moon,
  Sun,
  MoreVertical,
  ChevronRight,
  Building2,
  FileText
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

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

export default function CustomerManagementDashboard() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [lastRefresh, setLastRefresh] = useState('')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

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
    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'
    setDarkMode(savedDarkMode)
    setLastRefresh(new Date().toLocaleTimeString())
    loadCustomers()
  }, [])

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.toggle('dark', darkMode)
      localStorage.setItem('darkMode', darkMode.toString())
    }
  }, [darkMode, mounted])

  const loadCustomers = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/crm/customers`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        }
      })

      if (!response.ok) {
        throw new Error(`Failed to load customers: ${response.statusText}`)
      }

      const data = await response.json()
      setCustomers(data.data || data.customers || data)
    } catch (error) {
      console.error('Error loading customers:', error)
      setError('Failed to load customers. Please try again.')
      // Fallback to mock data for development
      setCustomers(getMockCustomers())
    } finally {
      setLoading(false)
    }
  }

  const getMockCustomers = (): Customer[] => [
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

  const handleCreateCustomer = async () => {
    try {
      setError(null)
      const response = await fetch(`${API_BASE_URL}/crm/customers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        },
        body: JSON.stringify(newCustomer)
      })

      if (!response.ok) {
        throw new Error(`Failed to create customer: ${response.statusText}`)
      }

      const data = await response.json()
      
      // Reload customers list
      await loadCustomers()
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
      setError('Failed to create customer. Please try again.')
    }
  }

  const handleDeleteCustomer = async (customerId: string) => {
    if (!confirm('Are you sure you want to delete this customer?')) {
      return
    }

    try {
      setError(null)
      const response = await fetch(`${API_BASE_URL}/crm/customers/${customerId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        }
      })

      if (!response.ok) {
        throw new Error(`Failed to delete customer: ${response.statusText}`)
      }

      await loadCustomers()
    } catch (error) {
      console.error('Error deleting customer:', error)
      setError('Failed to delete customer. Please try again.')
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

  // Filter customers based on search and status
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = searchQuery === '' || 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.customerId.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', label: 'Active' },
      inactive: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400', label: 'Inactive' },
      vip: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400', label: 'VIP' },
      new: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400', label: 'New' }
    }
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active
    return (
      <Badge className={config.color}>
        {config.label}
      </Badge>
    )
  }

  if (!mounted) {
    return null
  }

  return (
    <ProtectedComponent requiredPermissions={['view_customers']}>
      <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40 transition-colors duration-200`}>
          <div className="px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.back()}
                  className={`${darkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'}`}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <div>
                  <h1 className={`text-2xl font-bold transition-colors ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Customer Management
                  </h1>
                  <p className={`text-sm transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Manage and track all your customers
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefresh}
                  disabled={loading}
                  className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleDarkMode}
                  className={`${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                >
                  {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </Button>
                <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                  <DialogTrigger asChild>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Customer
                    </Button>
                  </DialogTrigger>
                  <DialogContent className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} max-w-2xl max-h-[90vh] overflow-y-auto`}>
                    <DialogHeader>
                      <DialogTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Create New Customer</DialogTitle>
                      <DialogDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                        Add a new customer to your CRM system
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Customer ID</Label>
                          <Input
                            value={newCustomer.customerId}
                            onChange={(e) => setNewCustomer({ ...newCustomer, customerId: e.target.value })}
                            className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                            placeholder="CUST001"
                          />
                        </div>
                        <div>
                          <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Full Name</Label>
                          <Input
                            value={newCustomer.name}
                            onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                            className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                            placeholder="John Doe"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Email</Label>
                          <Input
                            type="email"
                            value={newCustomer.email}
                            onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                            className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                            placeholder="john@example.com"
                          />
                        </div>
                        <div>
                          <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Phone</Label>
                          <Input
                            value={newCustomer.phone}
                            onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                            className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                            placeholder="+91 98765 43210"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Date of Birth</Label>
                          <Input
                            type="date"
                            value={newCustomer.dateOfBirth}
                            onChange={(e) => setNewCustomer({ ...newCustomer, dateOfBirth: e.target.value })}
                            className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                          />
                        </div>
                        <div>
                          <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Gender</Label>
                          <Select value={newCustomer.gender} onValueChange={(value: any) => setNewCustomer({ ...newCustomer, gender: value })}>
                            <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Street Address</Label>
                        <Input
                          value={newCustomer.address.street}
                          onChange={(e) => setNewCustomer({ ...newCustomer, address: { ...newCustomer.address, street: e.target.value } })}
                          className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                          placeholder="123 Main Street"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>City</Label>
                          <Input
                            value={newCustomer.address.city}
                            onChange={(e) => setNewCustomer({ ...newCustomer, address: { ...newCustomer.address, city: e.target.value } })}
                            className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div>
                          <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>State</Label>
                          <Input
                            value={newCustomer.address.state}
                            onChange={(e) => setNewCustomer({ ...newCustomer, address: { ...newCustomer.address, state: e.target.value } })}
                            className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                            placeholder="Maharashtra"
                          />
                        </div>
                        <div>
                          <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Pincode</Label>
                          <Input
                            value={newCustomer.address.pincode}
                            onChange={(e) => setNewCustomer({ ...newCustomer, address: { ...newCustomer.address, pincode: e.target.value } })}
                            className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                            placeholder="400001"
                          />
                        </div>
                      </div>
                      <div>
                        <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Source</Label>
                        <Select value={newCustomer.source} onValueChange={(value) => setNewCustomer({ ...newCustomer, source: value })}>
                          <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                            <SelectItem value="website">Website</SelectItem>
                            <SelectItem value="walk-in">Walk-in</SelectItem>
                            <SelectItem value="referral">Referral</SelectItem>
                            <SelectItem value="social-media">Social Media</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Notes</Label>
                        <Textarea
                          value={newCustomer.notes}
                          onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                          className={darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}
                          placeholder="Additional notes about the customer..."
                          rows={3}
                        />
                      </div>
                      {error && (
                        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                        </div>
                      )}
                      <div className="flex justify-end space-x-3">
                        <Button variant="outline" onClick={() => setShowCreateDialog(false)} className={darkMode ? 'border-gray-600 text-gray-300' : ''}>
                          Cancel
                        </Button>
                        <Button onClick={handleCreateCustomer} className="bg-blue-600 hover:bg-blue-700 text-white">
                          Create Customer
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                <Input
                  type="text"
                  placeholder="Search customers by name, email, phone, or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`pl-10 ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className={`w-40 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}`}>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="vip">VIP</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6">
          {/* Customer Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Customers</p>
                    <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customerStats.totalCustomers.toLocaleString()}</p>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>+{customerStats.customerGrowth}% growth</p>
                  </div>
                  <div className={`p-3 rounded-lg ${darkMode ? 'bg-blue-900/20' : 'bg-blue-50'}`}>
                    <Users className={`h-6 w-6 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Active Customers</p>
                    <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customerStats.activeCustomers.toLocaleString()}</p>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{((customerStats.activeCustomers / customerStats.totalCustomers) * 100).toFixed(1)}% of total</p>
                  </div>
                  <div className={`p-3 rounded-lg ${darkMode ? 'bg-green-900/20' : 'bg-green-50'}`}>
                    <UserCheck className={`h-6 w-6 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>New Customers</p>
                    <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customerStats.newCustomers}</p>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>This month</p>
                  </div>
                  <div className={`p-3 rounded-lg ${darkMode ? 'bg-purple-900/20' : 'bg-purple-50'}`}>
                    <UserPlus className={`h-6 w-6 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>VIP Customers</p>
                    <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{customerStats.vipCustomers}</p>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>Premium tier</p>
                  </div>
                  <div className={`p-3 rounded-lg ${darkMode ? 'bg-yellow-900/20' : 'bg-yellow-50'}`}>
                    <Award className={`h-6 w-6 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Customers List */}
          <Card className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>Customers</CardTitle>
                  <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    {filteredCustomers.length} customer{filteredCustomers.length !== 1 ? 's' : ''} found
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className={darkMode ? 'border-gray-600 text-gray-300' : ''}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <RefreshCw className={`h-6 w-6 animate-spin ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                </div>
              ) : error ? (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className={`text-sm ${darkMode ? 'text-red-400' : 'text-red-600'}`}>{error}</p>
                </div>
              ) : filteredCustomers.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <Users className={`h-12 w-12 ${darkMode ? 'text-gray-600' : 'text-gray-400'} mb-4`} />
                  <p className={`text-lg font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>No customers found</p>
                  <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'} mt-1`}>
                    {searchQuery || statusFilter !== 'all' ? 'Try adjusting your filters' : 'Get started by adding your first customer'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredCustomers.map((customer) => (
                    <div
                      key={customer.id}
                      className={`p-4 rounded-lg border transition-all hover:shadow-md cursor-pointer ${
                        darkMode ? 'bg-gray-700/50 border-gray-600 hover:bg-gray-700' : 'bg-gray-50 border-gray-200 hover:bg-white hover:border-gray-300'
                      }`}
                      onClick={() => router.push(`/customers/${customer.id}`)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-600' : 'bg-blue-50'}`}>
                            <Users className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-2">
                              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                {customer.name}
                              </h3>
                              {getStatusBadge(customer.status)}
                              {customer.tags && customer.tags.map((tag, index) => (
                                <Badge key={index} variant="outline" className={darkMode ? 'border-gray-600 text-gray-300' : ''}>
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
                              <div className="flex items-center space-x-2">
                                <Mail className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{customer.email}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Phone className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{customer.phone}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Building2 className={`h-4 w-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                  {customer.address?.city}, {customer.address?.state}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4 mt-3">
                              {customer.totalSpent !== undefined && (
                                <div className="flex items-center space-x-1">
                                  <DollarSign className={`h-4 w-4 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                    ₹{customer.totalSpent.toLocaleString()}
                                  </span>
                                </div>
                              )}
                              {customer.loyaltyPoints !== undefined && (
                                <div className="flex items-center space-x-1">
                                  <Star className={`h-4 w-4 ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
                                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                    {customer.loyaltyPoints} pts
                                  </span>
                                </div>
                              )}
                              {customer.walletBalance !== undefined && (
                                <div className="flex items-center space-x-1">
                                  <Wallet className={`h-4 w-4 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                    ₹{customer.walletBalance}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              router.push(`/customers/${customer.id}`)
                            }}
                            className={darkMode ? 'text-gray-300 hover:bg-gray-600' : 'text-gray-700 hover:bg-gray-100'}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              router.push(`/customers/${customer.id}/edit`)
                            }}
                            className={darkMode ? 'text-gray-300 hover:bg-gray-600' : 'text-gray-700 hover:bg-gray-100'}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDeleteCustomer(customer.id)
                            }}
                            className={darkMode ? 'text-red-400 hover:bg-red-900/20' : 'text-red-600 hover:bg-red-50'}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedComponent>
  )
}
