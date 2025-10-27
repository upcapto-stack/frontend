'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Users,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle
} from 'lucide-react'

// Store Management Page Component
export default function StoreManagementPage() {
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Mock data for demonstration
  const mockStores = [
    {
      id: '1',
      name: 'Mumbai Central Store',
      address: '123, MG Road, Fort',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      phone: '+91 22 1234 5678',
      email: 'mumbai@company.com',
      status: 'ACTIVE',
      employeeCount: 15,
      manager: 'Ramesh Gupta',
      openingDate: '2020-01-15',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Delhi NCR Store',
      address: '456, CP Market, Connaught Place',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      phone: '+91 11 2345 6789',
      email: 'delhi@company.com',
      status: 'ACTIVE',
      employeeCount: 12,
      manager: 'Kavita Singh',
      openingDate: '2021-03-01',
      lastUpdated: '2024-01-14'
    },
    {
      id: '3',
      name: 'Bangalore Central Store',
      address: '789, Brigade Road, MG Road',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      phone: '+91 80 3456 7890',
      email: 'bangalore@company.com',
      status: 'ACTIVE',
      employeeCount: 18,
      manager: 'Suresh Kumar',
      openingDate: '2019-06-15',
      lastUpdated: '2024-01-13'
    },
    {
      id: '4',
      name: 'Chennai Express Store',
      address: '321, Anna Salai, T. Nagar',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600017',
      phone: '+91 44 4567 8901',
      email: 'chennai@company.com',
      status: 'INACTIVE',
      employeeCount: 0,
      manager: 'Amit Patel',
      openingDate: '2022-01-10',
      lastUpdated: '2024-01-10'
    }
  ]

  useEffect(() => {
    setStores(mockStores)
  }, [])

  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         store.state.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || store.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'ACTIVE': return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'INACTIVE': return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      default: return { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400', icon: XCircle }
    }
  }

  const handleViewStore = (store: any) => {
    console.log('View store:', store)
  }

  const handleEditStore = (store: any) => {
    console.log('Edit store:', store)
  }

  const handleDeleteStore = (store: any) => {
    if (confirm('Are you sure you want to delete this store?')) {
      setStores(stores.filter(s => s.id !== store.id))
    }
  }

  const handleManageEmployees = (store: any) => {
    console.log('Manage employees for store:', store)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Store Management</h1>
            <p className="text-gray-200 mt-1">Manage your store locations and operations</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Store
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Building2 className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Total Stores</p>
                  <p className="text-2xl font-bold text-white">{stores.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Active Stores</p>
                  <p className="text-2xl font-bold text-white">{stores.filter(s => s.status === 'ACTIVE').length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Total Employees</p>
                  <p className="text-2xl font-bold text-white">{stores.reduce((sum, store) => sum + store.employeeCount, 0)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center">
                <MapPin className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-300">Cities Covered</p>
                  <p className="text-2xl font-bold text-white">{new Set(stores.map(s => s.city)).size}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search stores by name, city, or state..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/20 border-white/30 text-white placeholder-gray-400"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                >
                  <option value="all">All Status</option>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Store Data Grid */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Store Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredStores.map((store) => {
                const StatusIcon = getStatusBadge(store.status).icon
                return (
                  <div key={store.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{store.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-300">
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{store.city}, {store.state}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Phone className="w-3 h-3" />
                              <span>{store.phone}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Mail className="w-3 h-3" />
                              <span>{store.email}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Manager</p>
                          <p className="font-semibold text-blue-400">{store.manager}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Employees</p>
                          <p className="font-semibold text-green-400">{store.employeeCount}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Opening Date</p>
                          <p className="font-semibold text-purple-400">{store.openingDate}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-300">Last Updated</p>
                          <p className="font-semibold text-orange-400">{store.lastUpdated}</p>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className={`flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(store.status).bg}`}>
                            <StatusIcon className="h-3 w-3" />
                            <span>{store.status}</span>
                          </span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewStore(store)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditStore(store)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleManageEmployees(store)}
                          >
                            <Users className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteStore(store)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

