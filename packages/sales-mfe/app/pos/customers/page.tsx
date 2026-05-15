'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Users,
  Search,
  Plus,
  Phone,
  Mail,
  MapPin,
  ArrowLeft,
  Eye,
  Edit,
  UserPlus,
  TrendingUp,
  Calendar,
  Filter,
  ExternalLink,
} from 'lucide-react'

import type { Customer } from '@etelios/shared/api/customers'

export default function POSCustomersPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [customers, setCustomers] = useState<Customer[]>([])
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all')
  const [loading, setLoading] = useState(true)

  // CRM Microservice URL
  const CRM_URL = process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001'

  useEffect(() => {
    // Fetch customers from CRM microservice
    const fetchCustomers = async () => {
      try {
        setLoading(true)
        // In a real app, you would fetch from CRM API
        // const response = await fetch(`${CRM_URL}/api/customers`)
        // const data = await response.json()
        
        // Mock data for now - replace with actual API call
        const mockCustomers: Customer[] = [
          {
            id: '1',
            fullName: 'Raj Kumar',
            phone: '+91 98765 43210',
            email: 'raj@example.com',
            customerType: 'Individual',
            city: '',
            state: '',
            pinCode: '',
            location: 'Mumbai',
            status: 'active',
            totalOrders: 15,
            totalSpent: 52300,
            lastOrder: '2 days ago',
            loyaltyPoints: 523,
          },
          {
            id: '2',
            fullName: 'Priya Sharma',
            phone: '+91 87654 32109',
            email: 'priya@example.com',
            customerType: 'Individual',
            city: '',
            state: '',
            pinCode: '',
            location: 'Delhi',
            status: 'active',
            totalOrders: 8,
            totalSpent: 24500,
            lastOrder: '5 days ago',
            loyaltyPoints: 245,
          },
          {
            id: '3',
            fullName: 'Amit Shah',
            phone: '+91 76543 21098',
            email: 'amit@example.com',
            customerType: 'Individual',
            city: '',
            state: '',
            pinCode: '',
            location: 'Bangalore',
            status: 'active',
            totalOrders: 22,
            totalSpent: 87500,
            lastOrder: '1 week ago',
            loyaltyPoints: 875,
          },
          {
            id: '4',
            fullName: 'Sneha Patel',
            phone: '+91 65432 10987',
            email: 'sneha@example.com',
            customerType: 'Individual',
            city: '',
            state: '',
            pinCode: '',
            location: 'Pune',
            status: 'active',
            totalOrders: 12,
            totalSpent: 38900,
            lastOrder: '3 days ago',
            loyaltyPoints: 389,
          },
          {
            id: '5',
            fullName: 'Vikram Singh',
            phone: '+91 54321 09876',
            email: 'vikram@example.com',
            customerType: 'Individual',
            city: '',
            state: '',
            pinCode: '',
            location: 'Chennai',
            status: 'inactive',
            totalOrders: 5,
            totalSpent: 12500,
            lastOrder: '2 months ago',
            loyaltyPoints: 125,
          },
        ]
        setCustomers(mockCustomers)
      } catch (error) {
        console.error('Error fetching customers:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCustomers()
  }, [])

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      (customer.email ?? '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.location?.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilter = filter === 'all' || customer.status === filter

    return matchesSearch && matchesFilter
  })

  const stats = {
    total: customers.length,
    active: customers.filter((c) => c.status === 'active').length,
    inactive: customers.filter((c) => c.status === 'inactive').length,
    totalSpent: customers.reduce((sum, c) => sum + (c.totalSpent ?? 0), 0),
    totalOrders: customers.reduce((sum, c) => sum + (c.totalOrders ?? 0), 0),
  }

  const handleViewDetails = (customerId: string) => {
    // Open customer details in CRM microservice
    window.open(`${CRM_URL}/customers/${customerId}`, '_blank')
  }

  const handleEditCustomer = (customerId: string) => {
    // Open customer edit in CRM microservice
    window.open(`${CRM_URL}/customers/${customerId}/edit`, '_blank')
  }

  const handleAddCustomer = () => {
    // Open add customer in CRM microservice
    window.open(`${CRM_URL}/customers/new`, '_blank')
  }

  const handleSelectForSale = (customer: Customer) => {
    // Navigate back to billing with customer selected
    router.push(`/pos/billing?customerId=${customer.id}`)
  }

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/pos/dashboard')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Customer Management
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Linked with CRM Microservice
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => window.open(`${CRM_URL}/customers`, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Open Full CRM
            </Button>
            <Button onClick={handleAddCustomer}>
              <UserPlus className="h-4 w-4 mr-2" />
              Add Customer
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Customers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Active
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {stats.active}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Inactive
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-600">
                {stats.inactive}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalOrders}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{stats.totalSpent.toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search by name, phone, email, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter('all')}
                >
                  All
                </Button>
                <Button
                  variant={filter === 'active' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter('active')}
                >
                  Active
                </Button>
                <Button
                  variant={filter === 'inactive' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter('inactive')}
                >
                  Inactive
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customers List */}
        <Card className="border border-gray-200 dark:border-gray-800 rounded-xl shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Customers ({filteredCustomers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-12 text-gray-500">
                Loading customers...
              </div>
            ) : filteredCustomers.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No customers found
              </div>
            ) : (
              <div className="space-y-4">
                {filteredCustomers.map((customer) => (
                  <div
                    key={customer.id}
                    className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
                        {customer.avatar ? (
                          <img
                            src={customer.avatar}
                            alt={customer.fullName}
                            className="w-full h-full rounded-full object-cover"
                          />
                        ) : (
                          <Users className="h-7 w-7" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                            {customer.fullName}
                          </h3>
                          <Badge
                            className={
                              customer.status === 'active'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                            }
                          >
                            {customer.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                            {customer.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Mail className="h-4 w-4" />
                            {customer.email}
                          </span>
                          {customer.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {customer.location}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-500 mt-2">
                          <span className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            {customer.totalOrders} orders
                          </span>
                          <span>₹{(customer.totalSpent ?? 0).toLocaleString()} spent</span>
                          {customer.loyaltyPoints && (
                            <span>⭐ {customer.loyaltyPoints} points</span>
                          )}
                          {customer.lastOrder && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              Last: {customer.lastOrder}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSelectForSale(customer)}
                      >
                        Use for Sale
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewDetails(customer.id)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditCustomer(customer.id)}
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}






