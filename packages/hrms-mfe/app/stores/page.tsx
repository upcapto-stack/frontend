'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Building, Plus, Edit, Eye, Trash2, Users, DollarSign, MapPin, Phone, Mail, Calendar, Search } from 'lucide-react'
import Link from 'next/link'

export default function StoreManagementPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [stores, setStores] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    address: {
      street: '',
      city: '',
      state: '',
      country: 'India',
      zipCode: ''
    },
    contact: {
      phone: '',
      email: ''
    },
    geofenceRadius: 100,
    coordinates: {
      latitude: 0,
      longitude: 0
    }
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const states = [
    'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal', 
    'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Kerala', 'Punjab'
  ]

  // Fetch stores on component mount
  useEffect(() => {
    const fetchStores = async () => {
      setLoading(true)
      try {
        const response = await fetch('/api/hr/stores', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(typeof window !== 'undefined' && localStorage.getItem('accessToken') && {
              'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
            })
          },
          credentials: 'include',
        })

        if (response.ok) {
          const result = await response.json()
          if (result.success && result.data) {
            setStores(Array.isArray(result.data) ? result.data : [])
          }
        }
      } catch (error) {
        console.error('Error loading stores:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStores()
  }, [])

  const storeStats = [
    { title: 'Total Stores', value: stores.length.toString(), color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' },
    { title: 'Active Stores', value: stores.filter(s => s.status === 'Active' || s.status === 'ACTIVE').length.toString(), color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' },
    { title: 'Total Employees', value: stores.reduce((sum, s) => sum + (s.employees || 0), 0).toString(), color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/20' },
    { title: 'Total Revenue', value: '₹2.5M', color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/20' }
  ]

  const filteredStores = stores.filter(store => {
    const matchesSearch = (store.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (store.code || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (store.address?.city || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (store.address?.state || '').toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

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

    if (!formData.name) newErrors.name = 'Store name is required'
    if (!formData.code) newErrors.code = 'Store code is required'
    if (!formData.address.street) newErrors.street = 'Street address is required'
    if (!formData.address.city) newErrors.city = 'City is required'
    if (!formData.address.state) newErrors.state = 'State is required'
    if (!formData.address.zipCode) newErrors.zipCode = 'Pincode is required'
    if (!formData.contact.phone) newErrors.phone = 'Phone is required'
    if (!formData.contact.email) newErrors.email = 'Email is required'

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
      const response = await fetch('/api/hr/stores', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(typeof window !== 'undefined' && localStorage.getItem('accessToken') && {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
          })
        },
        body: JSON.stringify(formData),
        credentials: 'include',
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          // Refresh stores list
          const fetchResponse = await fetch('/api/hr/stores', {
            headers: {
              'Content-Type': 'application/json',
              ...(typeof window !== 'undefined' && localStorage.getItem('accessToken') && {
                'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
              })
            },
            credentials: 'include',
          })
          if (fetchResponse.ok) {
            const fetchResult = await fetchResponse.json()
            if (fetchResult.success && fetchResult.data) {
              setStores(Array.isArray(fetchResult.data) ? fetchResult.data : [])
            }
          }
          // Reset form
          setFormData({
            name: '',
            code: '',
            address: {
              street: '',
              city: '',
              state: '',
              country: 'India',
              zipCode: ''
            },
            contact: {
              phone: '',
              email: ''
            },
            geofenceRadius: 100,
            coordinates: {
              latitude: 0,
              longitude: 0
            }
          })
          setShowForm(false)
          alert('Store created successfully!')
        } else {
          alert(result.message || 'Failed to create store')
        }
      } else {
        const errorData = await response.json().catch(() => ({}))
        alert(errorData.message || 'Failed to create store')
      }
    } catch (error) {
      console.error('Error saving store:', error)
      alert('Failed to create store')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteStore = async (storeId: string) => {
    if (!confirm('Are you sure you want to delete this store?')) {
      return
    }

    try {
      const response = await fetch(`/api/hr/stores/${storeId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...(typeof window !== 'undefined' && localStorage.getItem('accessToken') && {
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
          })
        },
        credentials: 'include',
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          setStores(stores.filter(s => s.id !== storeId))
          alert('Store deleted successfully!')
        }
      }
    } catch (error) {
      console.error('Error deleting store:', error)
      alert('Failed to delete store')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Store Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage store locations and operations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {storeStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className={`${stat.bgColor} p-4 rounded-lg`}>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color} mt-2`}>{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stores Content */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Stores</CardTitle>
                <CardDescription>View and manage all stores</CardDescription>
              </div>
              <Button onClick={() => setShowForm(!showForm)}>
                <Plus className="h-4 w-4 mr-2" />
                {showForm ? 'Cancel' : 'Add Store'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Add Store Form */}
            {showForm && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Add New Store</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Store Name *</Label>
                        <Input
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="Enter store name"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <Label>Store Code *</Label>
                        <Input
                          value={formData.code}
                          onChange={(e) => setFormData({...formData, code: e.target.value})}
                          placeholder="Enter store code"
                        />
                        {errors.code && <p className="text-red-500 text-sm mt-1">{errors.code}</p>}
                      </div>
                    </div>
                    <div>
                      <Label>Street Address *</Label>
                      <Input
                        value={formData.address.street}
                        onChange={(e) => setFormData({
                          ...formData,
                          address: {...formData.address, street: e.target.value}
                        })}
                        placeholder="Enter street address"
                      />
                      {errors.street && <p className="text-red-500 text-sm mt-1">{errors.street}</p>}
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label>City *</Label>
                        <Input
                          value={formData.address.city}
                          onChange={(e) => setFormData({
                            ...formData,
                            address: {...formData.address, city: e.target.value}
                          })}
                          placeholder="Enter city"
                        />
                        {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <Label>State *</Label>
                        <Select
                          value={formData.address.state}
                          onValueChange={(value) => setFormData({
                            ...formData,
                            address: {...formData.address, state: value}
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            {states.map(state => (
                              <SelectItem key={state} value={state}>{state}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                      </div>
                      <div>
                        <Label>Pincode *</Label>
                        <Input
                          value={formData.address.zipCode}
                          onChange={(e) => setFormData({
                            ...formData,
                            address: {...formData.address, zipCode: e.target.value}
                          })}
                          placeholder="Enter pincode"
                        />
                        {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Phone *</Label>
                        <Input
                          value={formData.contact.phone}
                          onChange={(e) => setFormData({
                            ...formData,
                            contact: {...formData.contact, phone: e.target.value}
                          })}
                          placeholder="Enter phone number"
                        />
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                      </div>
                      <div>
                        <Label>Email *</Label>
                        <Input
                          type="email"
                          value={formData.contact.email}
                          onChange={(e) => setFormData({
                            ...formData,
                            contact: {...formData.contact, email: e.target.value}
                          })}
                          placeholder="Enter email"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? 'Creating...' : 'Create Store'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Search */}
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search stores..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Stores List */}
            {loading ? (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400">Loading stores...</p>
              </div>
            ) : filteredStores.length === 0 ? (
              <div className="text-center py-8">
                <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No stores found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredStores.map((store: any) => (
                  <Card key={store.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Building className="h-5 w-5 text-blue-600" />
                            <h3 className="text-lg font-semibold">{store.name || store.storeName}</h3>
                            <Badge>{store.code || store.storeCode}</Badge>
                            {store.status && (
                              <Badge className={store.status === 'Active' || store.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                {store.status}
                              </Badge>
                            )}
                          </div>
                          <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                            {store.address && (
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                <span>{typeof store.address === 'string' ? store.address : `${store.address.street || ''}, ${store.address.city || ''}, ${store.address.state || ''}`}</span>
                              </div>
                            )}
                            {store.contact?.phone && (
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4" />
                                <span>{store.contact.phone}</span>
                              </div>
                            )}
                            {store.contact?.email && (
                              <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                <span>{store.contact.email}</span>
                              </div>
                            )}
                            {store.employees && (
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                <span>{store.employees} employees</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDeleteStore(store.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}