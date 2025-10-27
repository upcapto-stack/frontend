'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Building, Plus, Edit, Eye, Trash2, Users, DollarSign, MapPin, Phone, Mail, Calendar } from 'lucide-react'
import Link from 'next/link'

export default function StoreManagementPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    storeName: '',
    storeCode: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    manager: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const storeStats = [
    { title: 'Total Stores', value: '15', color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' },
    { title: 'Active Stores', value: '12', color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' },
    { title: 'Total Employees', value: '1,250', color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/20' },
    { title: 'Total Revenue', value: '₹2.5M', color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/20' }
  ]

  const states = [
    'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal', 
    'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Kerala', 'Punjab'
  ]

  const managers = [
    'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.',
    'Sarah K.', 'David L.', 'Lisa P.', 'Tom H.', 'Emma W.'
  ]

  const stores = [
    {
      id: 'ST-001',
      name: 'Store A',
      code: 'ST001',
      address: '123 Main Street',
      city: 'Mumbai',
      manager: 'John Doe',
      employees: 150,
      status: 'Active',
      revenue: '₹500,000'
    },
    {
      id: 'ST-002',
      name: 'Store B',
      code: 'ST002',
      address: '456 Oak Avenue',
      city: 'Delhi',
      manager: 'Jane Smith',
      employees: 120,
      status: 'Active',
      revenue: '₹450,000'
    },
    {
      id: 'ST-003',
      name: 'Store C',
      code: 'ST003',
      address: '789 Pine Road',
      city: 'Bangalore',
      manager: 'Bob Wilson',
      employees: 100,
      status: 'Active',
      revenue: '₹400,000'
    },
    {
      id: 'ST-004',
      name: 'Store D',
      code: 'ST004',
      address: '321 Elm Street',
      city: 'Chennai',
      manager: 'Alice M.',
      employees: 80,
      status: 'Inactive',
      revenue: '₹300,000'
    },
    {
      id: 'ST-005',
      name: 'Store E',
      code: 'ST005',
      address: '654 Maple Avenue',
      city: 'Kolkata',
      manager: 'Mike R.',
      employees: 90,
      status: 'Active',
      revenue: '₹350,000'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.storeName) newErrors.storeName = 'Store name is required'
    if (!formData.storeCode) newErrors.storeCode = 'Store code is required'
    if (!formData.address) newErrors.address = 'Address is required'
    if (!formData.city) newErrors.city = 'City is required'
    if (!formData.state) newErrors.state = 'State is required'
    if (!formData.pincode) newErrors.pincode = 'Pincode is required'
    if (!formData.manager) newErrors.manager = 'Manager is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      console.log('Store data:', formData)
      // Reset form
      setFormData({
        storeName: '',
        storeCode: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        manager: ''
      })
    } catch (error) {
      console.error('Error saving store:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to HR Dashboard</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <Building className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                🏪 Store Management
              </h1>
            </div>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Manage store locations and operations
          </p>
        </div>

        {/* Store Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {storeStats.map((stat, index) => (
            <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Building className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</div>
                <Button variant="outline" size="sm" className={`text-xs ${stat.color} border-current hover:bg-current/10 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105`}>
                  View All
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add New Store Form */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              ➕ Add New Store
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Create a new store location
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="storeName" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Store Name
                  </Label>
                  <Input
                    id="storeName"
                    value={formData.storeName}
                    onChange={(e) => handleInputChange('storeName', e.target.value)}
                    placeholder="Enter store name"
                    className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  />
                  {errors.storeName && <p className="text-red-500 text-sm mt-1">{errors.storeName}</p>}
                </div>

                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="storeCode" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Store Code
                  </Label>
                  <Input
                    id="storeCode"
                    value={formData.storeCode}
                    onChange={(e) => handleInputChange('storeCode', e.target.value)}
                    placeholder="Enter store code"
                    className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  />
                  {errors.storeCode && <p className="text-red-500 text-sm mt-1">{errors.storeCode}</p>}
                </div>

                <div className="md:col-span-2 transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="address" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Address
                  </Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Enter store address"
                    className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="city" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    City
                  </Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    placeholder="Enter city"
                    className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>

                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="state" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    State
                  </Label>
                  <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                    <SelectTrigger className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {states.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                </div>

                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="pincode" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Pincode
                  </Label>
                  <Input
                    id="pincode"
                    value={formData.pincode}
                    onChange={(e) => handleInputChange('pincode', e.target.value)}
                    placeholder="Enter pincode"
                    className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  />
                  {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>}
                </div>

                <div className="transform hover:scale-105 transition-all duration-300">
                  <Label htmlFor="manager" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Manager
                  </Label>
                  <Select value={formData.manager} onValueChange={(value) => handleInputChange('manager', value)}>
                    <SelectTrigger className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      <SelectValue placeholder="Select manager" />
                    </SelectTrigger>
                    <SelectContent>
                      {managers.map((manager) => (
                        <SelectItem key={manager} value={manager}>
                          {manager}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.manager && <p className="text-red-500 text-sm mt-1">{errors.manager}</p>}
                </div>
              </div>

              <div className="text-center">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 px-8 py-3"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Adding Store...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Store
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Stores Table */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              🏪 Stores Table
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              View and manage all store locations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Store ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Code</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Address</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">City</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Manager</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Employees</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.map((store) => (
                    <tr key={store.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300">
                      <td className="py-4 px-4">
                        <span className="font-medium text-gray-700 dark:text-gray-300">{store.id}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-900 dark:text-white">{store.name}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm text-gray-600 dark:text-gray-400">{store.code}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{store.address}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{store.city}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{store.manager}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{store.employees}</span>
                      </td>
                      <td className="py-4 px-4">
                        {getStatusBadge(store.status)}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Store Details */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📊 Store Details
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Detailed information about selected store
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <Building className="h-6 w-6 text-blue-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Store: Store A - Mumbai</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Primary location</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <Users className="h-6 w-6 text-green-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Manager: John Doe (EMP001)</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Store Manager</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <Users className="h-6 w-6 text-purple-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Employees: 150</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total staff</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <DollarSign className="h-6 w-6 text-orange-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Revenue: ₹500,000</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">This Month</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <MapPin className="h-6 w-6 text-teal-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Status: Active</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Operational</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <Calendar className="h-6 w-6 text-pink-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Established: Jan 2020</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">4 years in operation</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-center space-x-4">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95">
                <Users className="h-4 w-4 mr-2" />
                View Employees
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95">
                <DollarSign className="h-4 w-4 mr-2" />
                View Revenue Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}