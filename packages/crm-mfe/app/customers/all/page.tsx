'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Users,
  Search,
  Filter,
  Download,
  Mail,
  Phone,
  Eye,
  Edit,
  Trash2,
  Plus,
  RefreshCw,
  Clock,
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertCircle,
  Tag,
  Sun,
  Moon,
  MapPin,
  Calendar,
  DollarSign
} from 'lucide-react'
import { CRM_ENDPOINTS } from '@/lib/api-config'

interface Customer {
  id: string
  customerId?: string
  name: string
  email: string
  phone: string
  status: 'active' | 'inactive' | 'vip' | 'new'
  totalSpent?: number
  revenue?: number
  lastContact?: string
  lastVisit?: string
  createdAt?: string
  address?: {
    city?: string
    state?: string
    country?: string
  }
  tags?: string[]
  orders?: number
  loyaltyPoints?: number
}

export default function AllCustomers() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [segmentFilter, setSegmentFilter] = useState('all')
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const limit = 25

  useEffect(() => {
    setMounted(true)
    loadCustomers()
  }, [page, statusFilter, segmentFilter])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const getAuthHeaders = () => {
    const token = localStorage.getItem('access_token') || localStorage.getItem('token')
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    return headers
  }

  const loadCustomers = async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(searchTerm && { search: searchTerm }),
        ...(statusFilter !== 'all' && { status: statusFilter }),
        ...(segmentFilter !== 'all' && { segment: segmentFilter }),
      })

      const response = await fetch(`${CRM_ENDPOINTS.customers}?${params.toString()}`, {
        method: 'GET',
        headers: getAuthHeaders(),
        credentials: 'include',
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch customers: ${response.statusText}`)
      }

      const data = await response.json()

      // Handle different response structures
      if (data.success && data.data) {
        // Response: { success: true, data: { customers: [], pagination: {} } }
        setCustomers(data.data.customers || data.data || [])
        if (data.data.pagination) {
          setPage(data.data.pagination.page || page)
          setTotalPages(data.data.pagination.pages || 1)
          setTotal(data.data.pagination.total || 0)
        }
      } else if (Array.isArray(data)) {
        // Response: direct array
        setCustomers(data)
      } else if (data.customers) {
        // Response: { customers: [], pagination: {} }
        setCustomers(data.customers)
        if (data.pagination) {
          setPage(data.pagination.page || page)
          setTotalPages(data.pagination.pages || 1)
          setTotal(data.pagination.total || 0)
        }
      } else {
        setCustomers([])
      }
    } catch (err) {
      console.error('Error loading customers:', err)
      setError(err instanceof Error ? err.message : 'Failed to load customers')
      // Fallback to empty array on error
      setCustomers([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    setPage(1)
    loadCustomers()
  }

  const handleRefresh = () => {
    loadCustomers()
  }

  const handleDeleteCustomer = async (customerId: string) => {
    if (!confirm('Are you sure you want to delete this customer?')) {
      return
    }

    try {
      const response = await fetch(CRM_ENDPOINTS.customer(customerId), {
        method: 'DELETE',
        headers: getAuthHeaders(),
        credentials: 'include',
      })

      if (response.ok) {
        // Remove customer from list
        setCustomers(customers.filter(c => c.id !== customerId))
      } else {
        throw new Error('Failed to delete customer')
      }
    } catch (err) {
      console.error('Error deleting customer:', err)
      alert('Failed to delete customer. Please try again.')
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return darkMode ? 'bg-green-900 text-green-300 border-green-700' : 'bg-green-100 text-green-800 border-green-200'
      case 'vip':
        return darkMode ? 'bg-yellow-900 text-yellow-300 border-yellow-700' : 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'new':
        return darkMode ? 'bg-blue-900 text-blue-300 border-blue-700' : 'bg-blue-100 text-blue-800 border-blue-200'
      case 'inactive':
        return darkMode ? 'bg-gray-700 text-gray-300 border-gray-600' : 'bg-gray-100 text-gray-800 border-gray-200'
      default:
        return darkMode ? 'bg-gray-700 text-gray-300 border-gray-600' : 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const filteredCustomers = customers.filter(customer => {
    if (!searchTerm) return true
    const search = searchTerm.toLowerCase()
    return (
      customer.name.toLowerCase().includes(search) ||
      customer.email.toLowerCase().includes(search) ||
      customer.phone.includes(search) ||
      (customer.customerId && customer.customerId.toLowerCase().includes(search))
    )
  })

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'} transition-colors duration-200`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40 transition-colors`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white hover:border-gray-500' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'} transition-all duration-200`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                All Customers
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                Complete customer database with search and filtering
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={loading}
              className={`${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white hover:border-gray-500' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'} transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/customers/new')}
              className={`${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white hover:border-gray-500' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'} transition-all duration-200`}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Customer
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 bg-gray-700 text-yellow-300 hover:bg-gray-600 hover:text-yellow-200 hover:border-gray-500' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'} transition-all duration-200`}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Customer Filters */}
        <Card className={`mb-6 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>Customer Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-400' : 'text-gray-500'} h-4 w-4`} />
                <Input
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className={`pl-10 ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : ''} transition-colors`}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'} transition-colors`}>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}>
                  <SelectItem value="all" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>All Status</SelectItem>
                  <SelectItem value="active" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>Active</SelectItem>
                  <SelectItem value="vip" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>VIP</SelectItem>
                  <SelectItem value="new" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>New</SelectItem>
                  <SelectItem value="inactive" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select value={segmentFilter} onValueChange={setSegmentFilter}>
                <SelectTrigger className={`${darkMode ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'} transition-colors`}>
                  <SelectValue placeholder="Segment" />
                </SelectTrigger>
                <SelectContent className={darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}>
                  <SelectItem value="all" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>All Segments</SelectItem>
                  <SelectItem value="high-value" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>High Value</SelectItem>
                  <SelectItem value="regular" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>Regular</SelectItem>
                  <SelectItem value="low-value" className={darkMode ? 'text-gray-300 hover:bg-gray-700' : 'hover:bg-gray-50'}>Low Value</SelectItem>
                </SelectContent>
              </Select>
              <Button
                onClick={handleSearch}
                className={`${darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'} transition-colors`}
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Error Message */}
        {error && (
          <Card className={`mb-6 ${darkMode ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-200'} border transition-colors`}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <AlertCircle className={`h-5 w-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                <p className={`${darkMode ? 'text-red-300' : 'text-red-700'}`}>{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Customers Table */}
        <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-colors`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'} transition-colors`}>
                  Customers List
                </CardTitle>
                <CardDescription className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} transition-colors`}>
                  {loading ? 'Loading...' : `Showing ${filteredCustomers.length} of ${total || filteredCustomers.length} customers`}
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {/* TODO: Implement export */}}
                className={`${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'} transition-colors`}
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <RefreshCw className={`h-8 w-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'} animate-spin mx-auto mb-4`} />
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Loading customers...</p>
                </div>
              </div>
            ) : filteredCustomers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Users className={`h-12 w-12 ${darkMode ? 'text-gray-600' : 'text-gray-400'} mb-4`} />
                <p className={`text-lg font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2`}>
                  No customers found
                </p>
                <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  {searchTerm || statusFilter !== 'all' || segmentFilter !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Get started by adding your first customer'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} transition-colors`}>
                      <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Customer</th>
                      <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Contact</th>
                      <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Status</th>
                      <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Revenue</th>
                      <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Last Contact</th>
                      <th className={`text-left py-3 px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.map((customer) => (
                      <tr 
                        key={customer.id} 
                        className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                              <Users className={`h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                            </div>
                            <div>
                              <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                {customer.name}
                              </p>
                              {customer.customerId && (
                                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                  {customer.customerId}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Mail className={`h-3 w-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                {customer.email}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className={`h-3 w-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                {customer.phone}
                              </span>
                            </div>
                            {customer.address?.city && (
                              <div className="flex items-center gap-2">
                                <MapPin className={`h-3 w-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                                <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                  {customer.address.city}
                                  {customer.address.state && `, ${customer.address.state}`}
                                </span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={getStatusBadgeColor(customer.status)}>
                            {customer.status.toUpperCase()}
                          </Badge>
                          {customer.tags && customer.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {customer.tags.slice(0, 2).map((tag, index) => (
                                <Badge key={index} variant="outline" className={`text-xs ${darkMode ? 'border-gray-600 text-gray-400' : 'border-gray-300 text-gray-600'}`}>
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <div className="space-y-1">
                            <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              ₹{((customer.totalSpent || customer.revenue || 0) / 1000).toFixed(1)}K
                            </p>
                            {customer.orders && (
                              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                {customer.orders} orders
                              </p>
                            )}
                            {customer.loyaltyPoints && (
                              <p className={`text-xs ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
                                ⭐ {customer.loyaltyPoints} pts
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Calendar className={`h-3 w-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              {customer.lastContact || customer.lastVisit || customer.createdAt || 'N/A'}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/customers/${customer.id}`)}
                              className={`${darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100'} transition-colors`}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/customers/${customer.id}/edit`)}
                              className={`${darkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-100'} transition-colors`}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteCustomer(customer.id)}
                              className={`${darkMode ? 'text-red-400 hover:bg-red-900/20 hover:text-red-300' : 'text-red-600 hover:bg-red-50 hover:text-red-700'} transition-colors`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            {!loading && filteredCustomers.length > 0 && totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Page {page} of {totalPages}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className={`${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'} transition-colors disabled:opacity-50`}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className={`${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'} transition-colors disabled:opacity-50`}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
