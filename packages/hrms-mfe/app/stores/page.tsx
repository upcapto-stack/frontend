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
    googleMapsUrl: '',
    geofenceRadius: 100,
    coordinates: {
      latitude: 0,
      longitude: 0
    }
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [coordinatesStatus, setCoordinatesStatus] = useState<'idle' | 'extracted' | 'error'>('idle')

  const states = [
    // States (A-Z)
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
    // Union Territories (A-Z)
    'Andaman and Nicobar Islands',
    'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Jammu and Kashmir',
    'Ladakh',
    'Lakshadweep',
    'Puducherry'
  ]

  // Extract coordinates from Google Maps URL
  const extractCoordinatesFromUrl = (url: string): { latitude: number; longitude: number } | null => {
    if (!url) return null

    try {
      // Pattern 1: /@latitude,longitude format
      // Example: https://www.google.com/maps/place/.../@28.6139,77.2090,17z/...
      const pattern1 = /@(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match1 = url.match(pattern1)
      if (match1) {
        return {
          latitude: parseFloat(match1[1]),
          longitude: parseFloat(match1[2])
        }
      }

      // Pattern 2: ?q=latitude,longitude format
      // Example: https://www.google.com/maps?q=28.6139,77.2090
      const pattern2 = /[?&]q=(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match2 = url.match(pattern2)
      if (match2) {
        return {
          latitude: parseFloat(match2[1]),
          longitude: parseFloat(match2[2])
        }
      }

      // Pattern 3: /maps/@latitude,longitude format
      // Example: https://www.google.com/maps/@28.6139,77.2090,15z
      const pattern3 = /\/maps\/@(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match3 = url.match(pattern3)
      if (match3) {
        return {
          latitude: parseFloat(match3[1]),
          longitude: parseFloat(match3[2])
        }
      }

      // Pattern 4: /place/.../@latitude,longitude
      const pattern4 = /\/place\/[^/]+\/@(-?\d+\.?\d*),(-?\d+\.?\d*)/
      const match4 = url.match(pattern4)
      if (match4) {
        return {
          latitude: parseFloat(match4[1]),
          longitude: parseFloat(match4[2])
        }
      }

      return null
    } catch (error) {
      console.error('Error extracting coordinates:', error)
      return null
    }
  }

  // Handle Google Maps URL change
  const handleGoogleMapsUrlChange = (url: string) => {
    setFormData(prev => ({ ...prev, googleMapsUrl: url }))
    
    if (url) {
      const coordinates = extractCoordinatesFromUrl(url)
      if (coordinates) {
        setFormData(prev => ({
          ...prev,
          coordinates: coordinates
        }))
        setCoordinatesStatus('extracted')
        // Clear any previous error for coordinates
        if (errors.coordinates) {
          setErrors(prev => ({ ...prev, coordinates: '' }))
        }
      } else {
        setCoordinatesStatus('error')
        setErrors(prev => ({ ...prev, googleMapsUrl: 'Invalid Google Maps URL. Please check the URL format.' }))
      }
    } else {
      setCoordinatesStatus('idle')
      setFormData(prev => ({
        ...prev,
        coordinates: { latitude: 0, longitude: 0 }
      }))
    }
  }

  // Fetch stores on component mount
  useEffect(() => {
    const fetchStores = async () => {
      setLoading(true)
      try {
        const { apiUtils } = await import('@etelios/shared')
        const response = await apiUtils.get('/api/hr/stores')
        const result = { success: true, data: response.data }
        
        if (result.success && result.data) {
          setStores(Array.isArray(result.data) ? result.data : [])
        }
      } catch (error) {
        console.error('Error loading stores:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStores()
  }, [])

  // Calculate stats from real data
  const totalStores = stores.length
  const activeStores = stores.filter(s => s.status === 'Active' || s.status === 'ACTIVE' || s.status === 'active').length
  const totalEmployees = stores.reduce((sum, s) => sum + (s.employees || s.employeeCount || 0), 0)
  const totalRevenue = stores.reduce((sum, s) => sum + (s.revenue || s.monthlyRevenue || 0), 0)
  
  // Format revenue
  const formatRevenue = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`
    return `₹${amount}`
  }

  const storeStats = [
    { title: 'Total Stores', value: totalStores.toString(), color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' },
    { title: 'Active Stores', value: activeStores.toString(), color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' },
    { title: 'Total Employees', value: totalEmployees.toString(), color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/20' },
    { title: 'Total Revenue', value: totalRevenue > 0 ? formatRevenue(totalRevenue) : '₹0', color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/20' }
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
      const { apiUtils } = await import('@etelios/shared')
      const response = await apiUtils.post('/api/hr/stores', formData)
      const result = { success: true, data: response.data }

      if (result.success) {
          // Refresh stores list
          const refreshResponse = await apiUtils.get('/api/hr/stores')
          if (refreshResponse.data) {
            setStores(Array.isArray(refreshResponse.data) ? refreshResponse.data : [])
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
            googleMapsUrl: '',
            geofenceRadius: 100,
            coordinates: {
              latitude: 0,
              longitude: 0
            }
          })
          setCoordinatesStatus('idle')
          setShowForm(false)
          alert('Store created successfully!')
        } else {
          alert(result.message || 'Failed to create store')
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
      const { apiUtils } = await import('@etelios/shared')
      const response = await apiUtils.delete(`/api/hr/stores/${storeId}`)
      const result = { success: true, data: response.data }

      if (result.success) {
        setStores(stores.filter(s => s.id !== storeId))
        alert('Store deleted successfully!')
      }
    } catch (error) {
      console.error('Error deleting store:', error)
      alert('Failed to delete store')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-4 sm:p-6">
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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Store Management</h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2">Manage store locations and operations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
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
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Stores</CardTitle>
                <CardDescription>View and manage all stores</CardDescription>
              </div>
              <Button onClick={() => setShowForm(!showForm)} className="w-full sm:w-auto">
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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

                    {/* Google Maps URL Section */}
                    <div className="border-t pt-4">
                      <div className="mb-2">
                        <Label className="text-lg font-semibold flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-blue-600" />
                          Location Coordinates
                        </Label>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          Paste a Google Maps URL to automatically extract latitude and longitude
                        </p>
                      </div>
                      
                      <div>
                        <Label>Google Maps URL</Label>
                        <Input
                          value={formData.googleMapsUrl}
                          onChange={(e) => handleGoogleMapsUrlChange(e.target.value)}
                          placeholder="https://www.google.com/maps/@28.6139,77.2090,17z/..."
                          className={coordinatesStatus === 'error' ? 'border-red-500' : coordinatesStatus === 'extracted' ? 'border-green-500' : ''}
                        />
                        {errors.googleMapsUrl && (
                          <p className="text-red-500 text-sm mt-1">{errors.googleMapsUrl}</p>
                        )}
                        {coordinatesStatus === 'extracted' && (
                          <div className="mt-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
                            <p className="text-sm text-green-800 dark:text-green-200 font-medium mb-1">
                              ✓ Coordinates extracted successfully!
                            </p>
                            <div className="text-sm text-green-700 dark:text-green-300 space-y-1">
                              <p>Latitude: <span className="font-mono font-semibold">{formData.coordinates.latitude}</span></p>
                              <p>Longitude: <span className="font-mono font-semibold">{formData.coordinates.longitude}</span></p>
                            </div>
                          </div>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Example formats: Share location from Google Maps and paste the URL here
                        </p>
                      </div>

                      {/* Manual Coordinates Entry (Optional) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        <div>
                          <Label>Latitude (Manual)</Label>
                          <Input
                            type="number"
                            step="any"
                            value={formData.coordinates.latitude || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              coordinates: {...formData.coordinates, latitude: parseFloat(e.target.value) || 0}
                            })}
                            placeholder="28.6139"
                            className="font-mono"
                          />
                        </div>
                        <div>
                          <Label>Longitude (Manual)</Label>
                          <Input
                            type="number"
                            step="any"
                            value={formData.coordinates.longitude || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              coordinates: {...formData.coordinates, longitude: parseFloat(e.target.value) || 0}
                            })}
                            placeholder="77.2090"
                            className="font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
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
                              <div className="flex items-start gap-2">
                                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span className="break-words">{typeof store.address === 'string' ? store.address : `${store.address.street || ''}, ${store.address.city || ''}, ${store.address.state || ''}`}</span>
                              </div>
                            )}
                            {store.contact?.phone && (
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 flex-shrink-0" />
                                <span>{store.contact.phone}</span>
                              </div>
                            )}
                            {store.contact?.email && (
                              <div className="flex items-start gap-2">
                                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span className="break-all">{store.contact.email}</span>
                              </div>
                            )}
                            {store.employees && (
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 flex-shrink-0" />
                                <span>{store.employees} employees</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex md:flex-col gap-2">
                          <Button variant="outline" size="sm" className="flex-1 md:flex-none">
                            <Eye className="h-4 w-4 md:mr-1" />
                            <span className="hidden md:inline">View</span>
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1 md:flex-none">
                            <Edit className="h-4 w-4 md:mr-1" />
                            <span className="hidden md:inline">Edit</span>
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1 md:flex-none" onClick={() => handleDeleteStore(store.id)}>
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